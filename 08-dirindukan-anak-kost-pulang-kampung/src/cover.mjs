// Membuat cover 9:16 (PNG) dari cover.html.
// Pakai: node src/cover.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { akar, bukaAnimasi } from './chrome.mjs';

mkdirSync(join(akar, 'hasil'), { recursive: true });
const keluar = join(akar, 'hasil', 'cover-dirindukan-anak-kost-pulang-kampung.png');
const c = await bukaAnimasi('master', { lebar: 1080, tinggi: 1920 }, 'cover.html');
try { writeFileSync(keluar, await c.foto(0)); console.log(`Cover selesai: ${keluar}`); } finally { await c.tutup(); }
