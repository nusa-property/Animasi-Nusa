// Merender video menjadi MP4.
//   node src/render.mjs                    versi master (62 detik)
//   node src/render.mjs --versi pendek     versi 20 detik
//   node src/render.mjs --babak 3          preview satu babak dari versi master
//   node src/render.mjs --audio-saja       ganti audio tanpa merender ulang gambar
// Gambar tanpa suara disimpan di hasil/gambar/ untuk dipakai oleh --audio-saja.
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, mkdirSync, mkdtempSync, renameSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { pathToFileURL } from 'node:url';
import { akar, bukaAnimasi } from './chrome.mjs';
import './siapkan-aset.mjs';

const TARGET_LUFS = -14;
await import(pathToFileURL(join(akar, 'konten.js')).href);
await import('./jadwal.js');
const { video, musik } = globalThis.KONTEN;

const { values: opsi } = parseArgs({
  options: { versi: { type: 'string', default: 'master' }, babak: { type: 'string' }, 'audio-saja': { type: 'boolean', default: false } },
});
const jadwal = globalThis.hitungJadwal(opsi.versi);
let awal = 0;
let { durasi } = jadwal;
let namaFile = globalThis.KONTEN.versi[opsi.versi].namaFile;
let folder = 'hasil';
if (opsi.babak) {
  const nama = Object.keys(jadwal.babak)[Number(opsi.babak) - 1];
  if (!nama) throw new Error(`Babak ${opsi.babak} tidak ada di versi ${opsi.versi}`);
  ({ mulai: awal, durasi } = jadwal.babak[nama]);
  namaFile = `babak-${opsi.babak}`;
  folder = 'preview';
}
if (opsi.babak && opsi['audio-saja']) throw new Error('--audio-saja hanya untuk video lengkap, bukan per babak');
mkdirSync(join(akar, folder, 'gambar'), { recursive: true });
const gambar = join(akar, folder, 'gambar', `${namaFile}-tanpa-suara.mp4`);
const keluar = join(akar, folder, `${namaFile}.mp4`);
const sementara = mkdtempSync(join(tmpdir(), 'audio-animasi-'));

function ffmpeg(args) {
  const h = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-y', ...args], { encoding: 'utf8', maxBuffer: 1 << 26 });
  if (h.status !== 0) throw new Error(h.stderr);
  return h.stderr;
}

async function renderGambar() {
  const jumlahFrame = Math.round(durasi * video.fps);
  const baru = join(sementara, 'gambar.mp4');
  const chrome = await bukaAnimasi(opsi.versi, video);
  let proses;
  try {
    proses = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y',
      '-f', 'image2pipe', '-framerate', String(video.fps), '-c:v', 'png', '-i', 'pipe:0',
      '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv',
      '-c:v', 'libx264', '-profile:v', 'high', '-level', '4.1', '-preset', 'slow',
      // Target 20 Mbps, maksimal 25 Mbps. Hasilnya bisa lebih rendah karena gambar flat mudah dikompres.
      '-b:v', '20M', '-maxrate', '25M', '-bufsize', '25M',
      // Keyframe setiap 0,5 detik.
      '-g', String(Math.round(video.fps / 2)), '-bf', '2', '-flags', '+cgop',
      '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-color_range', 'tv',
      '-an', '-movflags', '+faststart', baru], { stdio: ['pipe', 'inherit', 'inherit'] });
    const selesai = once(proses, 'close');
    proses.stdin.on('error', () => {}); // kegagalan ffmpeg dilaporkan lewat kode keluarnya
    const mulai = Date.now();
    for (let f = 0; f < jumlahFrame && proses.exitCode === null; f += 1) {
      const png = await chrome.foto(awal + f / video.fps);
      if (!proses.stdin.write(png)) await Promise.race([once(proses.stdin, 'drain'), selesai]);
      if ((f + 1) % 150 === 0 || f + 1 === jumlahFrame) console.log(`Frame ${f + 1}/${jumlahFrame}`);
    }
    proses.stdin.end();
    const [kode] = await selesai;
    if (kode !== 0) throw new Error(`ffmpeg gagal dengan kode ${kode}`);
    renameSync(baru, gambar);
    console.log(`Gambar selesai dalam ${((Date.now() - mulai) / 1000).toFixed(0)} detik`);
  } finally {
    if (proses && proses.exitCode === null) proses.kill();
    await chrome.tutup();
  }
}

