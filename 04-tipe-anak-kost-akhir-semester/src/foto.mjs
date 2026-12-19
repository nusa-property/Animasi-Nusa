// Mengambil gambar PNG dari detik tertentu, untuk style frame dan pengecekan.
//   node src/foto.mjs 2.5 9.8        hasilnya di preview/foto-2.5.png dan preview/foto-9.8.png
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { akar, bukaAnimasi } from './chrome.mjs';
import './siapkan-aset.mjs';

await import(pathToFileURL(join(akar, 'konten.js')).href);
const detik = process.argv.slice(2).map(Number);
mkdirSync(join(akar, 'preview'), { recursive: true });
const chrome = await bukaAnimasi('master', globalThis.KONTEN.video);
try {
  for (const t of detik) {
    const keluar = join(akar, 'preview', `foto-${t}.png`);
    writeFileSync(keluar, await chrome.foto(t));
    console.log(keluar);
  }
} finally {
  await chrome.tutup();
}
