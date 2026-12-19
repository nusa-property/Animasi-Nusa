// Merender video menjadi MP4.
//   node src/render.mjs                        video lengkap
//   node src/render.mjs --dari 10 --sampai 18  sebagian saja, untuk dicek (hasil di preview/)
//   node src/render.mjs --audio-saja          ganti audio tanpa merender ulang gambar
// Footage harus sudah dirakit dengan node src/rakit-footage.mjs.
// Halaman index.html dirender transparan lalu ditumpuk di atas jalur footage.
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, mkdirSync, mkdtempSync, renameSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { pathToFileURL } from 'node:url';
import { akar, bukaAnimasi } from './chrome.mjs';

const TARGET_LUFS = -14;
await import(pathToFileURL(join(akar, 'konten.js')).href);
const K = globalThis.KONTEN;
const { video } = K;

const { values: opsi } = parseArgs({
  options: { dari: { type: 'string' }, sampai: { type: 'string' }, 'audio-saja': { type: 'boolean', default: false } },
});
const sebagian = opsi.dari !== undefined || opsi.sampai !== undefined;
if (sebagian && opsi['audio-saja']) throw new Error('--audio-saja hanya untuk video lengkap');
const awal = Number(opsi.dari ?? 0);
const durasi = Number(opsi.sampai ?? K.durasi) - awal;
const folder = sebagian ? 'preview' : 'hasil';
const namaFile = sebagian ? `potongan-${awal}-${awal + durasi}` : K.namaFile;
mkdirSync(join(akar, folder, 'gambar'), { recursive: true });
const gambar = join(akar, folder, 'gambar', `${namaFile}-tanpa-suara.mp4`);
const keluar = join(akar, folder, `${namaFile}.mp4`);
const jalurFootage = join(akar, 'aset/footage/jalur-footage.mp4');
const sementara = mkdtempSync(join(tmpdir(), 'render-villa-'));

function ffmpeg(args) {
  const h = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-y', ...args], { encoding: 'utf8', maxBuffer: 1 << 26 });
  if (h.status !== 0) throw new Error(h.stderr);
  return h.stderr;
}

async function renderGambar() {
  if (!existsSync(jalurFootage)) throw new Error('Jalur footage belum ada. Jalankan dulu: node src/rakit-footage.mjs');
  const jumlahFrame = Math.round(durasi * video.fps);
  const baru = join(sementara, 'gambar.mp4');
  const chrome = await bukaAnimasi(video, { transparan: true });
  let proses;
  try {
    proses = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y',
      '-ss', String(awal), '-i', jalurFootage,
      '-f', 'image2pipe', '-framerate', String(video.fps), '-c:v', 'png', '-i', 'pipe:0',
      // Gambar halaman diubah ke warna video (BT.709) sebelum ditumpuk, supaya warnanya tidak bergeser.
      '-filter_complex', '[0:v]format=yuv444p[f];[1:v]scale=out_color_matrix=bt709:out_range=tv,format=yuva444p[o];'
        + '[f][o]overlay=format=yuv444:eof_action=pass,format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv[v]',
      '-map', '[v]', '-frames:v', String(jumlahFrame),
      '-c:v', 'libx264', '-profile:v', 'high', '-level', '4.1', '-preset', 'slow',
      // Target 20 Mbps, maksimal 25 Mbps.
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
  const dalam = (s) => s.mulai >= awal && s.mulai < awal + durasi;
  const vo = K.vo.filter(dalam).map((s) => ({ volume: 1, ...s }));
  const efek = K.efek.filter(dalam).map((s) => ({ ...s, berkas: `aset/efek-suara/${s.berkas}.wav` }));
  const { musik } = K;
  const semua = [...vo, ...efek];
  for (const s of [...semua, musik]) {
    if (!existsSync(join(akar, s.berkas))) throw new Error(`File suara tidak ada: ${s.berkas}`);
  }
  const masukan = semua.flatMap((s) => ['-i', join(akar, s.berkas)]);
  const jalur = semua.map((s, i) => `[${i}:a]aresample=48000,volume=${s.volume},adelay=${Math.round((s.mulai - awal) * 1000)}:all=1[s${i}]`);
  const gabung = (daftar, geser, hasil) => daftar.length
    ? `${daftar.map((_, i) => `[s${i + geser}]`).join('')}amix=inputs=${daftar.length}:normalize=0:duration=longest,apad,atrim=0:${durasi}[${hasil}]`
    : `anullsrc=r=48000:cl=mono,atrim=0:${durasi}[${hasil}]`;
  jalur.push(gabung(vo, 0, 'vo'), gabung(efek, vo.length, 'efek'));
  // Musik mengecil otomatis saat VO berbicara.
  masukan.push('-i', join(akar, musik.berkas));
  jalur.push('[vo]asplit=2[vo1][vo2]',
    `[${semua.length}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=${awal}:${awal + durasi},asetpts=PTS-STARTPTS,volume=${musik.volume},apad,atrim=0:${durasi}[musik]`,
    '[vo2]aformat=channel_layouts=stereo[kunci]',
    '[musik][kunci]sidechaincompress=threshold=0.03:ratio=3:attack=60:release=450[musik2]',
    '[vo1]aformat=channel_layouts=stereo[vo3]', '[efek]aformat=channel_layouts=stereo[efek2]',
    '[vo3][efek2][musik2]amix=inputs=3:normalize=0:duration=first[a]');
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
  const punyaMusik = existsSync(join(akar, K.musik.berkas));
  const baru = join(sementara, 'video.mp4');
  if (punyaMusik) {
    const audio = buatAudio();
    ffmpeg(['-i', gambar, '-i', audio, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac_at', '-aac_at_mode', 'cbr', '-b:a', '320k',
      '-t', String(durasi), '-movflags', '+faststart', baru]);
  } else {
    console.log('Musik belum dibuat (node src/buat-musik.mjs), video disimpan tanpa suara.');
    ffmpeg(['-i', gambar, '-c', 'copy', baru]);
  }
  renameSync(baru, keluar);
  console.log(`Selesai: ${keluar}`);
} finally {
  // Folder sementara sengaja tidak dihapus otomatis.
  console.log(`Folder sementara: ${sementara}`);
}
