// Membuat musik latar orisinal untuk video ini (54 detik).
// Semua bunyi dihitung dari gelombang dan derau, tanpa sampel atau rekaman dari luar.
// Pakai: node src/buat-musik.mjs
// Hasil: aset/musik/backsound-pulang-kampung.wav (menimpa hasil sebelumnya)
// Bagian musik mengikuti waktu adegan di konten.js. Kalau waktu adegan berubah, jalankan ulang skrip ini.
import { spawnSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const keluar = join(akar, 'aset/musik/backsound-pulang-kampung.wav');
mkdirSync(dirname(keluar), { recursive: true });

await import(pathToFileURL(join(akar, 'konten.js')).href);
const SR = 48000;
const DURASI = Math.ceil(globalThis.KONTEN?.waktu?.durasi ?? 54);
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

{ // 1. Koper: ceria dan bersemangat, lalu "uh-oh" saat kaus kaki menyembul.
  const k = W.koper; ceria(0, W.tiba.mulai, 0.42, [C, F, C, G], [36, 41, 36, 43], LAGU.filter(([x]) => x * 0.42 < k.kaos - 0.1));
  timpani(k.rapat + 0.35, 36, 0.3); simbal(k.rapat + 0.35, 1.2, 0.06); [[0, 67], [0.15, 64]].forEach(([x, n]) => pizz(k.kaos + 0.05 + x, n, 0.24));
}
{ // 2. Tiba: tetap ceria, dentum saat koper dibuka, lalu mengendap saat ibu memegang kaus kaki.
  const w = W.tiba; ceria(w.mulai, w.buka - 0.05, 0.42, [C, G], [36, 43], [[0, 79], [1, 81], [2, 84], [3, 83]], 0.85);
  tremolo(w.buka - 0.25, 0.3, [48, 55, 60], 0.04, 4); timpani(w.buka + 0.3, 36, 0.5); simbal(w.buka + 0.3, 1.4, 0.09); [48, 55, 60, 64].forEach((n, i) => tiup(w.buka + 0.3, 0.5, n, 0.06, (i % 3 - 1) * 0.5));
  [52, 55, 52, 50, 48, 50, 52, 55].forEach((n, i) => { const t = w.voIbu - 0.3 + i * 0.32; if (t < w.voAnak - 0.1) pizz(t, n, 0.2, i % 2 ? 0.3 : -0.3); });
  ceria(w.voAnak, W.makan.mulai, 0.42, [F, C], [41, 36], [[0, 77], [1, 79], [2, 84]], 0.7);
}
{ // 3. Hari 1: rumah terasa seperti surga. Hangat, dengan paduan suara saat kulkas dibuka.
  const m = W.makan; ceria(m.mulai, W.kulkas.mulai, 0.46, [C, Am, F, G], [36, 45, 41, 43], [[0, 76], [1, 79], [2, 84], [3, 83], [4, 81], [5, 79], [6, 77]], 0.75);
  pad(m.mulai, W.kulkas.mulai - m.mulai, [60, 64, 67], 0.012);
  const q = W.kulkas; paduan(q.buka, 1.8, [60, 64, 67, 72], 0.05); simbal(q.buka - 0.6, 0.6, 0.08, 1); [84, 88, 91, 96].forEach((n, i) => kotakMusik(q.buka + 0.1 + i * 0.09, n, 0.08));
  ceria(q.buka + 1.7, W.cucian.mulai, 0.46, [F, G], [41, 43], [[0, 81], [1, 79]], 0.6);
  const c = W.cucian; pad(c.mulai, W.hari3.mulai - c.mulai, [53, 60, 65], 0.02, 0.3, 0.4);
  [72, 76, 79, 84, 79, 76, 77, 81, 84, 81].forEach((n, i) => kotakMusik(c.mulai + 0.2 + i * 0.32, n, 0.11, i % 2 * 0.4 - 0.2));
}
{ // 4. Hari 3: sibuk disuruh-suruh. Tempo cepat, dentum di tiap suruhan, terompet sedih di akhir.
  const h = W.hari3; ceria(h.gula, h.vo - 0.05, 0.36, [C, F, G, C], [36, 41, 43, 36], [[0, 72], [0.5, 74], [1, 76], [2, 79], [4, 77], [4.5, 76], [5, 74], [6, 72], [8, 79], [8.5, 81], [9, 83], [10, 84]], 0.85);
  [h.gula, h.antar, h.kasur].forEach((t, i) => { tiup(t, 0.25, 55 + i * 2, 0.09, -0.2); tiup(t, 0.25, 62 + i * 2, 0.07, 0.2); });
  timpani(h.kasur + 0.85, 36, 0.55); simbal(h.kasur + 0.85, 1.2, 0.08);
  [[0, 58], [0.3, 57], [0.6, 56]].forEach(([x, n]) => tiup(h.voB + x, 0.26, n, 0.12, 0.1, { wah: 1 })); tiup(h.voB + 0.9, 0.7, 55, 0.13, 0.1, { wah: 1, luncur: -3, getar: 0.018 });
}
{ // 5. Hari 7: pertanyaan kerabat. Tegang dan naik di tiap pertanyaan.
  const h = W.hari7; for (let i = 0; i < 10; i += 1) { const t = h.mulai + 0.2 + i * 0.3; if (t < W.hp.mulai - 0.1) pizz(t, [45, 52, 45, 53, 45, 54, 45, 55, 45, 56][i], 0.22, i % 2 ? 0.3 : -0.3); }
  h.tanya.forEach((t, i) => { timpani(t, 38 + i * 2, 0.32); tiup(t, 0.22, 62 + i * 2, 0.07, 0.2); }); tremolo(h.tanya[2] + 0.1, W.hp.mulai - h.tanya[2] - 0.2, [57, 63, 66], 0.02, 2);
}
{ // 5b. Grup chat kost: sepi dan rindu. Hanya pad dan kotak musik.
  const p = W.hp; pad(p.mulai, W.pamit.mulai - p.mulai + 0.3, [45, 52, 60, 64], 0.02, 0.4, 0.6);
  [76, 72, 69, 72, 74, 72, 71, 67].forEach((n, i) => kotakMusik(p.mulai + 0.3 + i * 0.42, n, 0.1, i % 2 * 0.4 - 0.2));
}
{ // 6. Pamit: piano hangat, mengembang saat ibu memeluk.
  const w = W.pamit; [[F, 41], [C, 36], [Am, 45], [G, 43], [F, 41], [C, 36]].forEach(([k, r], i) => { const t = w.mulai + 0.2 + i * 1.08; if (t > W.kost.mulai - 0.2) return; bas(t, r, 0.15, 1.1); k.forEach((n, j) => piano(t + j * 0.09, n, 0.09, j * 0.2 - 0.3, 2)); });
  [[0, 72], [1, 76], [2, 77], [3, 79], [4, 76], [5, 72]].forEach(([x, n]) => piano(w.mulai + 0.2 + x * 1.08 + 0.54, n + 12, 0.08, 0.2));
  pad(w.peluk - 0.2, W.kost.mulai - w.peluk + 0.4, [53, 60, 65, 69], 0.022, 0.6, 0.5); paduan(w.peluk, 2.2, [60, 65, 69], 0.03);
}
{ // 7. Kembali ke kost: lagu ceria kembali, ditutup akor C di logo.
  const k = W.kost; const z = W.logo.mulai; ceria(k.mulai, z + 1.85, 0.44, [C, Am, F, G], [36, 45, 41, 43], LAGU, 0.85);
  pad(k.baris2, z - k.baris2 + 2, [48, 55, 60], 0.012); const akhir = z + 1.85;
  strum(akhir, [60, 64, 67, 72, 76], 0.16, true, 1.7); bas(akhir, 36, 0.24, 1.6); [[0, 72], [0.12, 76], [0.24, 79], [0.36, 84]].forEach(([x, n]) => marimba(akhir + x, n, 0.17, 0.2)); simbal(akhir, 1.6, 0.04);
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

// Penyesuaian volume tiap bagian: [detik, dB]. Bagian rindu sedikit lebih pelan.
const VOLUME = [[0, 0], [W.hp.mulai, 0], [W.hp.mulai + 0.3, -1.5], [W.pamit.peluk, -1.5], [W.pamit.peluk + 0.8, 0], [DURASI, 0]];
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
