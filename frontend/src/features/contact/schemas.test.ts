import { describe, expect, it } from 'vitest';

import {
  contactSchema,
  EMPTY_CONTACT,
  toContactInput,
} from '@/features/contact/schemas';

const valid = {
  ...EMPTY_CONTACT,
  fullName: '  Nguyễn Văn An ',
  email: 'an@example.com',
  message: 'Cho mình hỏi đèn sò điệp size M cao bao nhiêu?',
};

describe('contactSchema', () => {
  it('chỉ cần họ tên, email, nội dung', () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it('báo lỗi đúng field', () => {
    const result = contactSchema.safeParse({
      ...valid,
      email: 'sai',
      phone: '123',
      message: 'ngắn',
    });
    expect(result.success).toBe(false);
    const paths = result.error?.issues.map((issue) => issue.path[0]);
    expect(paths).toEqual(
      expect.arrayContaining(['email', 'phone', 'message']),
    );
  });

  it('nội dung quá 2000 ký tự → lỗi', () => {
    expect(
      contactSchema.safeParse({ ...valid, message: 'a'.repeat(2001) }).success,
    ).toBe(false);
  });
});

describe('toContactInput', () => {
  it('bỏ số điện thoại và chủ đề trống, cắt khoảng trắng', () => {
    expect(toContactInput(valid)).toEqual({
      fullName: 'Nguyễn Văn An',
      email: 'an@example.com',
      message: valid.message,
    });
  });

  it('giữ số điện thoại và chủ đề khi có', () => {
    expect(
      toContactInput({ ...valid, phone: ' 0912345678 ', subject: ' Hỏi giá ' }),
    ).toMatchObject({ phone: '0912345678', subject: 'Hỏi giá' });
  });
});
