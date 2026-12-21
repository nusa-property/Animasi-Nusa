// Teks, warna, dan waktu video. File ini yang diedit kalau ingin mengubah isi.
// Panduan lengkap ada di PANDUAN-EDIT.md.
globalThis.KONTEN = {
  video: { lebar: 1080, tinggi: 1920, fps: 30 },
  musik: { berkas: 'aset/musik/backsound-pulang-kampung.wav', volume: 0.5 },

  // ───────── TEKS DI LAYAR ─────────
  // Satu isi = satu baris. sorot: true berarti kotaknya kuning. ukuran = besar huruf.
  judul: [{ teks: 'HAL YANG DIRINDUKAN', ukuran: 80 }, { teks: 'ANAK KOST SAAT', ukuran: 80 }, { teks: 'PULANG KAMPUNG', ukuran: 112, sorot: true }],
  meteran: { judul: 'Kangen kost', hari1: 'HARI 1', hari3: 'HARI 3', hari7: 'HARI 7', diKost: 'DI KOST', judulAkhir: 'Kangen rumah' },
  tiba: { ibu: 'Ini... oleh-olehnya?', anak: 'Hehe. Cucian, Bu.' },
  makan: [{ teks: 'Makan', ukuran: 96 }, { teks: 'tinggal duduk.', ukuran: 116, sorot: true }],
  kulkas: [{ teks: 'Kulkas penuh,', ukuran: 96 }, { teks: 'gratis pula.', ukuran: 116, sorot: true }],
  cucian: [{ teks: 'Cucian?', ukuran: 84 }, { teks: 'Tahu-tahu sudah wangi.', ukuran: 92, sorot: true }],
  hari3: { suruh: ['Nak, beliin gula!', 'Antar adikmu!', 'Kasurnya dijemur!'], teks: [{ teks: 'Resmi jadi', ukuran: 92 }, { teks: 'ojek keluarga.', ukuran: 116, sorot: true }] },
  hari7: { tanya: [['Kapan lulus?'], ['Pacarnya mana?'], ['Kok kurusan?', 'Di kost makan apa?']], teks: [{ teks: 'Kok jadi', ukuran: 84 }, { teks: 'kangen kost, ya?', ukuran: 108, sorot: true }] },
  // Grup chat generik. foto: true = foto mi tengah malam.
  grup: {
    nama: 'Anak Kost Lt. 2',
    pesan: [{ dari: 'Rina', baris: ['Siapa yang masih', 'di kost?'] }, { dari: 'Dimas', foto: true }, { dari: 'Dimas', warna: '#1F55C4', baris: ['Sepi, tapi bebas.'] }],
  },
  pamit: { ibu: ['Bawa ini, biar nggak', 'makan mi terus.'], anak: 'Iya, Bu...' },
  kost: [{ teks: 'Di rumah kangen kost.', ukuran: 76 }, { teks: 'Di kost kangen rumah.', ukuran: 84, sorot: true }],
  penutup: { tanya: 'Kamu tim yang mana?', ajakan: 'Tulis di komentar!', akun: '@nusaproperty.co' },

  // ───────── WAKTU (DETIK, DIHITUNG DARI AWAL VIDEO) ─────────
  // vo = kapan klip suara mulai. Angka lain = kapan gerakan terjadi.
  waktu: {
    durasi: 54,
    koper: { mulai: 0, judul: 0.1, vo: 0.35, rapat: 2.75, kaos: 3.9 },
    tiba: { mulai: 4.9, hud: 5.25, buka: 5.95, voIbu: 6.6, voAnak: 9.2 },
    makan: { mulai: 11.9, lauk: 12.0, vo: 12.3, teks: 12.9 },
    kulkas: { mulai: 15.25, buka: 15.45, vo: 15.55, teks: 16.2 },
    cucian: { mulai: 18.15, vo: 18.45, lipatan: 19.3, teks: 19.4, bangun: 20.0 },
    hari3: { mulai: 21.6, meter: 21.9, gula: 22.6, antar: 24.6, kasur: 26.0, vo: 28.0, voB: 29.35, teks: 29.45 },
    hari7: { mulai: 31.9, vo: 32.15, meter: 32.3, tanya: [33.0, 33.6, 34.2] },
    hp: { mulai: 35.3, pesan: 35.5, vo: 36.45, teks: 36.9 },
    pamit: { mulai: 38.9, bekal: [39.3, 39.75, 40.2], vo: 40.0, peluk: 42.9, voAnak: 43.3 },
    kost: { mulai: 45.6, rebah: 46.9, vo: 46.3, baris2: 48.2, meter: 47.9 },
    logo: { mulai: 50.7 },
  },
  // Pilihan nada suara ibu: angka 1 atau 2 untuk setiap kalimat. Setelah diganti, jalankan node src/render.mjs --audio-saja.
  suaraIbu: { oleh: 1, gula: 1, antar: 1, kasur: 2, bawa: 1 },
};
