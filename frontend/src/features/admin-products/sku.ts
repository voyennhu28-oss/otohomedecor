export const SKU_MAX_LENGTH = 50;

export function toSku(name: string) {
  return name
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/đ/gi, 'D')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '-')
    .replace(/^-+/, '')
    .slice(0, SKU_MAX_LENGTH)
    .replace(/-+$/, '');
}
