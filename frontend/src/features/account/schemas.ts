import { z } from 'zod';

import {
  fullNameField,
  optionalPhoneField,
  passwordField,
} from '@/features/auth/schemas';
import type { User } from '@/features/auth/types';
import type { UpdateMeInput } from '@/services/user.service';

export const avatarUrlField = z
  .string()
  .trim()
  .refine(
    (value) => value === '' || /^https?:\/\/.+/i.test(value),
    'URL ảnh phải bắt đầu bằng http:// hoặc https://',
  );

export const profileSchema = z.object({
  fullName: fullNameField,
  phone: optionalPhoneField,
  avatarUrl: avatarUrlField,
});

export type ProfileValues = z.infer<typeof profileSchema>;

export function toProfileValues(user: User): ProfileValues {
  return {
    fullName: user.fullName,
    phone: user.phone ?? '',
    avatarUrl: user.avatarUrl ?? '',
  };
}

export function toUpdateMeInput(
  values: ProfileValues,
  original: User,
): UpdateMeInput {
  const body: UpdateMeInput = {};
  const fullName = values.fullName.trim();
  const phone = values.phone.trim();
  const avatarUrl = values.avatarUrl.trim();

  if (fullName !== original.fullName) body.fullName = fullName;
  if (phone !== (original.phone ?? '')) body.phone = phone || null;
  if (avatarUrl !== (original.avatarUrl ?? ''))
    body.avatarUrl = avatarUrl || null;

  return body;
}

export const changePasswordSchema = z
  .object({
    oldPassword: z.string().min(1, 'Nhập mật khẩu hiện tại'),
    newPassword: passwordField,
    confirmPassword: z.string().min(1, 'Nhập lại mật khẩu mới'),
  })
  .refine((values) => values.newPassword !== values.oldPassword, {
    message: 'Mật khẩu mới phải khác mật khẩu hiện tại',
    path: ['newPassword'],
  })
  .refine((values) => values.newPassword === values.confirmPassword, {
    message: 'Mật khẩu nhập lại không khớp',
    path: ['confirmPassword'],
  });

export type ChangePasswordValues = z.infer<typeof changePasswordSchema>;
