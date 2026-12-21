// Menyimpan tokoh, benda, dan latar konten ini sebagai SVG di aset-bersama/.
// Kotak gambar (viewBox) dihitung dari ukuran nyata setiap aset di browser.
// File yang sudah ada tidak ditimpa. Pakai: node src/ekspor-aset.mjs
import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { akar, bukaAnimasi } from './chrome.mjs';

const c = await bukaAnimasi('master', { lebar: 1080, tinggi: 1920 });
try {
  const daftar = await c.jalankan(`(() => {
    const Q = KAMPUNG; const X = KARAKTER;
    const isi = {
      'orang/ibu-daster-sanggul': X.berdiri({ tokoh: 'ibu', x: 0, y: 0, skala: 1, ekspresi: 'bahagia' }),
      'orang/kerabat-om-kumis': Q.kerabat('om'), 'orang/kerabat-tante-ikal': Q.kerabat('tante'), 'orang/kerabat-budhe-kerudung': Q.kerabat('budhe'),
      'benda/koper-merah': Q.koper({}), 'benda/kaus-kaki': Q.kausKaki(), 'benda/toples-kue': Q.toples(), 'benda/botol-sambal': Q.botolSambal(),
      'benda/tas-jinjing-biru': Q.tas('', 0), 'benda/kantong-gula': Q.kantongGula(), 'benda/kunci-motor': Q.kunciMotor(), 'benda/kasur-gulung': Q.kasurGulung(),
      'benda/tumpukan-baju-terlipat': Q.lipatan(0, 0), 'benda/bakul-nasi': Q.bakulNasi(0), 'benda/piring-ayam-goreng': Q.piringAyam(), 'benda/piring-tempe-goreng': Q.piringTempe(),
      'benda/mangkuk-sayur': Q.mangkukSayur(0), 'benda/cobek-sambal': Q.cobek(), 'benda/gelas-teh': Q.gelasTeh(),
      'bangunan/rumah-kampung-ruang-tengah': RUMAH.gambar({}), 'bangunan/kamar-rumah-kampung': RUMAH.kamar({}),
    };
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); document.body.appendChild(svg);
    const hasil = {};
    for (const [nama, s] of Object.entries(isi)) {
      svg.innerHTML = '<g>' + s + '</g>'; const b = svg.firstChild.getBBox(); const p = 8;
      hasil[nama] = { kotak: [b.x - p, b.y - p, b.width + 2 * p, b.height + 2 * p].map((n) => Math.round(n)), isi: s };
    }
    svg.remove(); return hasil;
  })()`);
  for (const [nama, { kotak, isi }] of Object.entries(daftar)) {
    const keluar = join(akar, '..', 'aset-bersama', `${nama}.svg`);
    if (existsSync(keluar)) { console.log(`Dilewati, sudah ada: ${nama}`); continue; }
    const bersih = isi.replace(/class="([a-z-]+)"/g, 'id="$1"').replace('id="lengan"', 'id="lengan-kiri"').replace('id="lengan"', 'id="lengan-kanan"');
    writeFileSync(keluar, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${kotak.join(' ')}" width="${kotak[2]}" height="${kotak[3]}" font-family="Montserrat, Arial, sans-serif">${bersih}</svg>\n`);
    console.log(`Disimpan: ${nama} | kotak ${kotak.join(' ')} | id: ${[...new Set([...bersih.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]))].slice(0, 12).join(', ')}`);
  }
} finally { await c.tutup(); }
