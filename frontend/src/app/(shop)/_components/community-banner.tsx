import { ArrowRight02Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import Image from 'next/image';
import Link from 'next/link';

import { BrandLogo } from '@/components/brand-logo';

export function CommunityBanner() {
  return (
    <section aria-labelledby='dau-chan-rua-title' className='py-14 md:py-20'>
      <div className='container mx-auto px-6'>
        <div className='overflow-hidden rounded-lg bg-tide-paper text-tide'>
          <div className='relative lg:min-h-136'>
            <div className='relative aspect-4/3 sm:aspect-video lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[55%]'>
              <Image
                src='/images/dau-chan-rua-bien.jpg'
                alt='Rùa biển con bò về phía biển lúc hoàng hôn, để lại dấu chân trên cát'
                fill
                sizes='(min-width: 1024px) 55vw, 100vw'
                className='object-cover'
              />
              <div
                aria-hidden
                className='absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-tide-paper to-transparent lg:inset-y-0 lg:right-auto lg:left-0 lg:h-auto lg:w-2/5 lg:bg-linear-to-r'
              />
            </div>

            <div className='relative flex flex-col items-start gap-5 px-6 pt-2 pb-10 sm:px-10 lg:max-w-[52%] lg:py-14 lg:pl-14'>
              <p className='rounded-full border border-tide/50 px-4 py-1.5 text-sm'>
                Dự án cộng đồng
              </p>
              <h2
                id='dau-chan-rua-title'
                className='mt-3 text-6xl leading-[1.2] font-medium tracking-tight uppercase md:text-7xl xl:text-8xl'
              >
                Dấu chân
                <br />
                rùa
              </h2>
              <p className='text-lg md:text-xl'>
                Chung tay bảo tồn rùa biển Côn Đảo
              </p>
              <span aria-hidden className='ml-1 h-px w-16 bg-tide/70' />
              <blockquote className='font-heading text-2xl leading-snug italic md:text-3xl xl:text-4xl'>
                “Mỗi dấu chân nhỏ,
                <br />
                góp một hành trình lớn trở về biển”
              </blockquote>
              <Link
                href='/blog/dau-chan-rua'
                className='group/csr mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:underline'
              >
                Tìm hiểu dự án
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden
                  className='transition-transform group-hover/csr:translate-x-1 motion-reduce:transition-none'
                />
              </Link>
            </div>
          </div>

          <div className='flex flex-col gap-4 border-t border-tide/10 bg-tide-bar px-6 py-5 sm:flex-row sm:items-center sm:gap-6 sm:px-10 lg:px-14'>
            <Image
              src='/images/dau-chan-rua-logo.png'
              alt=''
              width={145}
              height={134}
              className='size-14 shrink-0 object-contain sm:size-16'
            />
            <span
              aria-hidden
              className='hidden h-12 w-px bg-tide/50 sm:block'
            />
            <div className='flex-1'>
              <p className='text-sm font-semibold tracking-wide uppercase sm:text-base'>
                Dự kiến trích 10.000đ / combo đủ điều kiện
              </p>
              <p className='mt-1 text-sm text-tide/80'>
                Một món quà nhỏ, thêm một điều tốt đẹp.
              </p>
            </div>
            <span
              aria-hidden
              className='hidden h-12 w-px bg-tide/50 sm:block'
            />
            <BrandLogo sizes='120px' className='h-10 self-start sm:self-auto' />
          </div>
        </div>
      </div>
    </section>
  );
}
