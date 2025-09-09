import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

type ParsedArgs = Record<string, string>;

function parseArgs(argv: string[]): ParsedArgs {
  const args: ParsedArgs = {};
  for (let i = 0; i < argv.length; i++) {
    const part = argv[i];
    if (part.startsWith('--')) {
      const eqIdx = part.indexOf('=');
      if (eqIdx !== -1) {
        const key = part.slice(2, eqIdx);
        const value = part.slice(eqIdx + 1);
        args[key] = value;
      } else {
        const key = part.slice(2);
        const next = argv[i + 1];
        if (next && !next.startsWith('--')) {
          args[key] = next;
          i++;
        } else {
          args[key] = 'true';
        }
      }
    }
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  // Support both named flags and positional: <email> <password> <role> <name...>
  const positionals = process.argv.slice(2).filter(p => !p.startsWith('--'));
  const email = (args.email ?? positionals[0])?.trim();
  const password = args.password ?? positionals[1];
  const roleInput = ((args.role ?? positionals[2] ?? 'ADMIN') as string).toUpperCase();
  const nameFromFlags = args.name?.trim();
  const nameFromPositionals = positionals.length > 3 ? positionals.slice(3).join(' ').trim() : undefined;
  const name = (nameFromFlags ?? nameFromPositionals) || null;

  if (!email || !password) {
    console.error('Usage: tsx scripts/addUser.ts --email <email> --password <password> [--role ADMIN|RECRUITER|CONTRACTOR|INTERNAL|CLIENT] [--name "Full Name"]');
    process.exit(1);
  }

  const validRoles = Object.keys(Role);
  if (!validRoles.includes(roleInput)) {
    console.error(`Invalid role: ${roleInput}. Valid roles: ${validRoles.join(', ')}`);
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await prisma.user.upsert({
    where: { email },
    update: { passwordHash, role: Role[roleInput as keyof typeof Role], name: name ?? undefined },
    create: {
      email,
      passwordHash,
      role: Role[roleInput as keyof typeof Role],
      name: name ?? undefined,
    },
  });

  console.log('User ready:', { id: user.id, email: user.email, role: user.role, name: user.name ?? undefined });
}

main()
  .catch(err => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


