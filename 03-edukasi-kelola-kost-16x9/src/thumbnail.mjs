// Membuat thumbnail YouTube 16:9 (PNG 1920x1080) di folder thumbnail/.
// Pakai: node src/thumbnail.mjs
// Teksnya ada di TEKS. Folder sementara sengaja tidak dihapus otomatis.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const TEKS = { baris: ['Cara kelola kost,', 'mulai dari'], besar: '3 kebiasaan' };
const BIRU = '#00184F';
const EMAS = '#FFD166';

const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const chrome = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const font = pathToFileURL(join(akar, 'aset/font/Montserrat-VariableFont_wght.ttf')).href;
const aman = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const aset = (nama) => readFileSync(join(akar, 'aset', `${nama}.svg`), 'utf8')
  .replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<title[^>]*>.*?<\/title>/, '');
mkdirSync(join(akar, 'thumbnail'), { recursive: true });

// Jari digambar di depan HP supaya ibu kost terlihat memegangnya.
const orang = aset('orang/ibu-kost-tenang');
const jari = [...orang.matchAll(/<g id="jari-(?:kanan|kiri)"[\s\S]*?<\/g>/g)].map((m) => m[0]);
const tubuh = jari.reduce((h, j) => h.replace(j, ''), orang);
// Tiga centang di layar HP mewakili tiga kebiasaan.
const centang = [122, 228, 334].map((y) => `<circle cx="112" cy="${y}" r="39" fill="#2F5DB5"/>
  <path d="M94 ${y + 2}L108 ${y + 16}L131 ${y - 14}" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="180" y="${y - 13}" width="206" height="26" rx="13" fill="#A9BFE8"/>`).join('');

const teks = (isi, y, ukuran, warna, tebal, spasi) =>
  `<text class="cek" x="96" y="${y}" font-size="${ukuran}" font-weight="${tebal}" letter-spacing="${spasi}" fill="${warna}">${aman(isi)}</text>`;

const html = `<!doctype html><html lang="id"><meta charset="utf-8"><style>
@font-face{font-family:Montserrat;src:url("${font}");font-weight:100 900}
html,body{margin:0;background:${BIRU};overflow:hidden}svg{display:block;font-family:Montserrat}
</style><body><svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
<defs><filter id="garis-tepi" filterUnits="userSpaceOnUse" x="0" y="440" width="1080" height="1100">
  <feGaussianBlur in="SourceAlpha" stdDeviation="5.2" result="halus"/>
  <feComponentTransfer in="halus" result="tebal"><feFuncA type="linear" slope="28" intercept="-0.7"/></feComponentTransfer>
  <feFlood flood-color="#FFFFFF"/><feComposite in2="tebal" operator="in" result="garis"/>
  <feMerge><feMergeNode in="garis"/><feMergeNode in="SourceGraphic"/></feMerge>
</filter></defs>
<rect width="1920" height="1080" fill="${BIRU}"/>
<g transform="translate(886 -436) scale(1.05)"><g filter="url(#garis-tepi)">
  <g transform="translate(40 480)">${tubuh}</g>
  <g transform="translate(302 1030)">${aset('benda/hp-depan')}${centang}</g>
  <g transform="translate(40 480)">${jari.join('')}</g>
</g></g>
${TEKS.baris.map((b, i) => teks(b, 420 + i * 128, 104, '#FFFFFF', 800, -3)).join('')}
${teks(TEKS.besar, 730, 142, EMAS, 900, -5)}
</svg><script>
document.fonts.ready.then(()=>{const h=[...document.querySelectorAll('.cek')].map(e=>{const b=e.getBoundingClientRect();return{teks:e.textContent,kiri:Math.round(b.left),kanan:Math.round(b.right),atas:Math.round(b.top),bawah:Math.round(b.bottom)}});
const d=document.createElement('script');d.type='application/json';d.id='ukuran';d.textContent=JSON.stringify({font:document.fonts.check('800 52px Montserrat'),h});document.body.append(d)});
</script></body></html>`;

const sementara = mkdtempSync(join(tmpdir(), 'thumbnail-'));
const berkas = join(sementara, 'thumbnail.html');
writeFileSync(berkas, html);
const keluar = join(akar, 'thumbnail', 'thumbnail-youtube-16x9.png');
const umum = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--no-first-run',
  '--force-device-scale-factor=1', '--force-color-profile=srgb', '--virtual-time-budget=3000',
  `--user-data-dir=${join(sementara, 'profil')}`, '--window-size=1920,1080'];
const alamat = pathToFileURL(berkas).href;
execFileSync(chrome, [...umum, `--screenshot=${keluar}`, alamat], { stdio: 'ignore', timeout: 60000 });
const dom = execFileSync(chrome, [...umum, '--dump-dom', alamat], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 60000, maxBuffer: 1 << 26 });
const ukuran = JSON.parse(dom.match(/id="ukuran">(.*?)<\/script>/)[1]);
console.log(`${keluar} | Montserrat termuat: ${ukuran.font}`);
console.table(ukuran.h);
console.log(`Folder sementara: ${sementara}`);
