'use client';

import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { useCancelMyOrder } from '@/features/my-orders/hooks/use-my-orders';

export function CancelOrderDialog({
  orderNumber,
  open,
  onClose,
}: {
  orderNumber: string;
  open: boolean;
  onClose: () => void;
}) {
  const [reason, setReason] = useState('');
  const cancel = useCancelMyOrder(orderNumber);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    cancel.mutate(reason.trim() || undefined, {
      onSuccess: () => {
        setReason('');
        onClose();
      },
    });
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => !next && !cancel.isPending && onClose()}
    >
      <DialogContent className='rounded-sm sm:max-w-md'>
        <DialogHeader>
          <DialogTitle className='text-2xl'>Hủy đơn {orderNumber}?</DialogTitle>
          <DialogDescription>
            Đơn chỉ có thể tự hủy khi đang chờ xác nhận. Thao tác này không thể
            hoàn tác.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className='flex flex-col gap-4'>
          <div className='flex flex-col gap-2'>
            <label htmlFor='cancel-reason' className='text-sm font-medium'>
              Lý do hủy (tùy chọn)
            </label>
            <Textarea
              id='cancel-reason'
              rows={3}
              maxLength={500}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder='Ví dụ: Đặt nhầm mẫu, muốn đổi địa chỉ…'
              className='rounded-sm'
            />
          </div>

          <DialogFooter>
            <Button
              type='button'
              variant='outline'
              size='sm'
              disabled={cancel.isPending}
              onClick={onClose}
              className='rounded-sm'
            >
              Giữ lại đơn
            </Button>
            <Button
              type='submit'
              variant='destructive'
              size='sm'
              disabled={cancel.isPending}
              className='rounded-sm'
            >
              {cancel.isPending ? 'Đang hủy…' : 'Xác nhận hủy đơn'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
