// Semua teks dan waktu video. Ubah di sini, bukan di src/.
// Waktu dalam detik sejak video dimulai.
globalThis.KONTEN = {
  video: { lebar: 1080, tinggi: 1920, fps: 30 },

  hook: 'POV: teman kamu akhirnya serius mengajak liburan!',
  kataSorot: 'serius',

  layarKunci: { jam: '19.42', tanggal: 'Jumat, 19 Desember' },
  grup: { nama: 'Trip Nataru', emoji: 'pohon', anggota: 'Dinda, Raka, Fajar, Kamu' },

  // Warna nama pengirim di dalam grup.
  orang: {
    Dinda: '#D9480F',
    Raka: '#0B7A6F',
    Fajar: '#6D3FD6',
  },

  // dari: nama teman, atau 'Kamu' untuk pesan sendiri (bubble kanan).
  // emoji: nama emoji di src/emoji.js, ditaruh di akhir teks.
  pesan: [
    { dari: 'Dinda', teks: 'guys, liburan nataru kita jadi nggak?', emoji: 'mata', jam: '19.40', muncul: 0.6 },
    { dari: 'Raka', teks: 'jadi lah!', emoji: 'api', jam: '19.41', muncul: 1.7 },
    { dari: 'Kamu', teks: 'serius nih?!', jam: '19.42', mulaiKetik: 4.0, muncul: 5.2 },
    { dari: 'Fajar', foto: 'aset/foto/20261212_112247.jpg', teks: 'udah aku booking villanya', emoji: 'rumah', teks2: 'siap liburan bareng?', jam: '19.42', mulaiKetik: 6.0, muncul: 7.6 },
  ],

  // Layar kunci tampil sampai detik ini, lalu chat terbuka.
  bukaChat: 2.9,
  // Foto villa diketuk lalu membesar memenuhi layar.
  ketukFoto: 10.2,
  akhirChat: 11.4,

  // ───────── BAGIAN FOOTAGE ─────────
  // Foto di chat penuh layar pada detik 10,9, lalu memudar ke footage pertama.
  // Musik 120 BPM dengan ketukan berat di 10,9, jadi setiap potongan jatuh di kelipatan 0,5 detik dari situ.
  durasi: 39.4,
  mulaiFootage: 10.9,
  // Dibuat oleh src/rakit-footage.mjs dari frame pertama potongan 1.
  fotoLanjut: 'aset/foto/awal-footage.png',
  // berkas: nama video di aset-bersama/footage-villa/hamulangga-b9/ (tanpa awalan 20261212_)
  // dari: detik di video asli tempat potongan dimulai. Panjang potongan = sampai potongan berikutnya.
  // dorong: zoom pelan untuk klip yang kameranya diam (0,05 = membesar 5%).
  potongan: [
    { mulai: 10.9, berkas: '112404', dari: 0.3 }, // fasad, kamera bergerak ke jalan cluster
    { mulai: 13.4, berkas: '120949', dari: 1.8 }, // keluar dari balik pintu, masuk ke teras dalam
    { mulai: 15.4, berkas: '121147', dari: 1.0, label: 'Ruang keluarga', ikon: 'sofa' },
    { mulai: 17.9, berkas: '121327', dari: 3.0 }, // sofa dekat tangga
    { mulai: 19.9, berkas: '120837', dari: 1.0, dorong: 0.06, label: 'Dapur', ikon: 'dapur' },
    { mulai: 21.4, berkas: '115819', dari: 15.0, label: 'Kamar tidur', ikon: 'kasur' },
    { mulai: 22.9, berkas: '120425', dari: 1.0, dorong: 0.06, label: 'Air panas', ikon: 'air' },
    { mulai: 24.4, berkas: '112759', dari: 0.5, dorong: 0.05 }, // pilar B9, kartu nama villa
    { mulai: 27.4, berkas: '113719', dari: 0.8 }, // pepohonan dan pegunungan
    { mulai: 29.4, berkas: '113626', dari: 3.0 }, // deretan villa dari balkon
    { mulai: 32.4, berkas: '112307', dari: 0.4, dorong: 0.05 }, // fasad, penutup dan CTA
  ],

  // Klip VO hasil src/siapkan-vo.mjs.
  vo: [
    { berkas: 'aset/vo/siap/01.wav', mulai: 11.4 },
    { berkas: 'aset/vo/siap/02.wav', mulai: 17.9 },
    { berkas: 'aset/vo/siap/03.wav', mulai: 24.6 },
    { berkas: 'aset/vo/siap/04.wav', mulai: 28.0 },
    { berkas: 'aset/vo/siap/05.wav', mulai: 32.9 },
  ],

  // Subtitle VO. Teks di dalam [kurung siku] diberi warna kuning.
  subtitle: [
    { mulai: 11.45, selesai: 12.8, teks: 'Bayangin...' },
    { mulai: 12.85, selesai: 14.92, teks: 'liburan bareng [orang-orang terdekat],' },
    { mulai: 14.95, selesai: 17.35, teks: 'menginap di villa yang [nyaman].' },
    { mulai: 17.95, selesai: 20.3, teks: 'Bisa [quality time], ngobrol,' },
    { mulai: 20.35, selesai: 23.6, teks: 'dan menikmati liburan [tanpa terburu-buru].' },
    { mulai: 28.05, selesai: 30.2, teks: 'Jangan sampai rencana liburan [Nataru]...' },
    { mulai: 30.25, selesai: 32.3, teks: 'cuma jadi [wacana].' },
  ],

  namaVilla: { label: 'VILLA', nama: 'Hamulangga B9', lokasi: 'Batu, Jawa Timur', muncul: 24.6, hilang: 27.25 },

  cta: {
    gelap: 32.4,
    ajakan: 'Cek ketersediaan<br>& booking sekarang!',
    muncul: 32.7,
    wa: { label: 'WhatsApp', nomor: '0887-9986-666', muncul: 33.6 },
    merek: { teks: 'NUSA PROPERTY', muncul: 35.8 },
  },

  // Efek suara dari aset/efek-suara/ (salinan dari aset-bersama).
  efek: [
    { berkas: 'notifikasi-lembut', mulai: 0.6, volume: 0.55 },
    { berkas: 'notifikasi-lembut', mulai: 1.7, volume: 0.55 },
    { berkas: 'muncul', mulai: 2.62, volume: 0.35 }, // notifikasi diketuk
    { berkas: 'ketik', mulai: 4.15, volume: 0.32 },
    { berkas: 'muncul', mulai: 5.2, volume: 0.5 }, // pesan terkirim
    { berkas: 'muncul', mulai: 7.6, volume: 0.55 }, // foto dari Fajar masuk
    { berkas: 'muncul', mulai: 9.82, volume: 0.35 }, // foto diketuk
    { berkas: 'desir-masuk', mulai: 10.15, volume: 0.6 },
    { berkas: 'muncul', mulai: 15.55, volume: 0.3 },
    { berkas: 'muncul', mulai: 20.05, volume: 0.3 },
    { berkas: 'muncul', mulai: 21.55, volume: 0.3 },
    { berkas: 'muncul', mulai: 23.05, volume: 0.3 },
    { berkas: 'kartu-masuk', mulai: 24.6, volume: 0.45 },
    { berkas: 'transisi', mulai: 32.3, volume: 0.45 },
    { berkas: 'muncul', mulai: 33.6, volume: 0.45 },
    { berkas: 'denting-akhir', mulai: 35.8, volume: 0.5 },
  ],

  musik: { berkas: 'aset/musik/backsound-liburan-nataru.wav', volume: 0.5 },
  namaFile: 'villa-hamulangga-b9-nataru',
};
