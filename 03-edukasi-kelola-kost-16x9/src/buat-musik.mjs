// Membuat musik latar orisinal untuk video ini (172 detik, 120 BPM, C mayor dan A minor).
// Semua bunyi dihitung dari gelombang dan derau, tanpa sampel atau rekaman dari luar.
// Pakai: node src/buat-musik.mjs
// Hasil: aset/musik/backsound-16x9.wav (menimpa hasil sebelumnya)
// Bagian musik mengikuti waktu adegan. Kalau waktu adegan berubah, sesuaikan juga di sini.
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const keluar = join(akar, 'aset/musik/backsound-16x9.wav');
mkdirSync(dirname(keluar), { recursive: true });

const SR = 48000;
const DURASI = 172;
const N = DURASI * SR;
const kiri = new Float32Array(N);
const kanan = new Float32Array(N);
const gema = [new Float32Array(N), new Float32Array(N)];
const TAU = 2 * Math.PI;
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

// Derau dengan benih tetap, jadi hasilnya selalu sama.
let benih = 20261201;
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
    const s = fungsi(t) * Math.min(1, (lama - t) / 0.02); // mencegah bunyi klik di akhir nada
    kiri[awal + i] += s * gL;
    kanan[awal + i] += s * gR;
    gema[0][awal + i] += s * gL * kirimGema;
    gema[1][awal + i] += s * gR * kirimGema;
  }
}

function marimba(mulai, midi, kuat = 0.12, pan = 0) {
  const f = hz(midi);
  const luruh = 6 * (f / 440) ** 0.4;
  bunyi(mulai, 1.1, pan, 0.3, (t) => kuat * Math.min(1, t / 0.003) * (
    Math.sin(TAU * f * t) * Math.exp(-luruh * t)
    + 0.22 * Math.sin(TAU * 4 * f * t) * Math.exp(-24 * t)
    + 0.04 * Math.sin(TAU * 9.2 * f * t) * Math.exp(-55 * t)));
}

