// Mengumpulkan SVG di folder aset menjadi src/aset-svg.js,
// supaya index.html bisa dibuka langsung tanpa server.
// Dijalankan otomatis oleh render.mjs.
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const hasil = {};
for (const folder of ['orang', 'benda', 'logo']) {
  if (!existsSync(join(akar, 'aset', folder))) continue;
  for (const f of readdirSync(join(akar, 'aset', folder)).filter((n) => n.endsWith('.svg')).sort()) {
    hasil[`${folder}/${f.slice(0, -4)}`] = readFileSync(join(akar, 'aset', folder, f), 'utf8')
      .replace(/^[\s\S]*?<svg[^>]*>/, '')
      .replace(/<\/svg>\s*$/, '')
      .replace(/<title[^>]*>.*?<\/title>/, '')
      .trim();
  }
}
writeFileSync(join(akar, 'src/aset-svg.js'),
  `// Dibuat otomatis oleh siapkan-aset.mjs. Jangan diedit langsung.\nglobalThis.ASET = ${JSON.stringify(hasil, null, 1)};\n`);
console.log(`Aset SVG siap: ${Object.keys(hasil).length} file`);
