import type { Metadata } from 'next';

import { AddressesManager } from '@/features/addresses/components/addresses-manager';

export const instant = false;

export const metadata: Metadata = { title: 'Sổ địa chỉ' };

export default function AddressesPage() {
  return (
    <section className='flex flex-col gap-8'>
      <header className='border-b pb-6'>
        <h1 className='text-4xl font-medium'>Sổ địa chỉ</h1>
        <p className='mt-2 text-sm text-muted-foreground'>
          Quản lý địa chỉ nhận hàng và đặt địa chỉ mặc định khi thanh toán.
        </p>
      </header>
      <AddressesManager />
    </section>
  );
}
