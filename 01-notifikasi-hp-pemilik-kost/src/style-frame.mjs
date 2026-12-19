// Membuat style frame akhir babak 2 (PNG 1080x1920).
// Pakai: node src/style-frame.mjs [--panduan]
// --panduan menambahkan garis safe area, hanya untuk pengecekan.
import { readFileSync, writeFileSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const panduan = process.argv.includes('--panduan');
const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

await import(pathToFileURL(join(akar, 'konten.js')).href);
const { video, warna, babak2 } = globalThis.KONTEN;

const baca = (p) => readFileSync(join(akar, p), 'utf8');
const font = (p) => pathToFileURL(join(akar, 'aset/font', p)).href;
const aman = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// Ambil isi SVG tanpa tag pembungkus dan judulnya.
const isiSvg = (s) => s.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<title>.*?<\/title>/, '');

// Jari kanan dipisah supaya bisa digambar di depan HP.
const orang = isiSvg(baca('aset/orang/ibu-kost-kewalahan.svg'));
const jari = orang.match(/<g id="jari-kanan"[\s\S]*?<\/g>/)[0];
const tubuh = orang.replace(jari, '');
const hp = isiSvg(baca('aset/benda/hp-depan.svg'));

const ikon = {
  pesan: 'M4 5H20V16H11L7 20V16H4Z',
  air: 'M12 3C12 3 5.5 10.5 5.5 14.5A6.5 6.5 0 0 0 18.5 14.5C18.5 10.5 12 3 12 3Z',
  wifi: 'M3 9.5A13 13 0 0 1 21 9.5M6.5 13A8 8 0 0 1 17.5 13M10 16.3A3 3 0 0 1 14 16.3M12 19.5V19.6',
  kalender: 'M4 6H20V20H4ZM4 11H20M8 3.5V7.5M16 3.5V7.5',
  dompet: 'M4 7H18V19H4ZM4 7L14 4V7M14 11.5H20.5V15H14Z',
  lampu: 'M9 17C9 14 6 13 6 9A6 6 0 0 1 18 9C18 13 15 14 15 17ZM10 20.5H14',
  kunci: 'M8 12A4 4 0 1 0 8 12.01M11 10L20 10V14M16 10V13',
  foto: 'M4 7H8L10 4.5H14L16 7H20V19H4ZM12 16A3.2 3.2 0 1 0 12 9.6A3.2 3.2 0 1 0 12 16',
  parkir: 'M5 4H19V20H5ZM10 17V8H13A2.5 2.5 0 0 1 13 13H10',
};

// Posisi kartu: geser dan putar sedikit supaya terlihat menumpuk tidak rapi.
const geser = [0, -26, 22, -14, 28, -20];
const putar = [-1, 1.4, -1.6, 1.1, -1.2, 1.5];
const K = { x: 178, y: 1232, lebar: 724, tinggi: 98, jarak: 110 };
const kartu = babak2.notifikasi.slice(0, 6).map((n, i) => {
  if (!ikon[n.ikon]) throw new Error(`Ikon "${n.ikon}" tidak ada`);
  const x = K.x + geser[i];
  const y = K.y + i * K.jarak;
  return `<g class="notif" transform="rotate(${putar[i]} ${x + K.lebar / 2} ${y + K.tinggi / 2})">
    <rect x="${x}" y="${y}" width="${K.lebar}" height="${K.tinggi}" rx="30" fill="${warna.putih}" filter="url(#bayangan)"/>
    <rect x="${x + 18}" y="${y + 18}" width="62" height="62" rx="18" fill="url(#latar-ikon)"/>
    <path d="${ikon[n.ikon]}" transform="translate(${x + 29} ${y + 29}) scale(1.67)" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <text class="teks-penting" x="${x + 100}" y="${y + 61}" font-size="33" font-weight="600" fill="${warna.biru}">${aman(n.teks)}</text>
  </g>`;
}).reverse().join('\n'); // yang terbaru digambar paling akhir, jadi paling depan

