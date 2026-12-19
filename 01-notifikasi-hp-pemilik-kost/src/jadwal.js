// Menghitung jadwal notifikasi, transisi, VO, dan efek suara dari konten.js.
// Dipakai bersama oleh animasi.js dan render.mjs supaya gambar dan suara selalu selaras.
globalThis.hitungJadwal = (namaVersi) => {
  const { versi, babak2, babak4 } = globalThis.KONTEN;
  const v = versi[namaVersi];
  if (!v) throw new Error(`Versi "${namaVersi}" tidak ada di konten.js`);
  const b = v.babak;

  // Enam notifikasi pertama di konten.js tampil di akhir babak 2. Sisanya muncul di tengah.
  const utama = babak2.notifikasi.slice(0, 6).reverse();
  const tambahan = babak2.notifikasi.slice(6);
  const isi = v.ulangNotifikasi
    ? [...utama, ...tambahan, ...utama]
    : [utama[0], ...tambahan, ...utama.slice(1)];

  // Jarak antarnotifikasi makin lama makin pendek.
  const { notifikasiMulai, notifikasiSelesai } = b.masalah;
  const kartu = isi.map((n, k) => {
    if (k === 0) return { ...n, waktu: b.hook.mulai + b.hook.notifikasiMasuk };
    const maju = (k - 1) / (isi.length - 2);
    return { ...n, waktu: b.masalah.mulai + notifikasiMulai + (notifikasiSelesai - notifikasiMulai) * (1 - (1 - maju) ** 1.7) };
  });

  // Transisi antarbabak: zoom (HP ke denah), tutup (terang ke biru), buka (biru ke terang).
  const biru = new Set(['solusi', 'cta']);
  const urutan = Object.keys(b);
  const transisi = urutan.slice(1).map((ke, i) => {
    const dari = urutan[i];
    const jenis = dari === 'masalah' && ke === 'biaya' ? 'zoom'
      : !biru.has(dari) && biru.has(ke) ? 'tutup'
        : biru.has(dari) && !biru.has(ke) ? 'buka' : null;
    return { dari, ke, jenis, waktu: b[ke].mulai };
  }).filter((t) => t.jenis);

  const layanan = b.solusi.layananMulai === undefined ? [] : babak4.layanan.map((l, i) => ({
    ...l,
    waktu: b.solusi.mulai + b.solusi.layananMulai + i * b.solusi.durasiLayanan,
  }));

  const efek = [];
  const tambah = (nama, mulai, volume) => efek.push({ berkas: `aset/efek-suara/${nama}.wav`, mulai, volume });
  tambah('layar-menyala', b.hook.mulai + b.hook.layarMenyala, 0.55);
  kartu.forEach((k, i) => tambah('notifikasi-lembut', k.waktu, i === 0 ? 0.6 : 0.4 - 0.24 * (i / kartu.length)));
  tambah('hp-getar', b.masalah.mulai + b.masalah.menjauh - 0.45, 0.35);
  tambah('hp-getar', b.masalah.mulai + b.masalah.menjauh + 0.05, 0.3);
  transisi.forEach((t) => tambah('transisi', t.waktu - 0.3, 0.8));
  if (b.biaya) {
    [0, 1, 2].forEach((i) => tambah('muncul', b.biaya.mulai + b.biaya.kosongMuncul + i * 0.22, 0.35));
    b.biaya.rumusMasuk.forEach((w) => tambah('muncul', b.biaya.mulai + w, 0.22));
  }
  layanan.forEach((l, i) => {
    tambah('muncul', l.waktu, 0.25);
    if (i % 2 === 1) tambah('centang', l.waktu + b.solusi.kamarBerubah, 0.32);
  });
  tambah('notifikasi-lembut', b.resolusi.mulai + b.resolusi.notifikasiMasuk, 0.6);
  tambah('muncul', b.cta.mulai + b.cta.kontakMasuk, 0.25);

  const vo = v.vo.map(([klip, mulai]) => ({ berkas: `aset/vo/siap/${klip}.wav`, mulai, volume: 1 }));
  return { nama: namaVersi, durasi: v.durasi, babak: b, kartu, transisi, layanan, efek, vo };
};
