'use client';

import {
  Add01Icon,
  ArrowLeft01Icon,
  DeliveryTruck01Icon,
  DiscountTag01Icon,
  Location01Icon,
  ShoppingBag02Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';

import { FormSection } from '@/components/admin/form-section';
import { FormAlert } from '@/components/form-alert';
import { RemoteImage } from '@/components/remote-image';
import { Badge } from '@/components/ui/badge';
import { Button, buttonVariants } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Skeleton } from '@/components/ui/skeleton';
import { Textarea } from '@/components/ui/textarea';
import type { PaymentMethod } from '@/constants/orders';
import { AddressFormDialog } from '@/features/addresses/components/address-form-dialog';
import { useAddresses } from '@/features/addresses/hooks/use-addresses';
import { formatFullAddress } from '@/features/addresses/schemas';
import { useCartUI } from '@/features/cart/cart-ui';
import { useCart } from '@/features/cart/hooks/use-cart';
import {
  checkoutPreviewKey,
  useCheckoutPreview,
  usePlaceOrder,
} from '@/features/checkout/hooks/use-checkout';
import { formatDate, formatVND } from '@/lib/format';
import { cn } from '@/lib/utils';
import { checkoutService } from '@/services/checkout.service';

export function CheckoutManager() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const openCart = useCartUI((s) => s.openCart);

  const { data: cart, isPending: cartPending } = useCart();
  const { data: addresses, isPending: addressesPending } = useAddresses();

  const [selectedAddressID, setSelectedAddressID] = useState<string>('');
  const [addressDialogOpen, setAddressDialogOpen] = useState(false);

  const [withAssembly, setWithAssembly] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [appliedCode, setAppliedCode] = useState('');
  const [promoError, setPromoError] = useState<string | null>(null);
  const [applyingPromo, setApplyingPromo] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [note, setNote] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const effectiveAddressID =
    addresses?.find((a) => a.id === selectedAddressID)?.id ??
    addresses?.[0]?.id ??
    '';
  const assemblyAvailable = Boolean(
    cart?.items.some((line) => line.product?.requiresAssembly),
  );
  const assembly = withAssembly && assemblyAvailable;

  const previewInput = effectiveAddressID
    ? {
        addressID: effectiveAddressID,
        withAssembly: assembly,
        ...(appliedCode ? { promotionCode: appliedCode } : {}),
      }
    : null;

  const canPreview = Boolean(
    cart && cart.items.length > 0 && cart.canCheckout && effectiveAddressID,
  );
  const {
    data: preview,
    isPending: previewPending,
    isError: previewError,
    error: previewErrorObj,
  } = useCheckoutPreview(previewInput, canPreview);

  const placeOrder = usePlaceOrder();

  if (orderPlaced) {
    return (
      <div className='py-16 text-center text-sm text-muted-foreground'>
        Đang chuyển tới chi tiết đơn hàng…
      </div>
    );
  }

  if (cartPending || addressesPending) {
    return (
      <div className='grid gap-8 lg:grid-cols-12' role='status'>
        <div className='flex flex-col gap-6 lg:col-span-7'>
          <Skeleton className='h-48 rounded-sm' />
          <Skeleton className='h-48 rounded-sm' />
        </div>
        <Skeleton className='h-80 rounded-sm lg:col-span-5' />
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className='flex flex-col items-start gap-4 rounded-lg bg-secondary/40 p-10'>
        <div className='flex size-12 items-center justify-center rounded-sm bg-background'>
          <HugeiconsIcon icon={ShoppingBag02Icon} size={22} strokeWidth={1.5} />
        </div>
        <h2 className='font-heading text-3xl'>Giỏ hàng đang trống</h2>
        <p className='max-w-[46ch] text-sm text-muted-foreground'>
          Hãy thêm sản phẩm vào giỏ hàng trước khi tiến hành thanh toán.
        </p>
        <Link
          href='/products'
          className={cn(
            buttonVariants({ size: 'lg' }),
            'h-12 rounded-sm label-caps',
          )}
        >
          Khám phá sản phẩm
        </Link>
      </div>
    );
  }

  if (!cart.canCheckout) {
    return (
      <div className='flex flex-col items-start gap-4 rounded-sm border p-8'>
        <h2 className='font-heading text-2xl'>
          Giỏ hàng có sản phẩm chưa thể đặt
        </h2>
        <p className='text-sm text-muted-foreground'>
          Một số sản phẩm trong giỏ hiện đã hết hàng, vượt quá tồn kho hoặc
          ngừng bán. Vui lòng cập nhật giỏ hàng trước khi thanh toán.
        </p>
        <Button
          type='button'
          onClick={openCart}
          className='h-11 rounded-sm label-caps'
        >
          Mở giỏ hàng
        </Button>
      </div>
    );
  }

  const handleApplyPromo = async () => {
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setAppliedCode('');
      setPromoError(null);
      return;
    }
    if (!effectiveAddressID) {
      setPromoError('Vui lòng chọn địa chỉ nhận hàng trước');
      return;
    }

    setApplyingPromo(true);
    setPromoError(null);
    try {
      const nextInput = {
        addressID: effectiveAddressID,
        withAssembly: assembly,
        promotionCode: code,
      };
      const result = await checkoutService.preview(nextInput);
      setAppliedCode(code);
      setPromoInput(code);
      queryClient.setQueryData(checkoutPreviewKey(nextInput), result);
      toast.success(`Đã áp dụng mã ${code}`);
    } catch (err) {
      setPromoError(err instanceof Error ? err.message : 'Mã không hợp lệ');
    } finally {
      setApplyingPromo(false);
    }
  };

  const handleRemovePromo = () => {
    setAppliedCode('');
    setPromoInput('');
    setPromoError(null);
  };

  const focusAddressSection = () => {
    const section = document.getElementById('checkout-address');
    section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    section?.querySelector<HTMLElement>('input, button')?.focus({
      preventScroll: true,
    });
  };

  const handlePlaceOrder = () => {
    if (!effectiveAddressID) {
      if (addresses && addresses.length > 0) focusAddressSection();
      else setAddressDialogOpen(true);
      return;
    }
    if (previewError) {
      focusAddressSection();
      return;
    }
    if (!preview) return;
    placeOrder.mutate(
      {
        addressID: effectiveAddressID,
        withAssembly: assembly,
        promotionCode: appliedCode || undefined,
        paymentMethod,
        note: note.trim() || undefined,
      },
      {
        onSuccess: (result) => {
          setOrderPlaced(true);
          router.replace(`/account/orders/${result.order.orderNumber}`);
        },
      },
    );
  };

  const canSubmit =
    Boolean(effectiveAddressID) &&
    Boolean(preview) &&
    !previewError &&
    !placeOrder.isPending;
  const blockReason = !effectiveAddressID
    ? 'Thêm địa chỉ nhận hàng để đặt hàng.'
    : previewError
      ? 'Địa chỉ đang chọn chưa đặt được. Chọn địa chỉ khác hoặc nhắn cho cửa hàng.'
      : !preview
        ? 'Đang tính phí vận chuyển…'
        : null;
  const totalText = preview
    ? formatVND(preview.total)
    : formatVND(cart.subtotal);
  const totalLabel = preview
    ? 'Tổng thanh toán'
    : 'Tạm tính (chưa gồm phí ship)';
  const orderButtonLabel = placeOrder.isPending ? 'Đang đặt hàng…' : 'Đặt hàng';
  const orderButtonBusy =
    placeOrder.isPending || Boolean(effectiveAddressID && previewPending);

  return (
    <>
      <Link
        href='/products'
        className='mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground'
      >
        <HugeiconsIcon icon={ArrowLeft01Icon} size={16} strokeWidth={1.75} />
        Tiếp tục mua sắm
      </Link>

      <div className='grid items-start gap-8 lg:grid-cols-12'>
        <div className='flex min-w-0 flex-col gap-6 lg:col-span-7'>
          <FormSection
            id='checkout-address'
            title='Địa chỉ nhận hàng'
            description='Phí vận chuyển được tính theo tỉnh / thành phố nhận hàng.'
            actions={
              <Button
                type='button'
                variant='outline'
                size='sm'
                onClick={() => setAddressDialogOpen(true)}
                className='gap-1.5 rounded-sm text-xs'
              >
                <HugeiconsIcon icon={Add01Icon} size={14} strokeWidth={1.75} />
                Thêm địa chỉ
              </Button>
            }
          >
            {!addresses || addresses.length === 0 ? (
              <div className='flex flex-col items-start gap-3 rounded-sm bg-muted/40 p-5 text-sm'>
                <div className='flex items-center gap-2 font-medium'>
                  <HugeiconsIcon
                    icon={Location01Icon}
                    size={16}
                    strokeWidth={1.75}
                  />
                  Bạn chưa có địa chỉ nào
                </div>
                <p className='text-muted-foreground'>
                  Thêm địa chỉ nhận hàng để xem phí ship và thời gian giao dự
                  kiến.
                </p>
                <Button
                  type='button'
                  onClick={() => setAddressDialogOpen(true)}
                  className='h-11 rounded-sm px-5 label-caps'
                >
                  Thêm địa chỉ mới
                </Button>
              </div>
            ) : (
              <div className='grid gap-3'>
                {addresses.map((addr) => {
                  const selected = addr.id === effectiveAddressID;
                  return (
                    <label
                      key={addr.id}
                      className={cn(
                        'flex cursor-pointer items-start gap-3 rounded-sm border p-4 transition-colors',
                        selected
                          ? 'border-foreground bg-secondary/30'
                          : 'hover:border-foreground/40',
                      )}
                    >
                      <input
                        type='radio'
                        name='checkout-address'
                        checked={selected}
                        onChange={() => {
                          setSelectedAddressID(addr.id);
                          setPromoError(null);
                        }}
                        className='mt-1 accent-foreground'
                      />
                      <div className='min-w-0 flex-1 text-sm'>
                        <div className='flex flex-wrap items-center gap-2'>
                          <span className='font-medium'>{addr.fullName}</span>
                          <span className='text-muted-foreground tabular-nums'>
                            {addr.phone}
                          </span>
                          {addr.isDefault && (
                            <Badge variant='secondary' className='rounded-sm'>
                              Mặc định
                            </Badge>
                          )}
                        </div>
                        <p className='mt-1 text-muted-foreground'>
                          {formatFullAddress(addr)}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            )}
          </FormSection>

          <FormSection
            title={assemblyAvailable ? 'Lắp đặt & Khuyến mãi' : 'Mã giảm giá'}
            description={
              assemblyAvailable
                ? 'Tùy chọn dịch vụ lắp đặt tại nhà và áp dụng mã giảm giá.'
                : undefined
            }
          >
            {assemblyAvailable && (
              <label className='flex cursor-pointer items-start gap-3 rounded-sm border p-4 text-sm'>
                <Checkbox
                  checked={withAssembly}
                  onCheckedChange={(checked) =>
                    setWithAssembly(Boolean(checked))
                  }
                  className='mt-0.5'
                />
                <div>
                  <div className='font-medium'>Yêu cầu dịch vụ lắp đặt</div>
                  <p className='mt-0.5 text-xs text-muted-foreground'>
                    Áp dụng cho sản phẩm có hỗ trợ lắp đặt; phí cụ thể hiển thị
                    ở bảng tóm tắt.
                  </p>
                </div>
              </label>
            )}

            <div className='flex flex-col gap-2'>
              <label
                htmlFor='promo-code'
                className='flex items-center gap-1.5 text-sm font-medium'
              >
                <HugeiconsIcon
                  icon={DiscountTag01Icon}
                  size={15}
                  strokeWidth={1.75}
                />
                Mã giảm giá
              </label>
              <div className='flex gap-2'>
                <Input
                  id='promo-code'
                  value={promoInput}
                  placeholder='Nhập mã khuyến mãi'
                  disabled={applyingPromo || Boolean(appliedCode)}
                  onChange={(e) => {
                    setPromoInput(e.target.value.toUpperCase());
                    setPromoError(null);
                  }}
                  className='h-11 uppercase'
                />
                {appliedCode ? (
                  <Button
                    type='button'
                    variant='outline'
                    onClick={handleRemovePromo}
                    className='h-11 shrink-0 rounded-sm px-4'
                  >
                    Gỡ mã
                  </Button>
                ) : (
                  <Button
                    type='button'
                    variant='outline'
                    disabled={applyingPromo || !promoInput.trim()}
                    onClick={handleApplyPromo}
                    className='h-11 shrink-0 rounded-sm px-5'
                  >
                    {applyingPromo ? 'Đang kiểm tra…' : 'Áp dụng'}
                  </Button>
                )}
              </div>
              {promoError && (
                <p className='text-xs text-destructive'>{promoError}</p>
              )}
              {preview?.promotion && (
                <p className='text-xs text-foreground'>
                  Đang áp dụng{' '}
                  <span className='font-medium'>{preview.promotion.code}</span>{' '}
                  — {preview.promotion.name}
                </p>
              )}
            </div>
          </FormSection>

          <FormSection title='Phương thức thanh toán & Ghi chú'>
            <div className='grid gap-3'>
              <label
                className={cn(
                  'flex cursor-pointer items-start gap-3 rounded-sm border p-4 text-sm transition-colors',
                  paymentMethod === 'cod'
                    ? 'border-foreground bg-secondary/30'
                    : 'hover:border-foreground/40',
                )}
              >
                <input
                  type='radio'
                  name='payment-method'
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className='mt-1 accent-foreground'
                />
                <div>
                  <div className='font-medium'>
                    Thanh toán khi nhận hàng (COD)
                  </div>
                  <p className='mt-0.5 text-xs text-muted-foreground'>
                    Thanh toán bằng tiền mặt khi nhận hàng từ đơn vị vận chuyển.
                  </p>
                </div>
              </label>

              <label
                className={cn(
                  'flex cursor-pointer items-start gap-3 rounded-sm border p-4 text-sm transition-colors',
                  paymentMethod === 'bank_transfer'
                    ? 'border-foreground bg-secondary/30'
                    : 'hover:border-foreground/40',
                )}
              >
                <input
                  type='radio'
                  name='payment-method'
                  checked={paymentMethod === 'bank_transfer'}
                  onChange={() => setPaymentMethod('bank_transfer')}
                  className='mt-1 accent-foreground'
                />
                <div>
                  <div className='flex flex-wrap items-center gap-2 font-medium'>
                    Chuyển khoản ngân hàng (VietQR / SePay)
                    <Badge variant='secondary' className='rounded-sm'>
                      Xác nhận tự động
                    </Badge>
                  </div>
                  <p className='mt-0.5 text-xs text-muted-foreground'>
                    Quét mã QR ngay sau khi đặt; hệ thống tự động xác nhận đơn
                    khi nhận đúng số tiền và nội dung.
                  </p>
                </div>
              </label>
            </div>

            <div className='flex flex-col gap-2'>
              <label htmlFor='order-note' className='text-sm font-medium'>
                Ghi chú cho cửa hàng
              </label>
              <Textarea
                id='order-note'
                rows={3}
                maxLength={500}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder='VD: Giao giờ hành chính, gọi trước khi giao…'
                className='rounded-sm'
              />
            </div>
          </FormSection>
        </div>

        <aside className='lg:sticky lg:top-28 lg:col-span-5'>
          <FormSection title={`Đơn hàng (${cart.totalQuantity} sản phẩm)`}>
            <ul className='-my-2 divide-y'>
              {cart.items.map((line) => (
                <li key={line.variantID} className='flex gap-3 py-3 text-sm'>
                  <div className='relative size-14 shrink-0 overflow-hidden rounded-sm bg-secondary/45'>
                    {line.product?.imageUrl && (
                      <RemoteImage
                        src={line.product.imageUrl}
                        alt={line.product.name}
                        sizes='56px'
                        className='object-cover'
                      />
                    )}
                  </div>
                  <div className='min-w-0 flex-1'>
                    <p className='line-clamp-1 font-medium'>
                      {line.product?.name}
                    </p>
                    <p className='text-xs text-muted-foreground'>
                      {line.variant?.name} × {line.quantity}
                    </p>
                    {line.status === 'made_to_order' && (
                      <p className='mt-0.5 text-[11px] text-muted-foreground'>
                        Làm theo đơn (+{line.variant?.leadTimeDays ?? 0} ngày)
                      </p>
                    )}
                  </div>
                  <div className='shrink-0 font-medium tabular-nums'>
                    {formatVND(line.lineTotal)}
                  </div>
                </li>
              ))}
            </ul>

            {effectiveAddressID && previewError && (
              <FormAlert>{previewErrorObj.message}</FormAlert>
            )}

            {!preview && (
              <dl className='flex flex-col gap-2 border-t pt-4 text-sm'>
                <SummaryLine
                  label='Tạm tính'
                  value={formatVND(cart.subtotal)}
                />
                <SummaryLine
                  label='Phí vận chuyển'
                  value={
                    effectiveAddressID && previewPending
                      ? 'Đang tính…'
                      : 'Tính sau khi chọn địa chỉ'
                  }
                  muted
                />
                <div className='mt-1 flex items-baseline justify-between border-t pt-3'>
                  <dt className='font-medium'>{totalLabel}</dt>
                  <dd className='text-xl font-medium tabular-nums'>
                    {totalText}
                  </dd>
                </div>
              </dl>
            )}

            {preview && (
              <div className='flex flex-col gap-4 border-t pt-4'>
                <div className='flex items-start gap-2.5 rounded-sm bg-muted/50 p-3 text-xs text-muted-foreground'>
                  <HugeiconsIcon
                    icon={DeliveryTruck01Icon}
                    size={16}
                    strokeWidth={1.6}
                    className='mt-0.5 shrink-0 text-foreground'
                  />
                  <div>
                    <p className='font-medium text-foreground'>
                      {preview.shippingZone.name} · dự kiến giao{' '}
                      {formatDate(preview.expectedDeliveryAt)}
                    </p>
                    <p className='mt-0.5'>
                      Thời gian vận chuyển tiêu chuẩn{' '}
                      {preview.shippingZone.estimatedDays} ngày.
                    </p>
                  </div>
                </div>

                <dl className='flex flex-col gap-2 text-sm'>
                  <SummaryLine
                    label='Tạm tính'
                    value={formatVND(preview.subtotal)}
                  />
                  <SummaryLine
                    label='Phí vận chuyển'
                    value={
                      preview.shippingFee === 0
                        ? 'Miễn phí'
                        : formatVND(preview.shippingFee)
                    }
                  />
                  {preview.assemblyFee > 0 && (
                    <SummaryLine
                      label='Phí lắp đặt'
                      value={formatVND(preview.assemblyFee)}
                    />
                  )}
                  {preview.discount > 0 && (
                    <SummaryLine
                      label={
                        preview.promotion
                          ? `Giảm giá (${preview.promotion.code})`
                          : 'Giảm giá'
                      }
                      value={`−${formatVND(preview.discount)}`}
                    />
                  )}
                  <div className='mt-1 flex items-baseline justify-between border-t pt-3'>
                    <dt className='font-medium'>Tổng thanh toán</dt>
                    <dd className='text-xl font-medium tabular-nums'>
                      {formatVND(preview.total)}
                    </dd>
                  </div>
                </dl>
              </div>
            )}

            <div className='flex flex-col gap-2'>
              <Button
                type='button'
                size='lg'
                disabled={orderButtonBusy}
                aria-disabled={!canSubmit}
                aria-describedby={
                  blockReason ? 'order-block-reason' : undefined
                }
                onClick={handlePlaceOrder}
                className={cn(
                  'h-13 w-full rounded-sm label-caps',
                  !canSubmit && !orderButtonBusy && 'opacity-60',
                )}
              >
                {orderButtonLabel}
              </Button>
              {blockReason && (
                <p
                  id='order-block-reason'
                  className='text-center text-xs text-muted-foreground'
                >
                  {blockReason}
                </p>
              )}
            </div>
          </FormSection>
        </aside>
      </div>

      <div className='h-20 lg:hidden' aria-hidden />
      <div className='fixed inset-x-0 bottom-0 z-30 border-t bg-background/95 px-4 py-3 backdrop-blur lg:hidden'>
        <div className='mx-auto flex max-w-xl items-center gap-4'>
          <div className='min-w-0 flex-1'>
            <p className='truncate text-xs text-muted-foreground'>
              {totalLabel}
            </p>
            <p className='font-medium tabular-nums'>{totalText}</p>
          </div>
          <Button
            type='button'
            disabled={orderButtonBusy}
            aria-disabled={!canSubmit}
            onClick={handlePlaceOrder}
            className={cn(
              'h-12 shrink-0 rounded-sm px-6 label-caps',
              !canSubmit && !orderButtonBusy && 'opacity-60',
            )}
          >
            {orderButtonLabel}
          </Button>
        </div>
      </div>

      <AddressFormDialog
        open={addressDialogOpen}
        editing={null}
        onClose={() => setAddressDialogOpen(false)}
        onSaved={(saved) => setSelectedAddressID(saved.id)}
      />
    </>
  );
}

function SummaryLine({
  label,
  value,
  muted = false,
}: {
  label: string;
  value: string;
  muted?: boolean;
}) {
  return (
    <div className='flex justify-between gap-4'>
      <dt className='text-muted-foreground'>{label}</dt>
      <dd
        className={cn(
          'text-right tabular-nums',
          muted && 'text-muted-foreground',
        )}
      >
        {value}
      </dd>
    </div>
  );
}
