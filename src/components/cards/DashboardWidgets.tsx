import useSWR from 'swr';
import React from 'react';

const fetcher = (url: string) => fetch(url).then(r => r.json());

function StatCard({ title, value }: { title: string; value: React.ReactNode }) {
  return (
    <div className="border rounded p-4">
      <div className="text-sm text-gray-600">{title}</div>
      <div className="text-2xl font-semibold mt-1">{value}</div>
    </div>
  );
}

export function AdminStats() {
  const { data: jobs } = useSWR<{ jobs: any[] }>('/api/jobs', fetcher);
  const { data: talent } = useSWR<{ profiles: any[] }>('/api/talent', fetcher);
  const { data: assignments } = useSWR<{ assignments: any[] }>('/api/assignments', fetcher);
  return (
    <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
      <StatCard title="Open Jobs" value={jobs?.jobs?.length ?? '—'} />
      <StatCard title="Talent Profiles" value={talent?.profiles?.length ?? '—'} />
      <StatCard title="Active Assignments" value={assignments?.assignments?.length ?? '—'} />
    </div>
  );
}

export function RecruiterPipeline() {
  const { data: jobs } = useSWR<{ jobs: any[] }>('/api/jobs', fetcher);
  const open = jobs?.jobs?.filter(j => j.status === 'OPEN').length ?? 0;
  const draft = jobs?.jobs?.filter(j => j.status === 'DRAFT').length ?? 0;
  const filled = jobs?.jobs?.filter(j => j.status === 'FILLED').length ?? 0;
  return (
    <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
      <StatCard title="Open" value={open} />
      <StatCard title="Draft" value={draft} />
      <StatCard title="Filled" value={filled} />
    </div>
  );
}

export function ContractorAvailability() {
  const { data: talent } = useSWR<{ profiles: any[] }>('/api/talent', fetcher);
  const available = (talent?.profiles ?? []).filter(p => p.availabilityStatus === 'AVAILABLE').length;
  const soon = (talent?.profiles ?? []).filter(p => p.availabilityStatus === 'SOON').length;
  const busy = (talent?.profiles ?? []).filter(p => p.availabilityStatus === 'BUSY').length;
  return (
    <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
      <StatCard title="Available" value={available} />
      <StatCard title="Soon" value={soon} />
      <StatCard title="Busy" value={busy} />
    </div>
  );
}


