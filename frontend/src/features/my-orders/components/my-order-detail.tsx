'use client';

import {
  ArrowLeft01Icon,
  Cancel01Icon,
  Image01Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useState } from 'react';

import { FormSection } from '@/components/admin/form-section';
import { RemoteImage } from '@/components/remote-image';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { ORDER_STATUSES, PAYMENT_METHODS } from '@/constants/orders';
import { formatFullAddress } from '@/features/addresses/schemas';
import {
  OrderStatusBadge,
  PaymentStatusBadge,
} from '@/features/admin-orders/components/order-badges';
import { useMe } from '@/features/auth/hooks/use-me';
import { useMyOrder } from '@/features/my-orders/hooks/use-my-orders';
import type { Order, OrderItem } from '@/features/orders/types';
import {
  ReviewDialog,
  type ReviewTarget,
} from '@/features/reviews/components/review-dialog';
import { findStoredOrderReview } from '@/features/reviews/my-review-store';
import { ApiError } from '@/lib/api-client';
import { formatDate, formatDateTime, formatVND } from '@/lib/format';
import { cn } from '@/lib/utils';

import { CancelOrderDialog } from './cancel-order-dialog';
import { SepayPaymentCard } from './sepay-payment-card';

export function MyOrderDetail() {
  const { orderNumber } = useParams<{ orderNumber: string }>();
  const { data: me } = useMe();
  const {
    data: order,
    isPending,
    isFetching,
    isError,
    error,
    refetch,
  } = useMyOrder(orderNumber);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [reviewTarget, setReviewTarget] = useState<ReviewTarget | null>(null);
  const [reviewTick, setReviewTick] = useState(0);

  if (isPending) {
    return (
      <div className='flex flex-col gap-6' role='status'>
        <Skeleton className='h-12 w-64 rounded-sm' />
        <Skeleton className='h-64 rounded-sm' />
        <Skeleton className='h-48 rounded-sm' />
      </div>
    );
  }

  if (isError) {
    const notFound =
      error instanceof ApiError &&
      (error.status === 404 || error.status === 400);
    return (
      <div className='flex flex-col items-start gap-4 rounded-sm border p-8 text-sm'>
        <h2 className='font-heading text-2xl'>
          {notFound ? 'Không tìm thấy đơn hàng' : 'Không tải được đơn hàng'}
        </h2>
        <p className='text-muted-foreground'>{error.message}</p>
        {notFound ? (
          <Link
            href='/account/orders'
            className={cn(
              buttonVariants({ variant: 'outline', size: 'sm' }),
              'rounded-sm',
            )}
          >
            Về danh sách đơn
          </Link>
        ) : (
          <Button
            type='button'
            variant='outline'
            size='sm'
            className='rounded-sm'
            onClick={() => refetch()}
          >
            Thử lại
          </Button>
        )}
      </div>
    );
  }

  const canCancel = order.status === 'pending';

  return (
    <>
      <Link
        href='/account/orders'
        className='mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground'
      >
        <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={1.75} />
        Đơn hàng của tôi
      </Link>

      <div className='mb-8 flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-start sm:justify-between'>
        <div className='min-w-0'>
          <h1 className='text-3xl font-medium md:text-4xl'>
            Đơn{' '}
            <span className='font-mono text-2xl md:text-3xl'>
              {order.orderNumber}
            </span>
          </h1>
          <div className='mt-3 flex flex-wrap items-center gap-2 text-sm text-muted-foreground'>
            <OrderStatusBadge status={order.status} />
            <PaymentStatusBadge status={order.paymentStatus} />
            <span>Đặt lúc {formatDateTime(order.createdAt)}</span>
          </div>
        </div>

        {canCancel && (
          <Button
            type='button'
            variant='outline'
            size='sm'
            onClick={() => setCancelOpen(true)}
            className='gap-1.5 rounded-sm text-destructive hover:bg-destructive/10 hover:text-destructive'
          >
            <HugeiconsIcon icon={Cancel01Icon} size={15} strokeWidth={1.75} />
            Hủy đơn hàng
          </Button>
        )}
      </div>

      <div className='flex flex-col gap-6'>
        <SepayPaymentCard
          order={order}
          checking={isFetching}
          onCheckStatus={() => refetch()}
        />

        <div className='grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]'>
          <div className='flex min-w-0 flex-col gap-6'>
            <ItemsSection
              order={order}
              userID={me?.id}
              reviewTick={reviewTick}
              onReview={setReviewTarget}
            />
          </div>

          <div className='flex min-w-0 flex-col gap-6'>
            <AddressSection order={order} />
            <PaymentMetaSection order={order} />
            <HistorySection order={order} />
          </div>
        </div>
      </div>

      <CancelOrderDialog
        orderNumber={order.orderNumber}
        open={cancelOpen}
        onClose={() => setCancelOpen(false)}
      />

      <ReviewDialog
        target={reviewTarget}
        onClose={() => setReviewTarget(null)}
        onChanged={() => setReviewTick((t) => t + 1)}
      />
    </>
  );
}

