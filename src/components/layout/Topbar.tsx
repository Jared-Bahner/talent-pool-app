"use client";
import { signOut } from 'next-auth/react';

export function Topbar({ userEmail }: { userEmail?: string | null }) {
  return (
    <header className="border-b p-4 flex items-center justify-between">
      <div />
      <div className="flex items-center gap-3 text-sm text-gray-700">
        {userEmail ? <span className="hidden sm:inline">{userEmail}</span> : null}
        <button
          onClick={() => signOut({ callbackUrl: '/signin' })}
          className="px-3 py-1 border rounded hover:bg-gray-50"
        >
          Sign out
        </button>
      </div>
    </header>
  );
}



