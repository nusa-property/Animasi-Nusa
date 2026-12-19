// Menyamakan volume VO dan menyimpan salinannya dengan nama sederhana di aset/vo/siap/.
// File asli dari ElevenLabs tidak diubah. Jalankan lagi setiap kali klip VO diganti.
// Pakai: node src/siapkan-vo.mjs
// File 07-12 dipotong menjadi enam klip berdasarkan lima jeda di antara kalimatnya.
import { mkdirSync, readdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const TARGET_LUFS = -16;
const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const asal = join(akar, 'aset/vo');
const tujuan = join(asal, 'siap');
mkdirSync(tujuan, { recursive: true });

function ffmpeg(args) {
  const h = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-y', ...args], { encoding: 'utf8' });
  if (h.status !== 0) throw new Error(h.stderr);
  return h.stderr;
}
function ukur(berkas) {
  const log = ffmpeg(['-i', `file:${berkas}`, '-af', 'ebur128=peak=true', '-f', 'null', '-']);
  const ringkasan = log.slice(log.lastIndexOf('Summary:'));
  return {
    lufs: Number(ringkasan.match(/I:\s+(-?[\d.]+) LUFS/)[1]),
    puncak: Number(ringkasan.match(/Peak:\s+(-?[\d.]+) dBFS/)[1]),
  };
}

const semua = readdirSync(asal);
for (const no of [1, 2, 3, 4, 5, 6, 13, 14]) {
  const cocok = semua.filter((f) => f.startsWith(`#${no} `) && /\.(mp3|wav)$/i.test(f));
  if (cocok.length !== 1) throw new Error(`Harus ada tepat satu file untuk klip #${no}, ditemukan ${cocok.length}`);
  const sumber = join(asal, cocok[0]);
  const keluar = join(tujuan, `${String(no).padStart(2, '0')}.wav`);
  const awal = ukur(sumber);
  const naik = (TARGET_LUFS - awal.lufs).toFixed(2);
  // Limiter menjaga puncak suara supaya tidak pecah setelah volumenya dinaikkan.
  ffmpeg(['-i', `file:${sumber}`, '-af', `aresample=48000,volume=${naik}dB,alimiter=limit=0.79:attack=3:release=60:level=false`,
    '-ar', '48000', '-ac', '1', '-c:a', 'pcm_s16le', keluar]);
  const akhir = ukur(keluar);
  console.log(`${String(no).padStart(2, '0')}: ${awal.lufs} -> ${akhir.lufs} LUFS, puncak ${akhir.puncak} dBFS`);
}

// Enam layanan: satu file, satu tingkat volume, lalu dipotong di setiap jeda.
const gabungan = semua.filter((f) => /^#7\D+12 /.test(f) && /\.(mp3|wav)$/i.test(f));
if (gabungan.length !== 1) throw new Error(`Harus ada tepat satu file untuk klip #7-12, ditemukan ${gabungan.length}`);
const sumberLayanan = join(asal, gabungan[0]);
const log = ffmpeg(['-i', `file:${sumberLayanan}`, '-af', 'silencedetect=n=-42dB:d=0.35', '-f', 'null', '-']);
const total = Number(log.match(/Duration: 00:00:([\d.]+)/)[1]);
const awalHening = [...log.matchAll(/silence_start: (-?[\d.]+)/g)].map((m) => Number(m[1]));
const akhirHening = [...log.matchAll(/silence_end: ([\d.]+)/g)].map((m) => Number(m[1]));
const jeda = awalHening.map((a, i) => [a, akhirHening[i] ?? total]).filter(([a, b]) => a > 0.3 && b < total - 0.3);
if (jeda.length !== 5) throw new Error(`Seharusnya ada 5 jeda di file 07-12, ditemukan ${jeda.length}. Lihat naskah-vo.md.`);
const naikLayanan = (TARGET_LUFS - ukur(sumberLayanan).lufs).toFixed(2);
for (let i = 0; i < 6; i += 1) {
  const dari = i === 0 ? 0 : Math.max(jeda[i - 1][0], jeda[i - 1][1] - 0.06);
  const sampai = i === 5 ? total : Math.min(jeda[i][1], jeda[i][0] + 0.15);
  const panjang = sampai - dari;
  const nama = String(i + 7).padStart(2, '0');
  ffmpeg(['-i', `file:${sumberLayanan}`, '-af',
    `aresample=48000,atrim=${dari}:${sampai},asetpts=PTS-STARTPTS,volume=${naikLayanan}dB,alimiter=limit=0.79:attack=3:release=60:level=false,afade=t=in:d=0.01,afade=t=out:st=${panjang - 0.05}:d=0.05`,
    '-ar', '48000', '-ac', '1', '-c:a', 'pcm_s16le', join(tujuan, `${nama}.wav`)]);
  console.log(`${nama}: ${dari.toFixed(2)}-${sampai.toFixed(2)} dtk (${panjang.toFixed(2)} dtk)`);
}
