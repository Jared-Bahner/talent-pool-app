import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';
import ClientProfileEditor from './profile-editor';

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  const userId = session?.user?.email
    ? (await prisma.user.findUnique({ where: { email: session.user.email } }))?.id
    : undefined;
  const profile = userId
    ? await prisma.profile.findUnique({ where: { userId }, include: { user: true } })
    : null;
  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">My Profile</h1>
      <ClientProfileEditor initialProfile={profile} />
    </main>
  );
}




