import Link from 'next/link';

import { BrandLogo } from '@/components/brand-logo';
import { BRAND } from '@/constants/brand';
import { STORE_INFO, telHref, zaloHref } from '@/constants/store';

import { SHOP_NAV } from './nav-items';

const SHOP_LINKS = [
  ...SHOP_NAV,
  { href: '/faq', label: 'Hướng dẫn & FAQ' },
  { href: '/return-policy', label: 'Chính sách đổi trả' },
] as const;

const ACCOUNT_LINKS = [
  { href: '/account', label: 'Tài khoản' },
  { href: '/account/orders', label: 'Đơn hàng' },
  { href: '/account/wishlist', label: 'Yêu thích' },
] as const;

const linkClass =
  'inline-flex min-h-11 items-center text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:underline md:min-h-0';

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

function contactLinks() {
  const { phone, zalo, email, facebook, instagram } = STORE_INFO;
  return [
    phone && { href: telHref(phone), label: `Điện thoại: ${phone}` },
    zalo && { href: zaloHref(zalo), label: `Zalo: ${zalo}`, external: true },
    email && { href: `mailto:${email}`, label: email },
    facebook && { href: facebook, label: 'Facebook', external: true },
    instagram && { href: instagram, label: 'Instagram', external: true },
  ].filter(
    (item): item is { href: string; label: string; external?: boolean } =>
      Boolean(item),
  );
}

export function SiteFooter() {
  const contacts = contactLinks();

  return (
    <footer className='border-t border-foreground/10 bg-surface shadow-footer'>
      <div className='container mx-auto grid gap-10 px-6 py-14 text-sm md:grid-cols-12 md:gap-12'>
        <div className='flex flex-col gap-4 md:col-span-4'>
          <Link
            href='/'
            aria-label='Trang chủ O THE o'
            className='self-start outline-none focus-visible:ring-2 focus-visible:ring-ring'
          >
            <BrandLogo sizes='203px' className='h-20' />
          </Link>
          <p className='max-w-[36ch] leading-relaxed text-muted-foreground'>
            {BRAND.tagline} — {BRAND.bigIdea}.
          </p>
        </div>

        <nav
          aria-labelledby='footer-shop'
          className='flex flex-col gap-1 md:col-span-2 md:gap-3'
        >
          <h2 id='footer-shop' className='mb-2 label-caps text-foreground'>
            Cửa hàng
          </h2>
          {SHOP_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass}>
              {item.label}
            </Link>
          ))}
        </nav>

        <nav
          aria-labelledby='footer-account'
          className='flex flex-col gap-1 md:col-span-2 md:gap-3'
        >
          <h2 id='footer-account' className='mb-2 label-caps text-foreground'>
            Tài khoản
          </h2>
          {ACCOUNT_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className={linkClass}>
              {item.label}
            </Link>
          ))}
        </nav>

        <section
          aria-labelledby='footer-contact'
          className='flex flex-col gap-1 md:col-span-4 md:gap-3'
        >
          <h2 id='footer-contact' className='mb-2 label-caps text-foreground'>
            Liên hệ
          </h2>
          {STORE_INFO.address && (
            <p className='leading-relaxed text-muted-foreground'>
              {STORE_INFO.address}
            </p>
          )}
          {STORE_INFO.hours && (
            <p className='text-muted-foreground'>{STORE_INFO.hours}</p>
          )}
          {contacts.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={linkClass}
              {...(item.external && external)}
            >
              {item.label}
            </a>
          ))}
          <Link href='/contact' className={linkClass}>
            Gửi tin nhắn cho cửa hàng
          </Link>
        </section>
      </div>
      <div className='border-t border-foreground/10'>
        <div className='container mx-auto flex flex-col gap-2 px-6 py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between'>
          <p>© {BRAND.name}</p>
          <p>Thanh toán: khi nhận hàng (COD) · chuyển khoản VietQR</p>
        </div>
      </div>
    </footer>
  );
}
