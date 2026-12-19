// Membuat PDF naskah dan storyboard, serta teks VO siap salin, dari src/naskah.mjs.
// Pakai: node src/buat-storyboard.mjs
// Hasil lama dengan nama yang sama akan ditimpa. Folder sementara sengaja tidak dihapus otomatis.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ADEGAN, INFO } from './naskah.mjs';
import { gambarSketsa } from './sketsa.mjs';

const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const font = (f) => pathToFileURL(join(akar, 'aset/font', f)).href;
const aman = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// Di PDF, ejaan pelafalan VO dikembalikan ke ejaan biasa.
const ejaan = (t) => t.replace(/\bkos\b/g, 'kost').replace(/\bKos\b/g, 'Kost').replace(/\bvila\b/g, 'villa').replace(/\bwaifai\b/g, 'WiFi');
const menit = (d) => `${Math.floor(d / 60)}:${String(d % 60).padStart(2, '0')}`;

// Perkiraan lama ucapan, memakai tempo VO di video edukasi 9:16 (sekitar 4,7 suku kata per detik).
const SUKU_PER_DETIK = 4.7;
const suku = (t) => (t.toLowerCase().match(/[aiueo]/g) ?? []).length - (t.toLowerCase().match(/(?:au|ai)\b/g) ?? []).length;

let waktu = 0;
const adegan = ADEGAN.map((a) => {
  const mulai = waktu;
  waktu += a.durasi;
  const ucapan = a.vo.reduce((n, v) => n + suku(v[2]) / SUKU_PER_DETIK, 0);
  return { ...a, mulai, selesai: waktu, ucapan };
});
const total = waktu;

// Teks VO untuk Eleven v4. Semua bagian dipisahkan dengan [long pause].
const klip = adegan.flatMap((a) => a.vo);
const teksVo = klip.map(([, tag, isi]) => `${tag} ${isi}`.trim()).join('\n\n[long pause]\n\n');
writeFileSync(join(akar, 'naskah-vo-sekali-generate.txt'), `${teksVo}\n`);

const ringkas = adegan.map((a, i) => `<tr><td>${i + 1}</td><td>${menit(a.mulai)}-${menit(a.selesai)}</td><td>${aman(a.nama)}</td><td>${a.durasi} detik</td></tr>`).join('');
const halamanAdegan = adegan.map((a, i) => `<section>
  <header><b>${i + 1}</b><h2>${aman(a.nama)}</h2><span>${menit(a.mulai)}-${menit(a.selesai)} · ${a.durasi} detik</span></header>
  <div class="sketsa s${a.sketsa.length}">${a.sketsa.map(gambarSketsa).join('')}</div>
  <div class="isi">
    <div><h3>Teks di layar</h3><ul>${a.layar.map((t) => `<li>${aman(t)}</li>`).join('')}</ul></div>
    <div><h3>Voice over</h3>${a.vo.map(([no, , t]) => `<p><em>${no}</em>${aman(ejaan(t))}</p>`).join('')}</div>
    <div><h3>Gerakan</h3><p>${aman(a.gerak)}</p><h3>Musik dan efek suara</h3><p>${aman(a.suara)}</p></div>
  </div></section>`).join('');

