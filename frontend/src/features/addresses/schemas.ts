import { z } from 'zod';

import { PROVINCES } from '@/constants/shipping';
import type {
  Address,
  AddressInput,
  UpdateAddressInput,
} from '@/features/addresses/types';
import { fullNameField, PHONE_PATTERN } from '@/features/auth/schemas';

export const addressSchema = z.object({
  fullName: fullNameField,
  phone: z
    .string()
    .trim()
    .regex(PHONE_PATTERN, 'Số điện thoại gồm 10 số, bắt đầu bằng 0 hoặc +84'),
  province: z.enum(PROVINCES, { error: 'Chọn tỉnh / thành phố' }),
  district: z.string().trim().max(100, 'Quận / huyện tối đa 100 ký tự'),
  ward: z
    .string()
    .trim()
    .min(1, 'Nhập phường / xã')
    .max(100, 'Phường / xã tối đa 100 ký tự'),
  street: z
    .string()
    .trim()
    .min(1, 'Nhập số nhà, tên đường')
    .max(200, 'Địa chỉ tối đa 200 ký tự'),
  isDefault: z.boolean(),
});

export type AddressValues = z.infer<typeof addressSchema>;

export const ADDRESS_FIELDS = [
  'fullName',
  'phone',
  'province',
  'district',
  'ward',
  'street',
] as const;

export function toAddressValues(address?: Address | null): AddressValues {
  if (!address) {
    return {
      fullName: '',
      phone: '',
      province: 'Hồ Chí Minh',
      district: '',
      ward: '',
      street: '',
      isDefault: false,
    };
  }
  return {
    fullName: address.fullName,
    phone: address.phone,
    province: (PROVINCES.includes(
      address.province as (typeof PROVINCES)[number],
    )
      ? address.province
      : 'Hồ Chí Minh') as (typeof PROVINCES)[number],
    district: address.district ?? '',
    ward: address.ward,
    street: address.street,
    isDefault: address.isDefault,
  };
}

export function toAddressInput(values: AddressValues): AddressInput {
  const district = values.district.trim();
  return {
    fullName: values.fullName.trim(),
    phone: values.phone.trim(),
    province: values.province,
    ...(district ? { district } : {}),
    ward: values.ward.trim(),
    street: values.street.trim(),
    ...(values.isDefault ? { isDefault: true } : {}),
  };
}

export function toUpdateAddressInput(
  values: AddressValues,
  original: Address,
): UpdateAddressInput {
  const body: UpdateAddressInput = {};
  const fullName = values.fullName.trim();
  const phone = values.phone.trim();
  const district = values.district.trim();
  const ward = values.ward.trim();
  const street = values.street.trim();

  if (fullName !== original.fullName) body.fullName = fullName;
  if (phone !== original.phone) body.phone = phone;
  if (values.province !== original.province) body.province = values.province;
  if (district !== (original.district ?? '')) body.district = district || null;
  if (ward !== original.ward) body.ward = ward;
  if (street !== original.street) body.street = street;

  return body;
}

export function formatFullAddress(
  address: Pick<Address, 'street' | 'ward' | 'district' | 'province'>,
) {
  return [address.street, address.ward, address.district, address.province]
    .filter(Boolean)
    .join(', ');
}
