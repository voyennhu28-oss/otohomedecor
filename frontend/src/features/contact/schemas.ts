import { z } from 'zod';

import {
  emailField,
  fullNameField,
  optionalPhoneField,
} from '@/features/auth/schemas';

export const CONTACT_MESSAGE_MIN = 10;
export const CONTACT_MESSAGE_MAX = 2000;
export const CONTACT_SUBJECT_MAX = 150;

export const contactSchema = z.object({
  fullName: fullNameField,
  email: emailField,
  phone: optionalPhoneField,
  subject: z
    .string()
    .trim()
    .max(CONTACT_SUBJECT_MAX, `Chủ đề tối đa ${CONTACT_SUBJECT_MAX} ký tự`),
  message: z
    .string()
    .trim()
    .min(
      CONTACT_MESSAGE_MIN,
      `Nội dung cần ít nhất ${CONTACT_MESSAGE_MIN} ký tự`,
    )
    .max(CONTACT_MESSAGE_MAX, `Nội dung tối đa ${CONTACT_MESSAGE_MAX} ký tự`),
});

export type ContactValues = z.infer<typeof contactSchema>;

export const CONTACT_FIELDS = [
  'fullName',
  'email',
  'phone',
  'subject',
  'message',
] as const;

export type ContactInput = {
  fullName: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
};

export const EMPTY_CONTACT: ContactValues = {
  fullName: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export function toContactInput(values: ContactValues): ContactInput {
  const phone = values.phone.trim();
  const subject = values.subject.trim();
  return {
    fullName: values.fullName.trim(),
    email: values.email.trim(),
    ...(phone && { phone }),
    ...(subject && { subject }),
    message: values.message.trim(),
  };
}
