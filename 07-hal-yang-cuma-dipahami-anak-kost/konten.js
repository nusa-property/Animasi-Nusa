// Teks, warna, dan waktu video. File ini yang diedit kalau ingin mengubah isi.
// Panduan lengkap ada di PANDUAN-EDIT.md.
globalThis.KONTEN = {
  video: { lebar: 1080, tinggi: 1920, fps: 30 },
  musik: { berkas: 'aset/musik/backsound-anak-kost.wav', volume: 0.5 },

  // ───────── TEKS DI LAYAR ─────────
  // Satu isi = satu baris. sorot: true berarti kotaknya kuning. ukuran = besar huruf.
  judul: [{ teks: 'HAL YANG CUMA', ukuran: 92 }, { teks: 'DIPAHAMI', ukuran: 92 }, { teks: 'ANAK KOST', ukuran: 124, sorot: true }],
  notifikasi: { judul: 'Tagihan kost', isi: 'Jatuh tempo besok' },
  dompet: { label: 'Musuh terbesar: Tanggal tua', teks: [{ teks: 'Saldo: tinggal', ukuran: 96 }, { teks: 'kenangan.', ukuran: 132, sorot: true }] },
  cucian: { label: 'Besok pasti nyuci', teks: [{ teks: 'Tahu-tahu laundry sudah jadi', ukuran: 62 }, { teks: 'gunung Everest.', ukuran: 108, sorot: true }] },
  mi: { label: 'Menu andalan anak kost', teks: [{ teks: 'Mi instan, penyelamat', ukuran: 76 }, { teks: 'di segala keadaan.', ukuran: 92, sorot: true }] },
  tidur: { label: 'Niat tidur cepat', teks: [{ teks: 'Lima menit versi anak kost', ukuran: 64 }, { teks: '= empat jam.', ukuran: 122, sorot: true }] },
  telepon: { label: 'Telepon dari rumah', pemanggil: 'Ibu', panggilan: 'Panggilan masuk', ibu: 'Sudah makan, Nak?', jawab: ['Sudah, Bu!', 'Makan enak, kok!'] },
  penutup: {
    teks: [{ teks: 'Anak kost pasti paham!', ukuran: 72 }, { teks: 'Kamu paling relate', ukuran: 84, sorot: true }, { teks: 'yang mana?', ukuran: 110, sorot: true }],
    tanya: 'Sedang cari tempat kost?', ajakan: ['Temukan pilihanmu', 'bersama Nusa Property.'], akun: '@nusaproperty.co',
  },

  // ───────── WAKTU (DETIK, DIHITUNG DARI AWAL VIDEO) ─────────
  // vo = kapan klip suara mulai. Angka lain = kapan gerakan terjadi.
  waktu: {
    durasi: 48,
    opening: { mulai: 0, vo: 0.15, judul: -0.45, uang: 3.1, santai: 4.6, tagihan: 5.95, cucian: 6.65, dompet: 7.3 },
    dompet: { mulai: 9.55, vo: 10.35, kocok: 12.55, terbang: 13.05, zoom: 13.6, teks: 14.1 },
    cucian: { mulai: 15.55, vo: 16.2, lempar: 17.75, gunung: 18.5, teks: 19.2 },
    mi: { mulai: 21.35, buka: 21.75, epik: 23.0, vo: 23.25, teks: 25.2 },
    tidur: { mulai: 27.35, vo: 28.15, putar: 29.9, berhenti: 31.15, teks: 31.2 },
    telepon: { mulai: 33.2, dering: 33.4, angkat: 34.25, voIbu: 34.8, voJawab: 36.25, lihatMi: 37.3, zoomMi: 38.2 },
    penutup: { mulai: 39.3, vo: 39.6, teks: 41.5, logo: 45.2 },
  },
  // Pilihan nada suara ibu: 'ibu-1', 'ibu-2', atau 'ibu-3'.
  suaraIbu: 'ibu-2',
};
