import { toProductCard } from './product-card';

const variant = (price: number, compareAtPrice: number | null, stock = 0) => ({
  price,
  compareAtPrice,
  stock,
});

describe('toProductCard', () => {
  it('bỏ mảng variants khỏi kết quả', () => {
    const card = toProductCard({ id: 'p1', variants: [variant(100, null)] });
    expect(card).not.toHaveProperty('variants');
    expect(card.id).toBe('p1');
  });

  it('inStock: còn ít nhất 1 variant có hàng', () => {
    expect(
      toProductCard({ variants: [variant(100, null), variant(200, null, 3)] })
        .inStock,
    ).toBe(true);
    expect(toProductCard({ variants: [variant(100, null)] }).inStock).toBe(
      false,
    );
    expect(toProductCard({ variants: [] }).inStock).toBe(false);
  });

  it('compareAtPrice: giá gạch của variant rẻ nhất, khớp với giá "Từ ..." trên thẻ', () => {
    const card = toProductCard({
      variants: [variant(300, 500), variant(200, 250), variant(400, null)],
    });
    expect(card.compareAtPrice).toBe(250);
  });

  it('compareAtPrice: null khi không có hoặc không lớn hơn giá bán', () => {
    expect(
      toProductCard({ variants: [variant(200, null)] }).compareAtPrice,
    ).toBeNull();
    expect(
      toProductCard({ variants: [variant(200, 200)] }).compareAtPrice,
    ).toBeNull();
  });
});
