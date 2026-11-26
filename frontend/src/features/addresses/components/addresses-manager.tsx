'use client';

import {
  Add01Icon,
  Delete02Icon,
  Location01Icon,
  PencilEdit02Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useState } from 'react';

import { ConfirmDialog } from '@/components/admin/confirm-dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  useAddresses,
  useDeleteAddress,
  useProvinces,
  useSetDefaultAddress,
} from '@/features/addresses/hooks/use-addresses';
import { formatFullAddress } from '@/features/addresses/schemas';
import type { Address } from '@/features/addresses/types';

import { AddressFormDialog } from './address-form-dialog';

const MAX_ADDRESSES = 20;

export function AddressesManager() {
  const {
    data: addresses,
    isPending,
    isError,
    error,
    refetch,
  } = useAddresses();
  const { data: provinces } = useProvinces();
  const setDefault = useSetDefaultAddress();
  const remove = useDeleteAddress();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Address | null>(null);
  const [deleting, setDeleting] = useState<Address | null>(null);

  const supportedSet = new Set<string>(
    provinces?.filter((p) => p.supported).map((p) => p.name) ?? [],
  );

  const openCreate = () => {
    setEditing(null);
    setDialogOpen(true);
  };

  const openEdit = (address: Address) => {
    setEditing(address);
    setDialogOpen(true);
  };

  if (isPending) {
    return (
      <div className='flex flex-col gap-4' role='status'>
        <Skeleton className='h-32 rounded-sm' />
        <Skeleton className='h-32 rounded-sm' />
      </div>
    );
  }

  if (isError) {
    return (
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
    );
  }

  const atLimit = addresses.length >= MAX_ADDRESSES;

  return (
    <>
      <div className='flex flex-wrap items-center justify-between gap-4'>
        <p className='text-sm text-muted-foreground tabular-nums'>
          {addresses.length} / {MAX_ADDRESSES} địa chỉ đã lưu
        </p>
        <Button
          type='button'
          size='sm'
          disabled={atLimit}
          onClick={openCreate}
          className='h-10 gap-2 rounded-sm px-4 label-caps'
        >
          <HugeiconsIcon icon={Add01Icon} size={16} strokeWidth={1.75} />
          Thêm địa chỉ
        </Button>
      </div>

      {addresses.length === 0 ? (
        <div className='flex flex-col items-start gap-4 rounded-lg bg-secondary/40 p-10'>
          <div className='flex size-11 items-center justify-center rounded-sm bg-background'>
            <HugeiconsIcon icon={Location01Icon} size={20} strokeWidth={1.5} />
          </div>
          <h2 className='font-heading text-2xl'>Chưa có địa chỉ nào</h2>
          <p className='max-w-[44ch] text-sm text-muted-foreground'>
            Thêm địa chỉ nhận hàng để tính phí vận chuyển và đặt hàng nhanh hơn.
          </p>
          <Button
            type='button'
            variant='outline'
            onClick={openCreate}
            className='rounded-sm label-caps'
          >
            Thêm địa chỉ đầu tiên
          </Button>
        </div>
      ) : (
        <ul className='grid gap-4'>
          {addresses.map((address) => {
            const unsupported =
              provinces && !supportedSet.has(address.province);
            return (
              <li
                key={address.id}
                className='flex flex-col justify-between gap-4 rounded-sm border bg-card p-5 sm:flex-row sm:items-start'
              >
                <div className='min-w-0 flex-1'>
                  <div className='flex flex-wrap items-center gap-2'>
                    <span className='font-medium'>{address.fullName}</span>
                    <span className='text-sm text-muted-foreground tabular-nums'>
                      {address.phone}
                    </span>
                    {address.isDefault && (
                      <Badge variant='secondary' className='rounded-sm'>
                        Mặc định
                      </Badge>
                    )}
                    {unsupported && (
                      <Badge
                        variant='outline'
                        className='rounded-sm text-destructive'
                      >
                        Chưa hỗ trợ giao hàng
                      </Badge>
                    )}
                  </div>
                  <p className='mt-2 text-sm text-muted-foreground'>
                    {formatFullAddress(address)}
                  </p>
                </div>

                <div className='flex shrink-0 flex-wrap items-center gap-2'>
                  {!address.isDefault && (
                    <Button
                      type='button'
                      variant='outline'
                      size='sm'
                      disabled={
                        setDefault.isPending &&
                        setDefault.variables === address.id
                      }
                      onClick={() => setDefault.mutate(address.id)}
                      className='rounded-sm text-xs'
                    >
                      Đặt mặc định
                    </Button>
                  )}
                  <Button
                    type='button'
                    variant='ghost'
                    size='icon-sm'
                    aria-label='Sửa địa chỉ'
                    onClick={() => openEdit(address)}
                    className='rounded-sm'
                  >
                    <HugeiconsIcon
                      icon={PencilEdit02Icon}
                      size={16}
                      strokeWidth={1.6}
                    />
                  </Button>
                  <Button
                    type='button'
                    variant='ghost'
                    size='icon-sm'
                    aria-label='Xóa địa chỉ'
                    onClick={() => setDeleting(address)}
                    className='rounded-sm text-muted-foreground hover:text-destructive'
                  >
                    <HugeiconsIcon
                      icon={Delete02Icon}
                      size={16}
                      strokeWidth={1.6}
                    />
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <AddressFormDialog
        open={dialogOpen}
        editing={editing}
        onClose={() => setDialogOpen(false)}
      />

      <ConfirmDialog
        content={
          deleting
            ? {
                title: 'Xóa địa chỉ này?',
                description: `${deleting.fullName} · ${formatFullAddress(deleting)}`,
                confirmLabel: 'Xóa địa chỉ',
                destructive: true,
              }
            : null
        }
        pending={remove.isPending}
        onConfirm={() => {
          if (!deleting) return;
          remove.mutate(deleting.id, {
            onSuccess: () => setDeleting(null),
          });
        }}
        onClose={() => setDeleting(null)}
      />
    </>
  );
}
