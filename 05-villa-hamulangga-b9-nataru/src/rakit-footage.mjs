// Memotong footage villa sesuai jadwal di konten.js, lalu menyusunnya menjadi satu jalur video.
// Pakai: node src/rakit-footage.mjs
// Hasil:
//   aset/footage/NN-<nama>.mp4     potongan per klip (1080x1920, 30 fps, sudah diwarnai)
//   aset/footage/jalur-footage.mp4 semua potongan berurutan; layar hitam sebelum footage dimulai
// Video asli diambil dari aset-bersama/footage-villa/hamulangga-b9/ dan tidak diubah.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { akar } from './chrome.mjs';

await import(pathToFileURL(join(akar, 'konten.js')).href);
const K = globalThis.KONTEN;
const { fps, lebar, tinggi } = K.video;
const SUMBER = join(akar, '../aset-bersama/footage-villa/hamulangga-b9');
const tujuan = join(akar, 'aset/footage');
mkdirSync(tujuan, { recursive: true });

// Warna sedikit lebih hangat dan hidup, sama dengan style frame yang sudah disetujui.
const WARNA = 'eq=contrast=1.06:saturation=1.14,colorbalance=rm=0.025:bm=-0.025:rh=0.012:bh=-0.012';
const ENKODE = ['-c:v', 'libx264', '-preset', 'slow', '-crf', '12', '-pix_fmt', 'yuv420p',
  '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv', '-an'];

function ffmpeg(args) {
  const h = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-loglevel', 'error', '-y', ...args], { encoding: 'utf8' });
  if (h.status !== 0) throw new Error(h.stderr);
}

const klip = K.potongan.map((p, i) => {
  const selesai = K.potongan[i + 1]?.mulai ?? K.durasi;
  const frame = Math.round((selesai - p.mulai) * fps);
  const asal = join(SUMBER, `20261212_${p.berkas}.mp4`);
  if (!existsSync(asal)) throw new Error(`Footage tidak ada: ${asal}`);
  const keluar = join(tujuan, `${String(i + 1).padStart(2, '0')}-${p.berkas}.mp4`);
  // Zoom dikerjakan di resolusi dua kali lipat supaya gerakannya halus, tidak bergetar.
  const dorong = p.dorong
    ? `,scale=${lebar * 2}:${tinggi * 2}:flags=lanczos,zoompan=z='1+${p.dorong}*on/${frame}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=1:s=${lebar}x${tinggi}:fps=${fps}`
    : '';
  ffmpeg(['-ss', String(p.dari), '-i', asal, '-vf',
    `fps=${fps},scale=${lebar}:${tinggi}:force_original_aspect_ratio=increase:flags=lanczos,crop=${lebar}:${tinggi},setsar=1${dorong},${WARNA},trim=end_frame=${frame},setpts=PTS-STARTPTS`,
    '-frames:v', String(frame), ...ENKODE, keluar]);
  console.log(`${keluar.slice(akar.length + 1)}: ${frame} frame`);
  return keluar;
});

// Frame pertama footage untuk foto chat yang membesar, supaya sambungan foto ke video tidak terlihat.
const fotoLanjut = join(akar, K.fotoLanjut);
ffmpeg(['-i', klip[0], '-vf', 'scale=in_color_matrix=bt709:in_range=tv:out_range=pc,format=rgb24', '-frames:v', '1', fotoLanjut]);
console.log(`${K.fotoLanjut}: frame pertama footage`);

const hitam = Math.round(K.mulaiFootage * fps);
const masukan = klip.flatMap((k) => ['-i', k]);
const rangkai = `color=c=black:s=${lebar}x${tinggi}:r=${fps}:d=${hitam / fps},format=yuv420p,setsar=1[h];`
  + `[h]${klip.map((_, i) => `[${i}:v]`).join('')}concat=n=${klip.length + 1}:v=1:a=0[v]`;
const jalur = join(tujuan, 'jalur-footage.mp4');
ffmpeg([...masukan, '-filter_complex', rangkai, '-map', '[v]', '-r', String(fps), ...ENKODE, jalur]);
const durasi = spawnSync('ffprobe', ['-v', 'error', '-count_frames', '-show_entries', 'stream=nb_read_frames', '-of', 'csv=p=0', jalur], { encoding: 'utf8' }).stdout.trim();
console.log(`Jalur footage: ${durasi} frame (${(durasi / fps).toFixed(2)} detik, jadwal ${K.durasi} detik)`);
