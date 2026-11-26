import { ArrowLeft02Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { ArrowLink } from '@/app/(shop)/_components/arrow-link';
import { CtaLink } from '@/app/(shop)/_components/cta-link';
import { Skeleton } from '@/components/ui/skeleton';
import {
  PostCard,
  PostCover,
  PostMeta,
} from '@/features/blog/components/post-card';
import {
  getAllPosts,
  getPost,
  getRelatedPosts,
  type PostBlock,
} from '@/features/blog/posts';

type BlogPostPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: 'Bài viết' };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      images: post.cover.src
        ? [{ url: post.cover.src, alt: post.cover.alt }]
        : [],
    },
  };
}

function Block({ block }: { block: PostBlock }) {
  switch (block.type) {
    case 'h2':
      return <h2 className='mt-6 text-3xl md:text-4xl'>{block.text}</h2>;
    case 'ul':
      return (
        <ul className='flex flex-col gap-3 pl-1'>
          {block.items.map((item) => (
            <li key={item} className='flex gap-3'>
              <span
                aria-hidden
                className='mt-2.5 size-1.5 shrink-0 rounded-full bg-foreground/50'
              />
              {item}
            </li>
          ))}
        </ul>
      );
    case 'quote':
      return (
        <blockquote className='my-4 border-l-2 border-foreground py-1 pl-6 font-heading text-2xl leading-snug italic md:text-3xl'>
          {block.text}
        </blockquote>
      );
    default:
      return <p>{block.text}</p>;
  }
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  return (
    <article className='container mx-auto px-6 py-12 md:py-20'>
      <Link
        href='/blog'
        className='inline-flex items-center gap-2 text-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:underline'
      >
        <HugeiconsIcon icon={ArrowLeft02Icon} size={16} strokeWidth={1.75} />
        Tất cả bài viết
      </Link>
      <Suspense fallback={<PostSkeleton />}>
        <PostContent params={params} />
      </Suspense>
    </article>
  );
}

function PostSkeleton() {
  return (
    <div aria-hidden className='mx-auto mt-10 flex max-w-3xl flex-col gap-6'>
      <Skeleton className='mx-auto h-4 w-48' />
      <Skeleton className='mx-auto h-14 w-full max-w-2xl' />
      <Skeleton className='mx-auto h-5 w-3/4' />
      <Skeleton className='mt-6 aspect-video w-full rounded-lg' />
    </div>
  );
}

async function PostContent({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = getRelatedPosts(post.slug);

  return (
    <>
      <header className='mx-auto mt-10 flex max-w-3xl flex-col items-center gap-6 text-center'>
        <PostMeta post={post} className='justify-center' />
        <h1 className='text-4xl leading-[1.1] font-medium text-balance md:text-6xl'>
          {post.title}
        </h1>
        <p className='max-w-[56ch] text-base leading-relaxed text-muted-foreground md:text-lg'>
          {post.excerpt}
        </p>
      </header>

      <PostCover
        post={post}
        priority
        sizes='(min-width: 1280px) 1100px, 100vw'
        className='mx-auto mt-12 aspect-video max-w-5xl md:mt-16'
      />

      <div className='mx-auto mt-12 flex max-w-prose flex-col gap-6 text-base leading-relaxed text-foreground/90 md:mt-16 md:text-[17px]'>
        {post.content.map((block, index) => (
          <Block key={index} block={block} />
        ))}
      </div>

      <div className='mx-auto mt-16 flex max-w-prose flex-col items-start gap-5 border-t pt-10'>
        <p className='text-muted-foreground'>
          Muốn xem những chiếc đèn trong bài, hoặc hỏi cửa hàng điều gì đó?
        </p>
        <CtaLink href='/products'>Xem các mẫu đèn</CtaLink>
        <ArrowLink href='/contact'>Nhắn cho O The o</ArrowLink>
      </div>

      {related.length > 0 && (
        <section
          aria-labelledby='related-title'
          className='mt-24 border-t pt-12'
        >
          <h2 id='related-title' className='label-caps'>
            Đọc tiếp
          </h2>
          <div className='mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3'>
            {related.map((item) => (
              <PostCard key={item.slug} post={item} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
