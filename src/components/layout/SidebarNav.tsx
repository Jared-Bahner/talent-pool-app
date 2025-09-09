"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type NavItem = { href: string; label: string };

export function SidebarNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-1">
      {items.map(item => {
        const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? 'page' : undefined}
            className={`px-2 py-1 rounded ${isActive ? 'bg-gray-200 font-medium' : 'hover:bg-gray-100'}`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}


