// Membuat musik latar orisinal untuk video ini (48 detik).
// Semua bunyi dihitung dari gelombang dan derau, tanpa sampel atau rekaman dari luar.
// Pakai: node src/buat-musik.mjs
// Hasil: aset/musik/backsound-anak-kost.wav (menimpa hasil sebelumnya)
// Bagian musik mengikuti waktu adegan di konten.js. Kalau waktu adegan berubah, jalankan ulang skrip ini.
import { spawnSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const keluar = join(akar, 'aset/musik/backsound-anak-kost.wav');
mkdirSync(dirname(keluar), { recursive: true });

const SR = 48000;
const DURASI = 48;
const N = DURASI * SR;
const kiri = new Float32Array(N);
const kanan = new Float32Array(N);
const gema = [new Float32Array(N), new Float32Array(N)];
const TAU = 2 * Math.PI;
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);

// Derau dengan benih tetap, jadi hasilnya selalu sama.
let benih = 20261220;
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

// ───────── ALAT TAMBAHAN ─────────
// Ukulele: senar dipetik (Karplus-Strong). strum: beberapa senar disapu berurutan.
function senar(mulai, midi, kuat = 0.16, pan = -0.2, lama = 1.1) {
  const f = hz(midi) ; const D = Math.round(SR / f); let l = 0;
  const tali = Float32Array.from({ length: D }, () => { l += 0.5 * (acak() - l); return l; }); let p = 0;
  bunyi(mulai, lama, pan, 0.18, (t) => { const y = tali[p]; const n = (p + 1) % D; tali[p] = 0.993 * 0.5 * (y + tali[n]); p = n; return y * kuat * 2.2 * Math.min(1, t / 0.002); });
}
const strum = (mulai, kord, kuat = 0.13, turun = true, lama = 0.5) => (turun ? kord : [...kord].reverse()).forEach((n, i) => senar(mulai + i * 0.011, n, kuat, -0.25 + i * 0.05, lama));
// Petikan biola pendek untuk adegan mengendap-endap.
function pizz(mulai, midi, kuat = 0.2, pan = 0.1) {
  const f = hz(midi); bunyi(mulai, 0.35, pan, 0.3, (t) => kuat * Math.min(1, t / 0.003) * (Math.sin(TAU * f * t) * Math.exp(-13 * t) + 0.45 * Math.sin(TAU * 2 * f * t) * Math.exp(-20 * t) + 0.2 * Math.sin(TAU * 3 * f * t) * Math.exp(-30 * t)));
}
// Alat tiup logam: nada utama dengan harmonik yang membuka perlahan. luncur: geser nada (semiton) sampai akhir.
function tiup(mulai, lama, midi, kuat = 0.1, pan = 0, { luncur = 0, getar = 0.004, wah = 0 } = {}) {
  let fase = 0;
  bunyi(mulai, lama, pan, 0.45, (t) => {
    const f = hz(midi + luncur * (t / lama) ** 2) * (1 + getar * Math.sin(TAU * 5.5 * t) * Math.min(1, t / 0.3)); fase += TAU * f / SR;
    const a = Math.min(1, t / 0.05) * Math.min(1, (lama - t) / 0.09); const terang = wah ? 0.35 + 0.65 * Math.sin(Math.PI * Math.min(1, t / lama)) : Math.min(1, 0.4 + t * 2.2);
    let s = 0; for (let n = 1; n <= 8; n += 1) s += Math.sin(n * fase) * terang ** (n * 0.55) / n ** 0.95; return kuat * a * s * 0.6;
  });
}
// Paduan suara "aah": beberapa suara yang sedikit berbeda nada, dengan warna vokal.
function paduan(mulai, lama, nada, kuat = 0.045) {
  nada.forEach((m, k) => [-1, 0, 1].forEach((v) => { const f = hz(m) * (1 + v * 0.004); const bobot = [1, 2, 3, 4, 5, 6, 7].map((n) => { const x = n * f; return (Math.exp(-(((x - 750) / 300) ** 2)) + 0.6 * Math.exp(-(((x - 1150) / 260) ** 2)) + 0.22 * Math.exp(-(((x - 2700) / 500) ** 2)) + 0.12); });
    bunyi(mulai, lama, v * 0.7, 0.7, (t) => { const a = Math.min(1, t / 0.18) * Math.min(1, (lama - t) / 0.3); const vib = 0.35 * Math.sin(TAU * (5 + v * 0.3) * t + k); let s = 0; for (let n = 1; n <= 7; n += 1) s += bobot[n - 1] * Math.sin(n * (TAU * f * t + vib) + k + v); return kuat * a * s; }); }));
}
function timpani(mulai, midi, kuat = 0.4) { const f = hz(midi); bunyi(mulai, 1.4, 0, 0.5, (t) => kuat * Math.min(1, t / 0.003) * (Math.sin(TAU * (f * t + 2.2 * (1 - Math.exp(-30 * t)) / 6)) * Math.exp(-3.4 * t) + 0.4 * Math.sin(TAU * f * 1.5 * t) * Math.exp(-6 * t) + 0.25 * acak() * Math.exp(-60 * t))); }
function simbal(mulai, lama = 1.6, kuat = 0.07, naik = 0) { let l = 0; bunyi(mulai, lama, 0.2, 0.4, (t) => { const n = acak(); const h = n - l; l = n; return kuat * h * (naik ? (t / lama) ** 2.4 : Math.exp(-2.6 * t)); }); }
function tepuk(mulai, kuat = 0.07) { let a = 0; let b = 0; bunyi(mulai, 0.16, 0.1, 0.4, (t) => { const n = acak(); a += 0.4 * (n - a); b += 0.1 * (n - b); const e = Math.exp(-40 * t) + 0.7 * (t > 0.012 ? Math.exp(-34 * (t - 0.012)) : 0); return kuat * 2.6 * (a - b) * e; }); }
function kotakMusik(mulai, midi, kuat = 0.12, pan = 0) { const f = hz(midi); bunyi(mulai, 1.8, pan, 0.55, (t) => kuat * Math.min(1, t / 0.002) * (Math.sin(TAU * f * t) * Math.exp(-3.2 * t) + 0.3 * Math.sin(TAU * 3.01 * f * t) * Math.exp(-9 * t) + 0.12 * Math.sin(TAU * 6.2 * f * t) * Math.exp(-20 * t))); }
function tremolo(mulai, lama, nada, kuat = 0.03, naik = 0) { nada.forEach((m, k) => { let fase = 0; bunyi(mulai, lama, k * 0.4 - 0.3, 0.4, (t) => { const f = hz(m + naik * t / lama); fase += TAU * f / SR; const a = Math.min(1, t / 0.1) * (0.55 + 0.45 * Math.sin(TAU * 13 * t)) * (0.5 + 0.5 * t / lama); let s = 0; for (let n = 1; n <= 6; n += 1) s += Math.sin(n * fase) / n; return kuat * a * s; }); }); }

