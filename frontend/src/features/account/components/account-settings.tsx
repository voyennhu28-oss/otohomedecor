'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { toast } from 'sonner';

import { FormSection } from '@/components/admin/form-section';
import { FormAlert } from '@/components/form-alert';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  changePasswordSchema,
  type ChangePasswordValues,
  profileSchema,
  type ProfileValues,
  toProfileValues,
  toUpdateMeInput,
} from '@/features/account/schemas';
import { PasswordInput } from '@/features/auth/components/password-input';
import { UserAvatar } from '@/features/auth/components/user-avatar';
import { ME_QUERY_KEY, useMe } from '@/features/auth/hooks/use-me';
import type { User } from '@/features/auth/types';
import { setServerErrors } from '@/lib/form-errors';
import { authService } from '@/services/auth.service';
import { userService } from '@/services/user.service';

export function AccountSettings() {
  const { data: user } = useMe();
  if (!user) return null;

  return (
    <div className='flex flex-col gap-8'>
      <ProfileForm user={user} />
      <ChangePasswordForm />
    </div>
  );
}

function ProfileForm({ user }: { user: User }) {
  const queryClient = useQueryClient();
  const form = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: toProfileValues(user),
  });
  const { errors, isDirty } = form.formState;

  useEffect(() => {
    form.reset(toProfileValues(user));
  }, [user, form]);

  const avatarPreview = (
    useWatch({ control: form.control, name: 'avatarUrl' }) ?? ''
  ).trim();
  const namePreview =
    (useWatch({ control: form.control, name: 'fullName' }) ?? '').trim() ||
    user.fullName;

  const updateProfile = useMutation({
    mutationFn: (values: ProfileValues) => {
      const body = toUpdateMeInput(values, user);
      if (Object.keys(body).length === 0) return Promise.resolve(user);
      return userService.updateMe(body);
    },
    onSuccess: (updated) => {
      queryClient.setQueryData(ME_QUERY_KEY, updated);
      form.reset(toProfileValues(updated));
      toast.success('Đã cập nhật thông tin tài khoản');
    },
    onError: (error) => {
      setServerErrors(form.setError, error, {
        fields: ['fullName', 'phone', 'avatarUrl'],
      });
    },
  });

  return (
    <FormSection
      title='Thông tin cá nhân'
      description='Tên và số điện thoại dùng để liên hệ khi giao hàng.'
    >
      <div className='flex items-center gap-4'>
        <UserAvatar
          user={{
            fullName: namePreview,
            avatarUrl: /^https?:\/\/.+/i.test(avatarPreview)
              ? avatarPreview
              : user.avatarUrl,
          }}
          className='size-14'
        />
        <div className='min-w-0'>
          <p className='truncate font-medium'>{user.fullName}</p>
          <p className='truncate text-sm text-muted-foreground'>{user.email}</p>
        </div>
      </div>

      <form
        noValidate
        onSubmit={form.handleSubmit((values) => updateProfile.mutate(values))}
      >
        <FieldGroup className='gap-5'>
          <Field>
            <FieldLabel htmlFor='profile-email'>Email</FieldLabel>
            <Input
              id='profile-email'
              value={user.email}
              disabled
              className='h-11 bg-muted/50'
            />
          </Field>

          <div className='grid gap-5 sm:grid-cols-2'>
            <Field data-invalid={!!errors.fullName}>
              <FieldLabel htmlFor='profile-fullName' required>
                Họ và tên
              </FieldLabel>
              <Input
                id='profile-fullName'
                autoComplete='name'
                className='h-11'
                aria-invalid={!!errors.fullName}
                {...form.register('fullName')}
              />
              <FieldError errors={[errors.fullName]} />
            </Field>

            <Field data-invalid={!!errors.phone}>
              <FieldLabel htmlFor='profile-phone'>Số điện thoại</FieldLabel>
              <Input
                id='profile-phone'
                type='tel'
                inputMode='tel'
                placeholder='0912345678'
                className='h-11'
                aria-invalid={!!errors.phone}
                {...form.register('phone')}
              />
              <FieldError errors={[errors.phone]} />
            </Field>
          </div>

          <Field data-invalid={!!errors.avatarUrl}>
            <FieldLabel htmlFor='profile-avatar'>Ảnh đại diện (URL)</FieldLabel>
            <Input
              id='profile-avatar'
              type='url'
              placeholder='https://...'
              className='h-11'
              aria-invalid={!!errors.avatarUrl}
              {...form.register('avatarUrl')}
            />
            <FieldError errors={[errors.avatarUrl]} />
          </Field>

          {errors.root?.server && (
            <FormAlert>{errors.root.server.message}</FormAlert>
          )}

          <div className='flex justify-end'>
            <Button
              type='submit'
              disabled={!isDirty || updateProfile.isPending}
              className='h-11 rounded-sm px-6 label-caps'
            >
              {updateProfile.isPending ? 'Đang lưu…' : 'Lưu thay đổi'}
            </Button>
          </div>
        </FieldGroup>
      </form>
    </FormSection>
  );
}

