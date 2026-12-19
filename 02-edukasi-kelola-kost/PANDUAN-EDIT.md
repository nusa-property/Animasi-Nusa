# Panduan Edit Video Edukasi

Hampir semua perubahan teks dan waktu dilakukan di **`konten.js`**. Buka dengan editor teks biasa, ubah isinya, simpan, lalu render ulang.

## 1. Buka folder project di Terminal

Jalankan ini dulu setiap kali membuka Terminal baru:

```bash
cd "/Users/mac/Documents/Kerja/Nusa Property/Animasi Nusa/02-edukasi-kelola-kost"
```

## 2. Lihat hasil edit tanpa render

Buka `index.html` di Chrome, lalu putar atau geser animasinya. Setelah mengubah `konten.js`, muat ulang halaman. Preview ini **tanpa suara**.

Kalau mengganti file SVG di folder `aset/`, jalankan ini dulu:

```bash
node src/siapkan-aset.mjs
```

## 3. Ubah teks

Cari nama adegannya di `konten.js`: `hook`, `kenyataan`, `biaya`, `kebiasaan`, `kesimpulan`, atau `nusa`. Ubah hanya teks di antara tanda kutip. Jangan hapus koma, tanda kutip, atau tanda kurungnya.

- Di dalam `[ ]`, satu teks sama dengan satu baris di layar.
- Kalau teks berisi tanda kutip tunggal, pakai kutip ganda di luar. Contoh: `"Jum'at"`.
- Ukuran huruf **tidak mengecil otomatis**. Usahakan panjang teks baru mirip dengan yang lama, lalu cek di `index.html`.
- Jangan memakai em dash.
- Ikuti jumlah isi yang tertulis di komentar. Bagian `notifikasi` harus berisi minimal enam.
- Kalau mengubah rumus, pastikan isinya sama dengan VO klip 05.
- Mengubah `naskahVo` **tidak mengubah suara**. Bagian itu hanya catatan.

## 4. Ubah waktu

Cari bagian `versi` di `konten.js`. Semua angka memakai detik, dengan **titik** untuk desimal, misalnya `5.6`.

| Yang diubah | Dihitung dari |
|---|---|
| `mulai` setiap adegan | Awal video |
| Angka waktu VO, misalnya `['03', 10.65]` | Awal video |
| Waktu lain, misalnya `teksMasuk` | Awal adegan itu |

Efek suara mengikuti gerakan secara otomatis. **VO tidak ikut bergeser otomatis.**

Contoh memperpanjang `kesimpulan` dari 6 menjadi 7 detik:

1. Di `kesimpulan`, ubah `durasi: 6` menjadi `durasi: 7`.
2. Di `nusa`, ubah `mulai: 54` menjadi `mulai: 55`.
3. Tambahkan 1 detik ke waktu VO klip 12 dan 13.
4. Ubah `durasi: 62` milik `master` menjadi `durasi: 63`.

Di `kebiasaan`, `tipsMulai` + (3 x `durasiTips`) harus sama dengan `durasi` adegan itu. Saat ini: 3,2 + (3 x 5,6) = 20.

Waktu centang, info kamar, dan balasan pesan diatur di `gerakTips` dalam `src/jadwal.js`.

Setiap teks utama sebaiknya tampil utuh minimal 2 detik, tidak termasuk waktu masuk, keluar, dan transisi.

## 5. Ganti voice over

Titik potong di `src/siapkan-vo.mjs` hanya cocok untuk `VO lengkap.mp3` yang sekarang. **Jangan ganti file itu langsung.** Kalau file itu berubah, skrip akan berhenti supaya suara tidak terpotong di tempat yang salah.

**Kalau hanya satu kalimat yang diganti:**

1. Buat kalimat itu dengan suara dan pengaturan ElevenLabs yang sama.
2. Simpan sebagai WAV di `aset/vo/siap/` dengan nama baru, misalnya `05-baru.wav`. Jangan menimpa file lama.
3. Di bagian `vo` pada `konten.js`, ubah `'05'` menjadi `'05-baru'`.
4. Cek durasi dan volumenya. Klip lain berada di sekitar -16 LUFS. Kalau perlu, sesuaikan waktunya.

**Kalau seluruh VO diganti,** simpan file baru dengan nama lain, misalnya `VO lengkap v2.mp3`. Minta Claude mencari titik potongnya sebelum dipakai.

Kalau waktu animasi tidak berubah, cukup perbarui audionya:

```bash
node src/render.mjs --audio-saja
```

## 6. Ubah musik latar

Musiknya ada di `aset/musik/backsound-edukasi.wav`. Musik ini dibuat khusus untuk video ini oleh `src/buat-musik.mjs`, tanpa sampel atau rekaman dari luar.

