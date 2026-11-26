import type { ContactInput } from '@/features/contact/schemas';
import { api } from '@/lib/api-client';

export const contactService = {
  send: (body: ContactInput) => api.post<{ sent: true }>('/contact', body),
};
