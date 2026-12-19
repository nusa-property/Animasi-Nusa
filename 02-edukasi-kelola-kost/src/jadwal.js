// Menghitung jadwal koin, notifikasi, transisi, VO, dan efek suara dari konten.js.
// Dipakai bersama oleh animasi.js dan render.mjs supaya gambar dan suara selalu selaras.
globalThis.hitungJadwal = (namaVersi) => {
  const { versi, kenyataan } = globalThis.KONTEN;
  const v = versi[namaVersi];
  if (!v) throw new Error(`Versi "${namaVersi}" tidak ada di konten.js`);
  const b = v.babak;

  // Enam notifikasi pertama di konten.js tampil di akhir adegan. Sisanya muncul di tengah.
  const utama = kenyataan.notifikasi.slice(0, 6).reverse();
  const isi = [...utama, ...kenyataan.notifikasi.slice(6), ...utama];
  // Jarak antarnotifikasi makin lama makin pendek.
  const { notifikasiMulai, notifikasiSelesai } = b.kenyataan;
  const kartu = isi.map((n, k) => {
    if (k === 0) return { ...n, waktu: b.hook.mulai + b.hook.notifikasiMasuk };
    const maju = (k - 1) / (isi.length - 2);
    return { ...n, waktu: b.kenyataan.mulai + notifikasiMulai + (notifikasiSelesai - notifikasiMulai) * (1 - (1 - maju) ** 1.7) };
  });

  // Koin jatuh dan menumpuk: 5 di bawah, 4 di tengah, 3 di atas. Posisinya di dalam layar HP.
  const JUMLAH_KOIN = 12;
  const tumpukan = [[5, 898], [4, 828], [3, 758]].flatMap(([n, y]) => Array.from({ length: n }, (_, i) => ({ x: 238 + (i - (n - 1) / 2) * 84, y })));
  const urutanJatuh = [2, 0, 4, 1, 3, 6, 5, 8, 7, 10, 9, 11];
  const koin = urutanJatuh.map((posisi, i) => ({
    ...tumpukan[posisi],
    waktu: b.hook.mulai + b.hook.koinMulai + ((b.hook.koinSelesai - b.hook.koinMulai) * i) / (JUMLAH_KOIN - 1),
  }));

  // Transisi antaradegan.
  const transisi = [
    { jenis: 'zoom', dari: 'kenyataan', ke: 'biaya' },
    { jenis: 'geser', dari: 'biaya', ke: 'kebiasaan' },
    { jenis: 'geser', dari: 'kebiasaan', ke: 'kesimpulan' },
    { jenis: 'tutup', dari: 'kesimpulan', ke: 'nusa' },
  ].map((t) => ({ ...t, waktu: b[t.ke].mulai }));

  // Waktu setiap bagian di tiga kebiasaan, dihitung dari awal tips masing-masing.
  const tips = [0, 1, 2].map((i) => b.kebiasaan.mulai + b.kebiasaan.tipsMulai + i * b.kebiasaan.durasiTips);
  const gerakTips = {
    info: [1.05, 1.4, 1.75].map((w) => tips[0] + w),
    pertanyaan: tips[0] + 2.2,
    balasan: tips[0] + 3,
    catatan: [1.2, 2.4, 3.3].map((w) => tips[1] + w),
    cek: [1.4, 2.1, 2.8].map((w) => tips[2] + w),
  };
  const daftarAkhir = [0, 1, 2].map((i) => b.kesimpulan.mulai + b.kesimpulan.daftarMasuk + i * 0.25);

  const efek = [];
  const tambah = (nama, mulai, volume) => efek.push({ berkas: `aset/efek-suara/${nama}.wav`, mulai, volume });
  tambah('layar-menyala', b.hook.mulai + b.hook.layarMenyala, 0.5);
  koin.forEach((k) => tambah('koin', k.waktu + 0.25, 0.3));
  tambah('muncul', b.hook.mulai + b.hook.pertanyaanMasuk - 0.15, 0.35);
  kartu.forEach((k, i) => tambah('notifikasi-lembut', k.waktu, i === 0 ? 0.5 : 0.36 - 0.22 * (i / kartu.length)));
  tambah('hp-getar', b.kenyataan.mulai + b.kenyataan.menjauh - 0.4, 0.32);
  tambah('hp-getar', b.kenyataan.mulai + b.kenyataan.menjauh + 0.1, 0.28);
  transisi.forEach((t) => tambah('transisi', t.waktu - 0.35, 0.8));
  [0, 1, 2].forEach((i) => tambah('muncul', b.biaya.mulai + b.biaya.kosongMuncul + i * 0.2, 0.32));
  b.biaya.rumusMasuk.forEach((w) => tambah('muncul', b.biaya.mulai + w, 0.2));
  [0, 1, 2].forEach((i) => tambah('muncul', b.biaya.mulai + b.biaya.berjalanMasuk + 0.3 + i * 0.2, 0.2));
  [0, 1, 2].forEach((i) => tambah('muncul', b.kebiasaan.mulai + b.kebiasaan.pembukaMasuk + 0.25 + i * 0.1, 0.22));
  tips.forEach((w) => tambah('transisi', w - 0.2, 0.4));
  gerakTips.info.forEach((w) => tambah('muncul', w, 0.2));
  tambah('notifikasi-lembut', gerakTips.pertanyaan, 0.3);
  tambah('centang', gerakTips.balasan, 0.28);
  [gerakTips.catatan, gerakTips.cek].forEach((w) => {
    tambah('muncul', w[0], 0.25);
    tambah('muncul', w[1], 0.25);
    tambah('centang', w[2], 0.28);
  });
  daftarAkhir.forEach((w) => tambah('muncul', w, 0.22));
  tambah('muncul', b.nusa.mulai + b.nusa.kontakMasuk, 0.25);

  const vo = v.vo.map(([klip, mulai]) => ({ berkas: `aset/vo/siap/${klip}.wav`, mulai, volume: 1 }));
  return { nama: namaVersi, durasi: v.durasi, babak: b, kartu, koin, transisi, tips, gerakTips, daftarAkhir, efek, vo };
};
