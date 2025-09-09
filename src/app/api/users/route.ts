import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';

export async function GET() {
  const users = await prisma.user.findMany({ select: { id: true, email: true, role: true, name: true } });
  return NextResponse.json({ users });
}

export async function PATCH(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const me = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!me) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await request.json();
  const { firstName, lastName, location, hourlyRate, photoUrl, resumeUrl, skills } = body as any;
  const profile = await prisma.profile.upsert({
    where: { userId: me.id },
    create: {
      userId: me.id,
      firstName: firstName ?? null,
      lastName: lastName ?? null,
      location: location ?? null,
      hourlyRate: hourlyRate ? (hourlyRate as unknown as any) : null,
      photoUrl: photoUrl ?? null,
      resumeUrl: resumeUrl ?? null,
    },
    update: {
      firstName: firstName ?? null,
      lastName: lastName ?? null,
      location: location ?? null,
      hourlyRate: hourlyRate ? (hourlyRate as unknown as any) : null,
      photoUrl: photoUrl ?? null,
      resumeUrl: resumeUrl ?? null,
    },
  });
  if (Array.isArray(skills)) {
    // Upsert skills and connect
    const normalized = skills
      .map((s: string) => String(s).trim())
      .filter(Boolean);
    const skillRecords = await Promise.all(
      normalized.map(async (name: string) => {
        const slug = name.toLowerCase().replace(/\s+/g, '-');
        return prisma.skill.upsert({
          where: { slug },
          create: { name, slug, tags: [] },
          update: { name },
        });
      })
    );
    // Reset profile skills to match provided list
    await prisma.profileSkill.deleteMany({ where: { profileId: profile.id } });
    await prisma.profileSkill.createMany({
      data: skillRecords.map(s => ({ profileId: profile.id, skillId: s.id })),
      skipDuplicates: true,
    });
  }
  return NextResponse.json({ profile });
}