function ItemsSection({
  order,
  userID,
  reviewTick,
  onReview,
}: {
  order: Order;
  userID?: string;
  reviewTick: number;
  onReview: (target: ReviewTarget) => void;
}) {
  const quantity = order.items.reduce((sum, item) => sum + item.quantity, 0);
  const canReview = order.status === 'delivered';
  void reviewTick;

  return (
    <FormSection title={`Sản phẩm (${quantity})`}>
      <ul className='-my-2 divide-y'>
        {order.items.map((item) => {
          const existing =
            canReview && userID
              ? findStoredOrderReview(userID, order.id, item.productID)
              : null;
          return (
            <OrderItemRow
              key={`${item.variantID}-${item.sku}`}
              item={item}
              canReview={canReview}
              hasReview={Boolean(existing)}
              onReview={() =>
                onReview({
                  productID: item.productID,
                  productName: item.name,
                  orderID: order.id,
                  existing,
                })
              }
            />
          );
        })}
      </ul>

      <dl className='flex flex-col gap-1.5 border-t pt-4 text-sm'>
        <SummaryRow label='Tạm tính' value={formatVND(order.subtotal)} />
        <SummaryRow
          label='Phí vận chuyển'
          value={
            order.shippingFee === 0 ? 'Miễn phí' : formatVND(order.shippingFee)
          }
        />
        {order.assemblyFee > 0 && (
          <SummaryRow
            label='Phí lắp đặt'
            value={formatVND(order.assemblyFee)}
          />
        )}
        {order.discount > 0 && (
          <SummaryRow
            label={
              order.promotionCode
                ? `Giảm giá (${order.promotionCode})`
                : 'Giảm giá'
            }
            value={`−${formatVND(order.discount)}`}
          />
        )}
        <div className='mt-1.5 flex items-baseline justify-between border-t pt-3'>
          <dt className='font-medium'>Tổng cộng</dt>
          <dd className='font-heading text-2xl font-semibold tabular-nums'>
            {formatVND(order.total)}
          </dd>
        </div>
      </dl>
    </FormSection>
  );
}

function OrderItemRow({
  item,
  canReview,
  hasReview,
  onReview,
}: {
  item: OrderItem;
  canReview: boolean;
  hasReview: boolean;
  onReview: () => void;
}) {
  return (
    <li className='flex gap-3 py-3'>
      <div className='relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-sm bg-secondary/45 text-muted-foreground'>
        {item.imageUrl ? (
          <RemoteImage
            src={item.imageUrl}
            alt={item.name}
            sizes='64px'
            className='object-cover'
          />
        ) : (
          <HugeiconsIcon icon={Image01Icon} size={18} strokeWidth={1.5} />
        )}
      </div>

      <div className='min-w-0 flex-1'>
        <p className='line-clamp-2 text-sm font-medium'>{item.name}</p>
        <div className='mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground'>
          {item.variantName && <span>{item.variantName}</span>}
          <span className='font-mono'>{item.sku}</span>
          {!item.stockReserved && (
            <Badge
              variant='outline'
              className='h-4 rounded-sm px-1 text-[10px]'
            >
              Làm theo đơn
            </Badge>
          )}
        </div>
        {item.assemblyFee > 0 && (
          <div className='mt-0.5 text-xs text-muted-foreground'>
            Phí lắp đặt {formatVND(item.assemblyFee)}
          </div>
        )}
        {canReview && (
          <Button
            type='button'
            variant='outline'
            size='sm'
            onClick={onReview}
            className='mt-2 h-7 rounded-sm px-2.5 text-xs'
          >
            {hasReview ? 'Sửa đánh giá' : 'Viết đánh giá'}
          </Button>
        )}
      </div>

      <div className='shrink-0 text-right text-sm tabular-nums'>
        <div className='font-medium'>{formatVND(item.lineTotal)}</div>
        <div className='text-xs text-muted-foreground'>
          {formatVND(item.unitPrice)} × {item.quantity}
        </div>
      </div>
    </li>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className='flex justify-between gap-4'>
      <dt className='text-muted-foreground'>{label}</dt>
      <dd className='tabular-nums'>{value}</dd>
    </div>
  );
}

