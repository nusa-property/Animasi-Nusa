// Memotong "VO lengkap.mp3" menjadi 29 klip dan menyamakan volumenya.
// Hasilnya disimpan di aset/vo/siap/. File asli tidak diubah.
// Pakai: node src/siapkan-vo.mjs
// Titik potong hanya berlaku untuk file dengan SIDIK_JARI di bawah.
// Kalau file VO diganti, titik potongnya harus dicari ulang.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SIDIK_JARI = '875b94727cb1957dd94cf38b90e0b76a2ebd48445f9a217c19df859d54459610';
const TARGET_LUFS = -16;
// [klip, awal ucapan, akhir ucapan] dalam detik
const POTONGAN = [
  ['01', 0.11, 3.93], // Katanya, punya kos tinggal terima uang. Benarkah?
  ['02', 5.37, 8.13], // Yuk, lihat apa saja yang perlu diurus di baliknya.
  ['03', 9.34, 10.84], // Ada tiga hal besar.
  ['04', 11.64, 18.19], // Pertama, calon penghuni...
  ['05', 18.9, 24.79], // Kedua, penghuni...
  ['06', 25.47, 30.48], // Ketiga, bangunan...
  ['07', 31.23, 33.81], // Lalu, bagaimana kalau ada kamar kosong?
  ['08', 34.5, 36.65], // Kamar kosong bukan cuma sepi.
  ['09', 37.37, 45.24], // Coba hitung dengan cara sederhana...
  ['10', 45.76, 49.26], // Hasilnya adalah potensi pemasukan yang belum diterima.
  ['11', 49.86, 53.17], // Sementara itu, sebagian biaya tetap berjalan.
  ['12', 53.88, 56.95], // Tiga kebiasaan ini bisa Anda mulai dari sekarang.
  ['13', 57.5, 60.23], // Satu, buat informasi yang jelas. ("Satu" dipastikan lewat spektrogram)
  ['14', 60.63, 68.04], // Siapkan foto terbaru, harga, fasilitas...
  ['15', 68.63, 73.44], // Langkah pertamanya, buat satu jawaban lengkap...
  ['16', 73.84, 76.2], // Jadi, Anda bisa membalas lebih cepat.
  ['17', 76.75, 79.2], // Dua, catat semua yang penting.
  ['18', 79.67, 85.67], // Mulai dari tabel sederhana...
  ['19', 86.16, 89.81], // Setiap ada pembayaran atau keluhan...
  ['20', 90.32, 94.47], // Simpan data penghuni dengan aman...
  ['21', 95.0, 97.79], // Tiga, cek rutin, jangan tunggu rusak.
  ['22', 98.5, 104.38], // Tentukan jadwalnya...
  ['23', 104.89, 110.93], // Catat temuannya...
  ['24', 111.55, 118.29], // Kalau Anda pemilik kos...
  ['25', 118.75, 124.43], // Kalau sedang mencari kos...
  ['26', 124.86, 128.28], // Jawabannya bisa memberi gambaran...
  ['27', 128.79, 133.48], // Jadi, punya kos bukan sekadar terima uang...
  ['28', 134.07, 135.51], // Butuh bantuan mengelolanya?
  ['29', 136.04, 140.42], // Kos atau vila, kami bantu kelola...
];
// JEDA_AWAL juga dipakai di jadwal.js. Kalau diubah, ubah keduanya.
const JEDA_AWAL = 0.08;
const JEDA_AKHIR = 0.15;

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
// Volume 20 ms di awal atau akhir klip. Angka kecil berarti ucapannya tidak terpotong.
function tepi(berkas, mulai) {
  const log = ffmpeg(['-ss', mulai.toFixed(3), '-t', '0.02', '-i', berkas, '-af', 'volumedetect', '-f', 'null', '-']);
  return Number(log.match(/mean_volume: (-?[\d.]+) dB/)[1]);
}

const hasil = POTONGAN.map(([klip, awal, akhir]) => {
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
  return { klip, ucapan: Number((akhir - awal).toFixed(2)), lufsAwal: sebelum.lufs, lufsAkhir: sesudah.lufs, puncak: sesudah.puncak, tepiAwal: tepi(keluar, 0.015), tepiAkhir: tepi(keluar, panjang - 0.08) };
});
console.table(hasil);
console.log(`Total ucapan ${hasil.reduce((n, h) => n + h.ucapan, 0).toFixed(2)} detik`);
