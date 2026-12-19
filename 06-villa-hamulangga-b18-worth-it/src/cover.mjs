// Merender cover.html menjadi hasil/cover-villa-hamulangga-b18.png (1080x1920).
// Pakai: node src/cover.mjs
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { akar, bukaAnimasi } from './chrome.mjs';

const c = await bukaAnimasi({ lebar: 1080, tinggi: 1920 }, { halaman: 'cover.html' });
try {
  writeFileSync(join(akar, 'hasil/cover-villa-hamulangga-b18.png'), await c.foto(0));
} finally {
  await c.tutup();
}
console.log('Selesai: hasil/cover-villa-hamulangga-b18.png');