function ChangePasswordForm() {
  const form = useForm<ChangePasswordValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      oldPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });
  const { errors } = form.formState;

  const changePassword = useMutation({
    mutationFn: ({ oldPassword, newPassword }: ChangePasswordValues) =>
      authService.changePassword({ oldPassword, newPassword }),
    onSuccess: () => {
      form.reset();
      toast.success('Đổi mật khẩu thành công', {
        description: 'Các thiết bị khác đã được đăng xuất để bảo mật.',
      });
    },
    onError: (error) => {
      setServerErrors(form.setError, error, {
        fields: ['oldPassword', 'newPassword'],
      });
    },
  });

  return (
    <FormSection
      title='Đổi mật khẩu'
      description='Phiên hiện tại vẫn được giữ; các thiết bị khác sẽ cần đăng nhập lại.'
    >
      <form
        noValidate
        onSubmit={form.handleSubmit((values) => changePassword.mutate(values))}
      >
        <FieldGroup className='gap-5'>
          <Field data-invalid={!!errors.oldPassword}>
            <FieldLabel htmlFor='old-password' required>
              Mật khẩu hiện tại
            </FieldLabel>
            <PasswordInput
              id='old-password'
              autoComplete='current-password'
              className='h-11'
              aria-invalid={!!errors.oldPassword}
              {...form.register('oldPassword')}
            />
            <FieldError errors={[errors.oldPassword]} />
          </Field>

          <div className='grid gap-5 sm:grid-cols-2'>
            <Field data-invalid={!!errors.newPassword}>
              <FieldLabel htmlFor='new-password' required>
                Mật khẩu mới
              </FieldLabel>
              <PasswordInput
                id='new-password'
                autoComplete='new-password'
                className='h-11'
                aria-invalid={!!errors.newPassword}
                {...form.register('newPassword')}
              />
              <FieldError errors={[errors.newPassword]} />
            </Field>

            <Field data-invalid={!!errors.confirmPassword}>
              <FieldLabel htmlFor='confirm-new-password' required>
                Nhập lại mật khẩu mới
              </FieldLabel>
              <PasswordInput
                id='confirm-new-password'
                autoComplete='new-password'
                className='h-11'
                aria-invalid={!!errors.confirmPassword}
                {...form.register('confirmPassword')}
              />
              <FieldError errors={[errors.confirmPassword]} />
            </Field>
          </div>

          {errors.root?.server && (
            <FormAlert>{errors.root.server.message}</FormAlert>
          )}

          <div className='flex justify-end'>
            <Button
              type='submit'
              variant='outline'
              disabled={changePassword.isPending}
              className='h-11 rounded-sm border-foreground px-6 label-caps hover:bg-foreground hover:text-background'
            >
              {changePassword.isPending ? 'Đang cập nhật…' : 'Đổi mật khẩu'}
            </Button>
          </div>
        </FieldGroup>
      </form>
    </FormSection>
  );
}
