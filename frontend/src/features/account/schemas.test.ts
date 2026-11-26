import { describe, expect, it } from 'vitest';

import type { User } from '@/features/auth/types';

import {
  changePasswordSchema,
  profileSchema,
  toProfileValues,
  toUpdateMeInput,
} from './schemas';

const SAMPLE_USER: User = {
  id: '6738a1f0c2b4e9a1d0f00001',
  email: 'an.nguyen@example.com',
  fullName: 'Nguyễn Văn An',
  phone: '0912345678',
  avatarUrl: null,
  role: 'customer',
  status: 'active',
  wishlistProductIDs: [],
  deletedAt: null,
  createdAt: '2026-11-17T08:00:00.000Z',
  updatedAt: '2026-11-17T08:00:00.000Z',
};

describe('account schemas', () => {
  it('validates profile input and builds minimal PATCH /me payload', () => {
    const parsed = profileSchema.safeParse({
      fullName: 'Nguyễn Văn An',
      phone: '',
      avatarUrl: 'https://res.cloudinary.com/demo/avatar.jpg',
    });
    expect(parsed.success).toBe(true);

    const patch = toUpdateMeInput(
      {
        fullName: 'Nguyễn Văn An',
        phone: '',
        avatarUrl: 'https://res.cloudinary.com/demo/avatar.jpg',
      },
      SAMPLE_USER,
    );
    expect(patch).toEqual({
      phone: null,
      avatarUrl: 'https://res.cloudinary.com/demo/avatar.jpg',
    });
    expect(toProfileValues(SAMPLE_USER)).toEqual({
      fullName: 'Nguyễn Văn An',
      phone: '0912345678',
      avatarUrl: '',
    });
  });

  it('rejects invalid avatar URL', () => {
    const parsed = profileSchema.safeParse({
      fullName: 'An',
      phone: '',
      avatarUrl: 'ftp://example.com/a.jpg',
    });
    expect(parsed.success).toBe(false);
  });

  it('requires newPassword to differ from oldPassword and match confirmPassword', () => {
    const same = changePasswordSchema.safeParse({
      oldPassword: 'password123',
      newPassword: 'password123',
      confirmPassword: 'password123',
    });
    expect(same.success).toBe(false);

    const mismatch = changePasswordSchema.safeParse({
      oldPassword: 'password123',
      newPassword: 'newpassword123',
      confirmPassword: 'otherpassword',
    });
    expect(mismatch.success).toBe(false);

    const valid = changePasswordSchema.safeParse({
      oldPassword: 'password123',
      newPassword: 'newpassword123',
      confirmPassword: 'newpassword123',
    });
    expect(valid.success).toBe(true);
  });
});
