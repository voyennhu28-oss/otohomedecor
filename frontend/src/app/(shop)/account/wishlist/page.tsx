import type { Metadata } from 'next';

import { WishlistManager } from '@/features/wishlist/components/wishlist-manager';

export const instant = false;

export const metadata: Metadata = { title: 'Yêu thích' };

export default function WishlistPage() {
  return (
    <section className='flex flex-col gap-8'>
      <header className='border-b pb-6'>
        <h1 className='text-4xl font-medium'>Sản phẩm yêu thích</h1>
        <p className='mt-2 text-sm text-muted-foreground'>
          Danh sách các mẫu đèn bạn đã lưu để xem lại sau.
        </p>
      </header>
      <WishlistManager />
    </section>
  );
}
