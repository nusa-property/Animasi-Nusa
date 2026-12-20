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

// ───────── EFEK BARU ─────────
{ // Hantaman kartun: dentum rendah dan klik.
  const b = kosong(0.9); const s = saringan('lp', 900); tambah(b, 0, 0.9, (t) => Math.sin(TAU * (48 * t + 5 * (1 - Math.exp(-22 * t)))) * Math.exp(-6 * t) + 0.7 * s.proses(acak()) * Math.exp(-28 * t)); simpan('hantam', b);
}
{ // Kain jatuh menumpuk: bunyi empuk.
  const b = kosong(0.6); [0, 0.05, 0.12, 0.2].forEach((m, i) => { const s = saringan('lp', 420 - i * 50); tambah(b, m, 0.3, (t) => s.proses(acak()) * Math.min(1, t / 0.006) * Math.exp(-17 * t) * (1 - i * 0.16) * 2 + (i === 0 ? 0.5 * Math.sin(TAU * 70 * t) * Math.exp(-18 * t) : 0)); }); simpan('kain-jatuh', b);
}
{ // Gemuruh gunung cucian: makin keras lalu dentum.
  const b = kosong(1.5); const s = saringan('lp', 170); const s2 = saringan('bp', 600, 0.6); tambah(b, 0, 1.5, (t) => { const a = t < 0.55 ? (t / 0.55) ** 1.5 : Math.exp(-3.6 * (t - 0.55)); return a * (3.2 * s.proses(acak()) * (0.8 + 0.2 * Math.sin(TAU * 17 * t)) + 0.35 * s2.proses(acak())); }); tambah(b, 0.55, 0.9, (t) => 0.9 * Math.sin(TAU * (40 * t + 4 * (1 - Math.exp(-20 * t)))) * Math.exp(-5 * t)); simpan('gemuruh', b);
}
{ // Dompet dikocok: gesekan kulit cepat.
  const b = kosong(0.55); for (let i = 0; i < 7; i += 1) { const s = saringan('bp', i % 2 ? 1500 : 1050, 1.1); tambah(b, i * 0.068, 0.09, (t) => s.proses(acak()) * Math.sin(Math.PI * Math.min(1, t / 0.08))); } simpan('kocok-dompet', b, 0.6);
}
{ // Uang terbang: kepak sayap kecil yang menjauh dan makin tinggi.
  const b = kosong(0.85); for (let i = 0; i < 9; i += 1) { const s = saringan('bp', 700 + i * 130, 0.9); tambah(b, i * 0.085, 0.08, (t) => s.proses(acak()) * Math.sin(Math.PI * Math.min(1, t / 0.075)) * (1 - i * 0.08)); } let f = 0; tambah(b, 0, 0.8, (t) => { f += TAU * (500 + 900 * t) / SR; return 0.13 * Math.sin(f) * Math.exp(-1.5 * t); }); simpan('uang-terbang', b, 0.6);
}
{ // Dering HP generik, dua nada berulang.
  const b = kosong(0.95); [0, 0.11, 0.22, 0.33, 0.5, 0.61, 0.72, 0.83].forEach((m, i) => { const f = [1047, 1319, 1568, 1319][i % 4]; tambah(b, m, 0.12, (t) => (Math.sin(TAU * f * t) + 0.3 * Math.sin(TAU * 2 * f * t)) * Math.min(1, t / 0.004) * Math.exp(-16 * t)); }); simpan('dering-hp', b, 0.6);
}
{ // Kilau: rentetan lonceng kecil naik.
  const b = kosong(1.5); [84, 88, 91, 96, 100, 103, 108].forEach((m, i) => { const f = 440 * 2 ** ((m - 69) / 12); tambah(b, i * 0.055, 1.1, (t) => (Math.sin(TAU * f * t) + 0.3 * Math.sin(TAU * 2.76 * f * t) * Math.exp(-10 * t)) * Math.min(1, t / 0.002) * Math.exp(-5 * t) * 0.5); }); simpan('kilau', b, 0.6);
}
{ // Jam berputar: detik yang makin rapat.
  const b = kosong(1.3); for (let i = 0; i < 22; i += 1) { const m = 1.2 * (i / 22) ** 0.75; ketuk(b, m, i % 2 ? 2600 : 1900, 5, 3, 70, 0.05); } simpan('jam-berputar', b, 0.6);
}
{ // Lompatan kartun: nada pendek naik.
  const b = kosong(0.28); let f = 0; tambah(b, 0, 0.28, (t) => { f += TAU * (260 + 1500 * t) / SR; return (Math.sin(f) + 0.2 * Math.sin(2 * f)) * Math.min(1, t / 0.01) * Math.exp(-9 * t); }); simpan('lompat', b, 0.5);
}
{ // Lemari kayu dibuka: ketukan kayu dan derit pendek.
  const b = kosong(0.7); ketuk(b, 0, 320, 3, 4, 40); ketuk(b, 0.03, 900, 4, 1.4, 60); let f = 0; tambah(b, 0.08, 0.42, (t) => { f += TAU * (330 + 130 * Math.sin(t * 9)) / SR; return 0.22 * Math.sign(Math.sin(f)) * Math.sin(Math.PI * t / 0.42) * (0.6 + 0.4 * Math.sin(TAU * 31 * t)); }); simpan('lemari-buka', b, 0.5);
}
