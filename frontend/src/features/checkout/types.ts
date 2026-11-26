import type { PaymentMethod } from '@/constants/orders';
import type { Order, ShippingAddress } from '@/features/orders/types';
import type { PromotionType } from '@/features/promotions/types';

export type CheckoutPreviewInput = {
  addressID: string;
  promotionCode?: string;
  withAssembly?: boolean;
};

export type CheckoutInput = CheckoutPreviewInput & {
  paymentMethod: PaymentMethod;
  note?: string;
};

export type CheckoutPreviewItem = {
  variantID: string;
  name: string;
  variantName: string;
  sku: string;
  imageUrl: string | null;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
  assemblyFee: number;
  madeToOrder: boolean;
};

export type CheckoutPreview = {
  items: CheckoutPreviewItem[];
  shippingAddress: ShippingAddress;
  shippingZone: { name: string; estimatedDays: number };
  promotion: { code: string; name: string; type: PromotionType } | null;
  subtotal: number;
  shippingFee: number;
  assemblyFee: number;
  discount: number;
  total: number;
  expectedDeliveryAt: string;
};

export type TransferInfo = {
  bank: string;
  accountNumber: string;
  accountName: string;
  amount: number;
  content: string;
  qrUrl: string;
  expiresAt: string;
};

export type CheckoutResult = {
  order: Order;
  payment: TransferInfo | null;
};
