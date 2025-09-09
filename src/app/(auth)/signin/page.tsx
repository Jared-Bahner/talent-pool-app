"use client";
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import { FormEvent, useState } from 'react';

export default function SignInPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await signIn('credentials', { email, password, redirect: true, callbackUrl: '/dashboard' });
    if (res?.error) setError(res.error);
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <form onSubmit={onSubmit} className="w-full max-w-sm space-y-3">
        <h1 className="text-2xl font-bold">Sign in</h1>
        {error ? <p className="text-red-600 text-sm">{error}</p> : null}
        <input
          className="w-full border rounded p-2"
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          className="w-full border rounded p-2"
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button className="w-full bg-black text-white rounded p-2" type="submit">
          Sign in
        </button>
        <p className="text-sm text-gray-600">
          Have an invite?{' '}
          <Link href="/register" className="text-blue-600 underline">
            Register here
          </Link>
        </p>
      </form>
    </main>
  );
}



