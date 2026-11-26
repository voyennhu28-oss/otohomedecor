import Link from 'next/link';
import { Suspense } from 'react';

import { BrandLogo } from '@/components/brand-logo';
import { CartSheet } from '@/features/cart/components/cart-sheet';
import { HeaderCartButton } from '@/features/cart/components/header-cart-button';
import { HeaderWishlistButton } from '@/features/wishlist/components/header-wishlist-button';

import { HeaderUserMenu } from './header-user-menu';
import { MobileNav } from './mobile-nav';
import { ShopNavLinks, ShopNavList } from './shop-nav-links';

const NAV_CLASS =
  'hidden gap-5 text-sm whitespace-nowrap xl:flex 2xl:gap-7 2xl:text-[15px]';

export function SiteHeader() {
  return (
    <>
      <header className='sticky top-0 z-40 border-b border-foreground/10 bg-surface/95 shadow-header backdrop-blur'>
        <div className='container mx-auto grid h-16 grid-cols-[1fr_auto] items-center gap-6 px-6 md:h-20 xl:grid-cols-[1fr_auto_1fr]'>
          <Suspense fallback={<ShopNavList className={NAV_CLASS} />}>
            <ShopNavLinks className={NAV_CLASS} />
          </Suspense>
          <Link
            href='/'
            aria-label='Trang chủ O THE o'
            className='order-first outline-none focus-visible:ring-2 focus-visible:ring-ring xl:order-0 xl:justify-self-center'
          >
            <BrandLogo
              eager
              sizes='(min-width: 768px) 163px, 112px'
              className='h-11 md:h-16'
            />
          </Link>
          <div className='hidden items-center gap-1 justify-self-end xl:flex'>
            <HeaderWishlistButton />
            <HeaderCartButton />
            <HeaderUserMenu className='ml-2' />
          </div>
          <div className='flex items-center gap-1 justify-self-end xl:hidden'>
            <HeaderWishlistButton />
            <HeaderCartButton />
            <MobileNav />
          </div>
        </div>
      </header>
      <CartSheet />
    </>
  );
}
