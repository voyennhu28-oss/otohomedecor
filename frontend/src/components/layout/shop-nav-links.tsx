'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';

import { SHOP_NAV } from './nav-items';

type NavListProps = {
  className?: string;
  pathname?: string;
};

export function ShopNavList({ className, pathname }: NavListProps) {
  return (
    <nav aria-label='Menu chính' className={className}>
      {SHOP_NAV.map((item) => {
        const active =
          pathname !== undefined &&
          (pathname === item.href || pathname.startsWith(`${item.href}/`));
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'inline-flex min-h-11 items-center decoration-1 underline-offset-[6px] transition-transform duration-200 ease-soft outline-none hover:scale-110 hover:underline focus-visible:scale-110 focus-visible:underline motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:focus-visible:scale-100',
              active && 'underline',
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function ShopNavLinks({ className }: { className?: string }) {
  const pathname = usePathname();
  return <ShopNavList className={className} pathname={pathname} />;
}
