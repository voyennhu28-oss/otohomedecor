import { ArrowRight02Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import Link from 'next/link';

import { ArrowLink } from '@/app/(shop)/_components/arrow-link';
import { ImagePlaceholder } from '@/components/image-placeholder';
import { RemoteImage } from '@/components/remote-image';
import { SectionTitle } from '@/components/section-title';
import { COLLECTION_STORIES, findCollectionStory } from '@/constants/brand';
import { getVisibleCollections } from '@/features/catalog/queries';
import type { PublicCollection } from '@/features/collections/types';

type Linked = Record<string, PublicCollection>;

export async function FindYourSoul() {
  const collections = await getVisibleCollections();
  const linked: Linked = {};
  for (const collection of collections) {
    const story = findCollectionStory(collection.slug, collection.name);
    if (story && !linked[story.slug]) linked[story.slug] = collection;
  }
  return <FindYourSoulView linked={linked} />;
}

export function FindYourSoulView({ linked = {} }: { linked?: Linked }) {
  return (
    <section
      aria-labelledby='find-your-soul-title'
      className='container mx-auto px-6 py-14 md:py-20'
    >
      <div className='grid gap-6 md:grid-cols-12 md:items-end'>
        <SectionTitle
          id='find-your-soul-title'
          serif='Bạn tìm thấy mình'
          caps='trong thiết kế nào?'
          stacked
          className='reveal md:col-span-7'
        />
        <div className='flex reveal flex-col items-start gap-4 md:col-span-5'>
          <p className='max-w-prose text-base leading-relaxed text-muted-foreground'>
            Mỗi người đều có một cách riêng để cảm nhận vẻ đẹp và tạo dựng không
            gian sống. Bình yên cùng NOOK, mộng mơ cùng MUSE hay tự tin khác
            biệt cùng AURA – hãy tìm một thiết kế đồng điệu với tâm hồn của bạn.
          </p>
          <ArrowLink href='/collections'>Khám phá bộ sưu tập</ArrowLink>
        </div>
      </div>

      <ul className='mt-12 grid gap-x-6 gap-y-12 md:mt-16 md:grid-cols-3'>
        {COLLECTION_STORIES.map((story, index) => {
          const collection = linked[story.slug];
          const href = `/products?collection=${collection?.slug ?? story.slug}`;
          return (
            <li
              key={story.slug}
              className='reveal'
              style={{ '--reveal-delay': index * 8 } as React.CSSProperties}
            >
              <Link
                href={href}
                className='group flex h-full flex-col gap-5 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4'
              >
                <div className='relative aspect-4/3 overflow-hidden rounded-lg bg-secondary'>
                  {collection?.image ? (
                    <RemoteImage
                      src={collection.image.url}
                      alt={collection.image.alt ?? `Bộ sưu tập ${story.name}`}
                      sizes='(min-width: 768px) 31vw, 100vw'
                      className='object-cover transition-transform duration-1200 ease-soft group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100'
                    />
                  ) : (
                    <ImagePlaceholder
                      label={`Ảnh bộ sưu tập ${story.name}`}
                      tone='deep'
                      className='absolute inset-0 h-full'
                    />
                  )}
                </div>
                <div className='flex flex-1 flex-col gap-3'>
                  <p className='label-caps text-muted-foreground'>
                    Collection 0{index + 1}
                  </p>
                  <h3 className='display-caps text-4xl'>{story.name}</h3>
                  <p className='font-heading text-lg italic'>{story.soul}</p>
                  <p className='text-sm leading-relaxed text-muted-foreground'>
                    {story.copy}
                  </p>
                  <span className='mt-auto inline-flex min-h-11 items-center gap-2 pt-2 text-sm font-medium underline-offset-4 group-hover:underline'>
                    Khám phá {story.name}
                    <HugeiconsIcon
                      icon={ArrowRight02Icon}
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden
                      className='transition-transform group-hover:translate-x-1 motion-reduce:transition-none'
                    />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
