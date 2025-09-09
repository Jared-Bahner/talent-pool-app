"use client";
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const profileSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  location: z.string().min(2),
  hourlyRate: z.string().regex(/^\d+(\.\d{1,2})?$/, 'Invalid rate'),
});

type ProfileInput = z.infer<typeof profileSchema>;

export function ProfileForm({ onSubmit }: { onSubmit: (data: ProfileInput) => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileInput>({ resolver: zodResolver(profileSchema) });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-medium">First name</label>
          <input className="w-full border rounded p-2" {...register('firstName')} />
          {errors.firstName ? <p className="text-sm text-red-600">{errors.firstName.message}</p> : null}
        </div>
        <div>
          <label className="block text-sm font-medium">Last name</label>
          <input className="w-full border rounded p-2" {...register('lastName')} />
          {errors.lastName ? <p className="text-sm text-red-600">{errors.lastName.message}</p> : null}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium">Location</label>
        <input className="w-full border rounded p-2" {...register('location')} />
        {errors.location ? <p className="text-sm text-red-600">{errors.location.message}</p> : null}
      </div>
      <div>
        <label className="block text-sm font-medium">Hourly rate (USD)</label>
        <input className="w-full border rounded p-2" {...register('hourlyRate')} />
        {errors.hourlyRate ? <p className="text-sm text-red-600">{errors.hourlyRate.message}</p> : null}
      </div>
      <button className="bg-black text-white rounded px-3 py-2" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : 'Save Profile'}
      </button>
    </form>
  );
}




