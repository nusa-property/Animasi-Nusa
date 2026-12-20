# Aset Bersama Nusa Property

Folder ini berisi aset yang bisa dipakai di lebih dari satu konten animasi. Semua sesi Claude yang mengerjakan konten Nusa Property bisa memakainya.

## Aturan

1. **Cek katalog dulu.** Sebelum membuat aset baru, lihat katalog di bawah. Pakai aset yang sudah ada kalau cocok.
2. **Simpan aset yang bisa dipakai lagi di sini.** Contohnya orang, HP, kasur, kamar, gedung, ikon, dan efek suara. Aset khusus satu konten, seperti voice over, tetap di folder konten itu.
3. **Salin ke folder konten sebelum dipakai.** Simpan salinannya di folder `aset/` konten tersebut. Jangan menautkan animasi langsung ke folder ini, supaya konten lama tidak berubah.
4. **Jangan menimpa atau menghapus aset yang sudah ada.** Kalau aset perlu diubah, simpan sebagai versi baru, misalnya `hp-depan-v2.svg`. Aset lama hanya dihapus kalau pemilik project memintanya.
5. **Satu file untuk satu aset.** Utamakan SVG dengan latar transparan. Kelompokkan bagian yang akan bergerak dan beri `id` yang jelas, misalnya `lengan-kanan`. Jangan masukkan teks khusus konten ke dalam aset.
6. **Pakai nama yang sederhana.** Gunakan huruf kecil, angka, dan tanda hubung, misalnya `pemilik-kost-duduk.svg`. Jangan pakai spasi atau tanda `#`.
7. **Pastikan aset boleh dipakai untuk konten bisnis.** Catat sumber dan lisensinya. Jangan menyimpan logo atau tampilan khas aplikasi lain.
8. **Perbarui katalog** setiap kali menambah aset atau memakainya di konten baru. Baca ulang README ini tepat sebelum mengubahnya, karena sesi lain mungkin baru memperbaruinya.

## Isi folder

| Folder | Isi |
|---|---|
| `orang/` | Pemilik kost, penghuni, staf, dan karakter lain |
| `benda/` | HP, kunci, kasur, keran, dan benda lain |
| `bangunan/` | Kost, villa, kamar, dan denah |
| `ikon/` | Ikon layanan dan ikon umum |
| `latar/` | Latar dan pola |
| `logo/` | Logo Nusa Property |
| `efek-suara/` | Bunyi notifikasi, getar, transisi, dan efek suara lain |
| `footage-villa/` | Foto dan video asli properti, satu subfolder per unit, misalnya `hamulangga-b9/`. Nama file tetap sama dengan di Google Drive supaya mudah dicocokkan. Untuk dipakai, salin potongan klip yang sudah dipangkas ke `aset/` konten, bukan file utuhnya. |

Kalau belum ada folder yang cocok, buat kategori baru dan tambahkan ke tabel ini.

## Katalog

