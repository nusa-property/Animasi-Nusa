// Teks, waktu, dan pengaturan video. File ini yang diedit kalau ingin mengubah isi.
// Panduan lengkap ada di PANDUAN-EDIT.md.
globalThis.KONTEN = {
  video: { lebar: 1920, tinggi: 1080, fps: 30 },

  warna: {
    biru: '#00184F',
    biruAksen: '#2A57B0',
    latar: '#EEF1F7',
    latarTerang: '#F8FAFD',
    merahKosong: '#D92D3A', // khusus untuk status "KOSONG"
  },

  // Musik latar. Ubah menjadi null kalau tidak ingin memakai musik.
  // Musik ini dibuat oleh src/buat-musik.mjs dan mengikuti waktu adegan.
  musik: { berkas: 'aset/musik/backsound-16x9.wav', volume: 0.46 },

  // ───────── TEKS DI LAYAR ─────────
  // Di dalam [ ], satu isi = satu baris di layar. Jumlah isi daftar jangan diubah.

  hook: {
    teks: ['Katanya, punya kost', 'tinggal terima uang.'],
    pertanyaan: 'Benarkah?',
    jam: '07.00',
    notifikasi: [
      { ikon: 'pesan', teks: 'Kak, kamarnya masih ada?' },
      { ikon: 'air', teks: 'Keran kamar 3 bocor' },
      { ikon: 'wifi', teks: 'Bu, WiFi mati' },
      { ikon: 'pesan', teks: 'Boleh survei jam 9 malam?' },
      { ikon: 'lampu', teks: 'Lampu kamar 7 mati' },
    ],
  },

  urusan: {
    judul: '3 hal yang perlu diurus',
    kartu: [
      { ikon: 'pesan', judul: 'Calon penghuni', isi: ['Harga', 'Fasilitas', 'Jadwal survei'] },
      { ikon: 'dompet', judul: 'Penghuni', isi: ['Pembayaran', 'Aturan', 'Keluhan'] },
      { ikon: 'perawatan', judul: 'Bangunan', isi: ['Keran', 'Lampu', 'WiFi'] },
    ],
  },

  kosong: {
    teks: ['Kamar kosong', 'bukan cuma', 'sepi.'],
    label: 'KOSONG',
    kamar: [2, 5, 9], // harus tiga kamar
    rumus: ['Jumlah kamar kosong', 'Harga sewa per bulan', 'Lama kosong (bulan)'],
    hasil: ['= Potensi pemasukan', 'yang belum diterima'],
    keterangan: ['Contoh untuk kamar dengan', 'harga sewa yang sama'],
    biaya: ['Sebagian biaya', 'tetap berjalan'],
    contohBiaya: [
      { ikon: 'lampu', teks: 'Listrik' },
      { ikon: 'wifi', teks: 'WiFi' },
      { ikon: 'perawatan', teks: 'Perawatan' },
    ],
  },

  pembuka: { teks: ['3 kebiasaan', 'yang bisa dimulai', 'sekarang'] },

  info: {
    judul: ['Informasi jelas,', 'balas cepat'],
    daftar: ['Foto terbaru', 'Harga', 'Fasilitas', 'Aturan', 'Lokasi'],
    keterangan: 'Info kamar selalu diperbarui',
    langkah: 'Langkah pertama',
    judulLangkah: 'Buat satu jawaban lengkap',
    tanya: 'Kak, kamarnya masih ada?',
    balas: 'Masih, Kak. Ini info lengkapnya:',
    isiBalas: ['Foto, harga, dan fasilitas', 'Aturan kost dan lokasi'],
  },

  catat: {
    judul: 'Catat semua yang penting',
    tanda: 'Contoh',
    kolom: ['Kamar', 'Jatuh tempo', 'Pembayaran', 'Keluhan'],
    // Hanya contoh. Jangan memakai nama, nominal, atau data asli penghuni.
    baris: [
      ['1', 'Tanggal 5', 'Lunas', 'Tidak ada'],
      ['3', 'Tanggal 10', 'Belum', 'Keran bocor'],
      ['7', 'Tanggal 12', 'Lunas', 'Lampu mati'],
    ],
    pengingat: [
      { ikon: 'kalender', teks: ['Catat di', 'hari yang sama'] },
      { ikon: 'gembok', teks: ['Simpan data', 'dengan aman'] },
    ],
  },

  cek: {
    judul: 'Cek rutin, jangan tunggu rusak',
    daftar: ['Air', 'Listrik', 'WiFi', 'Area bersama'], // urutannya mengikuti gambar
    judulRusak: 'Kalau ada yang rusak',
    langkah: [
      { ikon: 'laporan', teks: ['Catat', 'temuan'] },
      { ikon: 'seleksi-penghuni', teks: ['Tentukan yang', 'menangani'] },
      { ikon: 'lampu', teks: ['Kerusakan listrik?', 'Hubungi teknisi'] },
    ],
  },

  daftar: {
    kartu: [
      { ikon: 'laporan', judul: ['Untuk pemilik', 'kost'], isi: ['Informasi', 'Catatan', 'Fasilitas'] },
      { ikon: 'pesan', judul: ['Untuk pencari', 'kost'], isi: ['Aturan', 'Cara membayar', 'Cara lapor kerusakan'] },
    ],
  },

  kesimpulan: {
    teks: ['Punya kost bukan', 'sekadar terima uang.'],
    aksen: 'Ada yang perlu dikelola.',
    jam: '07.00',
  },

  nusa: {
    penghubung: ['Butuh bantuan', 'mengelolanya?'],
    teks: ['Kost atau villa,', 'kami bantu kelola.'],
    ajakan: 'Hubungi Nusa Property',
    kontak: 'WhatsApp 0887-9986-666',
  },

  // ───────── WAKTU (DETIK) ─────────
  // Semua angka dihitung dari awal video.
  // Kalau durasi satu adegan berubah, geser adegan dan VO setelahnya, lalu sesuaikan durasi total.
  // Isi setiap adegan mengikuti waktu VO. Rinciannya ada di src/jadwal.js.

  versi: {
    master: {
      namaFile: 'nusa-cara-mengelola-kost-16x9',
      durasi: 172,
      babak: {
        hook: { mulai: 0, durasi: 10 },
        urusan: { mulai: 10, durasi: 24 },
        kosong: { mulai: 34, durasi: 26 },
        pembuka: { mulai: 60, durasi: 4 },
        info: { mulai: 64, durasi: 22 },
        catat: { mulai: 86, durasi: 24 },
        cek: { mulai: 110, durasi: 20 },
        daftar: { mulai: 130, durasi: 20 },
        kesimpulan: { mulai: 150, durasi: 8 },
        nusa: { mulai: 158, durasi: 14 },
      },
      // [klip, waktu mulai]. Kalimatnya bisa dilihat di src/siapkan-vo.mjs.
      vo: [
        ['01', 0.4], ['02', 6.2],
        ['03', 10.6], ['04', 12.9], ['05', 20.1], ['06', 26.7],
        ['07', 34.6], ['08', 38], ['09', 41.4], ['10', 49.9], ['11', 55.6],
        ['12', 60.35],
        ['13', 64.6], ['14', 68], ['15', 76.6], ['16', 82],
        ['17', 86.6], ['18', 89.8], ['19', 100.4], ['20', 104.8],
        ['21', 110.6], ['22', 114.2], ['23', 122],
        ['24', 130.6], ['25', 138.1], ['26', 144.5],
        ['27', 150.6],
        ['28', 158.6], ['29', 161.9],
      ],
    },
  },
};
