type Job = {
  id: string;
  title: string;
  description: string;
  clientName: string;
};

export function JobCard({ job, onApply }: { job: Job; onApply?: (id: string) => void }) {
  return (
    <div className="border rounded p-4 space-y-2">
      <h3 className="font-semibold">{job.title}</h3>
      <p className="text-sm text-gray-600">Client: {job.clientName}</p>
      <p className="text-sm">{job.description}</p>
      {onApply ? (
        <button className="mt-2 bg-black text-white rounded px-3 py-1" onClick={() => onApply(job.id)}>
          Apply
        </button>
      ) : null}
    </div>
  );
}




