import type { Prisma } from '@prisma/client';
import { NOT_DELETED } from '../../common/prisma/prisma.service';

export const PRODUCT_CARD_SELECT = {
  id: true,
  name: true,
  slug: true,
  shortDescription: true,
  images: true,
  minPrice: true,
  maxPrice: true,
  colors: true,
  ratingAvg: true,
  ratingCount: true,
  soldCount: true,
  isFeatured: true,
  allowBackorder: true,
  variants: {
    where: { isActive: true, ...NOT_DELETED },
    select: { price: true, compareAtPrice: true, stock: true },
  },
} satisfies Prisma.ProductSelect;

interface CardVariant {
  price: number;
  compareAtPrice: number | null;
  stock: number;
}

export const toProductCard = <T extends { variants: CardVariant[] }>({
  variants,
  ...product
}: T) => {
  const cheapest = variants.reduce<CardVariant | undefined>(
    (min, variant) => (!min || variant.price < min.price ? variant : min),
    undefined,
  );
  const compareAtPrice =
    cheapest?.compareAtPrice && cheapest.compareAtPrice > cheapest.price
      ? cheapest.compareAtPrice
      : null;
  return {
    ...product,
    inStock: variants.some((variant) => variant.stock > 0),
    compareAtPrice,
  };
};