const html = `<!doctype html><html lang="id"><meta charset="utf-8"><title>${aman(INFO.judul)}</title><style>
@font-face{font-family:Montserrat;src:url("${font('Montserrat-VariableFont_wght.ttf')}");font-weight:100 900}
@font-face{font-family:Belleza;src:url("${font('Belleza-Regular.ttf')}")}
@page{size:297mm 210mm;margin:0}
*{box-sizing:border-box;margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font:500 10.5pt/1.42 Montserrat;color:#00184F}
section{width:297mm;height:210mm;padding:12mm 14mm;overflow:hidden;break-after:page;background:#fff}
section:last-child{break-after:auto}
h1{font-size:27pt;line-height:1.15;font-weight:800;letter-spacing:-.02em}h1 span{display:block}
h2{font-size:18pt;line-height:1.2;font-weight:800}
h3{font-size:9.5pt;font-weight:700;color:#2F5DB5;margin-bottom:1.5mm}
header{display:flex;align-items:center;gap:4mm;margin-bottom:6mm}
header b{width:11mm;height:11mm;border-radius:50%;background:#00184F;color:#fff;display:grid;place-items:center;font-size:13pt;flex:none}
header span{margin-left:auto;font-weight:700;color:#2F5DB5;white-space:nowrap}
.sketsa{display:grid;gap:5mm;align-items:center;justify-content:center;margin-bottom:8mm}
.s1{grid-template-columns:160mm}.s2{grid-template-columns:132mm 132mm}.s3{grid-template-columns:repeat(3,86mm)}
.bingkai{display:block;width:100%;border-radius:2.5mm;outline:.3mm solid #C9D6EF}
.isi{display:grid;grid-template-columns:1fr 1.25fr 1fr;gap:8mm}
.isi p{margin-bottom:2mm}.isi h3:not(:first-child){margin-top:3mm}
.isi em{font-style:normal;font-weight:800;color:#2F5DB5;margin-right:2mm}
ul{padding-left:4.5mm}li{margin-bottom:1.3mm}
.sampul{background:#00184F;color:#fff;display:grid;grid-template-columns:1.12fr 1fr;gap:12mm;align-items:center}
.sampul h3{color:#FFD166}.sampul .label{color:#FFD166;font-weight:700;margin-bottom:5mm}.sampul .blok{margin-top:6mm}
table{width:100%;border-collapse:collapse;background:#fff;color:#00184F;border-radius:3mm;overflow:hidden;font-size:9.5pt}
th,td{text-align:left;padding:2.5mm 3mm;border-bottom:.2mm solid #DCE5F5}th{background:#DCE7FA;font-weight:700}
td:nth-child(2),td:nth-child(4){white-space:nowrap;font-variant-numeric:tabular-nums}
.setuju{display:grid;grid-template-columns:1fr 1fr;gap:8mm 12mm;margin-top:8mm}
.setuju li{list-style:none;position:relative;padding-left:7mm;margin-bottom:3.2mm}
.setuju li:before{content:"";position:absolute;left:0;top:.6mm;width:4mm;height:4mm;border:.5mm solid #2F5DB5;border-radius:1mm}
.setuju ul{padding:0}.catatan{margin-top:6mm}.catatan div{border-bottom:.3mm solid #9DB5E2;height:11mm}
</style><body>
<section class="sampul"><div>
  <p class="label">Naskah dan storyboard video YouTube 16:9</p>
  <h1>${INFO.judul.split(/(?<=:) /).map((b) => `<span>${aman(b)}</span>`).join('')}</h1>
  <div class="blok"><h3>Tujuan</h3><p>Memberi edukasi yang berguna bagi pemilik dan pencari kost. Nusa Property baru diperkenalkan di ${total - adegan.at(-1).mulai} detik terakhir.</p></div>
  <div class="blok"><h3>Format</h3><p>1920x1080, 30 fps, sekitar ${menit(total)} (menit:detik). Gaya semi-flat, VO, musik orisinal, dan efek suara.</p></div>
  <div class="blok"><h3>Peran setiap video</h3><p>Shorts menarik perhatian dengan versi singkat. Video ini membahas topik yang sama dengan contoh dan langkah pertama.</p></div>
  <div class="blok"><p>${aman(INFO.versi)}. Durasi bisa berubah setelah VO dibuat.</p></div>
</div><table><thead><tr><th>No</th><th>Waktu</th><th>Adegan</th><th>Durasi</th></tr></thead><tbody>${ringkas}</tbody></table></section>
${halamanAdegan}
<section><h2>Yang perlu disetujui</h2><div class="setuju">
  <div><h3>Isi</h3><ul>
    <li>Judul video: ${aman(INFO.judul)}</li>
    <li>Isi dan langkah pertama di ketiga kebiasaan</li>
    <li>Rumus dan istilah "potensi pemasukan yang belum diterima"</li>
    <li>Contoh biaya: listrik, WiFi, dan perawatan</li>
    <li>Pertanyaan untuk pencari kost</li></ul></div>
  <div><h3>Nusa Property</h3><ul>
    <li>Nusa baru muncul di bagian akhir</li>
    <li>Kalimat ajakan dan nomor WhatsApp 0887-9986-666</li>
    <li>Susunan logo dan tulisan "NUSA PROPERTY"</li>
    <li>Ruang kosong untuk layar akhir YouTube</li></ul></div>
  <div><h3>Batasan isi</h3><ul>
    <li>Tanpa angka rupiah, persentase, atau janji hasil</li>
    <li>Tanpa nama atau data pribadi penghuni</li>
    <li>Tabel hanya contoh, bukan data asli</li>
    <li>Tanpa cerita atau hasil klien yang belum dikonfirmasi</li></ul></div>
  <div><h3>Pilihan judul lain</h3><ul>${INFO.judulLain.map((j) => `<li>${aman(j)}</li>`).join('')}</ul></div>
</div><div class="catatan"><h3>Catatan revisi</h3><div></div><div></div><div></div></div></section>
<script>
document.fonts.ready.then(()=>{
  const lebih=[...document.querySelectorAll('section')].map((s,i)=>{
    const batas=s.getBoundingClientRect(),gaya=getComputedStyle(s),bawah=batas.bottom-parseFloat(gaya.paddingBottom)/2;
    const isi=Math.max(...[...s.querySelectorAll('*')].filter(e=>!e.closest('svg')||e.matches('svg')).map(e=>e.getBoundingClientRect().bottom));
    return{halaman:i+1,sisaMm:+((bawah-isi)/3.7795).toFixed(1)}});
  const d=document.createElement('script');d.type='application/json';d.id='cek';d.textContent=JSON.stringify({font:document.fonts.check('800 20px Montserrat')&&document.fonts.check('20px Belleza'),lebih});document.body.append(d)});
</script></body></html>`;

