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
{ // Resleting koper ditarik: gesekan gigi resleting yang rapat.
  const b = kosong(0.6); const s = saringan('bp', 3200, 1.4); const s2 = saringan('hp', 1800);
  tambah(b, 0, 0.55, (t) => { const gigi = 0.5 + 0.5 * Math.sign(Math.sin(TAU * (90 + 160 * t) * t)); return (s.proses(acak()) * 1.6 + 0.4 * s2.proses(acak())) * gigi * Math.sin(Math.PI * Math.min(1, t / 0.55)) ** 0.6; }); simpan('resleting', b, 0.6);
}
{ // Kulkas dibuka: lepasnya karet pintu, lalu dengung lembut.
  const b = kosong(0.9); const s = saringan('lp', 600); tambah(b, 0, 0.12, (t) => s.proses(acak()) * 3 * Math.exp(-40 * t)); ketuk(b, 0.01, 240, 2, 2, 30);
  tambah(b, 0.05, 0.85, (t) => 0.12 * (Math.sin(TAU * 100 * t) + 0.5 * Math.sin(TAU * 200 * t)) * Math.min(1, t / 0.2) * Math.exp(-2.4 * t)); simpan('kulkas-buka', b, 0.55);
}
