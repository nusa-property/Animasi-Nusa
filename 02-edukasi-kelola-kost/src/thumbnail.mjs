// Membuat thumbnail 16:9 dan 9:16 (PNG) di folder thumbnail/.
// Pakai: node src/thumbnail.mjs
// Teks ada di TEKS, sedangkan posisi setiap ukuran ada di UKURAN.
// Folder sementara sengaja tidak dihapus otomatis.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const TEKS = { label: 'Katanya,', baris: ['punya kost,', 'tinggal terima'], besar: 'uang?', jam: '23.40' };
const NOTIFIKASI = [
  { ikon: 'kalender', teks: '3 kamar masih kosong' },
  { ikon: 'wifi', teks: 'Bu, WiFi mati' },
  { ikon: 'air', teks: 'Keran kamar 3 bocor' },
];
const BIRU = '#00184F';
const EMAS = '#FFD166';

// orang: posisi dan skala karakter bersama HP.
// koin: [x tengah, y tengah, diameter, putaran]. ikon: [nama, x tengah, y tengah, sisi, putaran].
const UKURAN = [
  {
    nama: 'thumbnail-instagram-16x9', lebar: 1920, tinggi: 1080,
    lingkaran: [1470, 600, 490], orang: [941, -415, 0.98], jumlahNotifikasi: 2,
    teks: { x: 96, rata: 'start', label: 128, baris: [326, 452], ukuran: 114, besar: 718, ukuranBesar: 270 },
    koin: [[150, 930, 150, -12], [312, 985, 130, 8], [468, 918, 120, -6], [622, 984, 144, 14], [786, 930, 124, -10], [930, 1000, 132, 6], [1000, 110, 84, -14]],
    ikon: [['pesan', 1205, 150, 118, -10], ['dompet', 1130, 372, 108, 8], ['air', 1742, 160, 118, 10], ['kunci', 1806, 388, 108, -8]],
  },
  {
    nama: 'thumbnail-tiktok-9x16', lebar: 1080, tinggi: 1920,
    lingkaran: [540, 1290, 500], orang: [43, 478, 0.92], jumlahNotifikasi: 3,
    teks: { x: 540, rata: 'middle', label: 424, baris: [600, 712], ukuran: 100, besar: 912, ukuranBesar: 226 },
    koin: [[168, 1010, 132, -12], [914, 1034, 142, 12], [170, 190, 120, -14], [430, 305, 92, 10], [760, 150, 132, 16], [940, 330, 100, -8], [80, 400, 84, 8]],
    ikon: [['pesan', 152, 1212, 122, -8], ['dompet', 296, 1108, 100, 8], ['air', 800, 1150, 106, 8], ['kunci', 930, 1230, 118, -8]],
  },
];

const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const font = pathToFileURL(join(akar, 'aset/font/Montserrat-VariableFont_wght.ttf')).href;
const aman = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
mkdirSync(join(akar, 'thumbnail'), { recursive: true });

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

const teks = (isi, { x, y, ukuran, warna, tebal = 800, rata = 'start', spasi = 0, kelas = '' }) =>
  `<text class="${kelas}" x="${x}" y="${y}" font-size="${ukuran}" font-weight="${tebal}" text-anchor="${rata}" letter-spacing="${spasi}" fill="${warna}">${aman(isi)}</text>`;
const gambarIkon = (nama, x, y, sisi, warna) =>
  `<g transform="translate(${x} ${y}) scale(${sisi / 24})" color="${warna}">${aset(`ikon/${nama}`)}</g>`;

function karakter(jumlahNotifikasi) {
  const orang = aset('orang/ibu-kost-kewalahan');
  const jari = orang.match(/<g id="jari-kanan"[\s\S]*?<\/g>/)[0];
  const kartu = NOTIFIKASI.slice(0, jumlahNotifikasi).map((n, i) => {
    const x = [172, 150, 196][i];
    const y = 1232 + i * 105;
    return `<g transform="rotate(${[-1.4, 1.6, -1.2][i]} 540 ${y + 50})"><rect x="${x}" y="${y}" width="724" height="100" rx="30" fill="#FFFFFF" filter="url(#bayangan)"/>
      <rect x="${x + 18}" y="${y + 18}" width="64" height="64" rx="18" fill="url(#biru-lembut)"/>${gambarIkon(n.ikon, x + 30, y + 30, 40, '#FFFFFF')}
      ${teks(n.teks, { x: x + 104, y: y + 65, ukuran: 44, warna: BIRU, tebal: 700, spasi: -1 })}</g>`;
  }).join('');
  return `<g filter="url(#garis-tepi)">
      <g transform="translate(40 480)">${orang.replace(jari, '')}</g>
      <g transform="rotate(-1.5 540 1500) translate(302 1030)">${aset('benda/hp-depan')}
        ${teks(TEKS.jam, { x: 238, y: 155, ukuran: 108, warna: BIRU, tebal: 700, rata: 'middle', spasi: -2, kelas: 'cek' })}</g>
      <g transform="translate(40 480)">${jari}</g>
    </g>
    <path d="M196 1010Q172 1048 196 1086M166 990Q132 1048 166 1106" transform="translate(-62 -40)" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>
    ${kartu}`;
}

