// Membuat musik latar orisinal untuk video ini (71 detik, 120 BPM).
// Semua bunyi dihitung dari gelombang dan derau, tanpa sampel atau rekaman dari luar.
// Pakai: node src/buat-musik.mjs
// Hasil: aset/musik/backsound-tipe-anak-kost.wav (menimpa hasil sebelumnya)
// Bagian musik mengikuti waktu adegan di konten.js. Kalau waktu adegan berubah, sesuaikan juga di sini.
import { spawnSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const keluar = join(akar, 'aset/musik/backsound-tipe-anak-kost.wav');
mkdirSync(dirname(keluar), { recursive: true });

const SR = 48000;
const DURASI = 71;
const N = DURASI * SR;
const kiri = new Float32Array(N);
const kanan = new Float32Array(N);
const gema = [new Float32Array(N), new Float32Array(N)];
const TAU = 2 * Math.PI;
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

// Derau dengan benih tetap, jadi hasilnya selalu sama.
let benih = 20261208;
const acak = () => {
  benih = (benih * 1664525 + 1013904223) >>> 0;
  return benih / 2 ** 31 - 1;
};

// ───────── ALAT MUSIK ─────────

function bunyi(mulai, lama, pan, kirimGema, fungsi) {
  const awal = Math.round(mulai * SR);
  const jumlah = Math.round(lama * SR);
  const sudut = ((pan + 1) * Math.PI) / 4;
  const gL = Math.cos(sudut);
  const gR = Math.sin(sudut);
  for (let i = 0; i < jumlah && awal + i < N; i += 1) {
    const t = i / SR;
    const tepi = Math.min(1, (lama - t) / 0.02); // mencegah bunyi klik di akhir nada
    const s = fungsi(t, i) * tepi;
    kiri[awal + i] += s * gL;
    kanan[awal + i] += s * gR;
    gema[0][awal + i] += s * gL * kirimGema;
    gema[1][awal + i] += s * gR * kirimGema;
  }
}

function marimba(mulai, midi, kuat = 0.2, pan = 0) {
  const f = hz(midi);
  const luruh = 6 * (f / 440) ** 0.4;
  bunyi(mulai, 1.1, pan, 0.3, (t) => kuat * Math.min(1, t / 0.003) * (
    Math.sin(TAU * f * t) * Math.exp(-luruh * t)
    + 0.24 * Math.sin(TAU * 4 * f * t) * Math.exp(-24 * t)
    + 0.05 * Math.sin(TAU * 9.2 * f * t) * Math.exp(-55 * t)));
}

function piano(mulai, midi, kuat = 0.16, pan = 0, lama = 2.6) {
  const f = hz(midi);
  const parsial = [1, 2, 3, 4, 5].map((n) => ({
    f: f * n * Math.sqrt(1 + 0.0004 * n * n),
    a: 1 / n ** 1.9,
    d: (1.1 + 0.75 * n) * (f / 330) ** 0.35,
  }));
  bunyi(mulai, lama, pan, 0.4, (t) => {
    let s = 0;
    for (const p of parsial) s += p.a * Math.sin(TAU * p.f * t) * Math.exp(-p.d * t);
    return kuat * Math.min(1, t / 0.008) * s;
  });
}

function pad(mulai, lama, nada, kuat = 0.03, masuk = 0.6, lepas = 0.8) {
  nada.forEach((midi, k) => {
    for (const sisi of [-1, 1]) {
      const f = hz(midi) * (1 + sisi * 0.0014);
      const fase = k * 1.3 + sisi;
      bunyi(mulai, lama, sisi * 0.65, 0.5, (t) => {
        const selubung = Math.sin((Math.PI / 2) * Math.min(1, t / masuk)) * Math.min(1, Math.max(0, (lama - t) / lepas));
        const x = TAU * f * t + fase;
        return kuat * selubung * (0.92 + 0.08 * Math.sin(TAU * 0.3 * t + k))
          * (Math.sin(x) + 0.3 * Math.sin(2 * x) + 0.1 * Math.sin(3 * x));
      });
    }
  });
}

function bas(mulai, midi, kuat = 0.2, lama = 0.9) {
  const f = hz(midi);
  bunyi(mulai, lama, 0, 0.04, (t) => kuat * Math.min(1, t / 0.012) * Math.exp((-2.4 * t) / lama)
    * (Math.sin(TAU * f * t) + 0.32 * Math.sin(TAU * 2 * f * t) + 0.1 * Math.sin(TAU * 3 * f * t)));
}

function kick(mulai, kuat = 0.24) {
  bunyi(mulai, 0.3, 0, 0.03, (t) => kuat * Math.min(1, t / 0.002) * Math.exp(-13 * t)
    * Math.sin(TAU * (50 * t + (62 / 28) * (1 - Math.exp(-28 * t)))));
}

function jentik(mulai, kuat = 0.07, pan = 0.15) {
  let lama1 = 0;
  let lama2 = 0;
  bunyi(mulai, 0.14, pan, 0.35, (t) => {
    const n = acak();
    lama1 += 0.35 * (n - lama1);
    lama2 += 0.12 * (n - lama2);
    return kuat * Math.exp(-38 * t) * ((lama1 - lama2) * 2.2 + 0.35 * Math.sin(TAU * 1250 * t));
  });
}

function shaker(mulai, kuat = 0.016, pan = -0.3) {
  let lalu = 0;
  bunyi(mulai, 0.09, pan, 0.08, (t) => {
    const n = acak();
    const tinggi = n - lalu;
    lalu = n;
    return kuat * Math.min(1, t / 0.012) * Math.exp(-48 * t) * tinggi;
  });
}

function detak(mulai, kuat = 0.05, pan = 0.35) {
  bunyi(mulai, 0.06, pan, 0.2, (t) => kuat * Math.min(1, t / 0.001) * Math.exp(-85 * t) * Math.sin(TAU * 1568 * t));
}

// ───────── SUSUNAN LAGU ─────────
// 120 BPM: satu ketukan 0,5 detik dan satu birama 2 detik.
// Waktu adegan (detik): kamar 01 mulai 8,05; kamar 02 16,4; kamar 06 tampil 51,35;
// glitch 59,1 (musik berhenti mendadak); penutup 60,35; lorong gelap 66,75; logo 68.

const KORD = {
  Fmaj7: { bas: 41, nada: [57, 60, 64] },
  Em7: { bas: 40, nada: [55, 59, 62] },
  Dm7: { bas: 38, nada: [57, 60, 65] },
  Cmaj7: { bas: 36, nada: [55, 59, 64] },
  Am: { bas: 33, nada: [57, 60, 64] },
  E: { bas: 40, nada: [56, 59, 64] },
  C: { bas: 36, nada: [55, 60, 64] },
  GB: { bas: 35, nada: [55, 59, 62] },
  F: { bas: 41, nada: [57, 60, 65] },
};

// 1. Hook (0-8): mengendap-endap. Petikan pendek bernada rendah di A minor.
pad(0, 8.3, [45, 52, 57], 0.022, 1.2, 0.6);
const jinjit = [57, null, 60, null, 59, null, 57, null, 64, null, 63, null, 64, null, null, null];
for (let ulang = 0; ulang < 2; ulang += 1) {
  jinjit.forEach((n, i) => { if (n) marimba(0.4 + ulang * 4 + i * 0.25, n, 0.12, i % 4 === 0 ? -0.3 : 0.3); });
}
[[0.4, 33], [2.4, 33], [4.4, 40], [6.4, 33]].forEach(([t, n]) => bas(t, n, 0.13, 0.4));
// Setelah kalimat kedua VO, ketukan pelan mulai masuk.
[4.4, 5.4, 6.4, 7.4].forEach((t) => jentik(t, 0.05));
for (let i = 0; i < 6; i += 1) shaker(5.4 + i * 0.25, 0.012);

// 2. Kamar-kamar (8-59,1): groove santai. Kamar 01 tanpa drum (malam sunyi, ada detak jam).
const PROG = ['Fmaj7', 'Em7', 'Dm7', 'Cmaj7'];
for (let b = 0; 8 + b * 2 < 59.1; b += 1) {
  const t0 = 8 + b * 2;
  const k = KORD[PROG[b % 4]];
  const santai = t0 >= 51; // kamar 06: musik ikut rebahan
  const sunyi = t0 < 16;
  pad(t0, 2.4, k.nada, santai ? 0.026 : 0.017, 0.3, 0.4);
  if (santai) {
    // Akor piano lembut, bas panjang, ketukan setengah tempo.
    k.nada.forEach((n, i) => piano(t0 + i * 0.03, n, 0.07, (i - 1) * 0.3, 2));
    piano(t0 + 1.5, k.nada[2] + 12, 0.06, 0.3, 1.2);
    bas(t0, k.bas, 0.15, 1.8);
    kick(t0, 0.16);
    jentik(t0 + 1, 0.045, -0.2);
    for (let i = 0; i < 4; i += 1) shaker(t0 + i * 0.5 + 0.25, 0.009);
    continue;
  }
  const [x, y, z] = k.nada;
  [x, z, y + 12, z, x + 12, z, y + 12, z].forEach((n, i) => {
    if (sunyi && i % 2) return;
    marimba(t0 + i * 0.25, n + 12, i % 4 === 0 ? 0.1 : 0.07, i % 2 ? 0.35 : -0.35);
  });
  [[0, 0.8], [0.75, 0.22], [1, 0.8]].forEach(([d, lama]) => bas(t0 + d, k.bas, d === 0.75 ? 0.09 : 0.14, lama));
  if (!sunyi) {
    [0, 1].forEach((d) => kick(t0 + d, 0.17));
    [0.5, 1.5].forEach((d) => jentik(t0 + d, 0.055));
    for (let i = 0; i < 8; i += 1) shaker(t0 + i * 0.25, i % 2 ? 0.016 : 0.01);
  }
  // Isian kecil menjelang setiap pintu kamar berikutnya.
  if ([16, 24, 32, 40, 48].includes(t0 + 2)) [0, 1, 2].forEach((i) => marimba(t0 + 1.25 + i * 0.25, z + 12 + i * 2, 0.06, 0.4));
}

// 3. Penutup (60,35-71): hangat. Setelah lorong gelap, tinggal piano dan pad.
const P0 = 60.35;
['C', 'GB', 'Am', 'F'].forEach((nama, b) => {
  const t0 = P0 + b * 1.6;
  const k = KORD[nama];
  pad(t0, 1.9, k.nada, 0.022, 0.25, 0.4);
  bas(t0, k.bas, 0.14, 1.4);
  [k.nada[0], k.nada[2], k.nada[1] + 12, k.nada[2]].forEach((n, i) => piano(t0 + i * 0.4, n, i === 0 ? 0.1 : 0.075, (i - 1.5) * 0.22, 1.6));
  kick(t0, 0.12);
});
pad(66.75, 1.4, [55, 60, 62, 67], 0.02, 0.4, 0.5);
piano(66.8, 67, 0.07, 0.2, 1.4);
// Logo: akor penutup C mayor dengan warna lembut, dibiarkan berdengung sampai habis.
bas(68, 36, 0.15, 3);
[48, 55, 60, 64, 67, 74].forEach((n, i) => piano(68 + i * 0.07, n, 0.09, (i - 2.5) * 0.2, 3));
pad(68, 3, [60, 64, 67, 71], 0.02, 0.5, 1.6);

// ───────── RUANG DAN PENYELESAIAN ─────────

// Gema sederhana: empat penunda paralel, lalu dua penyebar.
function buatGema(masuk, geser) {
  const hasil = new Float32Array(N);
  for (const ms of [29.7, 37.1, 41.1, 43.7]) {
    const D = Math.round(((ms + geser) / 1000) * SR);
    const simpan = new Float32Array(D);
    let redam = 0;
    for (let i = 0, p = 0; i < N; i += 1) {
      const y = simpan[p];
      redam += 0.45 * (y - redam); // nada tinggi lebih cepat hilang
      simpan[p] = masuk[i] + redam * 0.8;
      hasil[i] += y * 0.25;
      p = (p + 1) % D;
    }
  }
  for (const ms of [5, 1.7]) {
    const D = Math.round((ms / 1000) * SR);
    const simpan = new Float32Array(D);
    for (let i = 0, p = 0; i < N; i += 1) {
      const y = simpan[p] - 0.6 * hasil[i];
      simpan[p] = hasil[i] + 0.6 * y;
      hasil[i] = y;
      p = (p + 1) % D;
    }
  }
  return hasil;
}
const gemaKiri = buatGema(gema[0], 0);
const gemaKanan = buatGema(gema[1], 0.9);

// Penyesuaian volume tiap bagian: [detik, dB]. Di antara dua titik, volumenya berubah perlahan.
// Antara glitch (59,1) dan penutup (60,35) musik benar-benar diam.
const VOLUME = [
  [0, -1], [8, -1], [8.4, -2.5], [16, -2.5], [16.4, 0], [50.9, 0], [51.4, -1.5], [59.09, -1.5],
  [59.1, -80], [60.3, -80], [60.4, -1], [66.6, -1], [67, -3], [71, -3],
];
function gainPada(t) {
  let i = 0;
  while (i < VOLUME.length - 2 && t > VOLUME[i + 1][0]) i += 1;
  const [t0, a] = VOLUME[i];
  const [t1, b] = VOLUME[i + 1];
  return 10 ** ((a + (b - a) * Math.min(1, Math.max(0, (t - t0) / (t1 - t0)))) / 20);
}

let puncak = 0;
for (let i = 0; i < N; i += 1) {
  const g = 1.1 * gainPada(i / SR);
  kiri[i] = Math.tanh((kiri[i] + 0.55 * gemaKiri[i]) * g);
  kanan[i] = Math.tanh((kanan[i] + 0.55 * gemaKanan[i]) * g);
  puncak = Math.max(puncak, Math.abs(kiri[i]), Math.abs(kanan[i]));
}
const data = new Float32Array(N * 2);
for (let i = 0; i < N; i += 1) {
  const t = i / SR;
  const tutup = Math.min(1, Math.max(0, (DURASI - t) / 1.2));
  const g = (0.7 / puncak) * Math.min(1, t / 0.01) * Math.sin((Math.PI / 2) * tutup);
  data[2 * i] = kiri[i] * g;
  data[2 * i + 1] = kanan[i] * g;
}

function ffmpeg(args) {
  const h = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-nostdin', '-y', ...args], { maxBuffer: 1 << 26 });
  if (h.status !== 0) throw new Error(h.stderr.toString());
  return h.stderr.toString();
}
const mentah = Buffer.from(data.buffer);
// Data mentah ditulis ke berkas sementara, lalu diolah ffmpeg.
const berkasMentah = join(tmpdir(), `musik-${process.pid}.f32`);
writeFileSync(berkasMentah, mentah);
const masukan = ['-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', berkasMentah];
// Bas dan frekuensi utama suara manusia diturunkan sedikit supaya VO tetap jelas.
const eq = 'highpass=f=35,bass=g=-2.5:f=130,equalizer=f=2400:t=q:w=0.8:g=-3,lowpass=f=13000';
const log = ffmpeg([...masukan, '-af', `${eq},ebur128`, '-f', 'null', '-']);
const lufs = Number(log.slice(log.lastIndexOf('Summary:')).match(/I:\s+(-?[\d.]+) LUFS/)[1]);
const naik = -18 - lufs;
ffmpeg([...masukan, '-af', `${eq},volume=${naik.toFixed(2)}dB,alimiter=limit=0.84:attack=5:release=80:level=false`, '-c:a', 'pcm_s24le', keluar]);
rmSync(berkasMentah, { force: true });
console.log(`Musik selesai: ${keluar}`);
console.log(`Volume awal ${lufs} LUFS, diubah ${naik.toFixed(1)} dB ke target -18 LUFS`);
