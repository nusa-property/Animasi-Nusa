# Panduan Edit Video YouTube 16:9

Teks, jadwal adegan, waktu VO, dan pengaturan musik ada di **`konten.js`**. Buka dengan editor teks biasa, ubah isinya, simpan, lalu render ulang.

## 1. Buka folder project di Terminal

Jalankan ini dulu setiap kali membuka Terminal baru:

```bash
cd "/Users/mac/Documents/Kerja/Nusa Property/Animasi Nusa/03-edukasi-kelola-kost-16x9"
```

## 2. Lihat hasil edit tanpa render

Buka `index.html` di Chrome, lalu putar atau geser animasinya. Setelah mengubah `konten.js`, muat ulang halaman. Preview ini **tanpa suara**.

Kalau mengganti file SVG di folder `aset/`, jalankan ini dulu:

```bash
node src/siapkan-aset.mjs
```

## 3. Ubah teks

Cari nama adegannya di `konten.js`: `hook`, `urusan`, `kosong`, `pembuka`, `info`, `catat`, `cek`, `daftar`, `kesimpulan`, atau `nusa`. Ubah hanya teks di antara tanda kutip. Jangan hapus koma, tanda kutip, atau tanda kurungnya.

- Di dalam `[ ]`, satu teks sama dengan satu baris di layar. **Jangan mengubah jumlah isi daftar**.
- Kalau teks berisi tanda kutip tunggal, pakai kutip ganda di luar. Contoh: `"Jum'at"`.
- Ukuran huruf **tidak mengecil otomatis**. Usahakan panjang teks baru mirip dengan yang lama, lalu cek di `index.html`.
- Jangan memakai em dash.
- Tabel hanya contoh. Jangan memasukkan nama, nominal, atau data asli penghuni.
- Kalau mengubah teks yang juga disebut di VO, pastikan keduanya tetap sesuai.

`src/naskah.mjs` hanya dipakai untuk membuat PDF storyboard dan teks VO. **Mengubah file itu tidak mengubah video.**

## 4. Ubah waktu

Cari bagian `versi` di `konten.js`. Semua angka dihitung dalam detik **dari awal video**, dengan **titik** untuk desimal, misalnya `100.4`.

- **Waktu VO:** ubah angka di daftar `vo`. Sebagian besar teks, centang, kartu, dan efek suaranya akan mengikuti VO secara otomatis.
- **Durasi adegan:** ubah `durasi` adegan itu, lalu geser `mulai` adegan setelahnya, semua VO setelahnya, dan `durasi` total.
- **Rincian gerakan:** ada di `src/jadwal.js`. Misalnya, `saat('14', 1.62)` berarti 1,62 detik setelah klip 14 mulai berbicara.

Jangan mengubah urutan adegan karena gerakan dan transisinya dibuat untuk urutan ini.

**Musik tidak ikut bergeser otomatis.** Kalau waktu adegan berubah, sesuaikan juga `src/buat-musik.mjs`. Setiap birama berdurasi 2 detik, jadi adegan sebaiknya dimulai di detik genap.

Setiap teks utama sebaiknya tampil utuh minimal 2 detik, tidak termasuk waktu masuk, keluar, dan transisi.

## 5. Ganti voice over

Titik potong di `src/siapkan-vo.mjs` hanya cocok untuk `VO lengkap.mp3` yang sekarang. **Jangan ganti file itu langsung.** Kalau file itu berubah, skrip akan berhenti supaya suara tidak terpotong di tempat yang salah.

**Kalau hanya satu kalimat yang diganti:**

1. Buat kalimat itu dengan suara dan pengaturan ElevenLabs yang sama.
2. Simpan sebagai WAV di `aset/vo/siap/` dengan nama baru. **Jangan menimpa file lama.**
3. Minta Claude memasang klip itu. Waktu gerakan mengikuti ucapan di dalam klip, jadi jadwalnya perlu diukur ulang. Volumenya juga perlu disamakan ke sekitar -16 LUFS.

**Kalau seluruh VO diganti,** simpan file baru dengan nama lain, misalnya `VO lengkap v2.mp3`. Minta Claude mencari titik potong dan mengukur jadwalnya lagi.

