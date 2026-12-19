// Memotong "VO lengkap (animasi 04).mp3" menjadi 10 klip dan menyamakan volumenya.
// Hasilnya disimpan di aset/vo/siap/. File asli tidak diubah.
// Pakai: node src/siapkan-vo.mjs
// Titik potong hanya berlaku untuk file dengan SIDIK_JARI di bawah.
// Kalau file VO diganti, titik potongnya harus dicari ulang.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SIDIK_JARI = '1579e7b460fe1ec6c36c3775e2270e2b771590e42678749b34587bf5ab47c9f1';
const TARGET_LUFS = -16;
// [klip, awal ucapan, akhir ucapan] dalam detik
const POTONGAN = [
  ['01', 0.00, 2.97], // Jangan nonton... kalau nggak mau ketahuan.
  ['02', 3.76, 7.53], // Akhir semester, anak kos tuh berubah jadi enam tipe ini.
  ['03', 8.22, 15.75], // Kamar satu. Si Paling SKS, Sistem Kebut Semalam. Materi satu semester... baru dibuka jam dua pagi.
  ['04', 16.35, 24.42], // Kamar dua. Si Pindah Markas. Di kamar nggak fokus, pindah ke kafe. Tiga jam kemudian... baru ganti font.
  ['05', 25.00, 32.37], // Kamar tiga. Si Ketua Kelompok Dadakan. Grup tugas sepi. (menghela napas) Ujung-ujungnya, ngerjain sendiri.
  ['06', 32.92, 39.56], // Kamar empat. Si Ngitung Hari Pulang. UAS belum mulai, udah ngitung berapa hari lagi pulang kampung.
  ['07', 40.12, 48.91], // Kamar lima. Si Mode Hemat. Akhir semester, barengan sama akhir bulan. Menu andalan... mie instan, ganti-ganti rasa.
  ['08', 49.45, 57.92], // Kamar enam. Si Santai Banget. UAS besok, masih maraton series. Santai, masih ada besok pagi.
  ['09', 58.46, 64.44], // Jadi... kamu kamar nomor berapa? Tulis di komentar, terus tag teman kos kamu yang nomor tiga.
  ['10', 64.91, 66.48], // Semangat UAS, rek!
];
const JEDA_AWAL = 0.05;
const JEDA_AKHIR = 0.14;

const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const sumber = join(akar, 'aset/vo/VO lengkap (animasi 04).mp3');
const tujuan = join(akar, 'aset/vo/siap');
const sidik = createHash('sha256').update(readFileSync(sumber)).digest('hex');
if (sidik !== SIDIK_JARI) throw new Error('File VO lengkap (animasi 04).mp3 sudah berubah. Cari ulang titik potongnya sebelum menjalankan skrip ini.');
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
