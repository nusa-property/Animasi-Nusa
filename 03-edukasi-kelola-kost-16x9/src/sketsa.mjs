// Sketsa storyboard 16:9 (kanvas 1920x1080). Ini gambaran tata letak, belum desain akhir.
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const BIRU = '#00184F';
const aman = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Setiap salinan aset mendapat id sendiri supaya gradasinya tidak bentrok.
let salinan = 0;
function aset(nama) {
  let svg = readFileSync(join(akar, 'aset', `${nama}.svg`), 'utf8')
    .replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<title[^>]*>.*?<\/title>/, '');
  salinan += 1;
  for (const id of new Set([...svg.matchAll(/url\(#([\w-]+)\)/g)].map((m) => m[1]))) {
    svg = svg.replaceAll(`url(#${id})`, `url(#${id}-s${salinan})`).replaceAll(`id="${id}"`, `id="${id}-s${salinan}"`);
  }
  return svg;
}

const t = (isi, x, y, ukuran, { w = BIRU, tebal = 800, rata = 'start', font = 'Montserrat' } = {}) =>
  `<text x="${x}" y="${y}" font-family="${font}" font-size="${ukuran}" font-weight="${tebal}" text-anchor="${rata}" letter-spacing="${font === 'Belleza' ? 0 : -1}" fill="${w}">${aman(isi)}</text>`;
const judul = (baris, x = 120, y = 440, ukuran = 92, opsi = {}) => baris.map((b, i) => t(b, x, y + i * ukuran * 1.16, ukuran, opsi)).join('');
const kotak = (x, y, l, g, { r = 40, isi = '#FFFFFF', garis = '#C9D6EF' } = {}) => `<rect x="${x}" y="${y}" width="${l}" height="${g}" rx="${r}" fill="${isi}" stroke="${garis}" stroke-width="3"/>`;
const taruh = (nama, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${aset(nama)}</g>`;
const ikon = (nama, x, y, sisi) => `<rect x="${x}" y="${y}" width="${sisi}" height="${sisi}" rx="${sisi * 0.28}" fill="#2F5DB5"/>
  <g transform="translate(${x + sisi * 0.18} ${y + sisi * 0.18}) scale(${(sisi * 0.64) / 24})" color="#FFFFFF">${aset(`ikon/${nama}`)}</g>`;
const centang = (x, y, r = 28) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#2F5DB5"/>
  <path d="M${x - r * 0.42} ${y}L${x - r * 0.1} ${y + r * 0.34}L${x + r * 0.46} ${y - r * 0.34}" fill="none" stroke="#FFFFFF" stroke-width="${r * 0.22}" stroke-linecap="round" stroke-linejoin="round"/>`;
const nomor = (n, x, y, r = 52) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${BIRU}"/>${t(String(n), x, y + r * 0.38, r * 1.1, { w: '#FFFFFF', rata: 'middle' })}`;
const notif = (nama, isi, x, y, l = 700) => `${kotak(x, y, l, 100, { r: 30 })}${ikon(nama, x + 18, y + 18, 64)}${t(isi, x + 102, y + 63, 36, { tebal: 600 })}`;
const hp = (x, y, s, jam = '07.00') => `<g transform="translate(${x} ${y}) scale(${s})">${aset('benda/hp-depan')}${aset('latar/wallpaper-kost')}${t(jam, 238, 190, 104, { tebal: 600, rata: 'middle' })}</g>`;

function denah(x, y, s) {
  const kosong = [2, 5, 9].map((n) => {
    const kx = n % 2 ? 18 : 468;
    const ky = 18 + 122 * Math.floor((n - 1) / 2);
    return `<rect x="${kx}" y="${ky}" width="350" height="112" rx="14" fill="#D92D3A"/>${t('KOSONG', kx + 175, ky + 72, 46, { w: '#FFFFFF', rata: 'middle' })}`;
  }).join('');
  return `<g transform="translate(${x} ${y}) scale(${s})">${aset('bangunan/denah-kost-10-kamar')}${kosong}</g>`;
}

function ibuTenang(x, y, s) {
  const orang = aset('orang/ibu-kost-tenang');
  const jari = [...orang.matchAll(/<g id="jari-(?:kanan|kiri)"[\s\S]*?<\/g>/g)].map((m) => m[0]);
  const tubuh = jari.reduce((h, j) => h.replace(j, ''), orang);
  return `<g transform="translate(${x} ${y}) scale(${s})"><g transform="translate(40 480)">${tubuh}</g>
    <g transform="translate(302 1030)">${aset('benda/hp-depan')}${aset('latar/wallpaper-kost')}${t('07.00', 238, 155, 104, { tebal: 600, rata: 'middle' })}</g>
    <g transform="translate(40 480)">${jari.join('')}</g></g>`;
}

const logo = (x, y, L) => `<g transform="translate(${x} ${y}) scale(${L / 855})">${aset('logo/logo-nusa-lambang-putih')}</g>
  <text x="${x + L / 2}" y="${y + L * 1.357}" font-family="Belleza" font-size="${L * 0.326}" text-anchor="middle" textLength="${L * 0.94}" fill="#FFFFFF">NUSA</text>
  <text x="${x + L / 2}" y="${y + L * 1.482}" font-family="Belleza" font-size="${L * 0.094}" text-anchor="middle" textLength="${L * 0.89}" fill="#FFFFFF">PROPERTY</text>`;

const alat = {
  air: () => taruh('benda/keran', 0, 0),
  listrik: () => taruh('benda/lampu', 0, 0),
  wifi: () => taruh('benda/router-wifi', 0, 0),
  bersih: () => `<path d="M128 22L84 112" stroke="#C99A6E" stroke-width="14" stroke-linecap="round"/><path d="M58 104L112 130L92 184Q50 176 24 150Z" fill="#4F7CD0"/><path d="M52 118L98 142M44 164L60 132M68 176L82 142" stroke="#DCE7FA" stroke-width="6" stroke-linecap="round"/><path d="M158 96V128M142 112H174M170 40V60M160 50H180" stroke="#F2B632" stroke-width="8" stroke-linecap="round"/>`,
};

function daftarKartu(x, judulKartu, isi, gambar) {
  return `${kotak(x, 190, 800, 720, { r: 56 })}${ikon(gambar, x + 56, 244, 116)}${judul(judulKartu, x + 204, 290, 54)}
    ${isi.map((b, i) => `${centang(x + 92, 506 + i * 136, 38)}${t(b, x + 160, 524 + i * 136, 50, { tebal: 700 })}`).join('')}`;
}

const TERANG = {
  hook: () => `${judul(['Katanya, punya kost', 'tinggal terima uang.'], 120, 500, 84)}${hp(1280, 60, 0.98)}
    ${[[0, 898], [1, 898], [2, 898], [3, 898], [4, 898], [0.5, 828], [1.5, 828], [2.5, 828], [3.5, 828], [1, 758], [2, 758], [3, 758]].map(([i, y]) => taruh('benda/koin', 1280 + (24 + i * 84) * 0.98, 60 + (y - 44) * 0.98, 0.88)).join('')}`,
  benarkah: () => `${t('Benarkah?', 120, 590, 168)}${hp(1280, 60, 0.98)}
    ${notif('pesan', 'Kak, kamarnya masih ada?', 1160, 420)}${notif('air', 'Keran kamar 3 bocor', 1190, 532)}${notif('wifi', 'Bu, WiFi mati', 1150, 644)}`,
  urusan: () => `${t('3 hal yang perlu diurus', 960, 190, 82, { rata: 'middle' })}
    ${[['pesan', 'Calon penghuni', ['Harga', 'Fasilitas', 'Jadwal survei']], ['dompet', 'Penghuni', ['Pembayaran', 'Aturan', 'Keluhan']], ['perawatan', 'Bangunan', ['Keran', 'Lampu', 'WiFi']]].map(([g, j, isi], i) => {
    const x = 120 + i * 575;
    return `${kotak(x, 270, 530, 650, { r: 52 })}${ikon(g, x + 48, 318, 128)}${t(j, x + 48, 530, 50)}
        ${isi.map((b, k) => `${centang(x + 74, 626 + k * 96, 26)}${t(b, x + 122, 642 + k * 96, 46, { tebal: 600 })}`).join('')}`;
  }).join('')}`,
  kosong: () => `${denah(120, 190, 1.1)}${judul(['Kamar kosong', 'bukan cuma', 'sepi.'], 1130, 440, 96)}`,
  rumus: () => `${denah(120, 190, 1.1)}
    ${[['Jumlah kamar kosong', ''], ['Harga sewa per bulan', '×'], ['Lama kosong (bulan)', '×']].map(([b, s], i) => `${t(s, 1120, 298 + i * 140, 80, { rata: 'middle' })}${kotak(1160, 218 + i * 140, 640, 112, { r: 32 })}${t(b, 1480, 290 + i * 140, 46, { tebal: 700, rata: 'middle' })}`).join('')}
    ${kotak(1100, 650, 700, 190, { r: 40, isi: BIRU, garis: BIRU })}${t('= Potensi pemasukan', 1450, 732, 50, { w: '#FFFFFF', rata: 'middle' })}${t('yang belum diterima', 1450, 796, 50, { w: '#FFFFFF', rata: 'middle' })}
    ${t('Contoh untuk kamar dengan', 1450, 890, 36, { tebal: 600, rata: 'middle' })}${t('harga sewa yang sama', 1450, 934, 36, { tebal: 600, rata: 'middle' })}`,
  biaya: () => `${denah(120, 190, 1.1)}${judul(['Sebagian biaya', 'tetap berjalan'], 1120, 330, 78)}
    ${[['lampu', 'Listrik'], ['wifi', 'WiFi'], ['perawatan', 'Perawatan']].map(([g, b], i) => `${kotak(1120, 500 + i * 136, 680, 112, { r: 34 })}${ikon(g, 1146, 518 + i * 136, 76)}${t(b, 1256, 572 + i * 136, 48, { tebal: 700 })}`).join('')}`,
  pembuka: () => `${judul(['3 kebiasaan', 'yang bisa dimulai', 'sekarang'], 120, 440, 96)}${[1, 2, 3].map((n, i) => nomor(n, 1270 + i * 230, 540, 96)).join('')}`,
  info: () => `${nomor(1, 172, 196)}${judul(['Informasi jelas,', 'balas cepat'], 260, 188, 72)}
    ${['Foto terbaru', 'Harga', 'Fasilitas', 'Aturan', 'Lokasi'].map((b, i) => `${centang(160, 430 + i * 112, 34)}${t(b, 226, 447 + i * 112, 52, { tebal: 700 })}`).join('')}
    ${kotak(960, 270, 840, 620, { r: 52 })}${taruh('bangunan/kamar-interior', 1000, 320, 1.43)}${t('Info kamar selalu diperbarui', 1380, 830, 44, { tebal: 700, rata: 'middle' })}`,
  jawaban: () => `${nomor(1, 172, 196)}${t('Langkah pertama', 260, 176, 42, { w: '#2F5DB5' })}${t('Buat satu jawaban lengkap', 260, 250, 66)}
    ${kotak(120, 350, 800, 130, { r: 38 })}${t('Kak, kamarnya masih ada?', 168, 432, 46, { tebal: 600 })}
    ${kotak(840, 530, 960, 360, { r: 46, isi: '#2F5DB5', garis: '#2F5DB5' })}${t('Masih, Kak. Ini info lengkapnya:', 896, 616, 48, { w: '#FFFFFF', tebal: 700 })}
    ${['Foto, harga, dan fasilitas', 'Aturan kost dan lokasi'].map((b, i) => `<circle cx="914" cy="${702 + i * 88}" r="11" fill="#FFD166"/>${t(b, 950, 718 + i * 88, 46, { w: '#FFFFFF', tebal: 600 })}`).join('')}`,
  tabel: () => {
    const kolom = [['Kamar', 180], ['Jatuh tempo', 590], ['Pembayaran', 1040], ['Keluhan', 1450]];
    const isi = [['1', 'Tanggal 5', 'Lunas', 'Tidak ada'], ['3', 'Tanggal 10', 'Belum', 'Keran bocor'], ['7', 'Tanggal 12', 'Lunas', 'Lampu mati']];
    return `${nomor(2, 172, 196)}${t('Catat semua yang penting', 260, 220, 72)}${t('Contoh', 1800, 220, 40, { w: '#2F5DB5', rata: 'end' })}
      ${kotak(120, 310, 1680, 600, { r: 44 })}<path d="M120 354A44 44 0 0 1 164 310H1756A44 44 0 0 1 1800 354V450H120Z" fill="${BIRU}"/>
      ${kolom.map(([b, x]) => t(b, x, 398, 46, { w: '#FFFFFF' })).join('')}
      ${isi.map((r, i) => `${i ? `<path d="M160 ${450 + i * 153}H1760" stroke="#D5E0F4" stroke-width="4"/>` : ''}${r.map((b, k) => t(b, kolom[k][1], 545 + i * 153, 46, { tebal: k ? 600 : 800 })).join('')}`).join('')}`;
  },
  simpan: () => `${nomor(2, 172, 196)}${t('Catat semua yang penting', 260, 220, 72)}
    ${[['kalender', ['Catat di', 'hari yang sama'], 120], ['kunci', ['Simpan data', 'dengan aman'], 980]].map(([g, b, x]) => `${kotak(x, 330, 820, 560, { r: 56 })}${ikon(g, x + 64, 394, 170)}${judul(b, x + 64, 704, 72)}`).join('')}`,
  cek: () => `${nomor(3, 172, 196)}${t('Cek rutin, jangan tunggu rusak', 260, 220, 72)}
    ${[['air', 'Air'], ['listrik', 'Listrik'], ['wifi', 'WiFi'], ['bersih', 'Area bersama']].map(([g, b], i) => {
    const x = 120 + i * 428;
    return `${kotak(x, 330, 396, 560, { r: 48 })}<g transform="translate(${x + 88} 380) scale(1.1)">${alat[g]()}</g>${t(b, x + 198, 700, 44, { tebal: 700, rata: 'middle' })}${centang(x + 198, 796, 42)}`;
  }).join('')}`,
  alur: () => `${nomor(3, 172, 196)}${t('Kalau ada yang rusak', 260, 220, 72)}
    ${[['laporan', ['Catat', 'temuan'], 120, 440], ['seleksi-penghuni', ['Tentukan yang', 'menangani'], 680, 520], ['lampu', ['Kerusakan listrik?', 'Hubungi teknisi'], 1320, 480]].map(([g, b, x, l], i) => `${kotak(x, 350, l, 500, { r: 48 })}${ikon(g, x + l / 2 - 72, 410, 144)}${b.map((s, k) => t(s, x + l / 2, 660 + k * 64, 46, { rata: 'middle' })).join('')}
      ${i < 2 ? `<path d="M${x + l + 28} 600H${x + l + 92}M${x + l + 68} 574L${x + l + 94} 600L${x + l + 68} 626" fill="none" stroke="${BIRU}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>` : ''}`).join('')}`,
  daftar: () => `${daftarKartu(120, ['Untuk pemilik', 'kost'], ['Informasi', 'Catatan', 'Fasilitas'], 'laporan')}${daftarKartu(1000, ['Untuk pencari', 'kost'], ['Aturan', 'Cara membayar', 'Cara lapor kerusakan'], 'pesan')}`,
  kesimpulan: () => `${judul(['Punya kost bukan', 'sekadar terima uang.'], 120, 440, 80)}${t('Ada yang perlu dikelola.', 120, 680, 58, { w: '#2F5DB5' })}${ibuTenang(930, -395, 0.95)}`,
};

const GELAP = {
  penghubung: () => `${t('Butuh bantuan', 960, 510, 136, { w: '#FFFFFF', tebal: 400, rata: 'middle', font: 'Belleza' })}${t('mengelolanya?', 960, 670, 136, { w: '#FFFFFF', tebal: 400, rata: 'middle', font: 'Belleza' })}`,
  nusa: () => `${logo(140, 120, 230)}${judul(['Kost atau villa,', 'kami bantu kelola.'], 140, 590, 72, { w: '#FFFFFF' })}${t('Hubungi Nusa Property', 140, 780, 44, { w: '#C9D8F5', tebal: 600 })}
    ${kotak(140, 820, 840, 124, { r: 62, garis: '#FFFFFF' })}${t('WhatsApp 0887-9986-666', 560, 900, 54, { rata: 'middle' })}
    <rect x="1130" y="200" width="670" height="377" rx="24" fill="none" stroke="#7F9DD6" stroke-width="5" stroke-dasharray="20 16"/>${t('Ruang untuk video lain', 1465, 402, 42, { w: '#AFC3E8', tebal: 600, rata: 'middle' })}
    <circle cx="1465" cy="760" r="112" fill="none" stroke="#7F9DD6" stroke-width="5" stroke-dasharray="20 16"/>${t('Langganan', 1465, 771, 30, { w: '#AFC3E8', tebal: 600, rata: 'middle' })}`,
};

export function gambarSketsa(nama) {
  const gelap = nama in GELAP;
  const isi = (GELAP[nama] ?? TERANG[nama])?.();
  if (!isi) throw new Error(`Sketsa "${nama}" tidak ada`);
  return `<svg class="bingkai" viewBox="0 0 1920 1080" xmlns="http://www.w3.org/2000/svg"><rect width="1920" height="1080" fill="${gelap ? BIRU : '#EEF1F7'}"/>${isi}</svg>`;
}
