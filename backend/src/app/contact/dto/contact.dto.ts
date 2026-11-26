import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import {
  emailSchema,
  fullNameSchema,
  phoneSchema,
} from '../../users/dto/user-fields';

export const CONTACT_MESSAGE_MIN = 10;
export const CONTACT_MESSAGE_MAX = 2000;
export const CONTACT_SUBJECT_MAX = 150;

export const contactSchema = z
  .object({
    fullName: fullNameSchema,
    email: emailSchema,
    phone: phoneSchema.optional(),
    subject: z.string().trim().max(CONTACT_SUBJECT_MAX).optional(),
    message: z
      .string()
      .trim()
      .min(
        CONTACT_MESSAGE_MIN,
        `Nội dung cần ít nhất ${CONTACT_MESSAGE_MIN} ký tự`,
      )
      .max(CONTACT_MESSAGE_MAX, `Nội dung tối đa ${CONTACT_MESSAGE_MAX} ký tự`),
  })
  .strict();

export class ContactDto extends createZodDto(contactSchema) {}
