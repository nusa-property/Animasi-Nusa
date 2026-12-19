// Tombol putar dan geser di index.html. Preview ini hanya gambar, tanpa suara.
(() => {
  if (new URLSearchParams(location.search).has('render')) {
    document.body.classList.add('render');
    return;
  }
  const [putar, geser, waktu] = ['putar', 'geser', 'waktu'].map((id) => document.getElementById(id));
  let posisi = 0;
  let main = false;
  let terakhir = 0;
  geser.max = ANIMASI.durasi;
  const versi = document.getElementById('versi');
  versi.value = ANIMASI.versi;
  versi.addEventListener('change', () => { location.search = `?versi=${versi.value}`; });

  function tampil(t) {
    posisi = Math.min(Math.max(t, 0), ANIMASI.durasi);
    ANIMASI.keDetik(posisi);
    geser.value = posisi;
    waktu.textContent = `${posisi.toFixed(2).replace('.', ',')} dtk`;
  }
  function atur(nyala) {
    main = nyala;
    putar.textContent = main ? 'Jeda' : 'Putar';
    if (main) { terakhir = performance.now(); requestAnimationFrame(langkah); }
  }
  function langkah(kini) {
    if (!main) return;
    tampil(posisi + Math.max(0, kini - terakhir) / 1000);
    terakhir = kini;
    if (posisi >= ANIMASI.durasi) atur(false); else requestAnimationFrame(langkah);
  }
  putar.addEventListener('click', () => {
    if (!main && posisi >= ANIMASI.durasi) tampil(0);
    atur(!main);
  });
  geser.addEventListener('input', () => { atur(false); tampil(Number(geser.value)); });
  tampil(0);
})();
