import { describe, expect, it } from 'vitest';

import { pickShowcase, SHOWCASE_LIMIT } from '@/features/catalog/showcase';

const make = (flags: boolean[]) =>
  flags.map((isFeatured, index) => ({ id: `c${index}`, isFeatured }));

describe('pickShowcase', () => {
  it(`tối đa ${SHOWCASE_LIMIT} bộ sưu tập`, () => {
    expect(pickShowcase(make(Array(7).fill(false)))).toHaveLength(
      SHOWCASE_LIMIT,
    );
  });

  it('bộ nổi bật lên trước, còn chỗ thì thêm bộ thường theo thứ tự cũ', () => {
    const ids = pickShowcase(make([false, true, false, false, true])).map(
      (collection) => collection.id,
    );
    expect(ids).toEqual(['c1', 'c4', 'c0', 'c2']);
  });

  it('nhiều bộ nổi bật hơn giới hạn thì chỉ lấy bộ nổi bật', () => {
    const picked = pickShowcase(make([true, true, true, true, true, false]));
    expect(picked.every((collection) => collection.isFeatured)).toBe(true);
  });

  it('ít hơn giới hạn thì trả đủ những gì có', () => {
    expect(pickShowcase(make([false, true]))).toHaveLength(2);
    expect(pickShowcase([])).toEqual([]);
  });
});
