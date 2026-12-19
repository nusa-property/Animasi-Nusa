// Membuat musik latar orisinal untuk video ini (39,4 detik, 120 BPM, D mayor).
// Semua bunyi dihitung dari gelombang dan derau, tanpa sampel atau rekaman dari luar.
// Pakai: node src/buat-musik.mjs
// Hasil: aset/musik/backsound-liburan-nataru.wav (menimpa hasil sebelumnya)
// Bagian musik mengikuti waktu di konten.js. Kalau waktunya berubah, sesuaikan juga di sini.
import { spawnSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const keluar = join(akar, 'aset/musik/backsound-liburan-nataru.wav');
mkdirSync(dirname(keluar), { recursive: true });

const SR = 48000;
const DURASI = 39.4;
const N = Math.round(DURASI * SR);
const kiri = new Float32Array(N);
const kanan = new Float32Array(N);
const gema = [new Float32Array(N), new Float32Array(N)];
const TAU = 2 * Math.PI;
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

// Derau dengan benih tetap, jadi hasilnya selalu sama.
let benih = 20261214;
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

function lonceng(mulai, midi, kuat = 0.06, pan = 0.3, lama = 1.8) {
  // Glockenspiel: nada dasar ditambah nada atas yang tidak harmonis, khas lonceng.
  const f = hz(midi);
  bunyi(mulai, lama, pan, 0.55, (t) => kuat * Math.min(1, t / 0.002) * (
    Math.sin(TAU * f * t) * Math.exp(-2.2 * t)
    + 0.32 * Math.sin(TAU * 2.76 * f * t) * Math.exp(-7 * t)
    + 0.12 * Math.sin(TAU * 5.4 * f * t) * Math.exp(-16 * t)));
}

function desiran(mulai, lama, kuat = 0.05) {
  // Desiran derau yang makin keras dan makin terang menjelang ketukan berat.
  let a = 0;
  let b = 0;
  bunyi(mulai, lama, 0, 0.5, (t) => {
    const x = t / lama;
    const k = 0.02 + 0.5 * x * x;
    a += k * (acak() - a);
    b += k * (a - b);
    return kuat * x ** 2.2 * (a - 0.6 * b) * 3;
  });
}

// ───────── SUSUNAN LAGU ─────────
// 120 BPM: satu ketukan 0,5 detik dan satu birama 2 detik.
// Ketukan berat utama di 10,9 (foto penuh layar, footage mulai), jadi birama dimulai di 0,9 + 2n.
// Waktu adegan (detik): chat terbuka 2,9; foto diketuk 9,8; footage 10,9; kartu nama 24,6;
// CTA 32,4; logo 35,8; selesai 39,4.

const KORD = {
  D: { bas: 38, nada: [62, 66, 69] },
  A: { bas: 33, nada: [61, 64, 69] },
  Bm: { bas: 35, nada: [62, 66, 71] },
  G: { bas: 31, nada: [62, 67, 71] },
};
const PROG = ['D', 'A', 'Bm', 'G'];
const BIRAMA = (b) => 0.9 + b * 2; // birama ke-b; birama 5 = 10,9

// 1. Layar kunci (0-2,9): pad lembut dan dua denting lonceng.
pad(0, 3.3, [50, 57, 62, 66], 0.02, 1.0, 0.7);
lonceng(0.4, 81, 0.035, 0.3, 2.2);
lonceng(1.4, 78, 0.03, -0.3, 2.2);

// 2. Chat (2,9-8,9): marimba ringan, makin ramai saat Kamu membalas.
for (let b = 1; b <= 3; b += 1) {
  const t0 = BIRAMA(b);
  const k = KORD[PROG[(b - 1) % 4]];
  const [x, y, z] = k.nada;
  pad(t0, 2.3, k.nada, 0.015, 0.3, 0.4);
  [x, z, y + 12, z, x + 12, z, y + 12, z].forEach((n, i) => {
    if (b === 1 && i % 2) return;
    marimba(t0 + i * 0.25, n + 12, i % 4 === 0 ? 0.09 : 0.065, i % 2 ? 0.35 : -0.35);
  });
  bas(t0, k.bas, 0.12, 0.9);
  if (b >= 2) {
    bas(t0 + 1, k.bas, 0.1, 0.8);
    [0, 1].forEach((d) => kick(t0 + d, 0.12));
    for (let i = 0; i < 8; i += 1) shaker(t0 + i * 0.25, i % 2 ? 0.013 : 0.008);
  }
}

// 3. Menjelang foto dibuka (8,9-10,9): ketukan makin rapat dan desiran naik, lalu hening sesaat.
{
  const t0 = BIRAMA(4);
  const k = KORD.G;
  pad(t0, 1.75, k.nada, 0.02, 0.2, 0.15);
  bas(t0, k.bas, 0.13, 1.6);
  [0, 0.5, 1, 1.5].forEach((d) => kick(t0 + d, 0.13 + d * 0.03));
  for (let i = 0; i < 14; i += 1) shaker(t0 + i * 0.125, 0.006 + i * 0.0014);
  [0, 0.5, 1, 1.25, 1.5, 1.625].forEach((d, i) => jentik(t0 + d, 0.035 + i * 0.008, i % 2 ? 0.2 : -0.2));
  desiran(t0 + 0.2, 1.55, 0.05);
}

// 4. Footage (10,9-36,9): groove ceria. Lonceng memberi rasa liburan akhir tahun.
for (let b = 5; BIRAMA(b) < 36.9; b += 1) {
  const t0 = BIRAMA(b);
  const k = KORD[PROG[(b - 5) % 4]];
  const [x, y, z] = k.nada;
  pad(t0, 2.4, k.nada, 0.017, 0.25, 0.4);
  // Akor piano di ketukan 1 dan setelah ketukan 2.
  k.nada.forEach((n, i) => piano(t0 + i * 0.012, n, 0.055, (i - 1) * 0.3, 1.4));
  k.nada.forEach((n, i) => piano(t0 + 0.75 + i * 0.012, n, 0.04, (i - 1) * 0.3, 0.9));
  [x, z, y + 12, z, x + 12, z, y + 12, z].forEach((n, i) => marimba(t0 + i * 0.25, n + 12, i % 4 === 0 ? 0.085 : 0.06, i % 2 ? 0.35 : -0.35));
  [[0, 0.7], [0.75, 0.2], [1, 0.45], [1.5, 0.4]].forEach(([d, lama]) => bas(t0 + d, d === 0.75 ? k.bas + 12 : k.bas, d === 0.75 ? 0.08 : 0.14, lama));
  [0, 0.5, 1, 1.5].forEach((d) => kick(t0 + d, 0.17));
  [0.5, 1.5].forEach((d) => jentik(t0 + d, 0.06));
  for (let i = 0; i < 8; i += 1) shaker(t0 + i * 0.25, i % 2 ? 0.017 : 0.009);
  // Melodi lonceng pendek setiap dua birama.
  if ((b - 5) % 2 === 0) [[0, z + 12], [0.75, y + 12], [1.25, x + 24]].forEach(([d, n]) => lonceng(t0 + d, n, 0.04, 0.35));
  else [[0.5, y + 12], [1, z + 12]].forEach(([d, n]) => lonceng(t0 + d, n, 0.035, -0.35));
}
// Ketukan berat di 10,9: simbal lembut dari derau.
bunyi(10.9, 1.6, 0, 0.5, (t) => { const n = acak(); return 0.05 * Math.exp(-3 * t) * n; });

// 5. Penutup (36,9-39,4): akor D panjang dan lonceng menaik, dibiarkan berdengung sampai habis.
bas(36.9, 38, 0.12, 2.5);
kick(36.9, 0.13);
[50, 57, 62, 66, 69, 74].forEach((n, i) => piano(36.9 + i * 0.05, n, 0.05, (i - 2.5) * 0.2, 2.5));
[74, 78, 81, 86].forEach((n, i) => lonceng(36.9 + 0.15 * i, n, 0.028, (i - 1.5) * 0.3, 2.2));
pad(36.9, 2.5, [62, 66, 69, 73], 0.02, 0.3, 1.4);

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
// Sesaat sebelum 10,9 musik nyaris hening supaya ketukan beratnya terasa.
const VOLUME = [
  [0, 1], [2.9, 1], [3.3, 2.5], [8.9, 3], [10.55, 4], [10.62, -12], [10.88, -12], [10.9, 0], [36.9, 0], [39.4, -1],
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
