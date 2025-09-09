import { prisma } from '@/lib/db';
import { JobCard } from '@/components/cards/JobCard';
import ClientJobCreator from './job-creator';

export default async function JobsPage() {
  const jobs = await prisma.job.findMany({ orderBy: { createdAt: 'desc' } });
  return (
    <main className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Job Board</h1>
      <ClientJobCreator />
      <div className="grid gap-4 md:grid-cols-2">
        {jobs.map(job => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </main>
  );
}




