globalThis.ANIMASI = { durasi: KONTEN.waktu.durasi, keDetik(t) { document.getElementById('panggung').innerHTML = ADEGAN.gambar(Math.min(t, KONTEN.waktu.durasi - 0.001)); } };
