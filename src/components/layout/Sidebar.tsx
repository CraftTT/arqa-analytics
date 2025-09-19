'use client';

import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'dashboard' },
  { href: '/customers', label: 'customers' },
  { href: '/settings', label: 'settings' },
];

export function Sidebar() {
  const { t } = useTranslation();
  const pathname = usePathname();

  return (
    <div className="w-64 h-screen border-r border-border bg-card p-4">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">ARQA Mini Analytics</h1>
      </div>
      <nav className="space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center px-4 py-2 text-sm font-medium rounded-md',
              pathname === item.href
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
            )}
          >
            {t(item.label)}
          </Link>
        ))}
      </nav>
    </div>
  );
}