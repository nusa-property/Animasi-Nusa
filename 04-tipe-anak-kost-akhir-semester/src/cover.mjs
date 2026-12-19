// Membuat cover 9:16 (PNG) dari cover.html.
// Pakai: node src/cover.mjs
// Hasil: hasil/cover-tipe-anak-kost.png
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const keluar = join(akar, 'hasil', 'cover-tipe-anak-kost.png');
mkdirSync(dirname(keluar), { recursive: true });
const profil = mkdtempSync(join(tmpdir(), 'cover-')); // folder sementara sengaja tidak dihapus otomatis
execFileSync('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', [
  '--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', '--force-color-profile=srgb',
  `--user-data-dir=${profil}`, '--window-size=1080,1920', '--virtual-time-budget=4000',
  `--screenshot=${keluar}`, pathToFileURL(join(akar, 'cover.html')).href,
], { stdio: 'ignore' });
console.log(`Cover selesai: ${keluar}`);
