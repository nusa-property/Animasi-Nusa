// Menghitung waktu gerakan, transisi, dan efek suara.
// Dipakai bersama oleh animasi.js dan render.mjs supaya gambar dan suara selalu selaras.
globalThis.hitungJadwal = (namaVersi) => {
  const v = globalThis.KONTEN.versi[namaVersi];
  if (!v) throw new Error(`Versi "${namaVersi}" tidak ada di konten.js`);
  const b = v.babak;

  // saat('14', 1.6) = 1,6 detik setelah klip 14 mulai berbicara.
  // JEDA_AWAL harus sama dengan nilai di siapkan-vo.mjs.
  const JEDA_AWAL = 0.08;
  const mulaiVo = Object.fromEntries(v.vo);
  const saat = (klip, detik = 0) => {
    if (mulaiVo[klip] === undefined) throw new Error(`VO klip ${klip} tidak ada di konten.js`);
    return mulaiVo[klip] + JEDA_AWAL + detik;
  };
  const urut = (n, awal, jarak) => Array.from({ length: n }, (_, i) => awal + i * jarak);

  // Detik di dalam klip diukur dari jeda dan jumlah suku kata VO.
  const g = {
    hook: {
      layarMenyala: b.hook.mulai + 0.2,
      teks: b.hook.mulai + 0.3,
      teksKeluar: saat('01', 3.21) - 0.32,
      pertanyaan: saat('01', 3.21) - 0.08,
      notifikasi: [4.6, 5.3, 6, 6.7, 7.3].map((w) => b.hook.mulai + w),
    },
    urusan: {
      judul: b.urusan.mulai + 0.4,
      bayangan: b.urusan.mulai + 0.8,
      kartu: ['04', '05', '06'].map((k) => saat(k, -0.05)),
      isi: [[3.65, 4.2, 5.55].map((d) => saat('04', d)), [2.2, 2.85, 3.55].map((d) => saat('05', d)), [1.97, 2.64, 3.35].map((d) => saat('06', d))],
    },
    kosong: {
      denah: b.kosong.mulai + 0.2,
      kamar: urut(3, saat('07', 1.6), 0.25),
      geser: saat('08', -0.75),
      judul: saat('08', -0.15),
      judulKeluar: saat('09', 1.95),
      rumus: [saat('09', 2.35), saat('09', 3.81), saat('09', 5.75)],
      hasil: saat('10'),
      keterangan: saat('10', 0.5),
      rumusKeluar: saat('11', -0.5),
      biaya: saat('11', -0.2),
      contoh: urut(3, saat('11', 0.5), 0.3),
    },
    pembuka: { teks: b.pembuka.mulai + 0.3, angka: urut(3, b.pembuka.mulai + 0.6, 0.15) },
    info: {
      judul: b.info.mulai + 0.4,
      foto: b.info.mulai + 0.7,
      baris: urut(5, b.info.mulai + 1.1, 0.12),
      centang: [0.6, 1.62, 2.25, 3.3, 4.1].map((d) => saat('14', d)),
      keterangan: saat('14', 5.18),
      tahap2: saat('15', -0.35),
      tanya: saat('15', 2.5),
      balas: saat('16'),
    },
    catat: {
      judul: b.catat.mulai + 0.4,
      tabel: b.catat.mulai + 0.8,
      kolom: [2, 2.9, 3.8, 5.1].map((d) => saat('18', d)),
      baris: urut(3, saat('18', 5.8), 0.3),
      tahap2: saat('19', -0.45),
      pengingat: [saat('19', -0.05), saat('20', -0.05)],
    },
    cek: {
      judul: b.cek.mulai + 0.4,
      alat: urut(4, b.cek.mulai + 0.9, 0.15),
      centang: [2.1, 2.6, 3.1, 4.4].map((d) => saat('22', d)),
      tahap2: saat('23', -0.45),
      langkah: [saat('23', 0), saat('23', 1.35), saat('23', 3.66)],
    },
    daftar: {
      bayangan: b.daftar.mulai + 0.4,
      kartu: [saat('24', -0.05), saat('25', -0.05)],
      isi: [[3.89, 4.92, 5.8].map((d) => saat('24', d)), [2.1, 2.82, 3.9].map((d) => saat('25', d))],
    },
    kesimpulan: { teks: saat('27', -0.1), aksen: saat('27', 3.24) },
    nusa: {
      penghubung: saat('28', -0.35),
      penghubungKeluar: saat('28', 2.35),
      logo: saat('28', 2.6),
      teks: saat('29', -0.15),
      ajakan: saat('29', 2.5),
      kontak: saat('29', 2.75),
    },
  };

  // Koin jatuh dan menumpuk: 5 di bawah, 4 di tengah, 3 di atas. Posisinya di dalam layar HP.
  const tumpukan = [[5, 898], [4, 828], [3, 758]].flatMap(([n, y]) => Array.from({ length: n }, (_, i) => ({ x: 238 + (i - (n - 1) / 2) * 84, y })));
  const koin = [2, 0, 4, 1, 3, 6, 5, 8, 7, 10, 9, 11].map((p, i) => ({ ...tumpukan[p], waktu: b.hook.mulai + 0.8 + i * 0.165 }));

  // Antaradegan terang memakai geser. Menuju adegan Nusa, layar ditutup biru.
  const nama = Object.keys(b);
  const transisi = nama.slice(1).map((ke, i) => ({ dari: nama[i], ke, waktu: b[ke].mulai, jenis: ke === 'nusa' ? 'tutup' : 'geser' }));

  const efek = [];
  const tambah = (nama, waktu, volume) => [waktu].flat(2).forEach((mulai) => efek.push({ berkas: `aset/efek-suara/${nama}.wav`, mulai, volume }));
  tambah('layar-menyala', g.hook.layarMenyala, 0.5);
  tambah('koin', koin.map((k) => k.waktu + 0.25), 0.28);
  tambah('muncul', g.hook.pertanyaan, 0.3);
  tambah('notifikasi-lembut', g.hook.notifikasi, 0.28);
  tambah('transisi', transisi.map((t) => t.waktu - 0.35), 0.7);
  tambah('transisi', [g.info.tahap2, g.catat.tahap2, g.cek.tahap2].map((w) => w - 0.15), 0.35);
  tambah('muncul', [g.urusan.kartu, g.kosong.kamar, g.kosong.rumus, g.pembuka.angka, g.catat.pengingat, g.cek.langkah, g.daftar.kartu], 0.22);
  tambah('muncul', [g.urusan.isi, g.kosong.contoh, g.info.centang, g.catat.kolom, g.catat.baris, g.daftar.isi], 0.14);
  tambah('muncul', g.cek.centang.slice(0, 3), 0.2);
  tambah('centang', [g.kosong.hasil, g.cek.centang[3], g.info.balas], 0.24);
  tambah('notifikasi-lembut', g.info.tanya, 0.26);
  tambah('muncul', g.nusa.kontak, 0.22);

  const vo = v.vo.map(([klip, mulai]) => ({ berkas: `aset/vo/siap/${klip}.wav`, mulai, volume: 1 }));
  return { nama: namaVersi, durasi: v.durasi, babak: b, g, koin, transisi, efek, vo };
};
