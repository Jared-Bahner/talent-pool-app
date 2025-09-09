import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { z } from 'zod';

export async function GET() {
  const jobs = await prisma.job.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json({ jobs });
}

const jobCreateSchema = z.object({
  title: z.string().min(3),
  clientName: z.string().min(2),
  description: z.string().min(10),
  requirements: z.string().optional(),
});

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const creator = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!creator) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const body = await request.json();
  const parsed = jobCreateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const { title, clientName, description, requirements } = parsed.data;
  const job = await prisma.job.create({
    data: {
      title,
      clientName,
      description,
      requirements: requirements ? JSON.parse(requirements) : undefined,
      createdById: creator.id,
    },
  });
  return NextResponse.json({ job });
}




