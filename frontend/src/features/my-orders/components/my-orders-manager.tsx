'use client';

import { Image01Icon, PackageIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import Link from 'next/link';

import { DataTablePagination } from '@/components/admin/data-table-pagination';
import { RemoteImage } from '@/components/remote-image';
import { Button, buttonVariants } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  ORDER_STATUSES,
  type OrderStatus,
  PAYMENT_METHODS,
} from '@/constants/orders';
import {
  OrderStatusBadge,
  PaymentStatusBadge,
} from '@/features/admin-orders/components/order-badges';
import { useMyOrders } from '@/features/my-orders/hooks/use-my-orders';
import type { MyOrderListItem } from '@/features/orders/types';
import {
  parseOption,
  parsePositiveInt,
  useUrlFilters,
} from '@/hooks/use-url-filters';
import { formatDate, formatDateTime, formatVND } from '@/lib/format';
import { cn } from '@/lib/utils';

const STATUS_TABS: { value: '' | OrderStatus; label: string }[] = [
  { value: '', label: 'Tất cả' },
  { value: 'pending', label: ORDER_STATUSES.pending },
  { value: 'confirmed', label: ORDER_STATUSES.confirmed },
  { value: 'processing', label: ORDER_STATUSES.processing },
  { value: 'shipping', label: ORDER_STATUSES.shipping },
  { value: 'delivered', label: ORDER_STATUSES.delivered },
  { value: 'cancelled', label: ORDER_STATUSES.cancelled },
  { value: 'returned', label: ORDER_STATUSES.returned },
];

const STATUS_VALUES = ['', ...Object.keys(ORDER_STATUSES)] as const;

const DEFAULTS = {
  status: '',
  page: '1',
  size: '10',
};