// ───────── SUSUNAN LAGU ─────────
// Setiap adegan punya bagian musik sendiri yang dimulai tepat di awal adegan (lihat waktu di konten.js).
await import(pathToFileURL(join(akar, 'konten.js')).href);
const W = globalThis.KONTEN.waktu;
const C = [60, 64, 67, 72]; const Am = [60, 64, 69, 72]; const F = [60, 65, 69, 72]; const G = [59, 62, 67, 71];

// Bagian ceria: ukulele, marimba, bas, tepuk. Satu ketukan = b detik.
function ceria(mulai, selesai, b, kord, akar0, melodi, kuat = 1) {
  for (let k = 0; mulai + k * b < selesai - 0.05; k += 1) {
    const t = mulai + k * b; const i = Math.floor(k / 4) % kord.length;
    if (k % 2 === 0) { bas(t, akar0[i] + (k % 4 === 2 ? 7 : 0), 0.2 * kuat, b * 1.5); kick(t, 0.16 * kuat); } else tepuk(t, 0.075 * kuat);
    strum(t, kord[i], 0.1 * kuat); if (t + b / 2 < selesai) strum(t + b * 0.55, kord[i], 0.07 * kuat, false);
    shaker(t, 0.02 * kuat); shaker(t + b / 2, 0.013 * kuat);
  }
  melodi.forEach(([k, n]) => { const t = mulai + k * b; if (t < selesai - 0.04) { marimba(t, n, 0.17 * kuat, 0.2); } });
}
const LAGU = [[0, 76], [0.5, 79], [1, 81], [1.5, 79], [2.5, 76], [3, 79], [4, 77], [4.5, 81], [5, 84], [6, 81], [6.5, 79], [7, 77], [8, 76], [8.5, 79], [9, 84], [9.5, 83], [10.5, 79], [11, 81], [12, 79], [12.5, 77], [13, 74], [14, 71], [14.5, 74], [15, 79], [16, 84], [17, 79], [18, 88]];

