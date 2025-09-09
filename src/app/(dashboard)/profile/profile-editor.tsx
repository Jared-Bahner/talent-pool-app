"use client";
import { ProfileForm } from '@/components/forms/ProfileForm';
import { uploadFile } from '@/lib/uploads';
import { useState } from 'react';

type Profile = {
  userId: string;
  firstName: string | null;
  lastName: string | null;
  location: string | null;
  hourlyRate: any | null;
  photoUrl: string | null;
  resumeUrl: string | null;
};

export default function ClientProfileEditor({ initialProfile }: { initialProfile: Profile | null }) {
  const [photo, setPhoto] = useState<File | null>(null);
  const [resume, setResume] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [skills, setSkills] = useState<string>('');

  async function onSubmit(data: { firstName: string; lastName: string; location: string; hourlyRate: string }) {
    setSaving(true);
    setMessage(null);
    try {
      let photoUrl = initialProfile?.photoUrl ?? null;
      let resumeUrl = initialProfile?.resumeUrl ?? null;
      if (photo) {
        const uploaded = await uploadFile(photo);
        photoUrl = uploaded.url;
      }
      if (resume) {
        const uploaded = await uploadFile(resume);
        resumeUrl = uploaded.url;
      }
      const res = await fetch('/api/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: data.firstName,
          lastName: data.lastName,
          location: data.location,
          hourlyRate: data.hourlyRate,
          photoUrl,
          resumeUrl,
          skills: skills
            .split(',')
            .map(s => s.trim())
            .filter(Boolean),
        }),
      });
      if (!res.ok) throw new Error('Failed to save profile');
      setMessage('Profile saved');
    } catch (e: any) {
      setMessage(e.message ?? 'Failed to save profile');
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      {message ? <p className="text-sm">{message}</p> : null}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <ProfileForm onSubmit={onSubmit} />
          <div>
            <label className="block text-sm font-medium">Skills (comma-separated)</label>
            <input
              className="w-full border rounded p-2"
              placeholder="e.g. React, TypeScript, Node.js"
              value={skills}
              onChange={e => setSkills(e.target.value)}
            />
          </div>
        </div>
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium">Profile photo</label>
            <input type="file" accept="image/*" onChange={e => setPhoto(e.target.files?.[0] ?? null)} />
          </div>
          <div>
            <label className="block text-sm font-medium">Resume</label>
            <input type="file" accept="application/pdf,.doc,.docx" onChange={e => setResume(e.target.files?.[0] ?? null)} />
          </div>
          <button className="bg-black text-white rounded px-3 py-2" disabled={saving} onClick={() => {}}>
            {saving ? 'Saving...' : 'Save Files'}
          </button>
        </div>
      </div>
    </div>
  );
}