function piano(mulai, midi, kuat = 0.12, pan = 0, lama = 2.6) {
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

function pad(mulai, lama, nada, kuat = 0.022, masuk = 0.6, lepas = 0.8) {
  nada.forEach((midi, k) => {
    for (const sisi of [-1, 1]) {
      const f = hz(midi) * (1 + sisi * 0.0014);
      const fase = k * 1.3 + sisi;
      bunyi(mulai, lama, sisi * 0.65, 0.5, (t) => {
        const selubung = Math.sin((Math.PI / 2) * Math.min(1, t / masuk)) * Math.min(1, Math.max(0, (lama - t) / lepas));
        const x = TAU * f * t + fase;
        return kuat * selubung * (0.92 + 0.08 * Math.sin(TAU * 0.3 * t + k)) * (Math.sin(x) + 0.3 * Math.sin(2 * x) + 0.1 * Math.sin(3 * x));
      });
    }
  });
}

function bas(mulai, midi, kuat = 0.15, lama = 0.9) {
  const f = hz(midi);
  bunyi(mulai, lama, 0, 0.04, (t) => kuat * Math.min(1, t / 0.012) * Math.exp((-2.4 * t) / lama)
    * (Math.sin(TAU * f * t) + 0.32 * Math.sin(TAU * 2 * f * t) + 0.1 * Math.sin(TAU * 3 * f * t)));
}

function kick(mulai, kuat = 0.18) {
  bunyi(mulai, 0.3, 0, 0.03, (t) => kuat * Math.min(1, t / 0.002) * Math.exp(-13 * t)
    * Math.sin(TAU * (50 * t + (62 / 28) * (1 - Math.exp(-28 * t)))));
}

function jentik(mulai, kuat = 0.05, pan = 0.15) {
  let a = 0;
  let b = 0;
  bunyi(mulai, 0.14, pan, 0.35, (t) => {
    const n = acak();
    a += 0.35 * (n - a);
    b += 0.12 * (n - b);
    return kuat * Math.min(1, t / 0.001) * Math.exp(-38 * t) * ((a - b) * 2.2 + 0.35 * Math.sin(TAU * 1250 * t));
  });
}

function shaker(mulai, kuat = 0.014, pan = -0.3) {
  let lalu = 0;
  bunyi(mulai, 0.09, pan, 0.08, (t) => {
    const n = acak();
    const tinggi = n - lalu;
    lalu = n;
    return kuat * Math.min(1, t / 0.012) * Math.exp(-48 * t) * tinggi;
  });
}

function detak(mulai, kuat = 0.03, pan = 0.35) {
  bunyi(mulai, 0.06, pan, 0.2, (t) => kuat * Math.min(1, t / 0.001) * Math.exp(-85 * t) * Math.sin(TAU * 1568 * t));
}

// ───────── POLA ─────────
// 120 BPM: satu ketukan 0,5 detik dan satu birama 2 detik.

const KORD = {
  C: { bas: 36, nada: [60, 64, 67] },
  F: { bas: 41, nada: [60, 65, 69] },
  G: { bas: 43, nada: [59, 62, 67] },
  Am: { bas: 45, nada: [60, 64, 69] },
  Dm: { bas: 38, nada: [62, 65, 69] },
  E: { bas: 40, nada: [59, 64, 68] },
};
const perBirama = (mulai, daftar, fungsi) => daftar.forEach((nama, b) => fungsi(mulai + b * 2, KORD[nama], b));

// Angka pola: 0-2 nada kord, 3-5 nada yang sama satu oktaf lebih tinggi, null berarti diam.
const POLA_MARIMBA = [
  [0, 2, 4, 2, 3, 2, 4, 2],
  [0, 2, 3, null, 4, 2, 3, 2],
  [0, null, 2, 4, 3, null, 2, 4],
  [2, 0, 3, 2, 4, null, 3, 2],
];
function polaMarimba(t0, k, pola, kuat) {
  pola.forEach((p, i) => {
    if (p === null) return;
    marimba(t0 + i * 0.25, k.nada[p % 3] + 12 + (p > 2 ? 12 : 0) - (k.nada[p % 3] + (p > 2 ? 24 : 12) > 88 ? 12 : 0), kuat * (i % 4 === 0 ? 1.35 : 1), i % 2 ? 0.35 : -0.35);
  });
}
function polaPiano(t0, k, kuat, pola = [0, 1, 5, 1]) {
  pola.forEach((p, i) => piano(t0 + i * 0.5, k.nada[p % 3] + (p > 2 ? 12 : 0), kuat * (i === 0 ? 1.25 : 1), (i - 1.5) * 0.22));
}
function polaBas(t0, k, kuat) {
  bas(t0, k.bas, kuat, 0.8);
  bas(t0 + 0.75, k.bas, kuat * 0.65, 0.22);
  bas(t0 + 1, k.bas, kuat, 0.8);
}
function polaPerkusi(t0, { kuat = 1, denganKick = true, denganJentik = true, denganShaker = true } = {}) {
  if (denganKick) [0, 1].forEach((d) => kick(t0 + d, 0.17 * kuat));
  if (denganJentik) [0.5, 1.5].forEach((d) => jentik(t0 + d, 0.05 * kuat));
  if (denganShaker) for (let i = 0; i < 8; i += 1) shaker(t0 + i * 0.25, (i % 2 ? 0.018 : 0.011) * kuat);
}

// ───────── SUSUNAN LAGU ─────────

// 1. Hook (0-10): ceria, berhenti sebelum "Benarkah?", lalu mulai penasaran.
[72, null, 76, 79, null, 76, 84, null, 77, null, 81, 84, 81].forEach((n, i) => {
  if (n) marimba(i * 0.25, n, 0.18, i % 2 ? 0.3 : -0.3);
});
[[0, 36], [1, 43], [2, 41]].forEach(([t, n]) => bas(t, n, 0.16, 0.5));
[0.5, 1.5, 2.5].forEach((t) => jentik(t, 0.06));
pad(4, 2.4, [53, 60], 0.032, 1.5, 0.5);
perBirama(6, ['F', 'G'], (t0, k, b) => {
  polaMarimba(t0, k, POLA_MARIMBA[b ? 0 : 2], 0.07 + b * 0.015);
  bas(t0, k.bas, 0.13, 1.6);
  pad(t0, 2.4, k.nada, 0.016);
  [0.5, 1.5].forEach((d) => detak(t0 + d, 0.03));
});

// 2. Yang perlu diurus (10-34): makin berisi setiap kartu bertambah.
perBirama(10, ['Am', 'F', 'C', 'G', 'Am', 'F', 'C', 'G', 'Am', 'F', 'C', 'G'], (t0, k, b) => {
  polaMarimba(t0, k, POLA_MARIMBA[(b + (b >> 2)) % 4], 0.075);
  polaBas(t0, k, 0.14);
  pad(t0, 2.4, k.nada, 0.016);
  if (b < 4) [0.5, 1.5].forEach((d) => detak(t0 + d, 0.026));
  polaPerkusi(t0, { kuat: 0.8, denganKick: b >= 8, denganJentik: b >= 4, denganShaker: b >= 4 });
});

// 3. Kamar kosong (34-60): tenang dan serius.
perBirama(34, ['Am', 'F', 'C', 'G', 'Am', 'F', 'Dm', 'E', 'Am', 'F', 'Dm', 'G', 'G'], (t0, k, b) => {
  pad(t0, 2.5, k.nada, 0.023);
  bas(t0, k.bas, 0.14, 1.7);
  polaPiano(t0, k, 0.1, b % 2 ? [0, 2, 4, 2] : [0, 1, 5, 1]);
  if (b >= 4) [0.5, 1.5].forEach((d) => detak(t0 + d, 0.018, 0.2));
});

// 4. Pembuka kebiasaan (60-64): suasana terangkat.
perBirama(60, ['C', 'G'], (t0, k, b) => {
  polaMarimba(t0, k, POLA_MARIMBA[b], 0.085);
  polaBas(t0, k, 0.15);
  pad(t0, 2.4, k.nada, 0.02);
  k.nada.forEach((n, i) => piano(t0, n, 0.06, (i - 1) * 0.3, 2));
  polaPerkusi(t0, { kuat: 0.8, denganKick: false, denganShaker: b === 1 });
});

// 5. Kebiasaan 1 (64-86): hangat dan optimistis.
perBirama(64, ['C', 'G', 'Am', 'F', 'C', 'G', 'Am', 'F', 'C', 'F', 'G'], (t0, k, b) => {
  polaMarimba(t0, k, POLA_MARIMBA[b % 4 === 3 ? 1 : 0], 0.08);
  polaBas(t0, k, 0.15);
  pad(t0, 2.4, k.nada, 0.016);
  polaPerkusi(t0, { denganKick: b >= 2 });
  if (b >= 6) k.nada.forEach((n, i) => piano(t0 + 0.75, n, 0.04, (i - 1) * 0.3, 1.2));
});

// 6. Kebiasaan 2 (86-110): lebih ringan, dengan piano sebagai alat utama.
perBirama(86, ['F', 'G', 'C', 'Am', 'F', 'G', 'C', 'Am', 'F', 'G', 'C', 'G'], (t0, k, b) => {
  polaPiano(t0, k, 0.1, b % 2 ? [0, 2, 4, 5] : [0, 2, 5, 4]);
  [0.25, 0.75, 1.25, 1.75].forEach((d, i) => marimba(t0 + d, k.nada[(i + b) % 3] + 12, 0.05, i % 2 ? 0.4 : -0.4));
  polaBas(t0, k, 0.14);
  pad(t0, 2.4, k.nada, 0.018);
  polaPerkusi(t0, { kuat: 0.75, denganKick: false, denganJentik: b >= 4 });
});

// 7. Kebiasaan 3 (110-130): kembali bersemangat.
perBirama(110, ['C', 'G', 'Am', 'F', 'C', 'G', 'Am', 'F', 'F', 'G'], (t0, k, b) => {
  polaMarimba(t0, k, POLA_MARIMBA[[0, 3, 0, 1][b % 4]], 0.08);
  polaBas(t0, k, 0.15);
  pad(t0, 2.4, k.nada, 0.016);
  polaPerkusi(t0);
  [0.75, 1.75].forEach((d) => k.nada.forEach((n, i) => piano(t0 + d, n, 0.036, (i - 1) * 0.3, 1.1)));
});

// 8. Daftar cek (130-150): lembut, supaya penonton nyaman membaca.
perBirama(130, ['F', 'G', 'C', 'Am', 'F', 'G', 'C', 'Am', 'Dm', 'G'], (t0, k, b) => {
  pad(t0, 2.5, k.nada, 0.022);
  bas(t0, k.bas, 0.14, 1.7);
  polaPiano(t0, k, 0.1, b % 2 ? [0, 1, 5, 1] : [0, 2, 4, 2]);
  if (b >= 2) [0.25, 1.25].forEach((d, i) => marimba(t0 + d, k.nada[(i + b) % 3] + 12, 0.05, i ? 0.4 : -0.4));
  polaPerkusi(t0, { kuat: 0.5, denganKick: false, denganJentik: false, denganShaker: b >= 4 });
});

// 9. Kesimpulan (150-158): hangat dan tenang.
perBirama(150, ['C', 'Am', 'F', 'G'], (t0, k) => {
  pad(t0, 2.5, k.nada, 0.025);
  bas(t0, k.bas, 0.14, 1.7);
  polaPiano(t0, k, 0.11, [0, 2, 4, 2]);
});

// 10. Penghubung (158-161,3): nada ditahan sebelum logo muncul.
pad(158, 3.5, [55, 60, 62, 67], 0.026, 0.5, 0.5);
bas(158, 43, 0.13, 2.6);
[[158, 67], [159, 72], [160, 74]].forEach(([t, n], i) => piano(t, n, 0.1, (i - 1) * 0.25));

// 11. Nusa (161,3-172): logo muncul, melodi hook kembali, lalu lagu ditutup di C mayor.
const LOGO = 161.3;
kick(LOGO, 0.17);
bas(LOGO, 36, 0.18, 2.6);
[60, 64, 67, 72, 76, 79].forEach((n, i) => piano(LOGO + i * 0.09, n, 0.11, (i - 2.5) * 0.2, 3.2));
pad(LOGO, 2.9, [60, 64, 67, 74], 0.026, 0.5, 0.6);
perBirama(164, ['F', 'C'], (t0, k) => {
  pad(t0, 2.5, k.nada, 0.024);
  bas(t0, k.bas, 0.15, 1.7);
  polaPiano(t0, k, 0.09, [0, 2, 4, 2]);
});
pad(168, 4, [60, 64, 67, 74], 0.024, 0.5, 1.6);
bas(168, 36, 0.15, 1.6);
[72, null, 76, 79, null, 76, 84].forEach((n, i) => { if (n) marimba(168 + i * 0.25, n, 0.11, i % 2 ? 0.3 : -0.3); });
bas(170, 36, 0.14, 1.8);
[48, 60, 64, 67, 72].forEach((n, i) => piano(170 + i * 0.03, n, 0.09, (i - 2) * 0.25, 1.9));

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
  [0, 0], [6, 0.5], [10, 1], [33.6, 1.5], [34.3, -2.5], [59.6, -2.5], [60.2, 0.5], [85.6, 1],
  [86.4, -1], [109.6, -1], [110.2, 0.8], [129.6, 0.8], [130.4, -1.2], [149.7, -1.2], [150.3, -2.2],
  [157.6, -2.2], [158.4, -1.8], [161.1, -1.8], [161.4, -0.8], [172, -0.8],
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
  const tutup = Math.min(1, Math.max(0, (DURASI - t) / 1.4));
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
