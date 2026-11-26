'use client';

import { ToggleOffIcon, ToggleOnIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import Image from 'next/image';
import { useState } from 'react';

import { SectionTitle } from '@/components/section-title';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import type { LampPhotos } from './lamp-photos';

const PHOTO_SIZES = '(min-width: 768px) 45vw, 100vw';
const FADE =
  'object-cover transition-[opacity,filter] duration-500 motion-reduce:transition-none';

export function LampSwitch({ photos }: { photos: LampPhotos }) {
  const [on, setOn] = useState(false);

  return (
    <section
      id='bat-den'
      aria-labelledby='bat-den-title'
      className={cn(
        'scroll-mt-20 transition-colors duration-500 motion-reduce:transition-none',
        on ? 'bg-foreground text-background' : 'bg-background text-foreground',
      )}
    >
      <div className='container mx-auto grid gap-10 px-6 py-14 md:grid-cols-12 md:items-center md:gap-6 md:py-20'>
        <div className='flex flex-col gap-6 md:col-span-5'>
          <SectionTitle
            id='bat-den-title'
            serif='Hai vẻ đẹp'
            caps='một thiết kế'
            stacked
          />
          <p
            aria-live='polite'
            className='max-w-[42ch] text-base leading-relaxed opacity-80'
          >
            {on
              ? 'Khi bật, ánh sáng trắng ấm làm nổi bật các lớp vỏ, mang đến một diện mạo khác cho sản phẩm và bầu không khí ấm cúng cho góc sống.'
              : 'Khi tắt, những đường vân và hình khối tự nhiên của vỏ biển tạo nên một vật phẩm trang trí mang nét đẹp riêng.'}
          </p>
          <Button
            variant='outline'
            size='lg'
            aria-pressed={on}
            onClick={() => setOn((value) => !value)}
            className='mt-4 h-14 w-fit gap-3 rounded-sm border-current bg-transparent px-6 label-caps text-inherit hover:bg-current/10 hover:text-inherit'
          >
            <HugeiconsIcon
              icon={on ? ToggleOnIcon : ToggleOffIcon}
              size={24}
              strokeWidth={1.5}
              aria-hidden
            />
            {on ? 'Tắt đèn' : 'Bật đèn'}
          </Button>
        </div>

        <div className='relative aspect-3/4 overflow-hidden rounded-lg bg-secondary md:col-span-5 md:col-start-8'>
          {photos.off ? (
            <>
              <Image
                src={photos.off}
                alt='Đèn vỏ sò lúc tắt, vân vỏ và màu ngà tự nhiên'
                fill
                sizes={PHOTO_SIZES}
                aria-hidden={on}
                className={cn(FADE, on ? 'opacity-0' : 'opacity-100')}
              />
              <Image
                src={photos.on}
                alt='Đèn vỏ sò lúc bật, ánh sáng ấm xuyên qua từng lớp vỏ'
                fill
                sizes={PHOTO_SIZES}
                aria-hidden={!on}
                className={cn(FADE, on ? 'opacity-100' : 'opacity-0')}
              />
            </>
          ) : (
            <Image
              src={photos.on}
              alt={
                on
                  ? 'Đèn vỏ sò lúc bật, ánh sáng ấm xuyên qua từng lớp vỏ'
                  : 'Đèn vỏ sò ghép từ nhiều lớp vỏ sò và ngọc trai trên đế gỗ'
              }
              fill
              sizes={PHOTO_SIZES}
              className={cn(
                FADE,
                !on && 'brightness-[0.97] contrast-[0.95] saturate-[0.35]',
              )}
            />
          )}
        </div>
      </div>
    </section>
  );
}
