// Sumber naskah dan storyboard. Ubah isi di sini, lalu jalankan: node src/buat-storyboard.mjs
// "vo" berisi [nomor klip, tag nada, kalimat]. Ejaan "kos", "vila", dan "waifai" hanya untuk pelafalan VO.
// "sketsa" adalah nama gambar di src/sketsa.mjs.

export const INFO = {
  judul: 'Cara Mengelola Kost: 3 Kebiasaan yang Bisa Dimulai Sekarang',
  judulLain: ['Punya Kost Tinggal Terima Uang? Ini yang Perlu Dikelola', '3 Kebiasaan Dasar Mengelola Kost untuk Pemilik'],
  versi: 'Draf 1, 1 Desember 2026',
};

export const ADEGAN = [
  {
    nama: 'Hook', durasi: 11, sketsa: ['hook', 'benarkah'],
    layar: ['Katanya, punya kost tinggal terima uang.', 'Benarkah?'],
    vo: [
      ['01', '[curious, conversational tone]', 'Katanya, punya kos tinggal terima uang. Benarkah?'],
      ['02', '[warm, conversational tone]', 'Yuk, lihat apa saja yang perlu diurus di baliknya.'],
    ],
    gerak: 'Teks di kiri, HP di kanan. Koin menumpuk di layar HP, lalu hilang saat "Benarkah?" muncul. Setelah itu, notifikasi masuk.',
    suara: 'Musik ceria berhenti sebelum "Benarkah?". Ada bunyi koin dan notifikasi.',
  },
  {
    nama: 'Yang perlu diurus', durasi: 22, sketsa: ['urusan'],
    layar: ['3 hal yang perlu diurus', 'Calon penghuni: harga, fasilitas, jadwal survei', 'Penghuni: pembayaran, aturan, keluhan', 'Bangunan: keran, lampu, WiFi'],
    vo: [
      ['03', '[warm, clear voice]', 'Ada tiga hal besar.'],
      ['04', '', 'Pertama, calon penghuni. Mereka bertanya soal harga, fasilitas, sampai jadwal survei.'],
      ['05', '', 'Kedua, penghuni. Ada pembayaran, aturan, dan keluhan yang perlu ditanggapi.'],
      ['06', '', 'Ketiga, bangunan. Keran, lampu, dan waifai perlu dirawat.'],
    ],
    gerak: 'Tiga kartu muncul satu per satu sesuai VO. Isi setiap kartu muncul saat disebut.',
    suara: 'Musik makin padat. Ada bunyi lembut saat setiap kartu muncul.',
  },
  {
    nama: 'Dampak kamar kosong', durasi: 29, sketsa: ['kosong', 'rumus', 'biaya'],
    layar: ['Kamar kosong bukan cuma sepi.', 'Jumlah kamar kosong × harga sewa per bulan × lama kosong (bulan) = potensi pemasukan yang belum diterima', 'Sebagian biaya tetap berjalan: listrik, WiFi, perawatan'],
    vo: [
      ['07', '[thoughtful, conversational tone]', 'Lalu, bagaimana kalau ada kamar kosong?'],
      ['08', '[low, steady voice]', 'Kamar kosong bukan cuma sepi.'],
      ['09', '[measured, clear voice]', 'Coba hitung dengan cara sederhana. Jumlah kamar kosong, dikali harga sewa per bulan, dikali lama kosong dalam bulan.'],
      ['10', '', 'Hasilnya adalah potensi pemasukan yang belum diterima.'],
      ['11', '[low, steady voice]', 'Sementara itu, sebagian biaya tetap berjalan.'],
    ],
    gerak: 'Denah tetap di kiri, dan tiga kamarnya berkedip merah. Rumus muncul per bagian di kanan, lalu diganti contoh biaya. Ada keterangan kecil "Contoh untuk kamar dengan harga sewa yang sama". Tidak ada angka rupiah.',
    suara: 'Musik lebih tenang dan serius.',
  },
  {
    nama: 'Pembuka kebiasaan', durasi: 6, sketsa: ['pembuka'],
    layar: ['3 kebiasaan yang bisa dimulai sekarang'],
    vo: [['12', '[warm, confident voice]', 'Tiga kebiasaan ini bisa Anda mulai dari sekarang.']],
    gerak: 'Angka 1, 2, dan 3 muncul berurutan di kanan.',
    suara: 'Musik berubah menjadi hangat dan optimistis.',
  },
  {
    nama: 'Kebiasaan 1: Informasi jelas', durasi: 25, sketsa: ['info', 'jawaban'],
    layar: ['1. Informasi jelas, balas cepat', 'Foto terbaru, harga, fasilitas, aturan, lokasi', 'Langkah pertama: buat satu jawaban lengkap', '"Kak, kamarnya masih ada?" / "Masih, Kak. Ini info lengkapnya."'],
    vo: [
      ['13', '[warm, clear voice]', 'Satu, buat informasi yang jelas.'],
      ['14', '', 'Siapkan foto terbaru, harga, fasilitas, aturan, dan lokasi. Kalau ada yang berubah, segera perbarui.'],
      ['15', '', 'Langkah pertamanya, buat satu jawaban lengkap untuk pertanyaan yang sering muncul.'],
      ['16', '', 'Jadi, Anda bisa membalas lebih cepat.'],
    ],
    gerak: 'Daftar informasi dicentang satu per satu di samping foto kamar. Setelah itu, pertanyaan masuk dan dibalas dengan jawaban yang sudah disiapkan.',
    suara: 'Bunyi centang, notifikasi masuk, lalu balasan terkirim.',
  },
  {
    nama: 'Kebiasaan 2: Catat semua yang penting', durasi: 25, sketsa: ['tabel', 'simpan'],
    layar: ['2. Catat semua yang penting', 'Tabel contoh: kamar, jatuh tempo, pembayaran, keluhan', 'Catat di hari yang sama', 'Simpan data dengan aman'],
    vo: [
      ['17', '[warm, clear voice]', 'Dua, catat semua yang penting.'],
      ['18', '', 'Mulai dari tabel sederhana: nomor kamar, jatuh tempo, status pembayaran, dan keluhan.'],
      ['19', '', 'Setiap ada pembayaran atau keluhan, catat hari itu juga.'],
      ['20', '', 'Simpan data penghuni dengan aman, dan bagikan hanya kepada yang perlu.'],
    ],
    gerak: 'Kolom tabel muncul sesuai VO, lalu barisnya terisi. Isinya hanya contoh, tanpa nama penghuni dan nominal. Setelah itu, dua pengingat muncul.',
    suara: 'Bunyi lembut saat baris tabel terisi.',
  },
  {
    nama: 'Kebiasaan 3: Cek rutin', durasi: 22, sketsa: ['cek', 'alur'],
    layar: ['3. Cek rutin, jangan tunggu rusak', 'Air, listrik, WiFi, area bersama', 'Catat temuan, lalu tentukan yang menangani', 'Kerusakan listrik? Hubungi teknisi'],
    vo: [
      ['21', '[warm, clear voice]', 'Tiga, cek rutin, jangan tunggu rusak.'],
      ['22', '', 'Tentukan jadwalnya. Lalu, cek air, listrik, waifai, dan kebersihan area bersama.'],
      ['23', '', 'Catat temuannya, lalu tentukan siapa yang menangani. Untuk kerusakan listrik, hubungi teknisi.'],
    ],
    gerak: 'Empat bagian dicek satu per satu: keran berhenti menetes, lampu menyala, sinyal WiFi muncul, dan area bersama menjadi bersih. Setelah itu, alur penanganan muncul dari kiri ke kanan.',
    suara: 'Bunyi centang di setiap bagian.',
  },
  {
    nama: 'Daftar cek', durasi: 23, sketsa: ['daftar'],
    layar: ['Untuk pemilik kost: informasi, catatan, fasilitas', 'Untuk pencari kost: aturan, cara membayar, cara melaporkan kerusakan'],
    vo: [
      ['24', '[warm, conversational tone]', 'Kalau Anda pemilik kos, mulai minggu ini, cek tiga hal: informasi, catatan, dan fasilitas.'],
      ['25', '', 'Kalau sedang mencari kos, tanyakan aturan, cara membayar, dan cara melaporkan kerusakan.'],
      ['26', '', 'Jawabannya bisa memberi gambaran cara kos itu dikelola.'],
    ],
    gerak: 'Daftar pemilik muncul di kiri, lalu daftar pencari kost di kanan. Kedua daftar tetap terlihat di akhir supaya penonton bisa menyimpan tangkapan layarnya.',
    suara: 'Musik lebih lembut. Ada bunyi centang ringan.',
  },
  {
    nama: 'Kesimpulan', durasi: 8, sketsa: ['kesimpulan'],
    layar: ['Punya kost bukan sekadar terima uang.', 'Ada yang perlu dikelola.'],
    vo: [['27', '[warm, calm voice]', 'Jadi, punya kos bukan sekadar terima uang. Ada yang perlu dikelola.']],
    gerak: 'Teks di kiri, dan ibu kost yang tenang di kanan. Kalimat ini menjawab pertanyaan di awal video.',
    suara: 'Musik hangat dan tenang.',
  },
  {
    nama: 'Nusa Property', durasi: 13, sketsa: ['penghubung', 'nusa'],
    layar: ['Butuh bantuan mengelolanya?', 'Kost atau villa, kami bantu kelola.', 'Hubungi Nusa Property', 'WhatsApp 0887-9986-666'],
    vo: [
      ['28', '[warm, conversational tone]', 'Butuh bantuan mengelolanya?'],
      ['29', '[warm, inviting voice]', 'Kos atau vila, kami bantu kelola. Hubungi Nusa Property.'],
    ],
    gerak: 'Layar berubah menjadi #00184F. Setelah kalimat penghubung, logo dan kontak muncul di kiri. Sisi kanan dikosongkan untuk layar akhir YouTube, seperti video lain atau tombol berlangganan.',
    suara: 'Musik ditutup dengan lembut saat logo muncul.',
  },
];
