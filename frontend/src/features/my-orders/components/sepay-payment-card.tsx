'use client';

import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { FormSection } from '@/components/admin/form-section';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useMyOrderPayment } from '@/features/my-orders/hooks/use-my-orders';
import type { Order } from '@/features/orders/types';
import { formatVND } from '@/lib/format';

function formatCountdown(expiresAt: string, now: number) {
  const diffMs = Math.max(0, new Date(expiresAt).getTime() - now);
  const totalSec = Math.floor(diffMs / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function SepayPaymentCard({
  order,
  onCheckStatus,
  checking,
}: {
  order: Order;
  onCheckStatus: () => void;
  checking: boolean;
}) {
  const waitingPayment =
    order.paymentMethod === 'bank_transfer' &&
    order.paymentStatus === 'pending' &&
    order.status === 'pending';

  const {
    data: payment,
    isPending,
    isError,
    error,
    refetch,
  } = useMyOrderPayment(order.orderNumber, waitingPayment);

  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!waitingPayment) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [waitingPayment]);

  if (!waitingPayment) return null;

  const copyText = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      toast.success(`Đã sao chép ${label}`);
    } catch {
      toast.error('Không sao chép được, vui lòng tự chọn và sao chép');
    }
  };

  return (
    <FormSection
      title='Thanh toán chuyển khoản (VietQR)'
      description='Quét mã QR hoặc chuyển khoản đúng số tiền và nội dung để đơn được xác nhận tự động.'
      actions={
        payment && (
          <span className='rounded-sm bg-secondary px-2.5 py-1 text-xs font-medium tabular-nums'>
            Còn {formatCountdown(payment.expiresAt, now)}
          </span>
        )
      }
    >
      {isPending ? (
        <div className='grid gap-6 sm:grid-cols-[200px_1fr]' role='status'>
          <Skeleton className='aspect-square w-full max-w-52 rounded-sm' />
          <div className='flex flex-col gap-3'>
            <Skeleton className='h-5 w-48' />
            <Skeleton className='h-5 w-60' />
            <Skeleton className='h-5 w-40' />
          </div>
        </div>
      ) : isError ? (
        <div className='flex flex-col items-start gap-3 text-sm'>
          <p className='text-destructive'>{error.message}</p>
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
      ) : (
        <div className='grid items-start gap-6 sm:grid-cols-[220px_1fr]'>
          <div className='flex flex-col items-center gap-2 rounded-sm border bg-white p-3'>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={payment.qrUrl}
              alt={`Mã QR chuyển khoản đơn ${order.orderNumber}`}
              className='aspect-square w-full max-w-48 object-contain'
            />
            <span className='text-[11px] text-muted-foreground'>
              Hỗ trợ mọi app ngân hàng
            </span>
          </div>

          <div className='flex flex-col gap-4 text-sm'>
            <dl className='grid gap-3'>
              <InfoRow label='Ngân hàng' value={payment.bank} />
              <InfoRow
                label='Số tài khoản'
                value={payment.accountNumber}
                mono
                onCopy={() => copyText(payment.accountNumber, 'số tài khoản')}
              />
              <InfoRow label='Chủ tài khoản' value={payment.accountName} />
              <InfoRow
                label='Số tiền'
                value={formatVND(payment.amount)}
                highlight
                onCopy={() => copyText(String(payment.amount), 'số tiền')}
              />
              <InfoRow
                label='Nội dung CK'
                value={payment.content}
                mono
                highlight
                onCopy={() =>
                  copyText(payment.content, 'nội dung chuyển khoản')
                }
              />
            </dl>

            <div className='flex flex-wrap items-center justify-between gap-3 border-t pt-3'>
              <span className='flex items-center gap-2 text-xs text-muted-foreground'>
                <span
                  aria-hidden
                  className='size-2 animate-pulse rounded-full bg-foreground'
                />
                Đang tự động kiểm tra giao dịch…
              </span>
              <Button
                type='button'
                variant='outline'
                size='sm'
                disabled={checking}
                onClick={onCheckStatus}
                className='rounded-sm text-xs'
              >
                {checking ? 'Đang kiểm tra…' : 'Kiểm tra ngay'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </FormSection>
  );
}

function InfoRow({
  label,
  value,
  mono,
  highlight,
  onCopy,
}: {
  label: string;
  value: string;
  mono?: boolean;
  highlight?: boolean;
  onCopy?: () => void;
}) {
  return (
    <div className='flex items-center justify-between gap-3 border-b pb-2 last:border-b-0 last:pb-0'>
      <dt className='text-muted-foreground'>{label}</dt>
      <dd className='flex items-center gap-2 text-right'>
        <span
          className={[
            mono ? 'font-mono' : '',
            highlight ? 'font-semibold text-foreground' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {value}
        </span>
        {onCopy && (
          <button
            type='button'
            onClick={onCopy}
            className='rounded-sm border px-2 py-0.5 text-[11px] text-muted-foreground hover:border-foreground hover:text-foreground'
          >
            Sao chép
          </button>
        )}
      </dd>
    </div>
  );
}
