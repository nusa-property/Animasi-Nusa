// Memotong "VO Lani.mp3" (11 klip) dan "VO Ibu.mp3" (5 kalimat, masing-masing 2 nada), lalu menyamakan volumenya.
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
    sidik: 'e462bc2af9cb9078e831de792ad0c0e6bcc6656997a12549258fab768b809766',
    klip: [
      ['L1', 0.00, 3.13], // Libur semester! Waktunya pulang kampung!
      ['L2', 3.60, 5.57], // Hehe. Cucian, Bu.
      ['L3a', 6.36, 8.90], // Makan tinggal duduk.
      ['L3b', 9.43, 11.60], // Kulkas penuh, gratis pula.
      ['L3c', 12.14, 14.64], // Cucian? Tahu-tahu sudah wangi.
      ['L4a', 15.43, 16.49], // Hari ketiga.
      ['L4b', 16.85, 18.67], // Resmi jadi ojek keluarga.
      ['L5a', 19.48, 20.44], // Hari ketujuh.
      ['L5b', 20.91, 22.65], // Kok... jadi kangen kos, ya?
      ['L6', 23.39, 24.88], // Iya, Bu...
      ['L7', 25.71, 29.30], // Di rumah kangen kos. Di kos kangen rumah.
    ],
  },
  {
    berkas: 'VO Ibu.mp3', // Setiap kalimat dua nada. Pilihannya diatur di konten.js (suaraIbu).
    sidik: '3274bb22dabf17a29d2e2ee883d52921b3d5adeb2955a779c5c86be4153e3019',
    klip: [
      ['oleh-1', 0.00, 2.11], ['oleh-2', 3.55, 5.43], // Ini... oleh-olehnya?
      ['gula-1', 6.72, 8.30], ['gula-2', 9.54, 11.10], // Nak, beliin gula!
      ['antar-1', 12.32, 13.29], ['antar-2', 14.38, 15.43], // Antar adikmu!
      ['kasur-1', 16.67, 17.94], ['kasur-2', 19.09, 20.53], // Kasurnya dijemur!
      ['bawa-1', 21.77, 24.35], ['bawa-2', 25.29, 28.00], // Bawa ini, biar nggak makan mi terus.
    ],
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
