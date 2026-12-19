// Membuat efek suara khusus video ini. Semua bunyi dihitung dari gelombang dan derau,
// tanpa sampel atau rekaman dari luar.
// Pakai: node src/buat-efek.mjs
// Hasil: aset/efek-suara/<nama>.wav (WAV mono 48 kHz). Efek yang diambil dari aset-bersama tidak disentuh.
import { spawnSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const folder = join(akar, 'aset/efek-suara');
mkdirSync(folder, { recursive: true });
const SR = 48000;
const TAU = 2 * Math.PI;

let benih = 4040;
const acak = () => { benih = (benih * 1664525 + 1013904223) >>> 0; return benih / 2 ** 31 - 1; };

// Saringan biquad sederhana (rumus RBJ). jenis: 'lp', 'hp', 'bp'.
function saringan(jenis, f, q = 0.7) {
  let x1 = 0; let x2 = 0; let y1 = 0; let y2 = 0;
  let k = null;
  const hitung = (frek) => {
    const w = (TAU * Math.min(frek, SR * 0.45)) / SR; const c = Math.cos(w); const a = Math.sin(w) / (2 * q);
    let b0; let b1; let b2;
    if (jenis === 'lp') { b0 = (1 - c) / 2; b1 = 1 - c; b2 = (1 - c) / 2; }
    else if (jenis === 'hp') { b0 = (1 + c) / 2; b1 = -(1 + c); b2 = (1 + c) / 2; }
    else { b0 = a; b1 = 0; b2 = -a; }
    const a0 = 1 + a;
    k = [b0 / a0, b1 / a0, b2 / a0, (-2 * c) / a0, (1 - a) / a0];
  };
  hitung(f);
  return {
    ubah: hitung,
    proses(x) {
      const y = k[0] * x + k[1] * x1 + k[2] * x2 - k[3] * y1 - k[4] * y2;
      x2 = x1; x1 = x; y2 = y1; y1 = y;
      return y;
    },
  };
}

function simpan(nama, data, puncakTarget = 0.8) {
  let puncak = 1e-9;
  for (const v of data) puncak = Math.max(puncak, Math.abs(v));
  const g = puncakTarget / puncak;
  const keluarData = new Float32Array(data.length);
  for (let i = 0; i < data.length; i += 1) {
    const tepi = Math.min(1, i / 48, (data.length - i) / 480); // mencegah klik
    keluarData[i] = data[i] * g * tepi;
  }
  // Data mentah ditulis ke berkas sementara dulu, lalu diubah ffmpeg menjadi WAV.
  const mentah = join(tmpdir(), `efek-${process.pid}.f32`);
  writeFileSync(mentah, Buffer.from(keluarData.buffer));
  const h = spawnSync('ffmpeg', ['-hide_banner', '-nostdin', '-y', '-f', 'f32le', '-ar', String(SR), '-ac', '1', '-i', mentah, '-c:a', 'pcm_s16le', join(folder, `${nama}.wav`)]);
  rmSync(mentah, { force: true });
  if (h.status !== 0) throw new Error(h.stderr.toString());
  console.log(`${nama}.wav  ${(data.length / SR).toFixed(2)} dtk`);
}
const kosong = (lama) => new Float32Array(Math.round(lama * SR));
// Menambahkan bunyi ke dalam buffer mulai detik tertentu.
function tambah(buf, mulai, lama, fungsi) {
  const a = Math.round(mulai * SR);
  for (let i = 0; i < lama * SR && a + i < buf.length; i += 1) buf[a + i] += fungsi(i / SR, i);
}
// Senar dipetik (Karplus-Strong).
function petik(buf, mulai, f, kuat = 0.5, redam = 0.996, lama = 1.6) {
  const D = Math.round(SR / f);
  const tali = Float32Array.from({ length: D }, () => acak());
  let p = 0;
  tambah(buf, mulai, lama, () => {
    const y = tali[p];
    const n = (p + 1) % D;
    tali[p] = redam * 0.5 * (tali[p] + tali[n]);
    p = n;
    return y * kuat;
  });
}
// Ketukan pendek berwarna (klik kayu, tombol, langkah).
function ketuk(buf, mulai, frek, q, kuat, luruh, lama = 0.12) {
  const s = saringan('bp', frek, q);
  tambah(buf, mulai, lama, (t) => s.proses(acak()) * kuat * Math.exp(-luruh * t));
}

// ───────── LORONG ─────────
{ // Dengung lampu neon: 100 Hz dan harmoniknya, sedikit bergetar. Memudar di akhir hook.
  const lama = 8.2; const b = kosong(lama);
  const s = saringan('bp', 1800, 1.2);
  tambah(b, 0, lama, (t) => {
    const hum = [1, 2, 3, 5, 7].reduce((a, n) => a + Math.sin(TAU * 100 * n * t) / n ** 1.3, 0);
    const desis = s.proses(acak()) * 0.25;
    const goyang = 0.85 + 0.15 * Math.sin(TAU * 0.7 * t);
    return (hum * 0.6 + desis) * goyang * Math.min(1, t / 0.4) * Math.min(1, (lama - t) / 1.6);
  });
  simpan('dengung-lampu', b, 0.5);
}
{ // Lampu berkedip: klik listrik dan dengung yang putus.
  const b = kosong(0.16);
  ketuk(b, 0, 3200, 2, 1, 70, 0.05);
  tambah(b, 0.01, 0.13, (t) => Math.sign(Math.sin(TAU * 100 * t)) * 0.18 * Math.exp(-22 * t) * (acak() > -0.2 ? 1 : 0.3));
  simpan('lampu-kedip', b, 0.6);
}
{ // "Jreng" kecil: petikan gitar akor E minor yang disapu cepat.
  const b = kosong(1.8);
  [82.4, 123.5, 164.8, 196, 246.9, 329.6].forEach((f, i) => petik(b, i * 0.012, f, 0.5 - i * 0.03, 0.9965, 1.8));
  simpan('jreng', b, 0.75);
}
{ // Langkah kaki di lantai keramik, empat langkah.
  const b = kosong(2.1);
  [0, 0.48, 0.96, 1.44].forEach((t0, i) => {
    ketuk(b, t0, 180 + i * 8, 1.4, 1.0, 26, 0.18); // tumit
    ketuk(b, t0 + 0.05, 1400, 1.5, 0.35, 50, 0.08); // gesekan sandal
  });
  simpan('langkah-kaki', b, 0.7);
}
{ // Pintu dibuka: grendel berbunyi, lalu engsel berderit pendek.
  const b = kosong(0.95);
  ketuk(b, 0, 2600, 4, 1, 80, 0.05);
  ketuk(b, 0.06, 1300, 4, 0.7, 60, 0.06);
  const r1 = saringan('bp', 900, 9); const r2 = saringan('bp', 1750, 9);
  let fase = 0;
  tambah(b, 0.14, 0.75, (t) => {
    const f = 38 + 22 * Math.sin(TAU * 2.2 * t) + 10 * acak();
    fase += f / SR;
    const gesek = (fase % 1) < 0.08 ? 1 : 0; // denyut gesekan engsel
    const x = gesek + 0.05 * acak();
    return (r1.proses(x) + 0.6 * r2.proses(x)) * 0.5 * Math.sin(Math.PI * Math.min(1, t / 0.75));
  });
  simpan('pintu-buka', b, 0.65);
}
function desir(nama, lama, dari, ke, terbalik = false) {
  const b = kosong(lama);
  const s = saringan('bp', dari, 1.1);
  tambah(b, 0, lama, (t) => {
    const p = t / lama;
    s.ubah(dari * (ke / dari) ** p);
    const bentuk = terbalik ? p ** 2.2 * Math.min(1, (lama - t) / 0.04) : Math.sin(Math.PI * Math.min(1, p * 1.1)) ** 1.5;
    return s.proses(acak()) * bentuk;
  });
  simpan(nama, b, 0.7);
}
desir('desir-masuk', 0.75, 300, 2600);
desir('desir-mundur', 0.95, 3200, 260, true);
{ // Kartu masuk: kibasan kertas singkat dan ketukan lembut.
  const b = kosong(0.36);
  const s = saringan('bp', 2200, 0.8);
  tambah(b, 0, 0.22, (t) => s.proses(acak()) * Math.sin(Math.PI * t / 0.22));
  ketuk(b, 0.2, 420, 2, 0.8, 40, 0.14);
  simpan('kartu-masuk', b, 0.55);
}
{ // Bar terisi: nada naik halus dengan butiran kecil.
  const b = kosong(0.7);
  let fase = 0;
  tambah(b, 0, 0.7, (t) => {
    const f = 520 * (2.2 ** Math.min(1, t / 0.55));
    fase += f / SR;
    const butir = 0.6 + 0.4 * (Math.sin(TAU * 26 * t) > 0 ? 1 : 0);
    return Math.sin(TAU * fase) * butir * Math.min(1, t / 0.02) * Math.exp(-2.6 * Math.max(0, t - 0.45));
  });
  simpan('bar-isi', b, 0.5);
}
{ // Detak jam yang makin cepat (kamar 01).
  const lama = 7.3; const b = kosong(lama);
  let t = 0.1; let i = 0;
  while (t < lama - 0.1) {
    const p = t / lama;
    ketuk(b, t, i % 2 ? 3100 : 2500, 6, 1, 120, 0.05);
    t += 0.5 * (1 - 0.72 * p ** 1.3);
    i += 1;
  }
  simpan('detak-cepat', b, 0.6);
}
function ketikan(nama, lama, rapat) {
  const b = kosong(lama);
  let t = 0.02;
  while (t < lama - 0.08) {
    ketuk(b, t, 1800 + 900 * acak(), 3, 0.8 + 0.2 * acak(), 140, 0.05);
    ketuk(b, t + 0.008, 260, 2, 0.4, 70, 0.05);
    t += rapat * (0.6 + 0.8 * Math.abs(acak()));
  }
  simpan(nama, b, 0.6);
}
ketikan('ketik', 1.6, 0.09);
{ // Ting: lonceng kecil yang jernih.
  const b = kosong(1.4);
  [[1568, 1], [3920, 0.32], [6272, 0.12]].forEach(([f, a]) => tambah(b, 0, 1.4, (t) => a * Math.sin(TAU * f * t) * Math.exp(-(3 + f / 2000) * t) * Math.min(1, t / 0.002)));
  simpan('ting', b, 0.6);
}
{ // Jangkrik: denyut nada tinggi dalam kelompok tiga.
  const lama = 2.4; const b = kosong(lama);
  for (let k = 0; k < 5; k += 1) {
    const t0 = 0.05 + k * 0.46;
    for (let j = 0; j < 3; j += 1) {
      tambah(b, t0 + j * 0.045, 0.035, (t) => Math.sin(TAU * 4600 * t) * Math.sin(Math.PI * t / 0.035) * (0.7 + 0.3 * Math.sin(TAU * 300 * t)));
    }
  }
  simpan('jangkrik', b, 0.55);
}
{ // Spidol mencoret kertas: dua goresan berdecit.
  const b = kosong(0.42);
  const s = saringan('bp', 2600, 2.5);
  [[0, 0.14], [0.2, 0.15]].forEach(([t0, d]) => tambah(b, t0, d, (t) => {
    s.ubah(2300 + 900 * (t / d));
    return s.proses(acak()) * (0.6 + 0.4 * Math.sin(TAU * 55 * t)) * Math.sin(Math.PI * t / d);
  }));
  simpan('spidol', b, 0.6);
}
{ // Angin lewat dompet kosong.
  const b = kosong(1.4);
  const s = saringan('bp', 500, 1.6);
  tambah(b, 0, 1.4, (t) => {
    s.ubah(380 + 520 * Math.sin(Math.PI * t / 1.4) + 120 * Math.sin(TAU * 3 * t));
    return s.proses(acak()) * Math.sin(Math.PI * t / 1.4) ** 1.2;
  });
  simpan('angin-dompet', b, 0.6);
}
{ // Kriuk: gigitan mie mentah, beberapa retakan rapat.
  const b = kosong(0.5);
  [0, 0.03, 0.055, 0.09, 0.14, 0.2].forEach((t0, i) => ketuk(b, t0, 1500 + 1600 * Math.abs(acak()), 1.2, 1 - i * 0.12, 55, 0.07));
  ketuk(b, 0, 300, 1, 0.6, 30, 0.12);
  simpan('kriuk', b, 0.75);
}
{ // Record scratch: piringan ditarik mundur lalu maju.
  const b = kosong(0.62);
  let fase = 0;
  const s = saringan('bp', 1200, 1.4);
  tambah(b, 0, 0.62, (t) => {
    const laju = t < 0.22 ? -1 + 4 * (t / 0.22) : 3 - 5 * ((t - 0.22) / 0.4);
    const f = 220 * Math.abs(laju) + 60;
    fase += f / SR;
    s.ubah(500 + 2400 * Math.abs(laju) / 3);
    const nada = ((fase % 1) * 2 - 1) * 0.5;
    return s.proses(nada + 0.6 * acak()) * Math.min(1, (0.62 - t) / 0.05);
  });
  simpan('record-scratch', b, 0.8);
}
{ // Glitch: potongan digital yang tersendat.
  const lama = 1.15; const b = kosong(lama);
  let t = 0;
  while (t < lama - 0.05) {
    const d = 0.03 + 0.06 * Math.abs(acak());
    const f = [180, 440, 1250, 90, 2600][Math.floor(Math.abs(acak()) * 5)];
    const kuat = 0.4 + 0.6 * Math.abs(acak());
    tambah(b, t, d, (u) => (Math.sign(Math.sin(TAU * f * u)) * 0.6 + 0.4 * acak()) * kuat * Math.exp(-8 * u) * (1 - t / lama * 0.6));
    t += d + (acak() > 0.5 ? 0.02 : 0);
  }
  simpan('glitch', b, 0.55);
}
{ // Lampu padam: sakelar diklik, dengung mati.
  const b = kosong(0.6);
  ketuk(b, 0, 2100, 3, 1, 90, 0.05);
  ketuk(b, 0.012, 600, 2, 0.6, 60, 0.06);
  tambah(b, 0, 0.5, (t) => [1, 2, 3].reduce((a, n) => a + Math.sin(TAU * 100 * n * t) / n, 0) * 0.25 * Math.exp(-9 * t));
  simpan('lampu-mati', b, 0.6);
}
{ // Denting akhir: bunyi lonceng lembut saat logo muncul.
  const b = kosong(2.4);
  [[523.25, 0], [659.25, 0.07], [783.99, 0.14], [1046.5, 0.21]].forEach(([f, t0]) => {
    tambah(b, t0, 2.2, (t) => (Math.sin(TAU * f * t) + 0.25 * Math.sin(TAU * f * 2.76 * t) * Math.exp(-6 * t)) * Math.exp(-1.8 * t) * Math.min(1, t / 0.004) * 0.4);
  });
  simpan('denting-akhir', b, 0.6);
}
