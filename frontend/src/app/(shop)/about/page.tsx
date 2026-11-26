import type { Metadata } from 'next';
import Image from 'next/image';

import { CommunityBanner } from '@/app/(shop)/_components/community-banner';
import { CraftSteps } from '@/app/(shop)/_components/craft-steps';
import { CtaLink } from '@/app/(shop)/_components/cta-link';
import { ImagePlaceholder } from '@/components/image-placeholder';
import { SectionTitle } from '@/components/section-title';
import {
  BRAND,
  CORE_VALUES,
  CRAFT_STEPS,
  CRAFT_VALUES,
  PHILOSOPHY,
  TRANSPARENCY,
} from '@/constants/brand';

export const metadata: Metadata = {
  title: { absolute: 'Câu chuyện O THE o – Handcrafted Home Décor' },
  description: BRAND.intro[0],
};

export default function AboutPage() {
  return (
    <>
      <section className='container mx-auto px-6 pt-16 md:pt-24'>
        <div className='grid gap-6 md:grid-cols-12 md:items-end'>
          <div className='flex flex-col gap-6 md:col-span-7'>
            <p className='label-caps'>
              {BRAND.name} — {BRAND.tagline}
            </p>
            <h1 className='text-5xl leading-[1.1] text-balance md:text-6xl'>
              {BRAND.bigIdea}
            </h1>
          </div>
          <p className='max-w-prose text-base leading-relaxed text-muted-foreground md:col-span-4 md:col-start-9'>
            {BRAND.intro[0]}
          </p>
        </div>
      </section>

      <div className='container mx-auto mt-14 px-6 md:mt-20'>
        <Image
          src='/images/oto_banner.png'
          alt='Đèn trang trí vỏ sò O THE o đang sáng trên bàn gỗ trong phòng khách'
          width={1280}
          height={720}
          sizes='(min-width: 1536px) 1488px, (min-width: 1280px) 1232px, 100vw'
          loading='eager'
          fetchPriority='high'
          className='aspect-video w-full rounded-lg object-cover md:aspect-21/9'
        />
      </div>

      <section
        aria-labelledby='about-story-title'
        className='container mx-auto grid gap-10 px-6 py-14 md:py-20 lg:grid-cols-12'
      >
        <SectionTitle
          id='about-story-title'
          serif='Câu chuyện'
          caps='thương hiệu'
          stacked
          className='reveal lg:col-span-5'
        />
        <div className='flex reveal flex-col gap-5 text-base leading-relaxed text-muted-foreground lg:col-span-6 lg:col-start-7'>
          {BRAND.intro.slice(1).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section
        aria-labelledby='about-philosophy-title'
        className='bg-secondary/30 py-14 md:py-20'
      >
        <div className='container mx-auto grid gap-10 px-6 lg:grid-cols-12'>
          <div className='flex reveal flex-col gap-4 lg:col-span-5'>
            <p className='label-caps text-muted-foreground'>Our Philosophy</p>
            <h2
              id='about-philosophy-title'
              className='display-caps text-4xl md:text-5xl'
            >
              {PHILOSOPHY.title}
            </h2>
          </div>
          <div className='flex reveal flex-col gap-5 text-base leading-relaxed text-muted-foreground lg:col-span-6 lg:col-start-7'>
            {PHILOSOPHY.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label='Tầm nhìn và sứ mệnh'
        className='container mx-auto grid gap-10 px-6 py-14 md:grid-cols-2 md:py-20'
      >
        {[
          { label: 'Tầm nhìn', text: BRAND.vision },
          { label: 'Sứ mệnh', text: BRAND.mission },
        ].map((item) => (
          <div
            key={item.label}
            className='flex reveal flex-col gap-4 border-t pt-6'
          >
            <h2 className='label-caps'>{item.label}</h2>
            <p className='font-heading text-2xl leading-snug md:text-3xl'>
              {item.text}
            </p>
          </div>
        ))}
      </section>

      <section
        aria-labelledby='about-values-title'
        className='container mx-auto px-6 py-14 md:py-20'
      >
        <SectionTitle
          id='about-values-title'
          serif='Giá trị'
          caps='cốt lõi'
          className='reveal'
        />
        <ul className='mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-8'>
          {CORE_VALUES.map((value, index) => (
            <li
              key={value.name}
              className='flex reveal flex-col gap-3 border-t pt-6'
              style={{ '--reveal-delay': index * 8 } as React.CSSProperties}
            >
              <h3 className='text-3xl'>{value.name}</h3>
              <p className='font-heading text-lg italic'>{value.subtitle}</p>
              <p className='max-w-[42ch] text-sm leading-relaxed text-muted-foreground'>
                {value.note}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby='about-craft-values-title'
        className='bg-secondary/30 py-14 md:py-20'
      >
        <div className='container mx-auto px-6'>
          <SectionTitle
            id='about-craft-values-title'
            serif='Điều'
            caps='chúng tôi giữ'
            className='reveal'
          />
          <ul className='mt-12 grid gap-12 md:mt-16 md:grid-cols-3 md:gap-8'>
            {CRAFT_VALUES.map((value, index) => (
              <li
                key={value.title}
                className='flex reveal flex-col gap-5'
                style={{ '--reveal-delay': index * 8 } as React.CSSProperties}
              >
                <ImagePlaceholder
                  label={value.photo}
                  tone='deep'
                  className='aspect-4/5 rounded-lg'
                />
                <h3 className='display-caps text-xl'>{value.title}</h3>
                <p className='max-w-[40ch] text-sm leading-relaxed text-muted-foreground'>
                  {value.note}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby='about-making-title'
        className='container mx-auto px-6 py-14 md:py-20'
      >
        <SectionTitle
          id='about-making-title'
          serif='Quy trình'
          caps='chế tác'
          stacked
          className='reveal'
        />
        <CraftSteps steps={CRAFT_STEPS} />
      </section>

      <section
        aria-labelledby='about-transparency-title'
        className='container mx-auto grid gap-10 border-t px-6 py-14 md:py-20 lg:grid-cols-12'
      >
        <div className='flex reveal flex-col gap-4 lg:col-span-5'>
          <p className='label-caps text-muted-foreground'>
            Material Transparency
          </p>
          <h2
            id='about-transparency-title'
            className='text-4xl leading-tight md:text-5xl'
          >
            {TRANSPARENCY.title}
          </h2>
        </div>
        <div className='flex reveal flex-col items-start gap-5 text-base leading-relaxed text-muted-foreground lg:col-span-6 lg:col-start-7'>
          {TRANSPARENCY.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <CtaLink href='/collections' className='mt-4'>
            Khám phá bộ sưu tập
          </CtaLink>
        </div>
      </section>

      <CommunityBanner />
    </>
  );
}
