'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm, useWatch } from 'react-hook-form';

import { FormAlert } from '@/components/form-alert';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select';
import { PROVINCES } from '@/constants/shipping';
import {
  useCreateAddress,
  useProvinces,
  useUpdateAddress,
} from '@/features/addresses/hooks/use-addresses';
import {
  ADDRESS_FIELDS,
  addressSchema,
  type AddressValues,
  toAddressInput,
  toAddressValues,
  toUpdateAddressInput,
} from '@/features/addresses/schemas';
import type { Address } from '@/features/addresses/types';
import { setServerErrors } from '@/lib/form-errors';

export function AddressFormDialog({
  open,
  editing,
  onClose,
  onSaved,
}: {
  open: boolean;
  editing: Address | null;
  onClose: () => void;
  onSaved?: (address: Address) => void;
}) {
  const { data: provinces } = useProvinces();
  const create = useCreateAddress();
  const update = useUpdateAddress();
  const pending = create.isPending || update.isPending;

  const form = useForm<AddressValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: toAddressValues(editing),
  });
  const { errors } = form.formState;

  useEffect(() => {
    if (open) {
      form.reset(toAddressValues(editing));
    }
  }, [open, editing, form]);

  const selectedProvince =
    useWatch({ control: form.control, name: 'province' }) ?? 'Hồ Chí Minh';
  const isDefault = useWatch({ control: form.control, name: 'isDefault' });
  const provinceMeta = provinces?.find((p) => p.name === selectedProvince);
  const provinceList =
    provinces ??
    PROVINCES.map((name) => ({
      name,
      supported: true,
    }));

  const submit = (values: AddressValues) => {
    if (editing) {
      const body = toUpdateAddressInput(values, editing);
      if (Object.keys(body).length === 0) {
        onClose();
        return;
      }
      update.mutate(
        { id: editing.id, body },
        {
          onSuccess: (saved) => {
            onSaved?.(saved);
            onClose();
          },
          onError: (err) =>
            setServerErrors(form.setError, err, { fields: ADDRESS_FIELDS }),
        },
      );
      return;
    }

    create.mutate(toAddressInput(values), {
      onSuccess: (saved) => {
        onSaved?.(saved);
        onClose();
      },
      onError: (err) =>
        setServerErrors(form.setError, err, { fields: ADDRESS_FIELDS }),
    });
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !next && !pending && onClose()}>
      <DialogContent className='rounded-sm sm:max-w-lg'>
        <DialogHeader>
          <DialogTitle className='text-2xl'>
            {editing ? 'Sửa địa chỉ' : 'Thêm địa chỉ mới'}
          </DialogTitle>
          <DialogDescription>
            Thông tin người nhận dùng cho giao hàng và tính phí vận chuyển.
          </DialogDescription>
        </DialogHeader>

        <form noValidate onSubmit={form.handleSubmit(submit)}>
          <FieldGroup className='gap-4'>
            <div className='grid gap-4 sm:grid-cols-2'>
              <Field data-invalid={!!errors.fullName}>
                <FieldLabel htmlFor='addr-fullName' required>
                  Người nhận
                </FieldLabel>
                <Input
                  id='addr-fullName'
                  placeholder='Nguyễn Văn An'
                  aria-invalid={!!errors.fullName}
                  {...form.register('fullName')}
                />
                <FieldError errors={[errors.fullName]} />
              </Field>

              <Field data-invalid={!!errors.phone}>
                <FieldLabel htmlFor='addr-phone' required>
                  Số điện thoại
                </FieldLabel>
                <Input
                  id='addr-phone'
                  type='tel'
                  inputMode='tel'
                  placeholder='0912345678'
                  aria-invalid={!!errors.phone}
                  {...form.register('phone')}
                />
                <FieldError errors={[errors.phone]} />
              </Field>
            </div>

            <Field data-invalid={!!errors.province}>
              <FieldLabel htmlFor='addr-province' required>
                Tỉnh / Thành phố
              </FieldLabel>
              <NativeSelect
                id='addr-province'
                aria-invalid={!!errors.province}
                value={selectedProvince}
                onChange={(e) =>
                  form.setValue(
                    'province',
                    e.target.value as (typeof PROVINCES)[number],
                    { shouldValidate: true },
                  )
                }
                className='[&_select]:w-full [&_select]:rounded-sm'
              >
                {provinceList.map((p) => (
                  <NativeSelectOption key={p.name} value={p.name}>
                    {p.supported ? p.name : `${p.name} (chưa hỗ trợ giao hàng)`}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
              {provinceMeta && !provinceMeta.supported && (
                <p className='text-xs text-destructive'>
                  Khu vực này hiện chưa nằm trong vùng giao hàng hoạt động.
                </p>
              )}
              <FieldError errors={[errors.province]} />
            </Field>

            <div className='grid gap-4 sm:grid-cols-2'>
              <Field data-invalid={!!errors.district}>
                <FieldLabel htmlFor='addr-district'>Quận / Huyện</FieldLabel>
                <Input
                  id='addr-district'
                  placeholder='Quận 1'
                  aria-invalid={!!errors.district}
                  {...form.register('district')}
                />
                <FieldError errors={[errors.district]} />
              </Field>

              <Field data-invalid={!!errors.ward}>
                <FieldLabel htmlFor='addr-ward' required>
                  Phường / Xã
                </FieldLabel>
                <Input
                  id='addr-ward'
                  placeholder='Phường Bến Thành'
                  aria-invalid={!!errors.ward}
                  {...form.register('ward')}
                />
                <FieldError errors={[errors.ward]} />
              </Field>
            </div>

            <Field data-invalid={!!errors.street}>
              <FieldLabel htmlFor='addr-street' required>
                Số nhà, tên đường
              </FieldLabel>
              <Input
                id='addr-street'
                placeholder='12 Lê Lợi'
                aria-invalid={!!errors.street}
                {...form.register('street')}
              />
              <FieldError errors={[errors.street]} />
            </Field>

            {!editing && (
              <label className='flex cursor-pointer items-center gap-2.5 text-sm'>
                <Checkbox
                  checked={Boolean(isDefault)}
                  onCheckedChange={(checked) =>
                    form.setValue('isDefault', Boolean(checked))
                  }
                />
                <span>Đặt làm địa chỉ mặc định</span>
              </label>
            )}

            {errors.root?.server && (
              <FormAlert>{errors.root.server.message}</FormAlert>
            )}
          </FieldGroup>

          <DialogFooter className='mt-6'>
            <Button
              type='button'
              variant='outline'
              size='sm'
              className='rounded-sm'
              disabled={pending}
              onClick={onClose}
            >
              Hủy
            </Button>
            <Button
              type='submit'
              size='sm'
              className='rounded-sm'
              disabled={pending}
            >
              {pending
                ? 'Đang lưu…'
                : editing
                  ? 'Lưu thay đổi'
                  : 'Thêm địa chỉ'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
