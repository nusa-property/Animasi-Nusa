# Panduan Edit Video

Hampir semua perubahan teks dan waktu dilakukan di **`konten.js`**. Buka dengan editor teks biasa, ubah isinya, simpan, lalu render ulang.

## 1. Buka folder project di Terminal

Jalankan ini dulu setiap kali membuka Terminal baru:

```bash
cd "/Users/mac/Documents/Kerja/Nusa Property/Animasi Nusa/01-notifikasi-hp-pemilik-kost"
```

## 2. Lihat hasil edit tanpa render

Buka `index.html` di Chrome. Pilih versi 62 atau 20 detik, lalu putar atau geser animasinya. Setelah mengubah `konten.js`, muat ulang halaman. Preview ini **tanpa suara**.

Kalau mengganti file SVG di folder `aset/`, jalankan ini dulu:

```bash
node src/siapkan-aset.mjs
```

## 3. Ubah teks

Cari bagian `babak1` sampai `babak6` di `konten.js`. Ubah hanya teks di antara tanda kutip. Jangan hapus koma, tanda kutip, atau tanda kurungnya.

```js
teks: ['Itu baru', 'satu properti.'],
```

- Satu teks di dalam tanda kutip sama dengan satu baris di layar.
- Kalau teks berisi tanda kutip tunggal, pakai kutip ganda di luar. Contoh: `"Jum'at"`.
- Ukuran huruf **tidak mengecil otomatis**. Usahakan panjang teks baru mirip dengan yang lama, lalu cek di `index.html`.
- Jangan memakai em dash.
- `kamarKosong` harus berisi tiga nomor kamar, `layanan` harus berisi enam layanan, dan `notifikasi` minimal enam.
- Kalau mengubah rumus, pastikan isinya sama dengan VO klip 05.
- Mengubah `naskahVo` **tidak mengubah suara**. Bagian itu hanya catatan.

## 4. Ubah waktu

Cari bagian `versi` di `konten.js`. Versi 62 detik ada di `master`, dan versi 20 detik ada di `pendek`. Semua angka memakai detik, dengan **titik** untuk desimal, misalnya `2.7`.

| Yang diubah | Dihitung dari |
|---|---|
| `mulai` setiap babak | Awal video |
| Angka waktu VO, misalnya `['03', 15.6]` | Awal video |
| Waktu lain, misalnya `teksMasuk` | Awal babak itu |

Efek suara mengikuti gerakan secara otomatis. **VO tidak ikut bergeser otomatis.**

Contoh memperpanjang babak 5 versi master dari 6 menjadi 7 detik:

1. Di `resolusi`, ubah `durasi: 6` menjadi `durasi: 7`.
2. Di `cta`, ubah `mulai: 56` menjadi `mulai: 57`.
3. Ubah waktu VO klip 14 dari `56.4` menjadi `57.4`.
4. Ubah `durasi: 62` milik `master` menjadi `durasi: 63`.

Di babak 4, `layananMulai` + (6 x `durasiLayanan`) harus sama dengan `durasi` babak itu. Saat ini: 3,8 + (6 x 2,7) = 20.

Setiap teks utama sebaiknya tampil utuh minimal 2 detik, tidak termasuk waktu masuk, keluar, dan transisi. Transisi ke latar biru mulai menutup layar 0,35 detik sebelum babak berikutnya.

## 5. Ganti voice over

1. Ganti file di `aset/vo/` dan **pertahankan awal namanya**, misalnya `#3 Penutup Masalah.mp3`. Harus ada tepat satu file untuk setiap nomor.
2. Siapkan ulang suaranya:

```bash
node src/siapkan-vo.mjs
```

File 07-12 dipotong otomatis dan harus punya lima jeda yang jelas. Kalau durasi klip berubah, cek lagi waktunya di `konten.js`.

Kalau waktu animasi tidak berubah, cukup perbarui audionya:

```bash
node src/render.mjs --audio-saja
```

```bash
node src/render.mjs --audio-saja --versi pendek
```

## 6. Tambah musik latar

1. Buat folder `aset/musik/`, lalu simpan file musik di sana, misalnya `musik.mp3`. Pastikan lisensinya mengizinkan pemakaian untuk konten bisnis.
2. Di `konten.js`, ubah `musik: null,` menjadi:

```js
musik: { berkas: 'aset/musik/musik.mp3', volume: 0.25 },
```

3. Perbarui audio kedua versi dengan dua perintah `--audio-saja` di bagian 5. Gambarnya tidak perlu dirender ulang.

Volume musik turun otomatis saat VO berbicara. Kalau terlalu keras, coba `0.18`. Kalau terlalu pelan, coba `0.35`. Musik yang lebih pendek dari video akan diulang otomatis.

## 7. Render ulang video

Versi 62 detik:

```bash
node src/render.mjs
```

Versi 20 detik:

```bash
node src/render.mjs --versi pendek
```

Preview satu babak dari versi 62 detik, misalnya babak 3:

```bash
node src/render.mjs --babak 3
```

- Video lengkap disimpan di `hasil/`, sedangkan preview per babak di `preview/`. **File lama dengan nama yang sama akan ditimpa.**
- `hasil/gambar/` berisi video tanpa suara yang dibutuhkan `--audio-saja`. Jangan diunggah atau dihapus.
- `--audio-saja` hanya mengganti suara. Kalau teks, gambar, atau waktu animasi berubah, render ulang videonya.

## Kalau ada masalah

| Pesan atau masalah | Solusi |
|---|---|
| `SyntaxError` di `konten.js` | Cek koma, tanda kutip, atau kurung yang hilang di bagian yang baru diubah. |
| `index.html` kosong | Cek `konten.js`. Kalau folder `node_modules` hilang, jalankan `npm ci`. Perintah ini mengunduh GSAP lagi. |
| `File suara tidak ada` | Cek nama dan lokasi file yang disebutkan. Untuk VO, jalankan `node src/siapkan-vo.mjs`. |
| `Seharusnya ada 5 jeda` | Buat ulang file 07-12 dengan jeda yang lebih jelas di antara kalimatnya. |
| `Chrome tidak bisa dibuka` | Pastikan Google Chrome ada di folder Applications. |

## Isi folder

| Lokasi | Isi |
|---|---|
| `konten.js` | Teks, waktu, dan pengaturan musik |
| `index.html` | Preview animasi tanpa suara |
| `aset/` | Gambar, font, VO, dan efek suara untuk video ini |
| `hasil/` | Video akhir |
| `preview/` | Style frame dan preview babak. Isinya bisa berbeda dari video akhir. |
| `src/` | Kode animasi dan render |
| `naskah-vo.md` | Naskah VO untuk Eleven v4 |