| File | Keterangan | Gaya dan warna | Sumber dan lisensi | Dipakai di |
|---|---|---|---|---|
| `logo/logo-nusa-lambang-biru.svg` | Lambang N tanpa tulisan. Tidak terlihat di latar #00184F. | Vektor, #00184F | Salinan `Nusa Property/Logo-Nusa.svg` dari pemilik project, khusus konten Nusa Property | Belum dipakai |
| `orang/ibu-kost-kewalahan.svg` | Ibu kost setengah badan, satu tangan di pelipis dan satu memegang HP. Grup `jari-kanan` digambar di depan HP. Kepala, alis, mulut, lengan, dan jari punya `id`. | Semi-flat, kemeja biru dan kerah putih | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `01-notifikasi-hp-pemilik-kost`, `02-edukasi-kelola-kost`, `03-edukasi-kelola-kost-16x9` |
| `benda/hp-depan.svg` | HP generik tampak depan dengan layar kosong. `id` utama: `badan-hp`, `layar`. | Semi-flat, biru tua | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `01-notifikasi-hp-pemilik-kost`, `02-edukasi-kelola-kost`, `03-edukasi-kelola-kost-16x9` |
| `ikon/*.svg` | 9 ikon notifikasi (air, dompet, foto, kalender, kunci, lampu, parkir, pesan, wifi) dan 6 ikon layanan (pemasaran, seleksi-penghuni, penagihan, perawatan, laporan, bagi-hasil), serta ikon gembok. | Garis 2 px, kanvas 24x24, warna mengikuti `currentColor` | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `01-notifikasi-hp-pemilik-kost`, `02-edukasi-kelola-kost`, `03-edukasi-kelola-kost-16x9` |
| `efek-suara/notifikasi-lembut.wav` | Bunyi notifikasi generik dua nada, 0,8 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `01-notifikasi-hp-pemilik-kost`, `02-edukasi-kelola-kost`, `03-edukasi-kelola-kost-16x9`, `04-tipe-anak-kost-akhir-semester`, `05-villa-hamulangga-b9-nataru`, `07-hal-yang-cuma-dipahami-anak-kost` |
| `efek-suara/layar-menyala.wav` | Nada lembut yang naik saat layar menyala, 0,6 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `01-notifikasi-hp-pemilik-kost`, `02-edukasi-kelola-kost`, `03-edukasi-kelola-kost-16x9` |
| `latar/wallpaper-kost.svg` | Wallpaper HP bergambar kost dan villa. Ukuran dan posisinya pas dengan layar `hp-depan.svg`. | Semi-flat, biru muda | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `01-notifikasi-hp-pemilik-kost`, `02-edukasi-kelola-kost`, `03-edukasi-kelola-kost-16x9` |
| `logo/logo-nusa-lambang-putih.svg` | Lambang N tanpa tulisan, untuk latar gelap. | Vektor, putih | Salinan logo resmi yang hanya diubah warnanya, khusus konten Nusa Property | `01-notifikasi-hp-pemilik-kost`, `02-edukasi-kelola-kost`, `03-edukasi-kelola-kost-16x9`, `04-tipe-anak-kost-akhir-semester`, `05-villa-hamulangga-b9-nataru`, `07-hal-yang-cuma-dipahami-anak-kost` |
| `orang/ibu-kost-tenang.svg` | Ibu kost yang sama, tersenyum, kedua tangan memegang HP. Grup `jari-kiri` dan `jari-kanan` digambar di depan HP. | Semi-flat, kemeja biru dan kerah putih | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `01-notifikasi-hp-pemilik-kost`, `02-edukasi-kelola-kost`, `03-edukasi-kelola-kost-16x9` |
| `bangunan/denah-kost-10-kamar.svg` | Denah tampak atas, 2 kolom x 5 baris, tanpa teks. Setiap kamar punya `id` `kamar-1` sampai `kamar-10`. | Semi-flat, biru muda dan biru tua | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `01-notifikasi-hp-pemilik-kost`, `02-edukasi-kelola-kost`, `03-edukasi-kelola-kost-16x9` |
| `efek-suara/hp-getar.wav` | Getaran HP, 0,45 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `01-notifikasi-hp-pemilik-kost`, `02-edukasi-kelola-kost`, `03-edukasi-kelola-kost-16x9`, `04-tipe-anak-kost-akhir-semester`, `07-hal-yang-cuma-dipahami-anak-kost` |
| `efek-suara/centang.wav` | Dua nada lembut untuk tanda selesai, 0,7 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `01-notifikasi-hp-pemilik-kost`, `02-edukasi-kelola-kost`, `03-edukasi-kelola-kost-16x9` |
| `efek-suara/muncul.wav` | Bunyi pop singkat saat elemen muncul, 0,25 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `01-notifikasi-hp-pemilik-kost`, `02-edukasi-kelola-kost`, `03-edukasi-kelola-kost-16x9`, `04-tipe-anak-kost-akhir-semester`, `05-villa-hamulangga-b9-nataru`, `07-hal-yang-cuma-dipahami-anak-kost` |
| `efek-suara/transisi.wav` | Desiran lembut untuk pergantian babak, 0,7 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `01-notifikasi-hp-pemilik-kost`, `02-edukasi-kelola-kost`, `03-edukasi-kelola-kost-16x9`, `04-tipe-anak-kost-akhir-semester`, `05-villa-hamulangga-b9-nataru`, `07-hal-yang-cuma-dipahami-anak-kost` |
| `benda/koin.svg` | Koin polos tanpa simbol mata uang. | Semi-flat, kuning keemasan | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `02-edukasi-kelola-kost`, `03-edukasi-kelola-kost-16x9` |
| `benda/buku-catatan.svg` | Buku catatan kosong dengan tiga baris, tanpa teks. | Semi-flat, biru dan putih | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `02-edukasi-kelola-kost`, `03-edukasi-kelola-kost-16x9` |
| `benda/keran.svg` | Keran air. `id` untuk gerakan: `tetes`. | Semi-flat, biru muda dan biru tua | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `02-edukasi-kelola-kost`, `03-edukasi-kelola-kost-16x9` |
| `benda/lampu.svg` | Bohlam. `id` untuk gerakan: `kaca-mati`, `kaca-nyala`, `sinar`. | Semi-flat, kuning dan biru | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `02-edukasi-kelola-kost`, `03-edukasi-kelola-kost-16x9` |
| `benda/router-wifi.svg` | Router WiFi. `id` untuk gerakan: `sinyal-1` sampai `sinyal-3`. | Semi-flat, biru | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `02-edukasi-kelola-kost`, `03-edukasi-kelola-kost-16x9` |
| `bangunan/kamar-interior.svg` | Interior kamar kost dengan kasur, jendela, dan meja. | Semi-flat, biru muda dan aksen kayu | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `02-edukasi-kelola-kost`, `03-edukasi-kelola-kost-16x9` |
| `efek-suara/koin.wav` | Denting koin singkat, 0,35 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `02-edukasi-kelola-kost`, `03-edukasi-kelola-kost-16x9` |
| `benda/sapu.svg` | Sapu. `id` untuk gerakan: `debu`, `kilau`. | Semi-flat, biru dan aksen kayu | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `03-edukasi-kelola-kost-16x9` |
| `orang/mahasiswi-cepol-kacamata.svg` | Mahasiswi berdiri, rambut dicepol dengan pensil, kacamata bulat. Seluruh badan, tampak depan. viewBox 560x1080, leher di (280, 340). `id` untuk gerakan: `kepala`, `lengan-kiri`, `lengan-kanan`, `kaki`. | Flat, hoodie merah marun, celana biru tua, sepatu putih | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester` |
| `orang/mahasiswa-kemeja-flanel.svg` | Mahasiswa berdiri, rambut belah samping. Seluruh badan, tampak depan. viewBox 560x1080, leher di (280, 340). `id` untuk gerakan: `kepala`, `lengan-kiri`, `lengan-kanan`, `kaki`. | Flat, kemeja flanel hijau tua di atas kaos putih, jeans | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester` |
| `orang/mahasiswi-bob-kardigan.svg` | Mahasiswi berdiri, rambut bob. Seluruh badan, tampak depan. viewBox 560x1080, leher di (280, 340). `id` untuk gerakan: `kepala`, `lengan-kiri`, `lengan-kanan`, `kaki`. | Flat, kardigan kuning mustard, celana biru, sepatu coklat | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester` |
| `orang/mahasiswa-kaos-celana-pendek.svg` | Mahasiswa berdiri, rambut cepak. Seluruh badan, tampak depan. viewBox 560x1080, leher di (280, 340). `id` untuk gerakan: `kepala`, `lengan-kiri`, `lengan-kanan`, `kaki`. | Flat, kaos biru, celana pendek abu-abu | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester` |
| `orang/mahasiswa-keriting-sarung.svg` | Mahasiswa berdiri, rambut keriting. Seluruh badan, tampak depan. viewBox 560x1080, leher di (280, 340). `id` untuk gerakan: `kepala`, `lengan-kiri`, `lengan-kanan`, `kaki`. | Flat, kaos abu-abu, sarung kotak merah tua | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester` |
| `orang/mahasiswi-rambut-panjang-piyama.svg` | Mahasiswi berdiri, rambut panjang sebahu. Seluruh badan, tampak depan. viewBox 560x1080, leher di (280, 340). `id` untuk gerakan: `kepala`, `lengan-kiri`, `lengan-kanan`, `kaki`. | Flat, piyama merah muda, sepatu putih | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester` |
| `efek-suara/spidol.wav` | Spidol mencoret kertas, dua goresan berdecit, 0,42 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester` |
| `efek-suara/ketik.wav` | Ketikan keyboard laptop, 1,6 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester`, `05-villa-hamulangga-b9-nataru` |
| `efek-suara/ting.wav` | Lonceng kecil yang jernih, tanda ide muncul, 1,4 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester`, `07-hal-yang-cuma-dipahami-anak-kost` |
| `efek-suara/jangkrik.wav` | Suara jangkrik untuk momen sepi, 2,4 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester`, `07-hal-yang-cuma-dipahami-anak-kost` |
| `efek-suara/kriuk.wav` | Gigitan mie mentah yang renyah, 0,5 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester` |
| `efek-suara/langkah-kaki.wav` | Empat langkah kaki di lantai keramik, 2,1 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester` |
| `efek-suara/pintu-buka.wav` | Grendel pintu lalu engsel berderit pendek, 0,95 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester`, `07-hal-yang-cuma-dipahami-anak-kost` |
| `efek-suara/detak-cepat.wav` | Detak jam yang makin cepat, 7,3 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester` |
| `efek-suara/record-scratch.wav` | Piringan ditarik mundur lalu maju, 0,62 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester`, `07-hal-yang-cuma-dipahami-anak-kost` |
| `efek-suara/glitch.wav` | Potongan bunyi digital yang tersendat, 1,15 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester` |
| `efek-suara/lampu-mati.wav` | Sakelar diklik, dengung lampu mati, 0,6 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester` |
| `efek-suara/denting-akhir.wav` | Denting lonceng lembut untuk penutup atau logo, 2,4 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester`, `05-villa-hamulangga-b9-nataru`, `07-hal-yang-cuma-dipahami-anak-kost` |
| `efek-suara/desir-masuk.wav` | Desiran maju saat masuk adegan, 0,75 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester`, `05-villa-hamulangga-b9-nataru`, `07-hal-yang-cuma-dipahami-anak-kost` |
| `efek-suara/desir-mundur.wav` | Desiran mundur saat kamera menjauh, 0,95 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester` |
| `efek-suara/bar-isi.wav` | Nada naik halus saat bar terisi, 0,7 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester` |
| `efek-suara/kartu-masuk.wav` | Kibasan kertas dan ketukan lembut saat kartu muncul, 0,36 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester`, `05-villa-hamulangga-b9-nataru`, `07-hal-yang-cuma-dipahami-anak-kost` |
| `efek-suara/dengung-lampu.wav` | Dengung lampu neon yang memudar di akhir, 8,2 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester` |
| `efek-suara/lampu-kedip.wav` | Klik listrik saat lampu berkedip, 0,16 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester` |
| `efek-suara/jreng.wav` | Petikan gitar akor E minor yang disapu cepat, 1,8 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester` |
| `efek-suara/angin-dompet.wav` | Hembusan angin tipis lewat dompet kosong, 1,4 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `04-tipe-anak-kost-akhir-semester`, `07-hal-yang-cuma-dipahami-anak-kost` |
| `footage-villa/hamulangga-b9/*` | Foto (HEIC) dan video (MP4 vertikal) Villa Hamulangga B9 di Batu, direkam 12 Des 2026: fasad, jalan cluster, balkon dengan pemandangan gunung, pilar "B9", ruang keluarga, kamar, dapur, dan kamar mandi dengan pemanas air (berfungsi, sudah dipastikan pemilik project). Daftar file dan isinya ada di `05-villa-hamulangga-b9-nataru/daftar-footage.md`. | Footage asli, langit mendung | Rekaman tim Nusa Property, master di Google Drive `Katalog/Villa Hamulangga/B9` | `05-villa-hamulangga-b9-nataru` |
| `footage-villa/hamulangga-b18/*` | Enam foto HEIC Villa Hamulangga B18 di Batu, direkam 12 Des 2026: tampak depan (131635, 131745; ada motor parkir di depan pintu, jadi potong di carport), pilar "B18" (131905), kamar tidur (130522), kamar mandi dengan water heater (130749), ruang keluarga (124822). Master lengkap (64 foto) di Drive. | Foto asli 4:3 tegak | Rekaman tim Nusa Property, master di Google Drive `Katalog/Villa Hamulangga/B18/Foto` | `06-villa-hamulangga-b18-worth-it` |
| `orang/mahasiswi-kuncir-kaos-biru.svg` | Mahasiswi berdiri, rambut kuncir kuda. Seluruh badan, tampak depan. viewBox 560x900 dengan pangkal leher di titik (0, 0). `id` untuk gerakan: `kepala`, `ekor` (kuncir), `lengan-kiri`, `lengan-kanan`, `kaki`. Versi yang bisa berganti ekspresi dan pose ada di `07-hal-yang-cuma-dipahami-anak-kost/src/karakter.js`. | Flat, kaos biru Nusa, celana training biru tua, sandal jepit | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `07-hal-yang-cuma-dipahami-anak-kost` |
| `benda/dompet-kosong.svg` | Dompet terbuka tanpa isi. | Flat, cokelat | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `07-hal-yang-cuma-dipahami-anak-kost` |
| `benda/dompet-tutup.svg` | Dompet lipat tertutup. | Flat, cokelat | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `07-hal-yang-cuma-dipahami-anak-kost` |
| `benda/uang-kertas.svg` | Uang kertas generik bertulisan "Rp", tanpa nominal. | Flat, hijau | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `07-hal-yang-cuma-dipahami-anak-kost` |
| `benda/uang-bersayap.svg` | Uang kertas generik dengan sayap, untuk lelucon uang terbang. | Flat, hijau dan putih | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `07-hal-yang-cuma-dipahami-anak-kost` |
| `benda/bungkus-mi-instan.svg` | Bungkus mi instan generik tanpa merek. Tulisannya memakai font Montserrat. | Flat, oranye dan kuning | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `07-hal-yang-cuma-dipahami-anak-kost` |
| `benda/mangkuk-mi.svg` | Semangkuk mi dengan telur, sumpit, dan uap putih. | Flat, mangkuk biru | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `07-hal-yang-cuma-dipahami-anak-kost` |
| `benda/gunung-cucian.svg` | Tumpukan pakaian warna-warni yang menggunung. | Flat, warna-warni | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `07-hal-yang-cuma-dipahami-anak-kost` |
| `efek-suara/hantam.wav` | Hantaman kartun untuk momen kaget, 0,9 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `07-hal-yang-cuma-dipahami-anak-kost` |
| `efek-suara/kain-jatuh.wav` | Tumpukan kain jatuh dengan empuk, 0,6 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `07-hal-yang-cuma-dipahami-anak-kost` |
| `efek-suara/gemuruh.wav` | Gemuruh yang membesar lalu berdentum, 1,5 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `07-hal-yang-cuma-dipahami-anak-kost` |
| `efek-suara/kocok-dompet.wav` | Dompet kulit dikocok, 0,55 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `07-hal-yang-cuma-dipahami-anak-kost` |
| `efek-suara/uang-terbang.wav` | Kepak sayap kecil yang menjauh, 0,85 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `07-hal-yang-cuma-dipahami-anak-kost` |
| `efek-suara/dering-hp.wav` | Dering HP generik dua nada, 0,95 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `07-hal-yang-cuma-dipahami-anak-kost` |
| `efek-suara/kilau.wav` | Rentetan lonceng kecil yang naik, 1,5 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `07-hal-yang-cuma-dipahami-anak-kost` |
| `efek-suara/jam-berputar.wav` | Detik jam yang makin rapat, 1,3 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `07-hal-yang-cuma-dipahami-anak-kost` |
| `efek-suara/lompat.wav` | Nada pendek naik untuk lompatan, 0,28 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `07-hal-yang-cuma-dipahami-anak-kost` |
| `efek-suara/lemari-buka.wav` | Lemari kayu dibuka dengan derit pendek, 0,7 detik. | WAV mono 48 kHz | Dibuat khusus untuk Nusa Property, tanpa aset dari luar | `07-hal-yang-cuma-dipahami-anak-kost` |