const judul = babak2.teksPenutup.map((t, i) =>
  `<text class="teks-penting" x="540" y="${350 + i * 104}" text-anchor="middle" font-size="96" font-weight="800" letter-spacing="-2" fill="${warna.biru}">${aman(t)}</text>`).join('');

const garisPanduan = panduan ? `<g fill="#D92D3A" opacity=".16"><rect width="1080" height="250"/><rect y="1570" width="1080" height="350"/><rect x="940" y="250" width="140" height="1320"/></g>` : '';

const html = `<!doctype html><html lang="id"><meta charset="utf-8"><style>
@font-face{font-family:Montserrat;src:url("${font('Montserrat-VariableFont_wght.ttf')}");font-weight:100 900}
html,body{margin:0;background:${warna.latar}}
svg{display:block;font-family:Montserrat}
</style><body><svg width="${video.lebar}" height="${video.tinggi}" viewBox="0 0 ${video.lebar} ${video.tinggi}" xmlns="http://www.w3.org/2000/svg">
<defs>
  <filter id="bayangan" x="-10%" y="-30%" width="120%" height="180%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="${warna.biru}" flood-opacity=".2"/></filter>
  <linearGradient id="latar-ikon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4F7CD0"/><stop offset="1" stop-color="#1B4092"/></linearGradient>
</defs>
<rect width="1080" height="1920" fill="${warna.latar}"/>
<circle cx="540" cy="1040" r="500" fill="${warna.latarTerang}"/>
${judul}
<g transform="translate(40 480)">${tubuh}</g>
<g id="hp-getar" transform="rotate(-1.5 540 1500)">
  <g transform="translate(302 1030)">${hp}</g>
  <text class="teks-penting" x="540" y="1185" text-anchor="middle" font-size="104" font-weight="600" letter-spacing="-2" fill="${warna.biru}">${babak2.jamAkhir}</text>
</g>
<g transform="translate(40 480)">${jari}</g>
<g fill="none" stroke="${warna.biru}" stroke-width="8" stroke-linecap="round">
  <path d="M276 1080Q256 1112 276 1144M246 1064Q216 1112 246 1160"/>
</g>
${kartu}
${garisPanduan}
</svg>
<script>
document.fonts.ready.then(()=>{
  const hasil=[...document.querySelectorAll('.teks-penting')].map(e=>{const b=e.getBoundingClientRect();return{teks:e.textContent,kiri:Math.round(b.left),kanan:Math.round(b.right),atas:Math.round(b.top),bawah:Math.round(b.bottom)}});
  const d=document.createElement('script');d.type='application/json';d.id='ukuran';
  d.textContent=JSON.stringify({font:document.fonts.check('600 33px Montserrat'),hasil});document.body.append(d);
});
</script></body></html>`;

const sementara = mkdtempSync(join(tmpdir(), 'style-frame-'));
try {
  const berkas = join(sementara, 'frame.html');
  writeFileSync(berkas, html);
  const keluar = join(akar, 'preview', `style-frame-babak-2${panduan ? '-panduan' : ''}.png`);
  const umum = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
    '--force-device-scale-factor=1', '--force-color-profile=srgb', '--virtual-time-budget=3000',
    `--user-data-dir=${join(sementara, 'profil')}`, `--window-size=${video.lebar},${video.tinggi}`];
  const alamat = pathToFileURL(berkas).href;
  execFileSync(chrome, [...umum, `--screenshot=${keluar}`, alamat], { stdio: 'ignore', timeout: 60000 });
  if (!existsSync(keluar)) throw new Error('Screenshot gagal dibuat');
  const dom = execFileSync(chrome, [...umum, '--dump-dom', alamat], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 60000 });
  const ukuran = JSON.parse(dom.match(/id="ukuran">(.*?)<\/script>/)[1]);
  console.log('Tersimpan:', keluar);
  console.log('Montserrat termuat:', ukuran.font);
  console.table(ukuran.hasil);
} finally {
  rmSync(sementara, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
