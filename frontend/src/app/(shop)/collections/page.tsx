import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';

import { CtaLink } from '@/app/(shop)/_components/cta-link';
import { ImagePlaceholder } from '@/components/image-placeholder';
import { RemoteImage } from '@/components/remote-image';
import { SectionTitle } from '@/components/section-title';
import {
  BRAND,
  COLLECTION_STORIES,
  findCollectionStory,
  type CollectionStory,
} from '@/constants/brand';
import { getVisibleCollections } from '@/features/catalog/queries';
import type { PublicCollection } from '@/features/collections/types';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Bộ sưu tập NOOK, MUSE, AURA',
  description:
    'Ba bộ sưu tập của dòng AN – MỸ – HƯƠNG: NOOK bình yên, MUSE mộng mơ, AURA bản lĩnh. Đèn trang trí thủ công từ vỏ sò, vỏ ốc thu hồi.',
};

export default function CollectionsPage() {
  return (
    <div className='container mx-auto px-6 py-16 md:py-24'>
      <header className='grid gap-6 md:grid-cols-12 md:items-end'>
        <div className='flex flex-col gap-5 md:col-span-7'>
          <p className='label-caps text-muted-foreground'>{BRAND.line}</p>
          <SectionTitle as='h1' serif='Bộ sưu tập' caps='của O THE o' stacked />
        </div>
        <p className='max-w-prose text-base leading-relaxed text-muted-foreground md:col-span-5'>
          Bình yên cùng NOOK, mộng mơ cùng MUSE hay tự tin khác biệt cùng AURA.
          Mỗi bộ sưu tập mang một tinh thần riêng để bạn tìm thấy thiết kế đồng
          điệu với mình.
        </p>
      </header>

      <Suspense fallback={<CollectionList linked={{}} others={[]} />}>
        <CollectionData />
      </Suspense>
    </div>
  );
}

async function CollectionData() {
  const collections = await getVisibleCollections();
  const linked: Record<string, PublicCollection> = {};
  const others: PublicCollection[] = [];
  for (const collection of collections) {
    const story = findCollectionStory(collection.slug, collection.name);
    if (story && !linked[story.slug]) linked[story.slug] = collection;
    else others.push(collection);
  }
  return <CollectionList linked={linked} others={others} />;
}

function CollectionList({
  linked,
  others,
}: {
  linked: Record<string, PublicCollection>;
  others: PublicCollection[];
}) {
  return (
    <>
      <div className='mt-16 flex flex-col gap-20 md:mt-24 md:gap-28'>
        {COLLECTION_STORIES.map((story, index) => (
          <StoryBlock
            key={story.slug}
            story={story}
            index={index}
            collection={linked[story.slug]}
          />
        ))}
      </div>

      {others.length > 0 && (
        <section
          aria-labelledby='other-collections-title'
          className='mt-24 border-t pt-12'
        >
          <h2 id='other-collections-title' className='label-caps'>
            Bộ sưu tập khác
          </h2>
          <ul className='mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3'>
            {others.map((collection) => (
              <li key={collection.id}>
                <Link
                  href={`/products?collection=${collection.slug}`}
                  className='group flex flex-col gap-4 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4'
                >
                  <div className='relative aspect-video overflow-hidden rounded-lg bg-secondary'>
                    {collection.image ? (
                      <RemoteImage
                        src={collection.image.url}
                        alt={
                          collection.image.alt ??
                          `Bộ sưu tập ${collection.name}`
                        }
                        sizes='(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw'
                        className='object-cover'
                      />
                    ) : (
                      <ImagePlaceholder
                        label={`Ảnh bìa bộ sưu tập ${collection.name}`}
                        tone='mid'
                        className='absolute inset-0 h-full'
                      />
                    )}
                  </div>
                  <h3 className='text-2xl underline-offset-4 group-hover:underline'>
                    {collection.name}
                  </h3>
                  {collection.description && (
                    <p className='line-clamp-2 text-sm text-muted-foreground'>
                      {collection.description}
                    </p>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

function StoryBlock({
  story,
  index,
  collection,
}: {
  story: CollectionStory;
  index: number;
  collection?: PublicCollection;
}) {
  const facts = [
    { term: 'Tinh thần', value: story.spirit },
    { term: 'Thiết kế', value: story.design },
    { term: 'Dành cho', value: story.forWhom },
    { term: 'Vị trí phù hợp', value: story.spaces },
  ];
  return (
    <section
      id={story.slug}
      aria-labelledby={`${story.slug}-title`}
      className='grid scroll-mt-28 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14'
    >
      <div
        className={cn(
          'relative aspect-4/3 reveal overflow-hidden rounded-lg bg-secondary lg:col-span-7',
          index % 2 === 1 && 'lg:order-last lg:col-start-6',
        )}
      >
        {collection?.image ? (
          <RemoteImage
            src={collection.image.url}
            alt={collection.image.alt ?? `Bộ sưu tập ${story.name}`}
            sizes='(min-width: 1024px) 55vw, 100vw'
            className='object-cover'
          />
        ) : (
          <ImagePlaceholder
            label={`Ảnh bộ sưu tập ${story.name}`}
            tone='deep'
            className='absolute inset-0 h-full'
          />
        )}
      </div>
      <div
        className={cn(
          'flex reveal flex-col items-start gap-5 lg:col-span-5',
          index % 2 === 0 && 'lg:col-start-8',
        )}
      >
        <p className='label-caps text-muted-foreground'>
          Collection 0{index + 1}
        </p>
        <h2
          id={`${story.slug}-title`}
          className='display-caps text-6xl leading-none md:text-7xl'
        >
          {story.name}
        </h2>
        <p className='font-heading text-xl italic md:text-2xl'>{story.soul}</p>
        <p className='max-w-prose text-base leading-relaxed text-muted-foreground'>
          {story.name} – {story.copy}
        </p>
        <dl className='mt-2 flex w-full flex-col'>
          {facts.map((fact) => (
            <div
              key={fact.term}
              className='grid grid-cols-[8rem_1fr] gap-4 border-b py-3 text-sm first:border-t'
            >
              <dt className='text-muted-foreground'>{fact.term}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        <CtaLink
          href={`/products?collection=${collection?.slug ?? story.slug}`}
          className='mt-4'
        >
          Khám phá {story.name}
        </CtaLink>
      </div>
    </section>
  );
}
