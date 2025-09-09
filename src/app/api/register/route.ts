import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import bcrypt from 'bcryptjs';
import { registerUserSchema } from '@/lib/validations/user';

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = registerUserSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const { token, name, password } = parsed.data;

  const invitation = await prisma.invitation.findUnique({ where: { token } });
  if (!invitation) return NextResponse.json({ error: 'Invalid invitation token' }, { status: 400 });
  if (invitation.accepted) return NextResponse.json({ error: 'Invitation already used' }, { status: 400 });
  if (invitation.expiresAt < new Date()) return NextResponse.json({ error: 'Invitation expired' }, { status: 400 });

  const existing = await prisma.user.findUnique({ where: { email: invitation.email } });
  if (existing) return NextResponse.json({ error: 'User already exists for this email' }, { status: 400 });

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      email: invitation.email,
      passwordHash,
      name: name ?? null,
      role: invitation.role,
      profile: { create: {} },
    },
    select: { id: true, email: true, role: true },
  });

  await prisma.invitation.update({ where: { token }, data: { accepted: true } });

  return NextResponse.json({ user });
}


