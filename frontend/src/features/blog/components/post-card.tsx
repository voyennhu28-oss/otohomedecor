import { format } from 'date-fns';
import { vi } from 'date-fns/locale';
import Image from 'next/image';
import Link from 'next/link';

import { ImagePlaceholder } from '@/components/image-placeholder';
import type { BlogPost } from '@/features/blog/posts';
import { cn } from '@/lib/utils';

export function formatPostDate(iso: string) {
  return format(new Date(iso), "d 'tháng' M, yyyy", { locale: vi });
}

export function PostMeta({
  post,
  className,
}: {
  post: BlogPost;
  className?: string;
}) {
  return (
    <p
      className={cn(
        'flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground',
        className,
      )}
    >
      <span className='label-caps text-foreground'>{post.category}</span>
      <span aria-hidden>·</span>
      <time dateTime={post.publishedAt}>
        {formatPostDate(post.publishedAt)}
      </time>
      <span aria-hidden>·</span>
      <span>{post.readingMinutes} phút đọc</span>
    </p>
  );
}

export function PostCover({
  post,
  sizes,
  priority = false,
  className,
}: {
  post: BlogPost;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (!post.cover.src) {
    return (
      <ImagePlaceholder
        label={post.cover.alt}
        tone='mid'
        className={cn('rounded-lg', className)}
      />
    );
  }
  return (
    <div className={cn('relative overflow-hidden rounded-lg', className)}>
      <Image
        src={post.cover.src}
        alt={post.cover.alt}
        fill
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        className='object-cover'
      />
    </div>
  );
}

export function PostCard({
  post,
  featured = false,
}: {
  post: BlogPost;
  featured?: boolean;
}) {
  return (
    <article
      className={cn(
        'group/post relative flex flex-col gap-5',
        featured && 'lg:grid lg:grid-cols-12 lg:items-center lg:gap-12',
      )}
    >
      <PostCover
        post={post}
        priority={featured}
        sizes={
          featured
            ? '(min-width: 1024px) 58vw, 100vw'
            : '(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw'
        }
        className={cn(
          'aspect-video transition-opacity group-hover/post:opacity-90',
          featured && 'lg:col-span-7',
        )}
      />
      <div
        className={cn(
          'flex flex-col gap-3',
          featured && 'lg:col-span-5 lg:gap-5',
        )}
      >
        <PostMeta post={post} />
        <h3
          className={cn(
            'text-2xl leading-snug text-balance md:text-3xl',
            featured && 'lg:text-5xl lg:leading-[1.1]',
          )}
        >
          <Link
            href={`/blog/${post.slug}`}
            className='outline-none after:absolute after:inset-0 hover:underline hover:decoration-1 hover:underline-offset-4 focus-visible:underline'
          >
            {post.title}
          </Link>
        </h3>
        <p className='max-w-[52ch] text-sm leading-relaxed text-muted-foreground md:text-base'>
          {post.excerpt}
        </p>
      </div>
    </article>
  );
}
