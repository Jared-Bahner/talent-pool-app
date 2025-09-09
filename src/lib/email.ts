import { Resend } from 'resend';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function sendEmail(options: { to: string; subject: string; html: string }) {
  if (!resend) return { skipped: true } as const;
  const from = process.env.EMAIL_FROM ?? 'Talent Pool <noreply@example.com>';
  await resend.emails.send({ from, to: options.to, subject: options.subject, html: options.html });
  return { ok: true } as const;
}




