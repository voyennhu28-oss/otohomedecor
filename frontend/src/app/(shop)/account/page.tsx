import type { Metadata } from 'next';

import { AccountSettings } from '@/features/account/components/account-settings';

export const instant = false;

export const metadata: Metadata = { title: 'Tài khoản' };

export default function AccountPage() {
  return (
    <section className='flex flex-col gap-8'>
      <header className='border-b pb-6'>
        <h1 className='text-4xl font-medium'>Thông tin tài khoản</h1>
        <p className='mt-2 text-sm text-muted-foreground'>
          Quản lý hồ sơ cá nhân và mật khẩu đăng nhập.
        </p>
      </header>
      <AccountSettings />
    </section>
  );
}