## 6. Ubah musik

Pengaturan musik ada di `konten.js`:

```js
musik: { berkas: 'aset/musik/backsound-16x9.wav', volume: 0.46 },
```

- **Ubah volume:** kalau terlalu keras, coba `0.35`. Kalau terlalu pelan, coba `0.55`. Volume musik turun otomatis saat VO berbicara.
- **Hilangkan musik:** ganti baris itu menjadi `musik: null,`.
- **Pakai musik lain:** simpan filenya di `aset/musik/`, lalu ganti nama filenya di baris itu. Mulai dari volume `0.25` dan pastikan lisensinya mengizinkan pemakaian untuk konten bisnis.

Setelah itu, perbarui audionya tanpa merender ulang gambar:

```bash
node src/render.mjs --audio-saja
```

Kalau `src/buat-musik.mjs` diubah, buat ulang musiknya dulu. File musik lama akan ditimpa:

```bash
node src/buat-musik.mjs
```

## 7. Render ulang video

Video lengkap:

```bash
node src/render.mjs
```

Preview satu adegan, misalnya adegan 5 (kebiasaan 1):

```bash
node src/render.mjs --babak 5
```

Urutannya: 1 hook, 2 urusan, 3 kosong, 4 pembuka, 5 info, 6 catat, 7 cek, 8 daftar, 9 kesimpulan, 10 Nusa.

- Video lengkap disimpan di `hasil/`, sedangkan preview adegan di `preview/`. **File lama dengan nama yang sama akan ditimpa.**
- `hasil/gambar/` berisi video tanpa suara yang dibutuhkan `--audio-saja`. Jangan diunggah atau dihapus.
- Kalau teks, gambar, atau waktu animasi berubah, render ulang video lengkapnya.
- Setiap render meninggalkan folder berawalan `render-animasi-` dan `audio-animasi-` di direktori sementara macOS. Folder ini tidak dihapus otomatis. Dengan `--audio-saja`, hanya folder `audio-animasi-` yang dibuat.

## 8. Ubah thumbnail

Ubah tulisan di `TEKS` pada bagian atas `src/thumbnail.mjs`, lalu jalankan perintah ini. Thumbnail lama akan ditimpa:

```bash
node src/thumbnail.mjs
```

Ukuran huruf tidak mengecil otomatis, jadi cek hasilnya di folder `thumbnail/`. Skrip ini juga meninggalkan folder berawalan `thumbnail-` di direktori sementara macOS.

## Kalau ada masalah

| Pesan atau masalah | Solusi |
|---|---|
| `SyntaxError` di `konten.js` | Cek koma, tanda kutip, atau kurung yang hilang di bagian yang baru diubah. |
| `index.html` kosong | Cek `konten.js`. Kalau folder `node_modules` hilang, jalankan `npm ci`. Perintah ini mengunduh GSAP lagi. |
| `File suara tidak ada` | Cek nama dan lokasi file yang disebutkan. |
| `VO klip ... tidak ada di konten.js` | Kembalikan nomor klip itu di daftar `vo`. Nomor 01 sampai 29 harus lengkap. |
| `File VO lengkap.mp3 sudah berubah` | Kembalikan file aslinya, atau minta Claude mencari titik potong yang baru. |
| `Chrome tidak bisa dibuka` | Pastikan Google Chrome ada di folder Applications. |

## Isi folder

| Lokasi | Isi |
|---|---|
| `konten.js` | Teks, jadwal adegan, waktu VO, dan pengaturan musik |
| `index.html` | Preview animasi tanpa suara |
| `aset/` | Gambar, font, VO, musik, dan efek suara untuk video ini |
| `hasil/` | Video akhir |
| `thumbnail/` | Thumbnail YouTube |
| `preview/` | Preview adegan |
| `src/` | Kode animasi, musik, thumbnail, dan render |
| `naskah-dan-storyboard.pdf` | Naskah dan storyboard yang disetujui. Waktunya bisa berbeda dari video akhir karena sudah disesuaikan dengan VO. |
