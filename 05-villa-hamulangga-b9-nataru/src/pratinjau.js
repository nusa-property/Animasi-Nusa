// Kontrol pratinjau di browser. Saat dirender (?render), kontrol disembunyikan.
(() => {
  const { keDetik, durasi } = globalThis.ANIMASI;
  const bingkai = document.getElementById('bingkai');
  const panggung = document.getElementById('panggung');
  const geser = document.getElementById('geser');
  const waktu = document.getElementById('waktu');
  const putar = document.getElementById('putar');
  if (new URLSearchParams(location.search).has('render')) {
    document.documentElement.classList.add('render');
    document.body.classList.add('render');
    keDetik(0);
    return;
  }
  // Footage hanya untuk pratinjau. Saat render, footage ditumpuk oleh ffmpeg.
  const video = document.createElement('video');
  video.id = 'latarVideo';
  video.src = 'aset/footage/jalur-footage.mp4';
  video.muted = true;
  video.preload = 'auto';
  bingkai.prepend(video);
  const atur = () => {
    const tinggi = Math.max(200, innerHeight - 90);
    const skala = Math.min(tinggi / 1920, (innerWidth - 24) / 1080);
    bingkai.style.width = `${1080 * skala}px`;
    bingkai.style.height = `${1920 * skala}px`;
    panggung.style.transform = `scale(${skala})`;
  };
  addEventListener('resize', atur);
  atur();
  geser.max = durasi;
  let t = 0;
  let jalan = false;
  let awal = 0;
  const tampil = () => { keDetik(t); geser.value = t; waktu.textContent = `${t.toFixed(2).replace('.', ',')} dtk`; };
  const langkah = (now) => {
    if (!jalan) return;
    t = (now - awal) / 1000;
    if (t >= durasi) { t = durasi; jalan = false; putar.textContent = 'Putar'; video.pause(); }
    tampil();
    if (jalan) requestAnimationFrame(langkah);
  };
  putar.onclick = () => {
    jalan = !jalan;
    putar.textContent = jalan ? 'Jeda' : 'Putar';
    if (jalan) { if (t >= durasi) t = 0; awal = performance.now() - t * 1000; video.currentTime = t; video.play(); requestAnimationFrame(langkah); } else video.pause();
  };
  geser.oninput = () => { jalan = false; putar.textContent = 'Putar'; video.pause(); t = Number(geser.value); video.currentTime = t; tampil(); };
  tampil();
})();
