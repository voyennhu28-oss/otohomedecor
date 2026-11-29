export const STORE_INFO = {
  address: '',
  phone: '',
  zalo: '',
  email: '',
  hours: '',
  facebook: 'https://www.facebook.com/OTo.homedecor.voso',
  instagram: '',
} satisfies Record<string, string>;

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;

export const zaloHref = (phone: string) =>
  `https://zalo.me/${phone.replace(/\D/g, '')}`;