function halaman(u) {
  const t = u.teks;
  const [ox, oy, os] = u.orang;
  const lebarLabel = 300;
  const xLabel = t.rata === 'middle' ? t.x - lebarLabel / 2 : t.x;
  return `<!doctype html><html lang="id"><meta charset="utf-8"><style>
@font-face{font-family:Montserrat;src:url("${font}");font-weight:100 900}
html,body{margin:0;background:${BIRU};overflow:hidden}svg{display:block;font-family:Montserrat}
</style><body><svg xmlns="http://www.w3.org/2000/svg" width="${u.lebar}" height="${u.tinggi}" viewBox="0 0 ${u.lebar} ${u.tinggi}">
<defs>
  <linearGradient id="biru-lembut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4F7CD0"/><stop offset="1" stop-color="#1B4092"/></linearGradient>
  <filter id="bayangan" x="-10%" y="-30%" width="120%" height="190%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#00092B" flood-opacity=".35"/></filter>
  <filter id="garis-tepi" filterUnits="userSpaceOnUse" x="0" y="440" width="1080" height="1600">
    <feGaussianBlur in="SourceAlpha" stdDeviation="5.6" result="halus"/>
    <feComponentTransfer in="halus" result="tebal"><feFuncA type="linear" slope="28" intercept="-0.7"/></feComponentTransfer><feFlood flood-color="#FFFFFF"/><feComposite in2="tebal" operator="in" result="garis"/>
    <feMerge><feMergeNode in="garis"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>
<rect width="${u.lebar}" height="${u.tinggi}" fill="${BIRU}"/>
<circle cx="${u.lingkaran[0]}" cy="${u.lingkaran[1]}" r="${u.lingkaran[2]}" fill="#0A2C76"/>
${u.koin.map(([x, y, d, r]) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${d / 100}) translate(-50 -50)">${aset('benda/koin')}</g>`).join('')}
<g transform="translate(${ox} ${oy}) scale(${os})">${karakter(u.jumlahNotifikasi)}</g>
${u.ikon.map(([nama, x, y, sisi, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-sisi / 2}" y="${-sisi / 2}" width="${sisi}" height="${sisi}" rx="${sisi * 0.28}" fill="#FFFFFF" filter="url(#bayangan)"/>
  ${gambarIkon(nama, -sisi * 0.31, -sisi * 0.31, sisi * 0.62, '#1B4092')}
  <circle cx="${sisi * 0.46}" cy="${-sisi * 0.46}" r="${sisi * 0.15}" fill="${EMAS}" stroke="${BIRU}" stroke-width="5"/></g>`).join('')}
<rect x="${xLabel}" y="${t.label}" width="${lebarLabel}" height="82" rx="41" fill="#FFFFFF"/>
${teks(TEKS.label, { x: xLabel + lebarLabel / 2, y: t.label + 58, ukuran: 52, warna: BIRU, rata: 'middle', spasi: -1, kelas: 'cek' })}
${TEKS.baris.map((b, i) => teks(b, { x: t.x, y: t.baris[i], ukuran: t.ukuran, warna: '#FFFFFF', rata: t.rata, spasi: -3, kelas: 'cek' })).join('')}
${teks(TEKS.besar, { x: t.x, y: t.besar, ukuran: t.ukuranBesar, warna: EMAS, tebal: 900, rata: t.rata, spasi: -8, kelas: 'cek' })}
</svg><script>
document.fonts.ready.then(()=>{const h=[...document.querySelectorAll('.cek')].map(e=>{const b=e.getBoundingClientRect();return{teks:e.textContent,kiri:Math.round(b.left),kanan:Math.round(b.right),atas:Math.round(b.top),bawah:Math.round(b.bottom)}});
const d=document.createElement('script');d.type='application/json';d.id='ukuran';d.textContent=JSON.stringify({font:document.fonts.check('800 52px Montserrat'),h});document.body.append(d)});
</script></body></html>`;
}

const sementara = mkdtempSync(join(tmpdir(), 'thumbnail-'));
for (const u of UKURAN) {
  const berkas = join(sementara, `${u.nama}.html`);
  writeFileSync(berkas, halaman(u));
  const keluar = join(akar, 'thumbnail', `${u.nama}.png`);
  const umum = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--no-first-run',
    '--force-device-scale-factor=1', '--force-color-profile=srgb', '--virtual-time-budget=3000',
    `--user-data-dir=${join(sementara, 'profil')}`, `--window-size=${u.lebar},${u.tinggi}`];
  const alamat = pathToFileURL(berkas).href;
  execFileSync(chrome, [...umum, `--screenshot=${keluar}`, alamat], { stdio: 'ignore', timeout: 60000 });
  const dom = execFileSync(chrome, [...umum, '--dump-dom', alamat], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 60000, maxBuffer: 1 << 26 });
  const ukuran = JSON.parse(dom.match(/id="ukuran">(.*?)<\/script>/)[1]);
  console.log(`${keluar} | Montserrat termuat: ${ukuran.font}`);
  console.table(ukuran.h);
}
console.log(`Folder sementara: ${sementara}`);
