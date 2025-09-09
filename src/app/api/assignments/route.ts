import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET() {
  const assignments = await prisma.assignment.findMany({ include: { contractor: true, job: true } });
  return NextResponse.json({ assignments });
}




