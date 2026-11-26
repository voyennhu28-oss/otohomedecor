'use client';

import { CheckmarkCircle02Icon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useMemo } from 'react';
import { useForm, useWatch } from 'react-hook-form';

import { FormAlert } from '@/components/form-alert';
import { Button } from '@/components/ui/button';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useMe } from '@/features/auth/hooks/use-me';
import {
  CONTACT_FIELDS,
  CONTACT_MESSAGE_MAX,
  contactSchema,
  EMPTY_CONTACT,
  toContactInput,
  type ContactValues,
} from '@/features/contact/schemas';
import { setServerErrors } from '@/lib/form-errors';
import { contactService } from '@/services/contact.service';

export function ContactForm() {
  const { data: me } = useMe();
  const prefill = useMemo<ContactValues | undefined>(
    () =>
      me
        ? {
            ...EMPTY_CONTACT,
            fullName: me.fullName,
            email: me.email,
            phone: me.phone ?? '',
          }
        : undefined,
    [me],
  );

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: EMPTY_CONTACT,
    values: prefill,
    resetOptions: { keepDirtyValues: true },
  });
  const { errors } = form.formState;
  const message = useWatch({ control: form.control, name: 'message' });

  const send = useMutation({
    mutationFn: (values: ContactValues) =>
      contactService.send(toContactInput(values)),
    onError: (error) =>
      setServerErrors(form.setError, error, { fields: CONTACT_FIELDS }),
  });

  if (send.isSuccess) {
    return (
      <div
        role='status'
        className='flex flex-col items-start gap-5 rounded-sm border bg-secondary/30 p-8'
      >
        <HugeiconsIcon
          icon={CheckmarkCircle02Icon}
          size={32}
          strokeWidth={1.5}
          aria-hidden
        />
        <div className='flex flex-col gap-2'>
          <h2 className='text-3xl'>Đã gửi tin nhắn</h2>
          <p className='max-w-[44ch] leading-relaxed text-muted-foreground'>
            Cảm ơn bạn đã nhắn cho O The o. Cửa hàng sẽ trả lời qua email{' '}
            <span className='font-medium text-foreground'>
              {send.variables.email}
            </span>{' '}
            sớm nhất có thể.
          </p>
        </div>
        <Button
          type='button'
          variant='outline'
          className='h-11 rounded-sm px-5 label-caps'
          onClick={() => {
            form.reset(prefill ?? EMPTY_CONTACT);
            send.reset();
          }}
        >
          Gửi tin nhắn khác
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={form.handleSubmit((values) => send.mutate(values))}
    >
      <FieldGroup className='gap-6'>
        <div className='grid gap-6 sm:grid-cols-2'>
          <Field data-invalid={!!errors.fullName}>
            <FieldLabel htmlFor='contact-fullName' required>
              Họ và tên
            </FieldLabel>
            <Input
              id='contact-fullName'
              autoComplete='name'
              className='h-11'
              aria-invalid={!!errors.fullName}
              {...form.register('fullName')}
            />
            <FieldError errors={[errors.fullName]} />
          </Field>

          <Field data-invalid={!!errors.email}>
            <FieldLabel htmlFor='contact-email' required>
              Email
            </FieldLabel>
            <Input
              id='contact-email'
              type='email'
              autoComplete='email'
              inputMode='email'
              className='h-11'
              aria-invalid={!!errors.email}
              {...form.register('email')}
            />
            <FieldError errors={[errors.email]} />
          </Field>
        </div>

        <div className='grid gap-6 sm:grid-cols-2'>
          <Field data-invalid={!!errors.phone}>
            <FieldLabel htmlFor='contact-phone'>Số điện thoại</FieldLabel>
            <Input
              id='contact-phone'
              type='tel'
              autoComplete='tel'
              inputMode='tel'
              placeholder='0912345678'
              className='h-11'
              aria-invalid={!!errors.phone}
              {...form.register('phone')}
            />
            <FieldError errors={[errors.phone]} />
          </Field>

          <Field data-invalid={!!errors.subject}>
            <FieldLabel htmlFor='contact-subject'>Chủ đề</FieldLabel>
            <Input
              id='contact-subject'
              placeholder='vd: Hỏi kích thước đèn'
              className='h-11'
              aria-invalid={!!errors.subject}
              {...form.register('subject')}
            />
            <FieldError errors={[errors.subject]} />
          </Field>
        </div>

        <Field data-invalid={!!errors.message}>
          <FieldLabel htmlFor='contact-message' required>
            Nội dung
          </FieldLabel>
          <Textarea
            id='contact-message'
            rows={6}
            maxLength={CONTACT_MESSAGE_MAX}
            placeholder='Bạn muốn hỏi về mẫu đèn, kích thước, độ sáng hay đặt làm theo yêu cầu…'
            aria-invalid={!!errors.message}
            aria-describedby='contact-message-count'
            {...form.register('message')}
          />
          {errors.message ? (
            <FieldError errors={[errors.message]} />
          ) : (
            <FieldDescription
              id='contact-message-count'
              className='text-right tabular-nums'
            >
              {message.length}/{CONTACT_MESSAGE_MAX}
            </FieldDescription>
          )}
        </Field>

        {errors.root?.server && (
          <FormAlert>{errors.root.server.message}</FormAlert>
        )}

        <Button
          type='submit'
          size='lg'
          disabled={send.isPending}
          className='h-14 w-full rounded-sm label-caps sm:w-auto sm:self-start sm:px-10'
        >
          {send.isPending ? 'Đang gửi…' : 'Gửi tin nhắn'}
        </Button>
      </FieldGroup>
    </form>
  );
}
