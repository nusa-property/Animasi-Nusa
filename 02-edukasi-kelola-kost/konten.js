// Teks, waktu, dan pengaturan video. File ini yang diedit kalau ingin mengubah isi.
// Panduan lengkap ada di PANDUAN-EDIT.md.
globalThis.KONTEN = {
  video: { lebar: 1080, tinggi: 1920, fps: 30 },

  warna: {
    biru: '#00184F',
    biruAksen: '#2A57B0',
    latar: '#EEF1F7',
    latarTerang: '#F8FAFD',
    putih: '#FFFFFF',
    merahKosong: '#D92D3A', // khusus untuk status "KOSONG"
  },

  // Musik latar. Ubah menjadi null kalau tidak ingin memakai musik.
  // Musik ini dibuat oleh src/buat-musik.mjs dan mengikuti waktu adegan.
  musik: { berkas: 'aset/musik/backsound-edukasi.wav', volume: 0.46 },

  // ───────── TEKS DI LAYAR ─────────
  // Di dalam [ ], satu isi = satu baris di layar.

  hook: {
    teks: ['Katanya, punya kost', 'tinggal terima uang.'],
    pertanyaan: 'Benarkah?',
  },

  kenyataan: {
    jamAwal: '07.00',
    jamAkhir: '23.40',
    teks: ['Ternyata, banyak', 'yang harus diurus.'],
    // Enam pertama tampil di akhir adegan, dari yang terbaru (atas). Sisanya muncul di tengah.
    // Isi keenam menjadi notifikasi pertama.
    // Pilihan ikon: kalender, pesan, wifi, air, dompet, lampu, kunci, foto, parkir
    notifikasi: [
      { ikon: 'kalender', teks: 'Pengingat: 3 kamar masih kosong' },
      { ikon: 'pesan', teks: 'Boleh survei jam 9 malam?' },
      { ikon: 'wifi', teks: 'Bu, WiFi mati' },
      { ikon: 'air', teks: 'Keran kamar 3 bocor' },
      { ikon: 'dompet', teks: 'Bu, transfernya minggu depan ya' },
      { ikon: 'pesan', teks: 'Kak, kamarnya masih ada?' },
      { ikon: 'lampu', teks: 'Lampu kamar 7 mati' },
      { ikon: 'kunci', teks: 'Kunci kamar saya hilang' },
      { ikon: 'foto', teks: 'Boleh minta foto kamarnya?' },
      { ikon: 'parkir', teks: 'Parkirnya masih ada?' },
    ],
  },

  biaya: {
    teks: ['Kamar kosong', 'bukan cuma sepi.'],
    labelKosong: 'KOSONG',
    kamarKosong: [2, 5, 9], // harus tiga kamar
    // Urutan: kamar × harga × lama = hasil. Harus sama dengan VO klip 05.
    rumus: ['3 kamar', 'harga sewa', 'lama kosong', 'pemasukan yang hilang'],
    teksBerjalan: ['Padahal, sebagian', 'biaya tetap berjalan.'],
    // Harus tiga contoh
    contohBiaya: [
      { ikon: 'lampu', teks: 'Listrik' },
      { ikon: 'wifi', teks: 'WiFi' },
      { ikon: 'perawatan', teks: 'Perawatan' },
    ],
  },

  kebiasaan: {
    pembuka: ['Tiga kebiasaan ini', 'bisa membantu.'],
    satu: {
      judul: ['Informasi jelas,', 'balas cepat'],
      info: ['Foto terbaru', 'Fasilitas', 'Aturan kost'], // harus tiga isi
      pertanyaan: 'Kak, kamarnya masih ada?',
      balasan: 'Masih, Kak. Ini infonya.',
    },
    dua: {
      judul: ['Catat semua', 'yang penting'],
      daftar: ['Pembayaran', 'Jatuh tempo', 'Keluhan'], // harus tiga isi
    },
    tiga: {
      judul: ['Cek rutin,', 'jangan tunggu rusak'],
      daftar: ['Keran', 'Lampu', 'WiFi'], // urutannya mengikuti gambar
    },
  },

  kesimpulan: {
    jam: '07.00',
    teks: ['Punya kost atau', 'sedang mencari kost,'],
    teksAksen: 'tiga hal ini patut dicek.',
    // Harus tiga isi
    daftar: [
      { ikon: 'pesan', teks: 'Informasi jelas, balas cepat' },
      { ikon: 'laporan', teks: 'Semua tercatat' },
      { ikon: 'perawatan', teks: 'Fasilitas dicek rutin' },
    ],
  },

  nusa: {
    penghubung: ['Butuh bantuan', 'mengelolanya?'],
    teks: ['Kost atau villa,', 'kami bantu kelola.'],
    ajakan: 'Hubungi Nusa Property',
    kontak: 'WhatsApp 0887-9986-666',
  },

  // Catatan isi setiap klip VO. Mengubah teks di sini tidak mengubah suara.
  naskahVo: {
    '01': 'Katanya, punya kos tinggal terima uang... Benarkah?',
    '02': 'Dari pagi sampai malam, pesan terus masuk.',
    '03': 'Ternyata, banyak yang harus diurus.',
    '04': 'Kamar kosong bukan cuma sepi.',
    '05': 'Tiga kamar, dikali harga sewa, dikali lama kosong. Itulah pemasukan yang hilang.',
    '06': 'Padahal, sebagian biaya tetap berjalan.',
    '07': 'Tiga kebiasaan ini bisa membantu.',
    '08': 'Satu, beri informasi yang jelas dan balas dengan cepat.',
    '09': 'Dua, catat pembayaran, jatuh tempo, dan keluhan.',
    '10': 'Tiga, cek fasilitas secara rutin, jangan tunggu rusak.',
    '11': 'Punya kos atau sedang mencari kos, tiga hal ini patut dicek.',
    '12': 'Butuh bantuan mengelolanya?',
    '13': 'Kos atau vila, kami bantu kelola. Hubungi Nusa Property.',
  },

  // ───────── WAKTU (DETIK) ─────────
  // "mulai" setiap adegan dan waktu VO dihitung dari awal video.
  // Waktu lain dihitung dari awal adegannya.
  // Kalau durasi satu adegan berubah, geser adegan dan VO setelahnya, lalu sesuaikan durasi total.

  versi: {
    master: {
      namaFile: 'nusa-edukasi-kelola-kost-62-detik',
      durasi: 62,
      babak: {
        hook: { mulai: 0, durasi: 6.2, layarMenyala: 0.2, teksMasuk: 0.3, koinMulai: 0.9, koinSelesai: 2.9, teksKeluar: 3.5, pertanyaanMasuk: 3.75, notifikasiMasuk: 4.5, pertanyaanKeluar: 6.13 },
        // notifikasiMulai boleh negatif, supaya notifikasi berikutnya masuk sebelum adegan ini dimulai.
        kenyataan: { mulai: 6.2, durasi: 7.8, notifikasiMulai: -1, notifikasiSelesai: 3.45, menjauh: 3.8, teksMasuk: 4.47, teksKeluar: 7.65 },
        biaya: { mulai: 14, durasi: 14, teksMasuk: 0.4, kosongMuncul: 0.9, rumusMasuk: [3.35, 4.3, 5.9, 7.7], berjalanMasuk: 10.2 },
        // Tiga kebiasaan mengisi sisa waktu setelah pembuka: 3,2 + (3 x 5,6) = 20
        kebiasaan: { mulai: 28, durasi: 20, pembukaMasuk: 0.4, tipsMulai: 3.2, durasiTips: 5.6 },
        kesimpulan: { mulai: 48, durasi: 6, teksMasuk: 0.35, aksenMasuk: 2.3, daftarMasuk: 2.5 },
        nusa: { mulai: 54, durasi: 8, penghubungMasuk: 0.15, penghubungKeluar: 2.62, logoMasuk: 2.8, teksMasuk: 2.95, kontakMasuk: 3.6 },
      },
      vo: [
        ['01', 0.4], ['02', 6.3], ['03', 10.65], ['04', 14.6], ['05', 17.3], ['06', 24.3], ['07', 28.5],
        ['08', 31.5], ['09', 37.1], ['10', 42.7], ['11', 48.7], ['12', 54.4], ['13', 56.8],
      ],
    },
  },
};
