// Membuat musik latar orisinal untuk video ini (62 detik, 120 BPM, C mayor dan A minor).
// Semua bunyi dihitung dari gelombang dan derau, tanpa sampel atau rekaman dari luar.
// Pakai: node src/buat-musik.mjs
// Hasil: aset/musik/backsound-edukasi.wav (menimpa hasil sebelumnya)
// Bagian musik mengikuti waktu adegan. Kalau waktu adegan berubah, sesuaikan juga di sini.
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const keluar = join(akar, 'aset/musik/backsound-edukasi.wav');
mkdirSync(dirname(keluar), { recursive: true });

const SR = 48000;
const DURASI = 62;
const N = DURASI * SR;
const kiri = new Float32Array(N);
const kanan = new Float32Array(N);
const gema = [new Float32Array(N), new Float32Array(N)];
const TAU = 2 * Math.PI;
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

// Derau dengan benih tetap, jadi hasilnya selalu sama.
let benih = 20261130;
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

const KORD = {
  C: { bas: 36, nada: [60, 64, 67] },
  F: { bas: 41, nada: [60, 65, 69] },
  G: { bas: 43, nada: [59, 62, 67] },
  Am: { bas: 45, nada: [60, 64, 69] },
  Dm: { bas: 38, nada: [62, 65, 69] },
  E: { bas: 40, nada: [59, 64, 68] },
};

// 1. Hook (0-3,5): ringan dan ceria, berhenti sebelum "Benarkah?".
[72, null, 76, 79, null, 76, 84, null, 77, null, 81, 84, null, 81].forEach((n, i) => {
  if (n) marimba(i * 0.25, n, 0.19, i % 2 ? 0.3 : -0.3);
});
[[0, 36], [1, 43], [2, 41], [3, 48]].forEach(([t, n]) => bas(t, n, 0.17, 0.5));
[0.5, 1.5, 2.5].forEach((t) => jentik(t, 0.07));
// Jeda sebelum kenyataan.
pad(4, 2.3, [45, 52], 0.04, 1.6, 0.4);

// 2. Kenyataan (6-10): makin padat saat notifikasi menumpuk.
[['Am', 6], ['E', 8]].forEach(([nama, t0], b) => {
  const k = KORD[nama];
  const pola = [k.nada[0], k.nada[1], k.nada[2], k.nada[1]].map((n) => n + 12);
  const langkah = b === 0 ? 0.25 : 0.125;
  for (let i = 0; i < 2 / langkah; i += 1) {
    const t = t0 + i * langkah;
    const maju = (t - 6) / 4;
    marimba(t, pola[i % 4], (b === 0 ? 0.11 : 0.085) * (0.75 + 0.5 * maju), i % 2 ? 0.4 : -0.4);
  }
  for (let i = 0; i < 8; i += 1) bas(t0 + i * 0.25, k.bas, 0.1 + 0.015 * b + 0.004 * i, 0.22);
  for (let i = 0; i < (b === 0 ? 4 : 8); i += 1) detak(t0 + i * (b === 0 ? 0.5 : 0.25), 0.045, i % 2 ? 0.4 : -0.4);
  pad(t0, 2.2, k.nada.map((n) => n - 12), 0.02 + 0.008 * b, 0.4, 0.3);
});

// 3. Tampilan menjauh (10-14): suasana tiba-tiba lengang.
kick(10, 0.28);
bas(10, 33, 0.2, 1.8);
pad(10, 2.4, KORD.Am.nada, 0.026);
pad(12, 2.3, KORD.E.nada, 0.026);
[[10, 69], [11, 72], [12, 71], [13, 68]].forEach(([t, n], i) => piano(t, n, 0.13, i % 2 ? 0.25 : -0.25));
bas(12, 40, 0.15, 1.6);

// 4. Kamar kosong dan biaya (14-28): tenang dan serius.
['Am', 'F', 'C', 'G', 'Am', 'Dm', 'E'].forEach((nama, b) => {
  const t0 = 14 + b * 2;
  const k = KORD[nama];
  pad(t0, 2.5, k.nada, 0.024);
  bas(t0, k.bas, 0.16, 1.7);
  [k.nada[0], k.nada[1], k.nada[2], k.nada[1]].forEach((n, i) => piano(t0 + i * 0.5, n + (i === 2 ? 12 : 0), i === 0 ? 0.14 : 0.11, (i - 1.5) * 0.22));
  if (b >= 2) [0.5, 1.5].forEach((d) => detak(t0 + d, 0.022, 0.2));
});

