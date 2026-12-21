// Mengukur keras-lemahnya ucapan setiap 1/30 detik untuk gerak mulut. Hasil: src/vo-mulut.js
import { spawnSync } from 'node:child_process';
import { readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..'); const f = join(akar, 'aset/vo/siap'); const hasil = {};
for (const n of readdirSync(f).filter((x) => x.endsWith('.wav')).sort()) {
  const b = spawnSync('ffmpeg', ['-v', 'error', '-i', join(f, n), '-ac', '1', '-ar', '12000', '-f', 's16le', '-'], { maxBuffer: 1 << 26 }).stdout;
  const d = new Int16Array(b.buffer, b.byteOffset, b.length >> 1); const a = [];
  for (let i = 0; i < d.length; i += 400) { let s = 0; const z = d.subarray(i, i + 400); for (const v of z) s += v * v; a.push(Math.sqrt(s / z.length)); }
  const puncak = [...a].sort((p, q) => p - q)[Math.floor(a.length * 0.92)];
  hasil[n.slice(0, -4)] = a.map((v) => Math.round(Math.min(1, Math.max(0, v / puncak - 0.08)) * 100) / 100);
}
writeFileSync(join(akar, 'src/vo-mulut.js'), `// Dibuat otomatis oleh buat-mulut.mjs.\nglobalThis.VO_MULUT = ${JSON.stringify(hasil)};\n`);