export function MyOrdersManager() {
  const { values, setValues } = useUrlFilters(DEFAULTS);
  const status = parseOption(values.status, STATUS_VALUES, '') as
    '' | OrderStatus;
  const page = parsePositiveInt(values.page, 1);
  const itemPerPage = Math.min(parsePositiveInt(values.size, 10), 50);

  const { data, isPending, isError, error, refetch } = useMyOrders({
    status: status || undefined,
    page,
    itemPerPage,
  });

  return (
    <div className='flex flex-col gap-6'>
      <div
        role='tablist'
        aria-label='Lọc theo trạng thái đơn'
        className='flex gap-1.5 overflow-x-auto pb-1'
      >
        {STATUS_TABS.map((tab) => {
          const active = status === tab.value;
          return (
            <button
              key={tab.value || 'all'}
              role='tab'
              type='button'
              aria-selected={active}
              onClick={() => setValues({ status: tab.value })}
              className={cn(
                'shrink-0 rounded-sm border px-3 py-1.5 text-xs transition-colors',
                active
                  ? 'border-foreground bg-foreground text-background'
                  : 'text-muted-foreground hover:border-foreground/50 hover:text-foreground',
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {isPending ? (
        <div className='flex flex-col gap-4' role='status'>
          <Skeleton className='h-36 rounded-sm' />
          <Skeleton className='h-36 rounded-sm' />
          <Skeleton className='h-36 rounded-sm' />
        </div>
      ) : isError ? (
        <div className='flex flex-col items-start gap-3 rounded-sm border p-8 text-sm'>
          <p className='text-muted-foreground'>{error.message}</p>
          <Button
            type='button'
            variant='outline'
            size='sm'
            className='rounded-sm'
            onClick={() => refetch()}
          >
            Thử lại
          </Button>
        </div>
      ) : data.list.length === 0 ? (
        <div className='flex flex-col items-start gap-4 rounded-lg bg-secondary/40 p-10'>
          <div className='flex size-11 items-center justify-center rounded-sm bg-background'>
            <HugeiconsIcon icon={PackageIcon} size={20} strokeWidth={1.5} />
          </div>
          <h2 className='font-heading text-2xl'>
            {status
              ? `Chưa có đơn hàng "${ORDER_STATUSES[status]}"`
              : 'Bạn chưa có đơn hàng nào'}
          </h2>
          <p className='text-sm text-muted-foreground'>
            {status
              ? 'Thử chuyển sang trạng thái khác để xem toàn bộ đơn của bạn.'
              : 'Khám phá các mẫu đèn của xưởng và đặt chiếc đầu tiên.'}
          </p>
          {status ? (
            <Button
              type='button'
              variant='outline'
              size='sm'
              onClick={() => setValues({ status: '' })}
              className='rounded-sm'
            >
              Xem tất cả đơn
            </Button>
          ) : (
            <Link
              href='/products'
              className={cn(
                buttonVariants({ variant: 'outline' }),
                'rounded-sm label-caps',
              )}
            >
              Xem sản phẩm
            </Link>
          )}
        </div>
      ) : (
        <>
          <ul className='flex flex-col gap-4'>
            {data.list.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </ul>

          <DataTablePagination
            page={page}
            pageSize={itemPerPage}
            totalItems={data.totalItems}
            totalPages={data.totalPages}
            onPageChange={(next) => setValues({ page: String(next) })}
            onPageSizeChange={(next) =>
              setValues({ size: String(next), page: '1' })
            }
            pageSizeOptions={[10, 20, 50]}
            itemLabel='đơn hàng'
          />
        </>
      )}
    </div>
  );
}

function OrderCard({ order }: { order: MyOrderListItem }) {
  const firstItem = order.items[0];
  const extraCount = order.items.length - 1;
  const totalQty = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const needsTransfer =
    order.paymentMethod === 'bank_transfer' &&
    order.paymentStatus === 'pending' &&
    order.status === 'pending';

  return (
    <li className='rounded-sm border bg-card p-5 transition-colors hover:border-foreground/40'>
      <div className='flex flex-wrap items-center justify-between gap-3 border-b pb-3'>
        <div className='flex flex-wrap items-center gap-2.5'>
          <Link
            href={`/account/orders/${order.orderNumber}`}
            className='font-mono text-sm font-semibold hover:underline'
          >
            {order.orderNumber}
          </Link>
          <span className='text-xs text-muted-foreground tabular-nums'>
            {formatDateTime(order.createdAt)}
          </span>
        </div>
        <div className='flex flex-wrap items-center gap-2'>
          <OrderStatusBadge status={order.status} />
          <PaymentStatusBadge status={order.paymentStatus} />
        </div>
      </div>

      <div className='flex flex-col justify-between gap-4 pt-4 sm:flex-row sm:items-center'>
        <div className='flex min-w-0 items-center gap-4'>
          <div className='relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-secondary/45 text-muted-foreground'>
            {firstItem?.imageUrl ? (
              <RemoteImage
                src={firstItem.imageUrl}
                alt={firstItem.name}
                sizes='64px'
                className='object-cover'
              />
            ) : (
              <HugeiconsIcon icon={Image01Icon} size={18} strokeWidth={1.5} />
            )}
          </div>
          <div className='min-w-0 text-sm'>
            <p className='truncate font-medium'>
              {firstItem?.name ?? 'Đơn hàng'}
              {extraCount > 0 && (
                <span className='font-normal text-muted-foreground'>
                  {' '}
                  và {extraCount} sản phẩm khác
                </span>
              )}
            </p>
            <p className='mt-0.5 text-xs text-muted-foreground'>
              {totalQty} sản phẩm · {PAYMENT_METHODS[order.paymentMethod]}
              {order.expectedDeliveryAt &&
                order.status !== 'cancelled' &&
                order.status !== 'delivered' &&
                ` · Dự kiến giao ${formatDate(order.expectedDeliveryAt)}`}
            </p>
          </div>
        </div>

        <div className='flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-2'>
          <p className='font-heading text-xl font-semibold tabular-nums'>
            {formatVND(order.total)}
          </p>
          <div className='flex items-center gap-2'>
            <Link
              href={`/account/orders/${order.orderNumber}`}
              className={cn(
                buttonVariants({
                  variant: needsTransfer ? 'default' : 'outline',
                  size: 'sm',
                }),
                'rounded-sm text-xs',
              )}
            >
              {needsTransfer ? 'Thanh toán QR' : 'Xem chi tiết'}
            </Link>
          </div>
        </div>
      </div>
    </li>
  );
}