function ukur(berkas) {
  const log = ffmpeg(['-i', berkas, '-af', 'ebur128=peak=true', '-f', 'null', '-']);
  const r = log.slice(log.lastIndexOf('Summary:'));
  return { lufs: Number(r.match(/I:\s+(-?[\d.]+) LUFS/)[1]), puncak: Number(r.match(/Peak:\s+(-?[\d.]+) dBFS/)[1]) };
}

function buatAudio() {
  const pilih = (daftar) => daftar.filter((s) => s.mulai >= awal && s.mulai < awal + durasi);
  const vo = pilih(jadwal.vo);
  const efek = pilih(jadwal.efek);
  const semua = [...vo, ...efek];
  for (const s of [...semua, ...(musik ? [musik] : [])]) {
    if (!existsSync(join(akar, s.berkas))) throw new Error(`File suara tidak ada: ${s.berkas}`);
  }
  const masukan = semua.flatMap((s) => ['-i', join(akar, s.berkas)]);
  const jalur = semua.map((s, i) => `[${i}:a]aresample=48000,volume=${s.volume},adelay=${Math.round((s.mulai - awal) * 1000)}:all=1[s${i}]`);
  const gabung = (daftar, geser, hasil) => daftar.length
    ? `${daftar.map((_, i) => `[s${i + geser}]`).join('')}amix=inputs=${daftar.length}:normalize=0:duration=longest,apad,atrim=0:${durasi}[${hasil}]`
    : `anullsrc=r=48000:cl=mono,atrim=0:${durasi}[${hasil}]`;
  jalur.push(gabung(vo, 0, 'vo'), gabung(efek, vo.length, 'efek'));
  if (musik) {
    // Musik diulang kalau lebih pendek dari video, dan mengecil otomatis saat VO berbicara.
    masukan.push('-stream_loop', '-1', '-i', join(akar, musik.berkas));
    jalur.push('[vo]asplit=2[vo1][vo2]',
      `[${semua.length}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=${awal}:${awal + durasi},asetpts=PTS-STARTPTS,volume=${musik.volume},afade=t=in:d=0.5,afade=t=out:st=${durasi - 1}:d=1[musik]`,
      '[vo2]aformat=channel_layouts=stereo[kunci]',
      '[musik][kunci]sidechaincompress=threshold=0.03:ratio=6:attack=60:release=450[musik2]',
      '[vo1]aformat=channel_layouts=stereo[vo3]', '[efek]aformat=channel_layouts=stereo[efek2]',
      '[vo3][efek2][musik2]amix=inputs=3:normalize=0:duration=first[a]');
  } else {
    jalur.push('[vo][efek]amix=inputs=2:normalize=0:duration=first,aformat=channel_layouts=stereo[a]');
  }
  const mentah = join(sementara, 'mentah.wav');
  ffmpeg([...masukan, '-filter_complex', jalur.join(';'), '-map', '[a]', '-t', String(durasi), '-ar', '48000', '-c:a', 'pcm_f32le', mentah]);

  // Volume diukur lalu disesuaikan. Limiter menjaga suara supaya tidak pecah.
  const akhir = join(sementara, 'akhir.wav');
  let naik = TARGET_LUFS - ukur(mentah).lufs;
  let hasil;
  for (let i = 0; i < 4; i += 1) {
    ffmpeg(['-i', mentah, '-af', `volume=${naik.toFixed(2)}dB,aresample=192000,alimiter=limit=0.82:attack=3:release=80:level=false,aresample=48000`, '-c:a', 'pcm_s24le', akhir]);
    hasil = ukur(akhir);
    if (Math.abs(TARGET_LUFS - hasil.lufs) <= 0.2) break;
    naik += TARGET_LUFS - hasil.lufs;
  }
  console.log(`Audio: ${hasil.lufs} LUFS, puncak ${hasil.puncak} dBFS`);
  return akhir;
}

try {
  if (!opsi['audio-saja']) await renderGambar();
  else if (!existsSync(gambar)) throw new Error('Gambar belum pernah dirender. Jalankan dulu tanpa --audio-saja.');
  const audio = buatAudio();
  const baru = join(sementara, 'video.mp4');
  ffmpeg(['-i', gambar, '-i', audio, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac_at', '-aac_at_mode', 'cbr', '-b:a', '320k',
    '-t', String(durasi), '-movflags', '+faststart', baru]);
  renameSync(baru, keluar);
  console.log(`Selesai: ${keluar}`);
} finally {
  rmSync(sementara, { recursive: true, force: true });
}
