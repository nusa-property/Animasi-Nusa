// Menyimpan karakter dan benda konten ini sebagai SVG di aset-bersama/.
// File yang sudah ada tidak ditimpa. Pakai: node src/ekspor-aset.mjs
import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { akar, bukaAnimasi } from './chrome.mjs';

const c = await bukaAnimasi('master', { lebar: 1080, tinggi: 1920 });
try {
  const daftar = await c.jalankan(`(() => {
    const k = (kotak, isi) => ({ kotak, isi });
    const orang = k([-280, -270, 560, 900], KARAKTER.berdiri({ x: 0, y: 0, skala: 1, ekspresi: 'bahagia' }));
    return { 'orang/mahasiswi-kuncir-kaos-biru': orang,
      'benda/dompet-kosong': k([-130, -90, 260, 190], BENDA.dompet()), 'benda/dompet-tutup': k([-80, -70, 160, 150], BENDA.dompetTutup()),
      'benda/uang-kertas': k([-80, -50, 160, 100], BENDA.uang()), 'benda/uang-bersayap': k([-190, -130, 380, 220], BENDA.uangTerbang(0)),
      'benda/bungkus-mi-instan': k([-120, -100, 240, 200], BENDA.bungkusMi()), 'benda/mangkuk-mi': k([-190, -260, 400, 400], BENDA.mangkuk(0)),
      'benda/gunung-cucian': k([-400, -720, 800, 780], BENDA.gunung(600, 640)) };
  })()`);
  for (const [nama, { kotak, isi }] of Object.entries(daftar)) {
    const keluar = join(akar, '..', 'aset-bersama', `${nama}.svg`);
    if (existsSync(keluar)) { console.log(`Dilewati, sudah ada: ${nama}`); continue; }
    const bersih = isi.replace(/class="([a-z-]+)"/g, 'id="$1"').replace('id="lengan"', 'id="lengan-kiri"').replace('id="lengan"', 'id="lengan-kanan"');
    writeFileSync(keluar, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${kotak.join(' ')}" width="${kotak[2]}" height="${kotak[3]}" font-family="Montserrat, Arial, sans-serif">${bersih}</svg>\n`);
    console.log(`Disimpan: ${nama} | id: ${[...bersih.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]).join(', ')}`);
  }
} finally { await c.tutup(); }
