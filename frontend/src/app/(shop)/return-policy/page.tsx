import type { Metadata } from 'next';

import { ArrowLink } from '@/app/(shop)/_components/arrow-link';
import { CtaLink } from '@/app/(shop)/_components/cta-link';
import { SectionTitle } from '@/components/section-title';
import { RETURN_POLICY } from '@/constants/brand';
import { STORE_INFO } from '@/constants/store';

export const metadata: Metadata = {
  title: { absolute: 'Chính sách đổi trả – O THE o' },
  description: RETURN_POLICY.summary,
};

export default function ReturnPolicyPage() {
  const facts = [
    { term: 'Áp dụng', value: RETURN_POLICY.scope },
    {
      term: 'Thời hạn',
      value: `${RETURN_POLICY.windowDays} ngày kể từ khi nhận hàng.`,
    },
    { term: 'Cần gửi', value: RETURN_POLICY.evidence },
    { term: 'Kênh báo', value: 'Fanpage Facebook của O THE o.' },
  ];

  return (
    <div className='container mx-auto px-6 py-16 md:py-24'>
      <header className='grid gap-6 md:grid-cols-12 md:items-end'>
        <SectionTitle
          as='h1'
          serif='Chính sách'
          caps='đổi trả'
          stacked
          className='md:col-span-7'
        />
        <p className='max-w-prose text-base leading-relaxed text-muted-foreground md:col-span-5'>
          {RETURN_POLICY.summary}
        </p>
      </header>

      <div className='mt-14 grid gap-12 md:mt-20 lg:grid-cols-12 lg:gap-16'>
        <section
          aria-labelledby='dieu-kien-title'
          className='flex flex-col gap-6 lg:col-span-5'
        >
          <h2 id='dieu-kien-title' className='text-3xl'>
            Điều kiện
          </h2>
          <dl className='flex flex-col'>
            {facts.map((fact) => (
              <div
                key={fact.term}
                className='grid grid-cols-[7rem_1fr] gap-4 border-b py-4 text-sm first:border-t'
              >
                <dt className='text-muted-foreground'>{fact.term}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className='flex flex-col gap-3'>
            <h3 className='label-caps'>Bạn được chọn</h3>
            <ul className='flex flex-col gap-2 text-sm'>
              {RETURN_POLICY.options.map((option) => (
                <li key={option} className='flex gap-3'>
                  <span aria-hidden className='text-muted-foreground'>
                    —
                  </span>
                  {option}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          aria-labelledby='cac-buoc-title'
          className='flex flex-col gap-6 lg:col-span-6 lg:col-start-7'
        >
          <h2 id='cac-buoc-title' className='text-3xl'>
            Các bước đổi trả
          </h2>
          <ol className='flex flex-col'>
            {RETURN_POLICY.steps.map((step, index) => (
              <li
                key={step.title}
                className='grid grid-cols-[3rem_1fr] gap-4 border-b py-5 first:border-t'
              >
                <span
                  aria-hidden
                  className='font-heading text-3xl leading-none italic'
                >
                  {index + 1}
                </span>
                <div className='flex flex-col gap-1.5'>
                  <h3 className='text-lg'>{step.title}</h3>
                  <p className='text-sm leading-relaxed text-muted-foreground'>
                    {step.note}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          <div className='mt-2 flex flex-col items-start gap-4'>
            {STORE_INFO.facebook ? (
              <CtaLink
                href={STORE_INFO.facebook}
                target='_blank'
                rel='noopener noreferrer'
              >
                Nhắn fanpage Facebook
              </CtaLink>
            ) : (
              <CtaLink href='/contact' variant='outline'>
                Liên hệ cửa hàng
              </CtaLink>
            )}
            <ArrowLink href='/faq'>Hướng dẫn sử dụng & bảo quản</ArrowLink>
          </div>
        </section>
      </div>
    </div>
  );
}
