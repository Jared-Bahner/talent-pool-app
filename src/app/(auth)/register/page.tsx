"use client";
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';

type InvitationInfo = { email: string; role: string; token: string; expiresAt: string };

export default function RegisterPage() {
  const params = useSearchParams();
  const router = useRouter();
  const token = useMemo(() => params.get('token') ?? '', [params]);
  const [invite, setInvite] = useState<InvitationInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');

  useEffect(() => {
    if (!token) return;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/invitations?token=${encodeURIComponent(token)}`);
        const data = await res.json();
        if (!res.ok || !data.valid) throw new Error('Invalid or expired invitation');
        setInvite(data.invitation);
      } catch (e: any) {
        setError(e.message ?? 'Failed to validate invitation');
      } finally {
        setLoading(false);
      }
    })();
  }, [token]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!invite) return;
    if (password !== confirm) {
      setError('Passwords do not match');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: invite.token, name, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? 'Registration failed');
      const signInRes = await signIn('credentials', {
        email: invite.email,
        password,
        redirect: false,
      });
      if (signInRes?.error) throw new Error(signInRes.error);
      router.push('/dashboard');
    } catch (e: any) {
      setError(e.message ?? 'Registration failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-3">
        <h1 className="text-2xl font-bold">Create your account</h1>
        {error ? <p className="text-red-600 text-sm">{error}</p> : null}
        {invite ? (
          <p className="text-sm text-gray-600">Registering <b>{invite.email}</b> as <b>{invite.role}</b></p>
        ) : (
          <p className="text-sm text-gray-600">Provide an invitation token in the URL.</p>
        )}
        <input
          className="w-full border rounded p-2"
          type="text"
          placeholder="Full name (optional)"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          className="w-full border rounded p-2"
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
          minLength={8}
        />
        <input
          className="w-full border rounded p-2"
          type="password"
          placeholder="Confirm password"
          value={confirm}
          onChange={e => setConfirm(e.target.value)}
          required
          minLength={8}
        />
        <button className="w-full bg-black text-white rounded p-2" type="submit" disabled={loading || !invite}>
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>
    </main>
  );
}