// 5. Tiga kebiasaan (28-48): hangat dan optimistis.
['C', 'G', 'Am', 'F', 'C', 'G', 'Am', 'F', 'C', 'G'].forEach((nama, b) => {
  const t0 = 28 + b * 2;
  const k = KORD[nama];
  const [x, y, z] = k.nada;
  [x, z, y + 12, z, x + 12, z, y + 12, z].forEach((n, i) => {
    marimba(t0 + i * 0.25, n + 12 - (n + 12 > 86 ? 12 : 0), i % 4 === 0 ? 0.135 : 0.095, i % 2 ? 0.35 : -0.35);
  });
  [[0, 0.8], [0.75, 0.22], [1, 0.8]].forEach(([d, lama]) => bas(t0 + d, k.bas, d === 0.75 ? 0.11 : 0.17, lama));
  pad(t0, 2.4, k.nada, 0.018);
  if (b >= 2) {
    [0, 1].forEach((d) => kick(t0 + d, 0.2));
    [0.5, 1.5].forEach((d) => jentik(t0 + d, 0.06));
    for (let i = 0; i < 8; i += 1) shaker(t0 + i * 0.25, i % 2 ? 0.02 : 0.012);
  }
  // Mulai tips kedua, piano ikut mengisi.
  if (b >= 5) k.nada.forEach((n, i) => { piano(t0 + 0.75, n, 0.05, (i - 1) * 0.3, 1.2); piano(t0 + 1.75, n, 0.04, (i - 1) * 0.3, 1); });
});

// 6. Kesimpulan (48-54): lebih lembut.
['F', 'G', 'C'].forEach((nama, b) => {
  const t0 = 48 + b * 2;
  const k = KORD[nama];
  pad(t0, 2.5, k.nada, 0.026);
  bas(t0, k.bas, 0.16, 1.7);
  kick(t0, 0.14);
  [k.nada[0], k.nada[2], k.nada[1] + 12, k.nada[2]].forEach((n, i) => piano(t0 + i * 0.5, n, i === 0 ? 0.14 : 0.11, (i - 1.5) * 0.22));
  for (let i = 0; i < 4; i += 1) marimba(t0 + 0.25 + i * 0.5, k.nada[i % 3] + 12, 0.06, i % 2 ? 0.4 : -0.4);
});

// 7. Penghubung (54-56,8): nada ditahan sebelum logo muncul.
pad(54, 3.1, [55, 60, 62, 67], 0.026, 0.5, 0.5);
bas(54, 43, 0.14, 2.4);
[[54, 67], [55, 72], [56, 74]].forEach(([t, n], i) => piano(t, n, 0.1, (i - 1) * 0.25));

// 8. Nusa (56,8-62): logo muncul, lalu lagu ditutup di C mayor.
kick(56.8, 0.2);
bas(56.8, 36, 0.2, 2.6);
[60, 64, 67, 72, 76, 79].forEach((n, i) => piano(56.8 + i * 0.09, n, 0.12, (i - 2.5) * 0.2, 3.2));
pad(56.8, 5.2, [60, 64, 67, 74], 0.026, 0.5, 1.6);
// Potongan melodi hook terdengar lagi.
[72, null, 76, 79, null, 76, 84].forEach((n, i) => { if (n) marimba(58.5 + i * 0.25, n, 0.12, i % 2 ? 0.3 : -0.3); });
bas(60.5, 36, 0.16, 1.5);
[48, 60, 64, 67, 72].forEach((n, i) => piano(60.5 + i * 0.03, n, 0.1, (i - 2) * 0.25, 1.5));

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
const VOLUME = [
  [0, 0], [6, 0.5], [9.7, 2], [10.2, -2.5], [14, -3], [27.6, -3], [28.2, 1], [32, 1],
  [47.6, 0.5], [48.3, -2], [53.8, -2], [54.3, -2.5], [56.6, -2], [56.9, -1], [62, -1],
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

function ffmpeg(args, input) {
  const h = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-y', ...args], { input, maxBuffer: 1 << 26 });
  if (h.status !== 0) throw new Error(h.stderr.toString());
  return h.stderr.toString();
}
const mentah = Buffer.from(data.buffer);
const masukan = ['-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', 'pipe:0'];
// Bas dan frekuensi utama suara manusia diturunkan sedikit supaya VO tetap jelas.
const eq = 'highpass=f=35,bass=g=-2.5:f=130,equalizer=f=2400:t=q:w=0.8:g=-3,lowpass=f=13000';
const log = ffmpeg([...masukan, '-af', `${eq},ebur128`, '-f', 'null', '-'], mentah);
const lufs = Number(log.slice(log.lastIndexOf('Summary:')).match(/I:\s+(-?[\d.]+) LUFS/)[1]);
const naik = -18 - lufs;
ffmpeg([...masukan, '-af', `${eq},volume=${naik.toFixed(2)}dB,alimiter=limit=0.84:attack=5:release=80:level=false`, '-c:a', 'pcm_s24le', keluar], mentah);
console.log(`Musik selesai: ${keluar}`);
console.log(`Volume awal ${lufs} LUFS, diubah ${naik.toFixed(1)} dB ke target -18 LUFS`);
