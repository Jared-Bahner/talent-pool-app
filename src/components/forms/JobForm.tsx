"use client";
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const jobSchema = z.object({
  title: z.string().min(3),
  clientName: z.string().min(2),
  description: z.string().min(10),
  requirements: z.string().optional(),
});

type JobInput = z.infer<typeof jobSchema>;

export function JobForm({ onSubmit }: { onSubmit: (data: JobInput) => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<JobInput>({ resolver: zodResolver(jobSchema) });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <div>
        <label className="block text-sm font-medium">Title</label>
        <input className="w-full border rounded p-2" {...register('title')} />
        {errors.title ? <p className="text-sm text-red-600">{errors.title.message}</p> : null}
      </div>
      <div>
        <label className="block text-sm font-medium">Client</label>
        <input className="w-full border rounded p-2" {...register('clientName')} />
        {errors.clientName ? (
          <p className="text-sm text-red-600">{errors.clientName.message}</p>
        ) : null}
      </div>
      <div>
        <label className="block text-sm font-medium">Description</label>
        <textarea className="w-full border rounded p-2" rows={4} {...register('description')} />
        {errors.description ? (
          <p className="text-sm text-red-600">{errors.description.message}</p>
        ) : null}
      </div>
      <div>
        <label className="block text-sm font-medium">Requirements (JSON)</label>
        <textarea className="w-full border rounded p-2" rows={3} {...register('requirements')} />
      </div>
      <button className="bg-black text-white rounded px-3 py-2" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : 'Create Job'}
      </button>
    </form>
  );
}