Pengaturannya ada di `konten.js`:

```js
musik: { berkas: 'aset/musik/backsound-edukasi.wav', volume: 0.46 },
```

- **Ubah volume:** kalau terlalu keras, coba `0.35`. Kalau terlalu pelan, coba `0.55`. Volume musik turun otomatis saat VO berbicara.
- **Hilangkan musik:** ganti baris itu menjadi `musik: null,`.
- **Pakai musik lain:** simpan filenya di `aset/musik/`, lalu ganti nama filenya di baris itu. Mulai dari volume `0.25` dan pastikan lisensinya mengizinkan pemakaian untuk konten bisnis. Musik yang lebih pendek dari video akan diulang otomatis.

Setelah itu, jalankan perintah `--audio-saja` di bagian 5. Gambarnya tidak perlu dirender ulang.

Bagian musik mengikuti waktu adegan, tetapi **tidak ikut bergeser otomatis**. Kalau waktu adegan berubah, sesuaikan juga waktunya di `src/buat-musik.mjs`, lalu buat ulang musiknya. File musik lama akan ditimpa:

```bash
node src/buat-musik.mjs
```

File `hasil/nusa-edukasi-kelola-kost-62-detik-tanpa-musik.mp4` adalah cadangan versi tanpa musik. File ini tidak ikut diperbarui saat render.

## 7. Render ulang video

Video lengkap:

```bash
node src/render.mjs
```

Preview satu adegan, misalnya adegan 4 (tiga kebiasaan):

```bash
node src/render.mjs --babak 4
```

Urutannya: 1 hook, 2 kenyataan, 3 biaya, 4 kebiasaan, 5 kesimpulan, 6 Nusa.

- Video lengkap disimpan di `hasil/`, sedangkan preview adegan di `preview/`. **File lama dengan nama yang sama akan ditimpa.**
- `hasil/gambar/` berisi video tanpa suara yang dibutuhkan `--audio-saja`. Jangan diunggah atau dihapus.
- `--audio-saja` hanya mengganti suara. Kalau teks, gambar, atau waktu animasi berubah, render ulang videonya.
- Setiap render meninggalkan folder berawalan `render-animasi-` dan `audio-animasi-` di direktori sementara macOS. Folder ini tidak dihapus otomatis. Dengan `--audio-saja`, hanya folder `audio-animasi-` yang dibuat.

## 8. Ubah thumbnail

Ada dua gaya thumbnail. Masing-masing tersedia dalam rasio 16:9 dan 9:16.

**Versi simpel** (nama filenya diawali `thumbnail-simpel-`): ubah judul di `TEKS` pada bagian atas `src/thumbnail-simpel.mjs`, lalu jalankan:

```bash
node src/thumbnail-simpel.mjs
```

**Versi lengkap dengan notifikasi:** ubah judul dan jam di `TEKS`, atau notifikasi di `NOTIFIKASI`, pada bagian atas `src/thumbnail.mjs`. Setelah itu, jalankan:

```bash
node src/thumbnail.mjs
```

Setiap perintah hanya menimpa thumbnail dengan gaya yang sama. Hasilnya ada di folder `thumbnail/`. Di versi 9:16, judul dan wajah sebaiknya tetap di antara Y 420 dan 1500 supaya tidak terpotong di grid profil. Ukuran huruf tidak mengecil otomatis, jadi cek gambarnya setelah mengubah teks. Setiap kali dijalankan, kedua skrip ini juga meninggalkan folder berawalan `thumbnail-` di direktori sementara macOS.

## Kalau ada masalah

| Pesan atau masalah | Solusi |
|---|---|
| `SyntaxError` di `konten.js` | Cek koma, tanda kutip, atau kurung yang hilang di bagian yang baru diubah. |
| `index.html` kosong | Cek `konten.js`. Kalau folder `node_modules` hilang, jalankan `npm ci`. Perintah ini mengunduh GSAP lagi. |
| `File suara tidak ada` | Cek nama dan lokasi file yang disebutkan. |
| `File VO lengkap.mp3 sudah berubah` | Kembalikan file aslinya, atau minta Claude mencari titik potong yang baru. |
| `Chrome tidak bisa dibuka` | Pastikan Google Chrome ada di folder Applications. |

## Isi folder

| Lokasi | Isi |
|---|---|
| `konten.js` | Teks, waktu, dan pengaturan musik |
| `index.html` | Preview animasi tanpa suara |
| `aset/` | Gambar, font, VO, dan efek suara untuk video ini |
| `hasil/` | Video akhir |
| `preview/` | Preview adegan |
| `thumbnail/` | Thumbnail 16:9 dan 9:16 |
| `src/` | Kode animasi dan render |
| `naskah-vo.md` | Naskah VO untuk Eleven v4 |
