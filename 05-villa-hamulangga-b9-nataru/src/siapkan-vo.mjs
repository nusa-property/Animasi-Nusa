// Memotong "VO lengkap.mp3" menjadi 5 klip dan menyamakan volumenya.
// Hasilnya disimpan di aset/vo/siap/. File asli tidak diubah.
// Pakai: node src/siapkan-vo.mjs
// Titik potong hanya berlaku untuk file dengan SIDIK_JARI di bawah.
// Kalau file VO diganti, titik potongnya harus dicari ulang.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SIDIK_JARI = 'a6f8c0703a7bee2be42da01e7b756c2c97e92f128984449e45b37d5b822ac101';
const TARGET_LUFS = -16;
// [klip, awal ucapan, akhir ucapan] dalam detik
const POTONGAN = [
  ['01', 0.00, 5.70], // Bayangin... liburan bareng orang-orang terdekat, menginap di vila yang nyaman.
  ['02', 6.24, 11.72], // Bisa kualiti taim, ngobrol, dan menikmati liburan tanpa terburu-buru.
  ['03', 12.55, 15.38], // Vila Hamulangga Be Sembilan, di Batu.
  ['04', 15.97, 19.70], // Jangan sampai rencana liburan Nataru... cuma jadi wacana.
  ['05', 20.39, 24.44], // Yuk, amankan vila pilihanmu sekarang, bersama Nusa Property!
];
const JEDA_AWAL = 0.05;
const JEDA_AKHIR = 0.14;

const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const sumber = join(akar, 'aset/vo/VO lengkap.mp3');
const tujuan = join(akar, 'aset/vo/siap');
const sidik = createHash('sha256').update(readFileSync(sumber)).digest('hex');
if (sidik !== SIDIK_JARI) throw new Error('File VO lengkap.mp3 sudah berubah. Cari ulang titik potongnya sebelum menjalankan skrip ini.');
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

for (const [klip, awal, akhir] of POTONGAN) {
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
