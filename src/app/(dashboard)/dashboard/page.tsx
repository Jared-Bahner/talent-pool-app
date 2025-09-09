import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { AdminStats, RecruiterPipeline, ContractorAvailability } from '@/components/cards/DashboardWidgets';

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  const role = session?.user.role ?? 'Unknown';
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-2 text-gray-600">Signed in as {session?.user.email}</p>
      <p className="mt-2">Role: {role}</p>
      <div className="mt-6 grid gap-6">
        {role === 'ADMIN' && <AdminStats />}
        {role === 'RECRUITER' && <RecruiterPipeline />}
        {role === 'CONTRACTOR' && <ContractorAvailability />}
      </div>
    </main>
  );
}



