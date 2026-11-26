import Link from 'next/link';
import { Suspense } from 'react';

import { BrandLogo } from '@/components/brand-logo';
import { CartSheet } from '@/features/cart/components/cart-sheet';
import { HeaderCartButton } from '@/features/cart/components/header-cart-button';
import { HeaderWishlistButton } from '@/features/wishlist/components/header-wishlist-button';

import { HeaderUserMenu } from './header-user-menu';
import { MobileNav } from './mobile-nav';
import { ShopNavLinks, ShopNavList } from './shop-nav-links';

const NAV_CLASS = 'hidden gap-6 text-[15px] whitespace-nowrap lg:flex xl:gap-8';

export function SiteHeader() {
  return (
    <>
      <header className='sticky top-0 z-40 border-b bg-background/95 backdrop-blur'>
        <div className='container mx-auto grid h-16 grid-cols-[1fr_auto] items-center gap-6 px-6 md:h-20 lg:grid-cols-3'>
          <Suspense fallback={<ShopNavList className={NAV_CLASS} />}>
            <ShopNavLinks className={NAV_CLASS} />
          </Suspense>
          <Link
            href='/'
            aria-label='Trang chủ O The o'
            className='order-first outline-none focus-visible:ring-2 focus-visible:ring-ring lg:order-0 lg:justify-self-center'
          >
            <BrandLogo
              eager
              sizes='(min-width: 768px) 163px, 112px'
              className='h-11 md:h-16'
            />
          </Link>
          <div className='hidden items-center gap-1 justify-self-end lg:flex'>
            <HeaderWishlistButton />
            <HeaderCartButton />
            <HeaderUserMenu className='ml-2' />
          </div>
          <div className='flex items-center gap-1 justify-self-end lg:hidden'>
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
