// Memotret satu halaman HTML. Pakai: node src/foto-halaman.mjs lembar-karakter.html 1920 1500 preview/hasil.png [detik]
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { akar, bukaAnimasi } from './chrome.mjs';
const [halaman, l, t, keluar, detik = '0'] = process.argv.slice(2);
const c = await bukaAnimasi('master', { lebar: Number(l), tinggi: Number(t) }, halaman);
try { writeFileSync(join(akar, keluar), await c.foto(Number(detik))); console.log(keluar); } finally { await c.tutup(); }
