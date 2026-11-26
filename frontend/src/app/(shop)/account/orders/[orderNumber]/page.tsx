import type { Metadata } from 'next';
import { Suspense } from 'react';

import { Skeleton } from '@/components/ui/skeleton';
import { MyOrderDetail } from '@/features/my-orders/components/my-order-detail';

export const instant = false;

export const metadata: Metadata = { title: 'Chi tiết đơn hàng' };

export default function OrderDetailPage() {
  return (
    <section className='flex flex-col'>
      <Suspense
        fallback={
          <div className='flex flex-col gap-6' role='status'>
            <Skeleton className='h-12 w-64 rounded-sm' />
            <Skeleton className='h-64 rounded-sm' />
          </div>
        }
      >
        <MyOrderDetail />
      </Suspense>
    </section>
  );
}
