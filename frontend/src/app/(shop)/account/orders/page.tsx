import type { Metadata } from 'next';
import { Suspense } from 'react';

import { Skeleton } from '@/components/ui/skeleton';
import { MyOrdersManager } from '@/features/my-orders/components/my-orders-manager';

export const instant = false;

export const metadata: Metadata = { title: 'Đơn hàng của tôi' };

export default function OrdersPage() {
  return (
    <section className='flex flex-col gap-8'>
      <header className='border-b pb-6'>
        <h1 className='text-4xl font-medium'>Đơn hàng của tôi</h1>
        <p className='mt-2 text-sm text-muted-foreground'>
          Theo dõi trạng thái xử lý, thanh toán chuyển khoản và lịch sử mua
          hàng.
        </p>
      </header>
      <Suspense
        fallback={
          <div className='flex flex-col gap-4' role='status'>
            <Skeleton className='h-36 rounded-sm' />
            <Skeleton className='h-36 rounded-sm' />
          </div>
        }
      >
        <MyOrdersManager />
      </Suspense>
    </section>
  );
}
