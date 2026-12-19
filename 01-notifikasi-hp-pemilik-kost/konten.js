// Teks, waktu, dan pengaturan video. File ini yang diedit kalau ingin mengubah isi.
// Panduan lengkap ada di PANDUAN-EDIT.md.
globalThis.KONTEN = {
  video: { lebar: 1080, tinggi: 1920, fps: 30 },

  warna: {
    biru: '#00184F',
    latar: '#EEF1F7',
    latarTerang: '#F8FAFD',
    putih: '#FFFFFF',
    merahKosong: '#D92D3A', // khusus untuk status "KOSONG"
  },

  // Musik latar. Kalau belum ada, biarkan null.
  // Contoh: { berkas: 'aset/musik/musik.mp3', volume: 0.25 }
  musik: null,

  // ───────── TEKS DI LAYAR ─────────
  // Di dalam [ ], satu isi = satu baris di layar.

  babak1: {
    teks: ['Ini isi HP pemilik', 'kost setiap hari.'],
  },

  babak2: {
    jamAwal: '07.00',
    jamAkhir: '23.40',
    teksPenutup: ['Itu baru', 'satu properti.'],
    // Enam pertama tampil di akhir babak 2, dari yang terbaru (atas).
    // Isi keenam juga menjadi notifikasi pertama di babak 1. Sisanya muncul di tengah.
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

  babak3: {
    teks: ['Kamar kosong', 'bukan cuma sepi.'],
    labelKosong: 'KOSONG',
    kamarKosong: [2, 5, 9], // harus tiga kamar, dipakai juga di babak 4
    // Urutan: kamar × harga × lama = hasil. Harus sama dengan VO klip 05.
    rumus: ['3 kamar', 'harga sewa', 'lama kosong', 'pemasukan yang hilang'],
  },

  babak4: {
    teks: ['Biar Nusa Property', 'yang urus.'],
    // Harus enam layanan. Setiap dua layanan menyelesaikan satu kamar.
    layanan: [
      { ikon: 'pemasaran', nama: 'Pemasaran', teks: ['Kamar Anda tampil di', 'media sosial & website'] },
      { ikon: 'seleksi-penghuni', nama: 'Seleksi penghuni', teks: ['Penghuni dicek', 'sebelum masuk'] },
      { ikon: 'penagihan', nama: 'Penagihan', teks: ['Tagihan diurus,', 'status lunas tercatat'] },
      { ikon: 'perawatan', nama: 'Perawatan', teks: ['Kerusakan ditangani'] },
      { ikon: 'laporan', nama: 'Laporan bulanan', teks: ['Semua tercatat rapi'] },
      { ikon: 'bagi-hasil', nama: 'Bagi hasil', teks: ['Transparan setiap bulan'] },
    ],
  },

  babak5: {
    jam: '07.00',
    teks: ['Anda cukup', 'terima laporannya.'],
    notifikasi: { ikon: 'laporan', teks: 'Laporan Bulanan dari Nusa Property' },
  },

  babak6: {
    teks: ['Kost atau villa,', 'kami bantu kelola.'],
    ajakan: 'Hubungi Nusa Property',
    kontak: 'WhatsApp 0887-9986-666',
  },

  // Catatan isi setiap klip VO. Mengubah teks di sini tidak mengubah suara.
  naskahVo: {
    '01': 'Ini isi hape pemilik kos setiap hari.',
    '02': 'Dari pagi sampai hampir tengah malam, pesannya terus masuk. Yang tanya kamar, yang telat bayar, sampai yang lapor keran bocor.',
    '03': 'Itu baru satu properti.',
    '04': 'Kamar kosong bukan cuma sepi.',
    '05': 'Tiga kamar, dikali harga sewa, dikali lama kosong. Itulah pemasukan yang hilang.',
    '06': 'Biar Nusa Property yang urus.',
    '07': 'Kamar Anda dipasarkan.',
    '08': 'Penghuni dicek sebelum masuk.',
    '09': 'Tagihan diurus dan dicatat.',
    '10': 'Kerusakan ditangani.',
    '11': 'Laporan bulanannya rapi.',
    '12': 'Bagi hasilnya transparan.',
    '13': 'Anda cukup terima laporannya.',
    '14': 'Kos atau vila, kami bantu kelola. Hubungi Nusa Property.',
  },

  // ───────── WAKTU (DETIK) ─────────
  // "mulai" setiap babak dan waktu VO dihitung dari awal video.
  // Waktu lain dihitung dari awal babaknya.
  // Kalau durasi satu babak berubah, geser babak dan VO setelahnya, lalu sesuaikan durasi total.

  versi: {
    master: {
      namaFile: 'nusa-notifikasi-hp-62-detik',
      durasi: 62,
      ulangNotifikasi: true,
      babak: {
        hook: { mulai: 0, durasi: 5, layarMenyala: 0.3, teksMasuk: 0.5, notifikasiMasuk: 3.25, teksKeluar: 4.65 },
        masalah: { mulai: 5, durasi: 13, notifikasiMulai: 0.6, notifikasiSelesai: 9.2, menjauh: 9.75, teksMasuk: 10.36, teksKeluar: 12.85 },
        biaya: { mulai: 18, durasi: 12, teksMasuk: 0.4, kosongMuncul: 0.95, rumusMasuk: [3.55, 4.9, 6.65, 8.7] },
        solusi: { mulai: 30, durasi: 20, logoMasuk: 0.2, teksMasuk: 0.9, teksKeluar: 3.45, layananMulai: 3.8, durasiLayanan: 2.7, kamarBerubah: 1.1 },
        resolusi: { mulai: 50, durasi: 6, notifikasiMasuk: 1, teksMasuk: 1.9 },
        cta: { mulai: 56, durasi: 6, logoMasuk: 0.2, teksMasuk: 0.4, kontakMasuk: 1.1 },
      },
      vo: [
        ['01', 0.5], ['02', 5.1], ['03', 15.6], ['04', 18.5], ['05', 21.5], ['06', 31],
        ['07', 33.9], ['08', 36.6], ['09', 39.3], ['10', 42], ['11', 44.7], ['12', 47.4],
        ['13', 52], ['14', 56.4],
      ],
    },

    pendek: {
      namaFile: 'nusa-notifikasi-hp-20-detik',
      durasi: 20,
      ulangNotifikasi: false,
      babak: {
        hook: { mulai: 0, durasi: 3.8, layarMenyala: 0.15, teksMasuk: 0.3, notifikasiMasuk: 2.95, teksKeluar: 3.5 },
        masalah: { mulai: 3.8, durasi: 5.2, notifikasiMulai: 0.15, notifikasiSelesai: 1.6, menjauh: 1.75, teksMasuk: 2.36, teksKeluar: 5.1 },
        solusi: { mulai: 9, durasi: 2.6, logoMasuk: 0, teksMasuk: 0.02, teksKeluar: 2.52 },
        resolusi: { mulai: 11.6, durasi: 3.2, notifikasiMasuk: 0.3, teksMasuk: 0.3 },
        cta: { mulai: 14.8, durasi: 5.2, logoMasuk: 0.1, teksMasuk: 0.25, kontakMasuk: 0.8 },
      },
      vo: [['01', 0.3], ['03', 6.5], ['06', 9.1], ['13', 12.2], ['14', 15]],
    },
  },
};
