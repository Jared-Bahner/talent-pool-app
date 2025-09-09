import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q') ?? '';
  const availability = searchParams.get('availability') ?? undefined;

  const profiles = await prisma.profile.findMany({
    where: {
      OR: [
        { firstName: { contains: query, mode: 'insensitive' } },
        { lastName: { contains: query, mode: 'insensitive' } },
        { location: { contains: query, mode: 'insensitive' } },
      ],
      availabilityStatus: availability ? (availability as any) : undefined,
    },
    include: { user: { select: { email: true, role: true } }, skills: { include: { skill: true } } },
    orderBy: { user: { createdAt: 'desc' } },
  });

  return NextResponse.json({ profiles });
}




