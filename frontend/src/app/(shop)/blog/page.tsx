import type { Metadata } from 'next';

import { SectionTitle } from '@/components/section-title';
import { PostCard } from '@/features/blog/components/post-card';
import { getAllPosts } from '@/features/blog/posts';

export const metadata: Metadata = {
  title: { absolute: 'Cảm hứng trang trí không gian sống – O THE o' },
  description:
    'Câu chuyện vỏ biển thu hồi, cách chăm sóc đèn, gợi ý chọn NOOK, MUSE, AURA cho góc sống và dự án Dấu Chân Rùa.',
};

export default function BlogPage() {
  const [featured, ...rest] = getAllPosts();

  return (
    <div className='container mx-auto px-6 py-16 md:py-24'>
      <header className='grid gap-6 md:grid-cols-12 md:items-end'>
        <SectionTitle
          as='h1'
          serif='Nhật ký'
          caps='vỏ sò'
          stacked
          className='md:col-span-6'
        />
        <p className='max-w-prose text-base leading-relaxed text-muted-foreground md:col-span-5 md:col-start-8'>
          Câu chuyện phía sau những chiếc đèn, cách chăm sóc vỏ sò và vài gợi ý
          để góc nhà ấm hơn.
        </p>
      </header>

      {featured && (
        <section aria-label='Bài viết mới nhất' className='mt-14 md:mt-20'>
          <PostCard post={featured} featured />
        </section>
      )}

      {rest.length > 0 && (
        <section
          aria-labelledby='blog-more-title'
          className='mt-20 border-t pt-12 md:mt-28'
        >
          <h2 id='blog-more-title' className='label-caps'>
            Bài viết khác
          </h2>
          <div className='mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3'>
            {rest.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
