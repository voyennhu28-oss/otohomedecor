import { Skeleton } from '@/components/ui/skeleton';
import { getFeaturedProducts } from '@/features/catalog/queries';

import { ArrowLink } from './arrow-link';
import { ProductRail } from '@/features/products/components/product-rail';

export async function FeaturedProducts() {
  const products = await getFeaturedProducts(8);

  if (!products || products.length === 0) {
    return (
      <div className='flex min-h-64 flex-col items-start justify-center gap-3 rounded-lg bg-secondary/40 p-8'>
        <p className='font-heading text-2xl'>
          {products ? 'Mẫu mới đang được hoàn thiện' : 'Chưa tải được sản phẩm'}
        </p>
        <p className='max-w-[44ch] text-sm text-muted-foreground'>
          {products
            ? 'Xưởng đang làm những chiếc đèn tiếp theo. Bạn có thể xem toàn bộ sản phẩm hiện có.'
            : 'Kết nối tới cửa hàng đang chậm. Thử tải lại trang hoặc xem danh sách sản phẩm.'}
        </p>
        <ArrowLink href='/products'>Xem tất cả sản phẩm</ArrowLink>
      </div>
    );
  }

  return <ProductRail products={products} label='Sản phẩm nổi bật' />;
}

export function FeaturedProductsSkeleton() {
  return (
    <div
      role='status'
      aria-label='Đang tải sản phẩm nổi bật'
      className='flex gap-6 overflow-hidden'
    >
      {Array.from({ length: 3 }, (_, index) => (
        <div
          key={index}
          className='flex w-[78%] shrink-0 flex-col gap-5 sm:w-[45%] lg:w-[38%]'
        >
          <Skeleton className='aspect-square rounded-lg' />
          <Skeleton className='h-6 w-3/4 rounded-sm' />
          <Skeleton className='h-4 w-1/3 rounded-sm' />
        </div>
      ))}
    </div>
  );
}
