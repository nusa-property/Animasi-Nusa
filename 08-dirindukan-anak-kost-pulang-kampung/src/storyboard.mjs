// Membuat lembar gambar kunci. Pakai: node src/storyboard.mjs preview/storyboard.png 0.5 2.1 ...   (kolom: 6)
import { mkdtempSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { akar, bukaAnimasi } from './chrome.mjs';
const [keluar, ...d] = process.argv.slice(2); const f = mkdtempSync(join(tmpdir(), 'sb-'));
const c = await bukaAnimasi('master', { lebar: 1080, tinggi: 1920 });
try { for (const [i, t] of d.entries()) writeFileSync(join(f, `${String(i).padStart(3, '0')}.png`), await c.foto(Number(t))); } finally { await c.tutup(); }
const kol = Math.min(6, d.length); const h = spawnSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '1', '-i', join(f, '%03d.png'), '-vf', `scale=360:-1,tile=${kol}x${Math.ceil(d.length / kol)}:padding=10:color=white`, '-frames:v', '1', join(akar, keluar)], { encoding: 'utf8' });
if (h.status) throw new Error(h.stderr); console.log(keluar);
