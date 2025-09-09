import { PrismaClient, Role, AvailabilityStatus, JobStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('Password123!', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      passwordHash,
      name: 'Admin User',
      role: Role.ADMIN,
    },
  });

  const recruiter = await prisma.user.upsert({
    where: { email: 'recruiter@example.com' },
    update: {},
    create: {
      email: 'recruiter@example.com',
      passwordHash,
      name: 'Recruiter User',
      role: Role.RECRUITER,
    },
  });

  const contractor = await prisma.user.upsert({
    where: { email: 'contractor@example.com' },
    update: {},
    create: {
      email: 'contractor@example.com',
      passwordHash,
      name: 'Contractor User',
      role: Role.CONTRACTOR,
      profile: {
        create: {
          firstName: 'Casey',
          lastName: 'Contractor',
          location: 'Remote',
          availabilityStatus: AvailabilityStatus.AVAILABLE,
          hourlyRate: '85',
          skillsJson: { skills: ['React', 'Next.js', 'TypeScript'] },
        },
      },
    },
    include: { profile: true },
  });

  const skillReact = await prisma.skill.upsert({
    where: { slug: 'react' },
    update: {},
    create: { name: 'React', slug: 'react', tags: ['frontend', 'ui'] },
  });

  const skillNext = await prisma.skill.upsert({
    where: { slug: 'nextjs' },
    update: {},
    create: { name: 'Next.js', slug: 'nextjs', tags: ['framework', 'react'] },
  });

  if (contractor.profile) {
    await prisma.profileSkill.upsert({
      where: { profileId_skillId: { profileId: contractor.profile.id, skillId: skillReact.id } },
      update: {},
      create: { profileId: contractor.profile.id, skillId: skillReact.id },
    });
    await prisma.profileSkill.upsert({
      where: { profileId_skillId: { profileId: contractor.profile.id, skillId: skillNext.id } },
      update: {},
      create: { profileId: contractor.profile.id, skillId: skillNext.id },
    });
  }

  const job = await prisma.job.create({
    data: {
      title: 'Senior React/Next Engineer',
      description: 'Build scalable UI and server components.',
      clientName: 'Acme Corp',
      status: JobStatus.OPEN,
      createdById: recruiter.id,
      requirements: { skills: ['React', 'Next.js', 'TypeScript'] },
    },
  });

  await prisma.application.create({
    data: { userId: contractor.id, jobId: job.id },
  });

  console.log('Seed complete:', { admin: admin.email, recruiter: recruiter.email, contractor: contractor.email });
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });



