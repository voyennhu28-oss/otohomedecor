import type { Metadata } from 'next';
import { Suspense } from 'react';

import type { CatalogSearchParams } from '@/features/catalog/product-query';

import { Catalog } from './_components/catalog';
import { CatalogSkeleton } from './_components/catalog-skeleton';

export const metadata: Metadata = {
  title: { absolute: 'Đèn trang trí vỏ sò kết hợp hương thơm – O THE o' },
  description:
    'Đèn trang trí để bàn chế tác thủ công từ vỏ sò, vỏ ốc thu hồi, kết hợp ánh sáng trắng ấm và đá khuếch tán hương thơm.',
};

export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<CatalogSearchParams>;
}) {
  return (
    <Suspense fallback={<CatalogSkeleton />}>
      <Catalog searchParams={searchParams} />
    </Suspense>
  );
}
