import {
  BulbIcon,
  PaintBrush01Icon,
  Wallet01Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import type { Metadata } from 'next';
import Image from 'next/image';
import { Suspense } from 'react';

import { SectionTitle } from '@/components/section-title';
import {
  BRAND,
  CRAFT_STEPS,
  LINE_INTRO,
  LINE_LAYERS,
  MATERIAL_STORY,
  SHELL_MATERIALS,
} from '@/constants/brand';

import { ArrowLink } from './_components/arrow-link';
import { CommunityBanner } from './_components/community-banner';
import { CraftSteps } from './_components/craft-steps';
import { CtaLink } from './_components/cta-link';
import { FindYourSoul, FindYourSoulView } from './_components/find-your-soul';
import {
  FeaturedProducts,
  FeaturedProductsSkeleton,
} from './_components/home-sections';
import { getLampPhotos } from './_components/lamp-photos';
import { LampSwitch } from './_components/lamp-switch';
import { Marquee } from './_components/marquee';

export const metadata: Metadata = {
  title: { absolute: 'O THE o – Đèn trang trí thủ công từ vỏ sò' },
  description:
    'Khám phá O THE o – thương hiệu Home Décor thủ công từ vỏ sò, vỏ ốc thu hồi. Đèn trang trí kết hợp ánh sáng ấm và hương thơm với ba bộ sưu tập NOOK, MUSE, AURA.',
};

const SHELL_PHOTOS = [
  {
    src: '/images/vo-so-diep.png',
    alt: 'Vỏ sò điệp trắng có gân tỏa ra như nan quạt, viền vàng nâu',
    fit: 'object-contain p-[10%]',
  },
  {
    src: '/images/vo-oc.jpg',
    alt: 'Vỏ ốc xoắn vân nâu nằm trên bãi cát giữa bọt sóng',
    fit: 'object-cover',
  },
  {
    src: '/images/vo-xa-cu.png',
    alt: 'Hai vỏ ốc xà cừ xanh ngọc và trắng óng ánh trên khay gỗ',
    fit: 'object-cover',
  },
];

const PROMISES = [
  {
    icon: PaintBrush01Icon,
    title: 'Chế tác thủ công',
    note: 'Từ vỏ sò, vỏ ốc thu hồi.',
  },
  {
    icon: BulbIcon,
    title: 'Ánh sáng & hương thơm',
    note: 'Trắng ấm 2700K, khuếch tán hương thụ động.',
  },
  {
    icon: Wallet01Icon,
    title: 'Thanh toán linh hoạt',
    note: 'Khi nhận hàng hoặc chuyển khoản VietQR.',
  },
];

const rise = (delay: number) => ({ animationDelay: `${delay}ms` });

export default function HomePage() {
  return (
    <>
      <section className='grid lg:grid-cols-[3fr_2fr] lg:items-center'>
        <div className='overflow-hidden'>
          <Image
            src='/images/oto_banner.png'
            alt='Đèn trang trí vỏ sò O THE o đang sáng trên bàn gỗ trong phòng khách'
            width={1280}
            height={720}
            sizes='(min-width: 1024px) 60vw, 100vw'
            loading='eager'
            fetchPriority='high'
            className='aspect-4/3 w-full object-cover motion-safe:animate-settle sm:aspect-video'
          />
        </div>
        <div className='flex flex-col items-start gap-6 px-6 py-10 md:px-12 lg:px-12 lg:py-16 xl:px-20'>
          <p className='label-caps motion-safe:animate-rise' style={rise(100)}>
            {BRAND.name} — {BRAND.tagline}
          </p>
          <h1
            className='text-5xl leading-[1.1] text-balance motion-safe:animate-rise md:text-6xl xl:text-7xl'
            style={rise(220)}
          >
            Một góc ấm,
            <br />
            <span className='italic'>muôn điều gắn kết.</span>
          </h1>
          <p
            className='max-w-[48ch] text-base leading-relaxed text-muted-foreground motion-safe:animate-rise max-lg:order-last'
            style={rise(360)}
          >
            Những thiết kế từ vỏ biển, mang ánh sáng, hương thơm và câu chuyện
            riêng đến không gian sống của bạn.
          </p>
          <div
            className='mt-2 flex flex-col items-start gap-6 motion-safe:animate-rise'
            style={rise(500)}
          >
            <CtaLink href='/collections'>Khám phá bộ sưu tập</CtaLink>
            <ArrowLink href='/about'>Câu chuyện {BRAND.name}</ArrowLink>
          </div>
        </div>
      </section>

      <ul
        aria-label='Điểm nổi bật'
        className='container mx-auto grid gap-x-8 gap-y-5 border-t px-6 py-8 sm:grid-cols-3'
      >
        {PROMISES.map((promise) => (
          <li key={promise.title} className='flex items-start gap-4'>
            <span className='flex size-11 shrink-0 items-center justify-center rounded-sm bg-secondary'>
              <HugeiconsIcon
                icon={promise.icon}
                size={20}
                strokeWidth={1.5}
                aria-hidden
              />
            </span>
            <div className='flex flex-col gap-0.5'>
              <p className='text-sm font-medium'>{promise.title}</p>
              <p className='text-sm text-muted-foreground'>{promise.note}</p>
            </div>
          </li>
        ))}
      </ul>

      <Marquee items={[BRAND.line, `${BRAND.bigIdea}`]} />

      <section
        aria-labelledby='an-my-huong-title'
        className='container mx-auto grid gap-12 px-6 py-14 md:py-20 lg:grid-cols-12 lg:gap-10'
      >
        <div className='flex reveal flex-col items-start gap-6 lg:col-span-5'>
          <p className='label-caps text-muted-foreground'>
            Dòng sản phẩm đầu tiên · {BRAND.lineEnglish}
          </p>
          <h2
            id='an-my-huong-title'
            className='display-caps text-5xl leading-[1.15] md:text-6xl'
          >
            {BRAND.line}
          </h2>
          <p className='font-heading text-2xl leading-snug italic'>
            {LINE_INTRO.slogan}
          </p>
          {LINE_INTRO.body.map((paragraph) => (
            <p
              key={paragraph}
              className='max-w-prose text-base leading-relaxed text-muted-foreground'
            >
              {paragraph}
            </p>
          ))}
        </div>
        <ol className='grid gap-6 sm:grid-cols-3 lg:col-span-6 lg:col-start-7 lg:self-end'>
          {LINE_LAYERS.map((layer, index) => (
            <li
              key={layer.name}
              className='flex reveal flex-col gap-3 border-t pt-6'
              style={{ '--reveal-delay': index * 6 } as React.CSSProperties}
            >
              <span className='display-caps text-4xl'>{layer.name}</span>
              <span className='label-caps text-muted-foreground'>
                {layer.english}
              </span>
              <p className='text-sm leading-relaxed text-muted-foreground'>
                {layer.note}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <Suspense fallback={<FindYourSoulView />}>
        <FindYourSoul />
      </Suspense>

      <LampSwitch photos={getLampPhotos()} />

      <section
        aria-labelledby='noi-bat-title'
        className='container mx-auto grid gap-12 px-6 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.3fr)] lg:items-center lg:gap-16'
      >
        <div className='flex reveal flex-col items-start gap-6'>
          <SectionTitle
            id='noi-bat-title'
            serif='Sản phẩm'
            caps='nổi bật'
            stacked
          />
          <p className='max-w-[40ch] text-base leading-relaxed text-muted-foreground'>
            Những thiết kế được chọn nhiều trong dòng {BRAND.line}.
          </p>
          <ArrowLink href='/products'>Xem tất cả sản phẩm</ArrowLink>
        </div>
        <div
          className='min-w-0 reveal'
          style={{ '--reveal-delay': 10 } as React.CSSProperties}
        >
          <Suspense fallback={<FeaturedProductsSkeleton />}>
            <FeaturedProducts />
          </Suspense>
        </div>
      </section>

      <section
        aria-labelledby='vat-lieu-title'
        className='container mx-auto grid gap-12 px-6 py-14 md:py-20 lg:grid-cols-12 lg:items-center lg:gap-10'
      >
        <div className='flex reveal flex-col items-start gap-5 lg:col-span-5'>
          <SectionTitle
            id='vat-lieu-title'
            serif='Câu chuyện'
            caps='vật liệu'
            stacked
          />
          <p className='font-heading text-2xl leading-snug italic'>
            {MATERIAL_STORY.title}
          </p>
          {MATERIAL_STORY.body.map((paragraph) => (
            <p
              key={paragraph}
              className='text-base leading-relaxed text-muted-foreground'
            >
              {paragraph}
            </p>
          ))}
          <CtaLink href='/about' variant='outline' className='mt-2'>
            Câu chuyện {BRAND.name}
          </CtaLink>
        </div>

        <ul className='grid grid-cols-3 gap-3 sm:gap-6 lg:col-span-6 lg:col-start-7'>
          {SHELL_MATERIALS.map((shell, index) => (
            <li
              key={shell.name}
              className='flex reveal flex-col gap-3'
              style={{ '--reveal-delay': index * 8 } as React.CSSProperties}
            >
              <div className='relative aspect-square overflow-hidden rounded-lg bg-secondary'>
                <Image
                  src={SHELL_PHOTOS[index].src}
                  alt={SHELL_PHOTOS[index].alt}
                  fill
                  sizes='(min-width: 1024px) 16vw, 33vw'
                  className={SHELL_PHOTOS[index].fit}
                />
              </div>
              <h3 className='display-caps text-sm sm:text-base'>
                {shell.name}
              </h3>
              <p className='hidden text-sm leading-relaxed text-muted-foreground sm:block'>
                {shell.note}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby='che-tac-title'
        className='container mx-auto px-6 py-14 md:py-20'
      >
        <div className='grid gap-6 md:grid-cols-12 md:items-end'>
          <SectionTitle
            id='che-tac-title'
            serif='Quy trình'
            caps='chế tác'
            stacked
            className='reveal md:col-span-6'
          />
          <p className='max-w-prose reveal text-base leading-relaxed text-muted-foreground md:col-span-5 md:col-start-8'>
            Mỗi thiết kế đi qua bốn bước, từ chọn lọc vỏ biển tới bật thử trước
            khi đóng gói.
          </p>
        </div>
        <CraftSteps steps={CRAFT_STEPS} />
      </section>

      <CommunityBanner />
    </>
  );
}
