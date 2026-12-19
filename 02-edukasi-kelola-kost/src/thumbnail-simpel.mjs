// Membuat thumbnail versi simpel, 16:9 dan 9:16 (PNG), di folder thumbnail/.
// Pakai: node src/thumbnail-simpel.mjs
// Teks ada di TEKS, sedangkan posisi setiap ukuran ada di UKURAN.
// Folder sementara sengaja tidak dihapus otomatis.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const TEKS = { baris: ['Punya kost,', 'tinggal terima'], besar: 'uang?' };
const BIRU = '#00184F';
const EMAS = '#FFD166';

// orang: posisi dan skala karakter. koin: [x tengah, y tengah, diameter, putaran].
const UKURAN = [
  {
    nama: 'thumbnail-simpel-instagram-16x9', lebar: 1920, tinggi: 1080,
    orang: [672, -626, 1.45], koin: [1110, 214, 160, -12],
    teks: { x: 96, rata: 'start', baris: [380, 512], ukuran: 116, besar: 782, ukuranBesar: 264 },
  },
  {
    nama: 'thumbnail-simpel-tiktok-9x16', lebar: 1080, tinggi: 1920,
    orang: [-65, 356, 1.12], koin: [862, 1080, 170, 12],
    teks: { x: 540, rata: 'middle', baris: [524, 640], ukuran: 108, besar: 858, ukuranBesar: 238 },
  },
];

const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const font = pathToFileURL(join(akar, 'aset/font/Montserrat-VariableFont_wght.ttf')).href;
const aman = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const aset = (nama) => readFileSync(join(akar, 'aset', `${nama}.svg`), 'utf8')
  .replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<title[^>]*>.*?<\/title>/, '');
mkdirSync(join(akar, 'thumbnail'), { recursive: true });

// Tanpa HP, tangan kanan yang menggenggam diganti dengan lengan yang lurus ke bawah.
const lenganTurun = '<path id="lengan-kanan" d="M762 644L776 1500" fill="none" stroke="url(#lengan-turun)" stroke-width="88" stroke-linecap="round"/>';
const orang = aset('orang/ibu-kost-kewalahan')
  .replace(/<g id="lengan-kanan">[\s\S]*?<\/g>/, lenganTurun)
  .replace(/<g id="jari-kanan"[\s\S]*?<\/g>/, '')
  // Pangkal lengan kiri disamakan dengan warna baju karena tidak lagi tertutup HP.
  .replace('d="M232 596L104 716" fill="none" stroke="#315DB2"', 'd="M232 596L104 716" fill="none" stroke="url(#lengan-atas)"');
if (!orang.includes('url(#lengan-atas)')) throw new Error('Lengan kiri di aset tidak ditemukan');

const teks = (isi, { x, y, ukuran, warna, tebal, rata, spasi }) =>
  `<text class="cek" x="${x}" y="${y}" font-size="${ukuran}" font-weight="${tebal}" text-anchor="${rata}" letter-spacing="${spasi}" fill="${warna}">${aman(isi)}</text>`;

function halaman(u) {
  const t = u.teks;
  const [ox, oy, os] = u.orang;
  const [kx, ky, kd, kr] = u.koin;
  return `<!doctype html><html lang="id"><meta charset="utf-8"><style>
@font-face{font-family:Montserrat;src:url("${font}");font-weight:100 900}
html,body{margin:0;background:${BIRU};overflow:hidden}svg{display:block;font-family:Montserrat}
</style><body><svg xmlns="http://www.w3.org/2000/svg" width="${u.lebar}" height="${u.tinggi}" viewBox="0 0 ${u.lebar} ${u.tinggi}">
<defs>
  <linearGradient id="lengan-turun" gradientUnits="userSpaceOnUse" x1="0" y1="640" x2="0" y2="1150"><stop offset="0" stop-color="#4470C4"/><stop offset="1" stop-color="#2C56AA"/></linearGradient>
  <linearGradient id="lengan-atas" gradientUnits="userSpaceOnUse" x1="225" y1="602" x2="110" y2="710"><stop offset="0" stop-color="#4571C5"/><stop offset="1" stop-color="#315DB2"/></linearGradient>
  <filter id="garis-tepi" filterUnits="userSpaceOnUse" x="0" y="440" width="1080" height="1600">
    <feGaussianBlur in="SourceAlpha" stdDeviation="4.6" result="halus"/>
    <feComponentTransfer in="halus" result="tebal"><feFuncA type="linear" slope="28" intercept="-0.7"/></feComponentTransfer>
    <feFlood flood-color="#FFFFFF"/><feComposite in2="tebal" operator="in" result="garis"/>
    <feMerge><feMergeNode in="garis"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
</defs>
<rect width="${u.lebar}" height="${u.tinggi}" fill="${BIRU}"/>
<g transform="translate(${kx} ${ky}) rotate(${kr}) scale(${kd / 100}) translate(-50 -50)">${aset('benda/koin')}</g>
<g transform="translate(${ox} ${oy}) scale(${os})"><g filter="url(#garis-tepi)"><g transform="translate(40 480)">${orang}</g></g></g>
${TEKS.baris.map((b, i) => teks(b, { x: t.x, y: t.baris[i], ukuran: t.ukuran, warna: '#FFFFFF', tebal: 800, rata: t.rata, spasi: -3 })).join('')}
${teks(TEKS.besar, { x: t.x, y: t.besar, ukuran: t.ukuranBesar, warna: EMAS, tebal: 900, rata: t.rata, spasi: -8 })}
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
