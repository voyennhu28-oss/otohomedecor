import { existsSync } from 'node:fs';
import { join } from 'node:path';

export type LampPhotos = { on: string; off: string | null };

const ON_PHOTO = '/images/anh-sang-toi.png';
const OFF_PHOTO = '/images/anh-den-tat.png';

export function getLampPhotos(): LampPhotos {
  const hasOff = existsSync(join(process.cwd(), 'public', OFF_PHOTO));
  return { on: ON_PHOTO, off: hasOff ? OFF_PHOTO : null };
}
