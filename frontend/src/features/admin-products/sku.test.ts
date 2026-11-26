import { describe, expect, it } from 'vitest';

import { SKU_MAX_LENGTH, toSku } from '@/features/admin-products/sku';

describe('toSku', () => {
  it.each([
    ['Đèn sò điệp - Size M', 'DEN-SO-DIEP-SIZE-M'],
    ['  đèn   vỏ ốc  ', 'DEN-VO-OC'],
    ['Xà cừ (trắng ngà) / 30cm', 'XA-CU-TRANG-NGA-30CM'],
    ['Ánh sáng ấm 3000K', 'ANH-SANG-AM-3000K'],
    ['---', ''],
    ['', ''],
  ])('%j → %j', (name, sku) => {
    expect(toSku(name)).toBe(sku);
  });

  it('khớp định dạng SKU của backend', () => {
    expect(toSku('Đèn trần Ỷ Lan – bản đặc biệt!')).toMatch(/^[A-Z0-9_-]+$/);
  });

  it(`cắt còn tối đa ${SKU_MAX_LENGTH} ký tự, không để gạch nối ở cuối`, () => {
    const sku = toSku(`${'a'.repeat(49)} bcd`);
    expect(sku.length).toBeLessThanOrEqual(SKU_MAX_LENGTH);
    expect(sku.endsWith('-')).toBe(false);
  });
});
