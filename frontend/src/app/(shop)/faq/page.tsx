import { Add01Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import type { Metadata } from 'next';

import { ArrowLink } from '@/app/(shop)/_components/arrow-link';
import { CtaLink } from '@/app/(shop)/_components/cta-link';
import { SectionTitle } from '@/components/section-title';
import {
  AROMA_GUIDE,
  CARE_TIPS,
  FAQS,
  LIGHTING_NOTE,
  PACKAGE_CONTENTS,
  PACKAGING_NOTE,
  USAGE_STEPS,
} from '@/constants/brand';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: { absolute: 'Hướng dẫn sử dụng & câu hỏi thường gặp – O THE o' },
  description:
    'Cách sử dụng đèn, nhỏ tinh dầu lên đá khuếch tán, vệ sinh và bảo quản đèn vỏ sò O THE o, cùng những câu hỏi thường gặp.',
};

const GUIDES = [
  { id: 'su-dung', title: 'Sử dụng đèn', items: USAGE_STEPS, ordered: true },
  { id: 'bao-quan', title: 'Vệ sinh & bảo quản', items: CARE_TIPS },
  { id: 'trong-hop', title: 'Trong hộp có gì', items: PACKAGE_CONTENTS },
] as const;

export default function FaqPage() {
  return (
    <div className='container mx-auto px-6 py-16 md:py-24'>
      <header className='grid gap-6 md:grid-cols-12 md:items-end'>
        <SectionTitle
          as='h1'
          serif='Hướng dẫn'
          caps='& câu hỏi thường gặp'
          stacked
          className='md:col-span-7'
        />
        <p className='max-w-prose text-base leading-relaxed text-muted-foreground md:col-span-5'>
          Những điều cần biết để chiếc đèn luôn đẹp như ngày đầu: cách sử dụng,
          tận hưởng hương thơm và chăm sóc lớp vỏ biển.
        </p>
      </header>

      <div className='mt-14 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-8'>
        {GUIDES.map((guide) => {
          const List = 'ordered' in guide ? 'ol' : 'ul';
          return (
            <section
              key={guide.id}
              id={guide.id}
              aria-labelledby={`${guide.id}-title`}
              className='flex scroll-mt-28 flex-col gap-5 border-t pt-6'
            >
              <h2 id={`${guide.id}-title`} className='text-2xl'>
                {guide.title}
              </h2>
              <List
                className={cn(
                  'flex flex-col gap-3 pl-5 text-sm leading-relaxed text-muted-foreground',
                  List === 'ol' ? 'list-decimal' : 'list-disc',
                )}
              >
                {guide.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </List>
            </section>
          );
        })}
      </div>

      <p className='mt-10 max-w-prose text-sm text-muted-foreground'>
        {LIGHTING_NOTE}
      </p>

      <section
        id='huong-thom'
        aria-labelledby='huong-thom-title'
        className='mt-16 grid scroll-mt-28 gap-8 rounded-lg bg-secondary/40 p-6 md:mt-24 md:p-10 lg:grid-cols-12'
      >
        <h2
          id='huong-thom-title'
          className='text-3xl leading-tight md:text-4xl lg:col-span-5'
        >
          {AROMA_GUIDE.title}
        </h2>
        <div className='flex flex-col gap-4 text-base leading-relaxed text-muted-foreground lg:col-span-6 lg:col-start-7'>
          {AROMA_GUIDE.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className='border-l-2 border-foreground/30 pl-4 text-sm text-foreground'>
            {AROMA_GUIDE.caution}
          </p>
        </div>
      </section>

      <section
        id='dong-goi'
        aria-labelledby='dong-goi-title'
        className='mt-16 grid scroll-mt-28 gap-6 md:mt-24 lg:grid-cols-12'
      >
        <h2 id='dong-goi-title' className='text-3xl lg:col-span-5'>
          Đóng gói
        </h2>
        <div className='flex flex-col items-start gap-4 lg:col-span-6 lg:col-start-7'>
          <p className='max-w-prose text-base leading-relaxed text-muted-foreground'>
            {PACKAGING_NOTE}
          </p>
          <ArrowLink href='/return-policy'>
            Vỡ khi vận chuyển? Xem chính sách đổi trả
          </ArrowLink>
        </div>
      </section>

      <section
        id='cau-hoi'
        aria-labelledby='cau-hoi-title'
        className='mt-16 grid scroll-mt-28 gap-10 border-t pt-14 md:mt-24 lg:grid-cols-12'
      >
        <div className='flex flex-col items-start gap-6 lg:col-span-4'>
          <SectionTitle
            id='cau-hoi-title'
            serif='Câu hỏi'
            caps='thường gặp'
            stacked
          />
          <p className='max-w-prose text-sm leading-relaxed text-muted-foreground'>
            Chưa thấy câu trả lời bạn cần? Nhắn cho O THE o để được tư vấn.
          </p>
          <CtaLink href='/contact' variant='outline'>
            Liên hệ tư vấn
          </CtaLink>
        </div>
        <div className='flex flex-col lg:col-span-7 lg:col-start-6'>
          {FAQS.map((faq) => (
            <details
              key={faq.question}
              className='group border-b first:border-t [&_summary::-webkit-details-marker]:hidden'
            >
              <summary className='flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-base font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2'>
                {faq.question}
                <HugeiconsIcon
                  icon={Add01Icon}
                  size={18}
                  strokeWidth={1.5}
                  aria-hidden
                  className='shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none'
                />
              </summary>
              <p className='max-w-prose pb-5 text-sm leading-relaxed text-muted-foreground'>
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