const sementara = mkdtempSync(join(tmpdir(), 'storyboard-'));
const berkas = join(sementara, 'storyboard.html');
writeFileSync(berkas, html);
const pdf = join(akar, 'naskah-dan-storyboard.pdf');
const umum = ['--headless=new', '--disable-gpu', '--allow-file-access-from-files', '--no-first-run', '--virtual-time-budget=5000', `--user-data-dir=${join(sementara, 'profil')}`];
const alamat = pathToFileURL(berkas).href;
execFileSync(CHROME, [...umum, '--no-pdf-header-footer', `--print-to-pdf=${pdf}`, alamat], { stdio: 'ignore', timeout: 90000 });
if (!existsSync(pdf)) throw new Error('PDF gagal dibuat');
const dom = execFileSync(CHROME, [...umum, '--window-size=1400,1000', '--dump-dom', alamat], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 90000, maxBuffer: 1 << 27 });
const cek = JSON.parse(dom.match(/id="cek">(.*?)<\/script>/)[1]);

console.table(adegan.map((a) => ({ adegan: a.nama, mulai: menit(a.mulai), durasi: a.durasi, klip: a.vo.length, ucapan: Number(a.ucapan.toFixed(1)), sisa: Number((a.durasi - a.ucapan).toFixed(1)) })));
console.log(`Total ${menit(total)} | ucapan sekitar ${adegan.reduce((n, a) => n + a.ucapan, 0).toFixed(0)} detik | ${klip.length} klip | ${teksVo.length} karakter`);
console.log('Font termuat:', cek.font, '| sisa ruang halaman (mm):', cek.lebih.map((h) => h.sisaMm).join(', '));
console.log('PDF:', pdf);
console.log('Folder sementara:', sementara);