function AddressSection({ order }: { order: Order }) {
  const addr = order.shippingAddress;
  return (
    <FormSection title='Địa chỉ nhận hàng'>
      <div className='text-sm'>
        <div className='font-medium'>{addr.fullName}</div>
        <div className='text-muted-foreground tabular-nums'>{addr.phone}</div>
        <p className='mt-1.5 text-muted-foreground'>
          {formatFullAddress(addr)}
        </p>
        {order.expectedDeliveryAt && order.status !== 'cancelled' && (
          <p className='mt-2 text-xs text-muted-foreground'>
            Dự kiến giao: {formatDate(order.expectedDeliveryAt)}
          </p>
        )}
      </div>
      {order.note && (
        <div className='border-t pt-3 text-sm'>
          <div className='mb-1 text-xs font-medium text-muted-foreground'>
            Ghi chú
          </div>
          <p className='whitespace-pre-line text-muted-foreground'>
            {order.note}
          </p>
        </div>
      )}
    </FormSection>
  );
}

function PaymentMetaSection({ order }: { order: Order }) {
  const rows: [string, string | null][] = [
    ['Phương thức', PAYMENT_METHODS[order.paymentMethod]],
    ['Đã thanh toán', order.paidAt && formatDateTime(order.paidAt)],
    ['Giao vận chuyển', order.shippedAt && formatDateTime(order.shippedAt)],
    ['Đã giao', order.deliveredAt && formatDateTime(order.deliveredAt)],
    ['Đã hủy', order.cancelledAt && formatDateTime(order.cancelledAt)],
  ];
  return (
    <FormSection title='Thanh toán & Thời gian'>
      <dl className='flex flex-col gap-1.5 text-sm'>
        {rows
          .filter(([, value]) => value)
          .map(([label, value]) => (
            <div key={label} className='flex justify-between gap-4'>
              <dt className='text-muted-foreground'>{label}</dt>
              <dd className='text-right tabular-nums'>{value}</dd>
            </div>
          ))}
      </dl>
      {order.cancelReason && (
        <div className='border-t pt-3 text-sm'>
          <div className='mb-1 text-xs font-medium text-muted-foreground'>
            Lý do hủy
          </div>
          <p className='whitespace-pre-line text-muted-foreground'>
            {order.cancelReason}
          </p>
        </div>
      )}
    </FormSection>
  );
}

function HistorySection({ order }: { order: Order }) {
  const history = [...order.statusHistory].reverse();
  return (
    <FormSection title='Trạng thái đơn hàng'>
      <ol className='relative flex flex-col gap-4 border-l pl-5'>
        {history.map((log, index) => (
          <li key={`${log.at}-${index}`} className='relative text-sm'>
            <span
              aria-hidden
              className={cn(
                'absolute top-1.5 -left-[25px] size-2.5 rounded-full border-2 border-background',
                index === 0 ? 'bg-foreground' : 'bg-foreground/30',
              )}
            />
            <div className='font-medium'>{ORDER_STATUSES[log.status]}</div>
            <div className='text-xs text-muted-foreground tabular-nums'>
              {formatDateTime(log.at)}
            </div>
            {log.note && (
              <p className='mt-1 whitespace-pre-line text-muted-foreground'>
                {log.note}
              </p>
            )}
          </li>
        ))}
      </ol>
    </FormSection>
  );
}
