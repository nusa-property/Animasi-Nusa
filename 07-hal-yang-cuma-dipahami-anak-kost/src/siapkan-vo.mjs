// Memotong "VO Lani.mp3" (7 klip) dan "VO Ibu.mp3" (3 pilihan nada), lalu menyamakan volumenya.
// Hasilnya disimpan di aset/vo/siap/. File asli tidak diubah.
// Pakai: node src/siapkan-vo.mjs
// Titik potong hanya berlaku untuk file dengan sidik jari di bawah. Kalau VO diganti, cari ulang titik potongnya.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const TARGET_LUFS = -16;
// klip: [nama, awal ucapan, akhir ucapan] dalam detik
const SUMBER = [
  {
    berkas: 'VO Lani.mp3',
    sidik: '68764165a1c9857032cc354f94f0f085b42a471bef4122adc1cab88c3f312972',
    klip: [
      ['01', 0.00, 9.24], // Katanya, hidup anak kos itu bebas... ada aja dramanya!
      ['02', 10.47, 12.75], // Tenang, masih ada uang...
      ['03', 13.88, 15.78], // Satu baju lagi nggak masalah...
      ['04', 16.89, 19.47], // Akhirnya... kita bertemu lagi.
      ['05', 20.84, 22.50], // Lima menit lagi deh...
      ['06', 23.59, 25.67], // Sudah, Bu! Makan enak, kok!
      ['07', 26.71, 32.40], // Banyak dramanya, tapi tetap saja... kamar kos adalah markas terbaik.
    ],
  },
  {
    berkas: 'VO Ibu.mp3', // Sudah makan, Nak? (tiga nada berbeda, hanya satu yang dipakai)
    sidik: '49e4a023ae7834e1977e881762e3180799c41afb1b96ef73fae05fd42d4b27cb',
    klip: [['ibu-1', 0.00, 1.38], ['ibu-2', 2.59, 3.88], ['ibu-3', 5.08, 6.40]],
  },
];
const JEDA_AWAL = 0.05;
const JEDA_AKHIR = 0.14;

const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const tujuan = join(akar, 'aset/vo/siap');
mkdirSync(tujuan, { recursive: true });

function ffmpeg(args) {
  const h = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-y', ...args], { encoding: 'utf8' });
  if (h.status !== 0) throw new Error(h.stderr);
  return h.stderr;
}
function ukur(masukan, filter = '') {
  const log = ffmpeg([...masukan, '-af', `${filter}ebur128=peak=true`, '-f', 'null', '-']);
  const r = log.slice(log.lastIndexOf('Summary:'));
  return { lufs: Number(r.match(/I:\s+(-?[\d.]+) LUFS/)[1]), puncak: Number(r.match(/Peak:\s+(-?[\d.]+) dBFS/)[1]) };
}

for (const s of SUMBER) {
const sumber = join(akar, 'aset/vo', s.berkas);
if (createHash('sha256').update(readFileSync(sumber)).digest('hex') !== s.sidik) throw new Error(`${s.berkas} sudah berubah. Cari ulang titik potongnya sebelum menjalankan skrip ini.`);
for (const [klip, awal, akhir] of s.klip) {
  const dari = Math.max(0, awal - JEDA_AWAL);
  const panjang = akhir + JEDA_AKHIR - dari;
  const potong = `aresample=48000,atrim=${dari}:${dari + panjang},asetpts=PTS-STARTPTS,`;
  const keluar = join(tujuan, `${klip}.wav`);
  const sebelum = ukur(['-i', sumber], potong);
  // Limiter menjaga puncak suara supaya tidak pecah setelah volumenya dinaikkan.
  ffmpeg(['-i', sumber, '-af',
    `${potong}volume=${(TARGET_LUFS - sebelum.lufs).toFixed(2)}dB,alimiter=limit=0.79:attack=3:release=60:level=false,afade=t=in:d=0.015,afade=t=out:st=${(panjang - 0.06).toFixed(3)}:d=0.06`,
    '-ar', '48000', '-ac', '1', '-c:a', 'pcm_s16le', keluar]);
  const sesudah = ukur(['-i', keluar]);
  console.log(`${klip}: ucapan ${(akhir - awal).toFixed(2)} dtk | ${sebelum.lufs} -> ${sesudah.lufs} LUFS | puncak ${sesudah.puncak} dBFS`);
}
}

// Suara ibu dibuat terdengar dari telepon: nada rendah dan tinggi dipotong.
await import('../konten.js');
ffmpeg(['-i', join(tujuan, `${globalThis.KONTEN.suaraIbu}.wav`), '-af', 'highpass=f=320,lowpass=f=3600,equalizer=f=1500:t=q:w=1:g=3,volume=2dB,alimiter=limit=0.8:level=false', '-ar', '48000', '-ac', '1', '-c:a', 'pcm_s16le', join(tujuan, 'ibu-telepon.wav')]);
