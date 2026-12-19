// Teks, warna, dan waktu video. File ini yang diedit kalau ingin mengubah isi.
// Panduan lengkap ada di PANDUAN-EDIT.md.
globalThis.KONTEN = {
  video: { lebar: 1080, tinggi: 1920, fps: 30 },

  warna: {
    biru: '#00184F', // lorong dan pintu, sesuai brief
    putih: '#FFFFFF',
  },

  // Musik latar. Ubah menjadi null kalau tidak ingin memakai musik.
  // Musik ini dibuat oleh src/buat-musik.mjs dan mengikuti waktu adegan.
  musik: { berkas: 'aset/musik/backsound-tipe-anak-kost.wav', volume: 0.42 },

  // ───────── TEKS DI LAYAR ─────────
  // Di dalam [ ], satu isi = satu baris di layar.
  hook: {
    teks1: ['Jangan nonton kalau', 'nggak mau ketahuan!'],
    teks2: ['Akhir semester,', 'anak kost berubah', 'jadi 6 tipe ini.'],
    teks2Tebal: '6 tipe ini.', // bagian teks2 yang diberi warna kuning
    teksKecil: 'Nomor 5 pasti ada di kost kamu.',
  },

  // Satu isi = satu kamar, urut sesuai nomor pintu.
  // ciri: teks bawah. Kalau ada dua isi, teks kedua menggantikan yang pertama saat VO sampai di bagian itu.
  // sorot: frasa yang diberi stabilo (tanpa tanda baca). Harus sama persis dengan teks di baris.
  // status: nilai 0-100 untuk panjang bar, label untuk teks di ujung kanan.
  kamar: [
    {
      nomor: '01',
      nama: 'Si Paling SKS',
      subjudul: '(Sistem Kebut Semalam)',
      aksen: '#F0A23B',
      warnaStabilo: '#FFD27A', // versi muda dari warna aksen
      ciri: [
        { baris: ['Materi satu semester,', 'baru dibuka jam 2 pagi.'], sorot: 'jam 2 pagi' },
      ],
      status: [
        { nama: 'Kafein', nilai: 100, label: '100%' },
        { nama: 'Tidur', nilai: 5, label: '5%' },
      ],
    },
    {
      nomor: '02',
      nama: 'Si Pindah Markas',
      aksen: '#27A69A',
      warnaStabilo: '#A8E3DA',
      ciri: [
        { baris: ['Di kamar nggak fokus,', 'pindah ke kafe.'], sorot: 'pindah ke kafe' },
        { baris: ['3 jam kemudian:', 'baru ganti font.'], sorot: 'baru ganti font' },
      ],
      status: [
        { nama: 'Progres tugas', nilai: 2, label: '2%' },
      ],
    },
    {
      nomor: '03',
      nama: 'Si Ketua Kelompok Dadakan',
      aksen: '#E8604F',
      warnaStabilo: '#FFC4BA',
      ciri: [
        { baris: ['Grup tugas sepi.'], sorot: 'sepi' },
        { baris: ['Ujung-ujungnya', 'ngerjain sendiri.'], sorot: 'ngerjain sendiri' },
      ],
      status: [
        { nama: 'Kesabaran', nilai: 1, label: '1%' },
      ],
      chat: {
        grup: 'Tugas Kelompok',
        anggota: '6 anggota',
        pesan: 'Gimana tugasnya, rek?',
        dibaca: 'Dibaca 5',
      },
    },
    {
      nomor: '04',
      nama: 'Si Ngitung Hari Pulang',
      aksen: '#4C9BE8',
      warnaStabilo: '#BFDDFB',
      ciri: [
        { baris: ['UAS belum mulai, udah ngitung', 'berapa hari lagi pulang kampung.'], sorot: 'pulang kampung', ukuran: 48 },
      ],
      status: [
        { nama: 'Fokus UAS', nilai: 20, label: '20%' },
        { nama: 'Fokus pulang', nilai: 100, label: '100%' },
      ],
    },
    {
      nomor: '05',
      nama: 'Si Mode Hemat',
      aksen: '#F5C33B',
      warnaStabilo: '#FFE38A',
      ciri: [
        { baris: ['Akhir semester', 'barengan akhir bulan.'], sorot: 'akhir bulan' },
        { baris: ['Menu andalan: mie instan,', 'ganti-ganti rasa.'], sorot: 'mie instan' },
      ],
      status: [
        { nama: 'Saldo', nilai: 6, label: 'Hampir habis' },
        { nama: 'Kreativitas masak', nilai: 100, label: '100%' },
      ],
    },
    {
      nomor: '06',
      nama: 'Si Santai Banget',
      aksen: '#A88BE8',
      warnaStabilo: '#DCCEFB',
      ciri: [
        { baris: ['UAS besok,', 'masih maraton series.'], sorot: 'maraton series' },
        { baris: ['“Santai, masih ada', 'besok pagi.”'], sorot: 'besok pagi' },
      ],
      status: [
        // Setelah kalimat terakhir, bar ini "error" lalu melonjak ke labelAkhir.
        { nama: 'Panik', nilai: 0, label: '0%', labelAkhir: '1000%' },
      ],
    },
  ],

  penutup: {
    tanya: ['Kamu kamar', 'nomor berapa?'],
    ajakan: ['Tulis di komentar, terus tag', 'teman kost kamu yang nomor 3.'],
    sorot: 'nomor 3',
    salam: 'Semangat UAS, rek!',
    akun: '@nusaproperty.co',
  },

  // ───────── WAKTU (DETIK) ─────────
  // vo: kapan klip VO kamar itu mulai, dihitung dari awal video.
  // isyarat: kapan VO mulai mengucapkan bagian tertentu, dihitung dari awal klip VO itu.
  //   nama = nama tipe, ciri = teks bawah pertama, ciri2 = teks bawah kedua, selesai = VO berhenti.
  //   sorot = kapan frasa berstabilo diucapkan (satu angka per teks bawah).
  // Kalau satu kamar digeser, geser juga kamar-kamar sesudahnya dan penutup.
  versi: {
    master: {
      namaFile: 'nusa-tipe-anak-kost-akhir-semester',
      durasi: 71,
      hook: { vo1: 0.35, vo2: 3.65 },
      kamar: [
        { vo: 8.05, isyarat: { nama: 1.19, ciri: 4.35, sorot: [6.63], selesai: 7.58 } },
        { vo: 16.4, isyarat: { nama: 1.04, ciri: 2.69, ciri2: 5.41, sorot: [4.1, 6.76], selesai: 8.12 } },
        { vo: 25.25, isyarat: { nama: 1.11, ciri: 3.17, ciri2: 4.99, sorot: [3.69, 6.15], selesai: 7.42 } },
        { vo: 33.4, isyarat: { nama: 1.01, ciri: 2.83, sorot: [5.67], selesai: 6.69 } },
        { vo: 40.85, isyarat: { nama: 1.11, ciri: 2.54, ciri2: 5.63, sorot: [4.43, 6.71], selesai: 8.84 } },
        { vo: 50.45, isyarat: { nama: 1.08, ciri: 2.97, ciri2: 5.77, sorot: [4.32, 7.5], selesai: 8.52 } },
      ],
      // Kamar 06 ditutup dengan bar panik yang error, lalu penutup dimulai.
      glitch: 59.1,
      penutup: { mulai: 60.35, vo9: 60.7, isyarat9: { tanya: 0.83, ajakan: 2.61, sorot: 5.23 }, vo10: 67.1 },
    },
  },
};