{ // 1. Opening: ceria, lalu musik terputus saat tagihan datang.
  const o = W.opening; ceria(0, o.tagihan - 0.05, 0.4575, [C, F, C, G], [36, 41, 36, 43], LAGU);
  [[o.tagihan, 48], [o.cucian, 50], [o.dompet, 51]].forEach(([t, n], i) => { tiup(t, 0.32, n, 0.11, -0.2); tiup(t, 0.32, n + 6, 0.08, 0.2); timpani(t, n - 12, 0.22 + i * 0.06); });
  tremolo(o.dompet + 0.3, W.dompet.mulai - o.dompet - 0.4, [56, 62, 65], 0.016, 1);
}
{ // 2. Tanggal tua: mengendap-endap, lalu terompet sedih.
  const d = W.dompet; const b = 0.3;
  [45, 52, 57, 52, 44, 52, 56, 52, 43, 52, 55, 52, 45].forEach((n, i) => { const t = d.mulai + 0.25 + i * b; if (t < d.zoom - 0.1) { pizz(t, n, 0.26, -0.2); if (i % 2) pizz(t, n + 19, 0.1, 0.35); if (i % 4 === 2) jentik(t, 0.06); } });
  [[0, 58], [0.3, 57], [0.6, 56]].forEach(([x, n]) => tiup(d.teks + x, 0.26, n, 0.13, 0.1, { wah: 1 })); tiup(d.teks + 0.9, 0.6, 55, 0.14, 0.1, { wah: 1, luncur: -3, getar: 0.018 });
}
{ // 3. Cucian: santai, bergemuruh, lalu fanfare gunung.
  const c = W.cucian; ceria(c.mulai + 0.15, c.gunung - 0.35, 0.5, [F, C], [41, 36], [[0, 72], [1, 69], [1.5, 72], [2.5, 76], [3, 74], [4, 72]], 0.8);
  tremolo(c.gunung - 0.4, 0.75, [36, 43, 48], 0.05, 5); simbal(c.gunung - 0.35, 0.7, 0.09, 1);
  const g = c.gunung + 0.36; timpani(g, 36, 0.55); simbal(g, 1.8, 0.1); [36, 43, 48, 55, 60, 64].forEach((n, i) => tiup(g, 0.6, n, 0.075, (i % 3 - 1) * 0.5));
  [[0.7, [53, 57, 60, 65]], [1.05, [55, 59, 62, 67]], [1.4, [60, 64, 67, 72]]].forEach(([x, k], j) => { timpani(g + x, [41, 43, 36][j], 0.35); k.forEach((n, i) => tiup(g + x, j === 2 ? 0.85 : 0.3, n, 0.07, (i % 3 - 1) * 0.5)); });
}
{ // 4. Mi instan: penasaran, lalu paduan suara dan orkestra epik.
  const m = W.mi; [57, 60, 64, 68, 69].forEach((n, i) => pizz(m.mulai + 0.2 + i * 0.2, n, 0.2, i * 0.15 - 0.3)); tremolo(m.buka + 0.3, m.epik - m.buka - 0.3, [57, 64, 69], 0.02, 3); simbal(m.epik - 0.9, 0.9, 0.11, 1);
  const u = (W.tidur.mulai - 0.1 - m.epik) / 4;
  [[[48, 60, 64, 67, 72], 36], [[47, 59, 62, 67, 74], 43], [[45, 57, 64, 69, 76], 45], [[48, 60, 65, 69, 77], 41]].forEach(([k, r0], i) => { const t = m.epik + i * u; paduan(t, u + 0.15, k, 0.03); k.slice(0, 4).forEach((n, j) => tiup(t, u - 0.02, n, 0.034, (j % 3 - 1) * 0.6)); timpani(t, r0, 0.5); timpani(t + u * 0.75, r0, 0.25); bas(t, r0, 0.2, u); simbal(t, 1.2, i === 0 ? 0.13 : 0.06); });
  [[0, 79], [0.5, 84], [1, 83], [1.5, 86], [2, 84], [2.5, 88], [3, 89], [3.5, 84]].forEach(([x, n]) => { tiup(m.epik + x * u, u * 0.48, n - 12, 0.05, 0.1); marimba(m.epik + x * u, n, 0.09, 0.3); });
}
{ // 5. Tidur: kotak musik nina bobo, jam berputar, lalu nada lelah.
  const s = W.tidur; pad(s.mulai, s.putar - s.mulai + 0.2, [48, 55, 64], 0.02, 0.3, 0.3); [72, 79, 76, 79, 72, 81, 77].forEach((n, i) => kotakMusik(s.mulai + 0.2 + i * 0.36, n, 0.13, i % 2 * 0.4 - 0.2));
  const n = 18; for (let i = 0; i < n; i += 1) { const q = i / n; kotakMusik(s.putar + (s.berhenti - s.putar) * q ** 0.8, 72 + [0, 4, 7, 12][i % 4] + Math.floor(i / 4) * 2, 0.085, q - 0.5); }
  [[0.15, 71], [0.6, 68], [1.1, 65]].forEach(([x, m2]) => kotakMusik(s.berhenti + x, m2, 0.12)); pad(s.berhenti + 0.1, 1.8, [41, 48, 56], 0.022, 0.2, 0.5);
}
{ // 6. Telepon: hening saat berdering, ceria saat diangkat, lalu mengendap saat mi terlihat.
  const p = W.telepon; ceria(p.angkat, p.lihatMi + 0.05, 0.44, [C, F], [36, 41], [[0, 79], [0.5, 84], [1.5, 81], [2, 79], [3, 76], [4, 77], [5, 81], [6, 79]], 0.75);
  [52, 51, 50, 49].forEach((x, i) => { pizz(p.lihatMi + 0.12 + i * 0.22, x, 0.24); pizz(p.lihatMi + 0.12 + i * 0.22, x + 12, 0.1, 0.3); }); [[0, 60], [0.2, 64], [0.4, 67]].forEach(([x, y]) => pizz(p.zoomMi + 0.35 + x, y + 12, 0.16, 0.2));
}
{ // 7. Closing: lagu ceria kembali, lebih hangat, ditutup akor C.
  const z = W.penutup; const b = 0.46; ceria(z.mulai, 46.2, b, [C, Am, F, G], [36, 45, 41, 43], LAGU.map(([k, n]) => [k, k >= 4 && k < 8 ? n - 1 : n]).filter(([, n]) => ![76, 80, 83].includes(n) || true), 0.9);
  pad(z.mulai, 7.2, [48, 55, 60], 0.014); strum(46.2, [60, 64, 67, 72, 76], 0.16, true, 1.7); bas(46.2, 36, 0.24, 1.6); [[0, 72], [0.12, 76], [0.24, 79], [0.36, 84]].forEach(([x, n]) => marimba(46.2 + x, n, 0.17, 0.2)); simbal(46.2, 1.6, 0.04);
}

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

// Penyesuaian volume tiap bagian: [detik, dB]. Musik berhenti mendadak saat tagihan datang dan sebelum saldo terlihat.
const VOLUME = [[0, 0], [W.opening.tagihan - 0.08, 0], [W.opening.tagihan - 0.07, -80], [W.opening.tagihan - 0.01, -80], [W.opening.tagihan, -1], [W.dompet.zoom - 0.12, 0], [W.dompet.zoom - 0.1, -80], [W.dompet.teks - 0.05, -80], [W.dompet.teks - 0.03, 0], [W.mi.epik, 1], [W.tidur.mulai - 0.05, 1], [W.tidur.mulai, 1.5], [W.telepon.mulai, 1.5], [W.telepon.mulai + 0.2, -80], [W.telepon.angkat - 0.02, -80], [W.telepon.angkat, 0], [48, 0]];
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
