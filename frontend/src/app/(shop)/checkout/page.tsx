import type { Metadata } from 'next';

import { AuthGuard } from '@/features/auth/components/auth-guard';
import { CheckoutManager } from '@/features/checkout/components/checkout-manager';

export const instant = false;

export const metadata: Metadata = { title: 'Thanh toán' };

export default function CheckoutPage() {
  return (
    <AuthGuard>
      <section className='container mx-auto px-6 py-12 md:py-16'>
        <header className='mb-8 border-b pb-6'>
          <h1 className='text-4xl font-medium md:text-5xl'>Thanh toán</h1>
          <p className='mt-2 text-sm text-muted-foreground'>
            Kiểm tra địa chỉ, phí vận chuyển và xác nhận đơn hàng.
          </p>
        </header>
        <CheckoutManager />
      </section>
    </AuthGuard>
  );
}
