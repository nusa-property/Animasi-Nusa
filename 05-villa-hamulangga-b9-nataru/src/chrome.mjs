// Membuka index.html di Chrome tanpa jendela dan mengambil gambar per frame.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { setTimeout as tunggu } from 'node:timers/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
export const akar = resolve(dirname(fileURLToPath(import.meta.url)), '..');

// transparan: latar halaman tembus pandang, supaya gambar bisa ditumpuk di atas footage.
export async function bukaAnimasi({ lebar, tinggi }, { halaman = 'index.html', kueri = '', transparan = false } = {}) {
  const profil = mkdtempSync(join(tmpdir(), 'render-animasi-'));
  const proses = spawn(CHROME, ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', '--no-first-run',
    '--force-color-profile=srgb', '--remote-debugging-port=0', `--user-data-dir=${profil}`, 'about:blank'], { stdio: 'ignore' });
  let ws;
  const tutup = async () => {
    ws?.close();
    if (proses.exitCode === null && proses.signalCode === null) {
      const keluar = once(proses, 'exit');
      proses.kill();
      await keluar;
    }
    // Folder profil sementara sengaja tidak dihapus otomatis.
  };
  try {
    const berkasPort = join(profil, 'DevToolsActivePort');
    let port;
    for (let i = 0; i < 100 && !port; i += 1) {
      await tunggu(100);
      if (existsSync(berkasPort)) port = readFileSync(berkasPort, 'utf8').split('\n')[0];
    }
    if (!port) throw new Error('Chrome tidak bisa dibuka');
    const daftar = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    ws = new WebSocket(daftar.find((t) => t.type === 'page').webSocketDebuggerUrl);
    await once(ws, 'open');

    let id = 0;
    const antre = new Map();
    const galat = [];
    ws.addEventListener('message', ({ data }) => {
      const p = JSON.parse(data);
      if (p.method === 'Runtime.exceptionThrown') galat.push(p.params.exceptionDetails.exception?.description ?? p.params.exceptionDetails.text);
      if (!antre.has(p.id)) return;
      const { terima, tolak } = antre.get(p.id);
      antre.delete(p.id);
      if (p.error) tolak(new Error(p.error.message)); else terima(p.result);
    });
    ws.addEventListener('close', () => {
      for (const { tolak } of antre.values()) tolak(new Error('Koneksi ke Chrome terputus'));
      antre.clear();
    });
    const kirim = (method, params = {}) => new Promise((terima, tolak) => {
      id += 1;
      antre.set(id, { terima, tolak });
      ws.send(JSON.stringify({ id, method, params }));
    });
    const jalankan = async (expression) => {
      const h = await kirim('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (h.exceptionDetails) throw new Error(h.exceptionDetails.exception?.description ?? h.exceptionDetails.text);
      return h.result.value;
    };

    await kirim('Runtime.enable');
    await kirim('Page.enable');
    await kirim('Emulation.setDeviceMetricsOverride', { width: lebar, height: tinggi, deviceScaleFactor: 1, mobile: false });
    if (transparan) await kirim('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
    await kirim('Page.navigate', { url: `${pathToFileURL(join(akar, halaman)).href}?render${kueri}` });
    let siap = false;
    for (let i = 0; i < 100 && !siap; i += 1) {
      await tunggu(100);
      siap = await jalankan('document.readyState === "complete" && !!globalThis.ANIMASI');
      if (galat.length) throw new Error(galat.join('\n'));
    }
    if (!siap) throw new Error('Halaman animasi tidak siap');
    const fontSiap = await jalankan('Promise.all(["500 80px Jakarta", "700 80px Jakarta", "800 80px Montserrat", "400 80px Belleza"].map(f => document.fonts.load(f))).then(h => h.every(x => x.length > 0))');
    if (!fontSiap) throw new Error('Font Jakarta, Montserrat, atau Belleza tidak termuat');

    const foto = async (detik) => {
      await jalankan(`ANIMASI.keDetik(${detik}); Promise.all([...document.images].map(i => i.decode().catch(() => {}))).then(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r(true)))))`);
      const { data } = await kirim('Page.captureScreenshot', { format: 'png' });
      if (galat.length) throw new Error(galat.join('\n'));
      return Buffer.from(data, 'base64');
    };
    return { foto, jalankan, tutup };
  } catch (e) {
    await tutup();
    throw e;
  }
}
