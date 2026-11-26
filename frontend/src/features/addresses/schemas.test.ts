import { describe, expect, it } from 'vitest';

import type { Address } from './types';
import {
  addressSchema,
  formatFullAddress,
  toAddressInput,
  toAddressValues,
  toUpdateAddressInput,
} from './schemas';

const SAMPLE_ADDRESS: Address = {
  id: '6738c0a0c2b4e9a1d0f00201',
  userID: '6738a1f0c2b4e9a1d0f00001',
  fullName: 'Nguyễn Văn An',
  phone: '0912345678',
  province: 'Hồ Chí Minh',
  district: null,
  ward: 'Phường Bến Thành',
  street: '12 Lê Lợi',
  isDefault: true,
  createdAt: '2026-11-17T08:00:00.000Z',
  updatedAt: '2026-11-17T08:00:00.000Z',
};

describe('address schemas', () => {
  it('validates and transforms create payload without empty district', () => {
    const values = {
      fullName: ' Nguyễn Văn An ',
      phone: '0912345678',
      province: 'Hồ Chí Minh' as const,
      district: '',
      ward: 'Phường Bến Thành',
      street: '12 Lê Lợi',
      isDefault: true,
    };
    expect(addressSchema.safeParse(values).success).toBe(true);
    expect(toAddressInput(values)).toEqual({
      fullName: 'Nguyễn Văn An',
      phone: '0912345678',
      province: 'Hồ Chí Minh',
      ward: 'Phường Bến Thành',
      street: '12 Lê Lợi',
      isDefault: true,
    });
  });

  it('builds minimal update payload without isDefault', () => {
    const patch = toUpdateAddressInput(
      {
        fullName: 'Nguyễn Văn An',
        phone: '0912345678',
        province: 'Hà Nội',
        district: 'Quận Hoàn Kiếm',
        ward: 'Phường Bến Thành',
        street: '12 Lê Lợi',
        isDefault: false,
      },
      SAMPLE_ADDRESS,
    );
    expect(patch).toEqual({
      province: 'Hà Nội',
      district: 'Quận Hoàn Kiếm',
    });
  });

  it('formats full address omitting null district', () => {
    expect(formatFullAddress(SAMPLE_ADDRESS)).toBe(
      '12 Lê Lợi, Phường Bến Thành, Hồ Chí Minh',
    );
  });

  it('form mới không chọn sẵn tỉnh và bắt chọn tỉnh', () => {
    const empty = toAddressValues();
    expect(empty.province).toBe('');
    const result = addressSchema.safeParse({
      ...empty,
      fullName: 'An',
      phone: '0912345678',
      ward: 'Phường 1',
      street: '12 Lê Lợi',
    });
    expect(result.success).toBe(false);
    expect(result.error?.issues.map((issue) => issue.path[0])).toEqual([
      'province',
    ]);
  });

  it('địa chỉ cũ có tỉnh không còn trong danh sách thì để trống cho chọn lại', () => {
    expect(
      toAddressValues({ ...SAMPLE_ADDRESS, province: 'Tỉnh cũ' }).province,
    ).toBe('');
  });
});
