"use client";
import { JobForm } from '@/components/forms/JobForm';
import { useState } from 'react';

export default function ClientJobCreator() {
  const [message, setMessage] = useState<string | null>(null);
  async function onSubmit(data: { title: string; clientName: string; description: string; requirements?: string }) {
    setMessage(null);
    try {
      const res = await fetch('/api/jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error ? JSON.stringify(json.error) : 'Failed to create job');
      setMessage('Job created');
      // Optionally refresh page
      window.location.reload();
    } catch (e: any) {
      setMessage(e.message ?? 'Failed to create job');
    }
  }
  return (
    <div className="space-y-2">
      {message ? <p className="text-sm">{message}</p> : null}
      <JobForm onSubmit={onSubmit} />
    </div>
  );
}


