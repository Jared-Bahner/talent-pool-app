import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { inviteUserSchema } from '@/lib/validations/user';
import { randomBytes } from 'crypto';
import { sendEmail } from '@/lib/email';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get('token');
  if (token) {
    const invite = await prisma.invitation.findUnique({ where: { token } });
    if (!invite) return NextResponse.json({ valid: false }, { status: 404 });
    const now = new Date();
    const isExpired = invite.expiresAt < now;
    const valid = !invite.accepted && !isExpired;
    return NextResponse.json({
      valid,
      invitation: valid
        ? { email: invite.email, role: invite.role, token: invite.token, expiresAt: invite.expiresAt }
        : null,
    });
  }
  const invitations = await prisma.invitation.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json({ invitations });
}

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = inviteUserSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  const { email, role } = parsed.data;
  const token = randomBytes(16).toString('hex');
  const invite = await prisma.invitation.create({
    data: {
      email,
      role: role as any,
      token,
      inviterId: 'admin-system',
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
    },
  });
  const origin = new URL(request.url).origin;
  const registerUrl = `${origin}/register?token=${token}`;
  await sendEmail({
    to: email,
    subject: 'You have been invited to Talent Pool',
    html: `<p>You have been invited as <b>${role}</b>. Click to register: <a href="${registerUrl}">${registerUrl}</a></p>`,
  });
  return NextResponse.json({ invitation: invite, registerUrl });
}




