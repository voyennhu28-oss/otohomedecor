'use client';

import { HugeiconsIcon } from '@hugeicons/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';

import { ACCOUNT_NAV } from './nav-items';

export function AccountNav() {
  const pathname = usePathname();

  return (
    <nav aria-label='Tài khoản' className='flex flex-col gap-1'>
      {ACCOUNT_NAV.map((item) => {
        const active =
          item.href === '/account'
            ? pathname === '/account'
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
              active
                ? 'bg-secondary font-medium text-foreground'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground',
            )}
          >
            <HugeiconsIcon
              icon={item.icon}
              size={18}
              strokeWidth={1.6}
              className='shrink-0'
            />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
