import { ReactNode } from 'react';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { SidebarNav } from '@/components/layout/SidebarNav';
import { Topbar } from '@/components/layout/Topbar';

export default async function DashboardGroupLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession(authOptions);
  const navItems = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/jobs', label: 'Jobs' },
    { href: '/talent', label: 'Talent' },
    { href: '/profile', label: 'Profile' },
  ];
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-[240px_1fr]">
      <aside className="border-r p-4 space-y-2">
        <div className="text-lg font-semibold">Talent Pool</div>
        <SidebarNav items={navItems} />
      </aside>
      <div className="flex flex-col min-h-screen">
        <Topbar userEmail={session?.user?.email} />
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}


