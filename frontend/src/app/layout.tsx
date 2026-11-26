import type { Metadata } from 'next';
import { Be_Vietnam_Pro, Geist_Mono, Playfair_Display } from 'next/font/google';

import { Providers } from '@/components/providers';
import { cn } from '@/lib/utils';

import './globals.css';

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
});

const beVietnam = Be_Vietnam_Pro({
  variable: '--font-be-vietnam',
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: 'O THE o – Handcrafted Home Décor',
    template: '%s | O THE o',
  },
  description:
    'Khám phá O THE o – thương hiệu Home Décor thủ công từ vỏ sò, vỏ ốc thu hồi. Đèn trang trí kết hợp ánh sáng ấm và hương thơm với ba bộ sưu tập NOOK, MUSE, AURA.',
  applicationName: 'OTHEo',
  openGraph: { siteName: 'OTHEo', locale: 'vi_VN', type: 'website' },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='vi'
      className={cn(
        'h-full font-sans antialiased',
        playfair.variable,
        beVietnam.variable,
        geistMono.variable,
      )}
    >
      <body className='flex min-h-full flex-col'>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
