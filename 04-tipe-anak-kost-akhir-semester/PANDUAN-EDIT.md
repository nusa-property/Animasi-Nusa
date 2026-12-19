# Panduan Edit: Tipe-Tipe Anak Kost di Akhir Semester

Hampir semua perubahan teks dan waktu dilakukan di **`konten.js`**. Buka dengan editor teks biasa, ubah isinya, simpan, lalu render ulang.

## 1. Buka folder project di Terminal

Jalankan ini dulu setiap kali membuka Terminal baru:

```bash
cd "/Users/mac/Documents/Kerja/Nusa Property/Animasi Nusa/04-tipe-anak-kost-akhir-semester"
```

## 2. Lihat hasil edit tanpa render

Buka `index.html` di Chrome, lalu putar atau geser animasinya. Setelah mengubah `konten.js`, muat ulang halaman. Preview ini **tanpa suara**.

Untuk mengambil gambar satu detik tertentu (misalnya detik 20,5 dan 45):

```bash
node src/foto.mjs 20.5 45
```

Hasilnya ada di `preview/foto-20.5.png` dan `preview/foto-45.png`.

## 3. Ubah teks

Bagian teks di `konten.js`:

| Bagian | Isi |
|---|---|
| `hook` | Teks pembuka di lorong |
| `kamar` | Enam kamar, urut nomor pintu: nama tipe, subjudul, teks bawah (`ciri`), status bar, chat grup kamar 03 |
| `penutup` | Pertanyaan, ajakan komentar, salam, dan nama akun |

Ubah hanya teks di antara tanda kutip. Jangan hapus koma, tanda kutip, atau tanda kurungnya.

- Di dalam `baris: [ ]`, satu teks sama dengan satu baris di layar.
- `sorot` adalah frasa yang diberi stabilo. Tulis **sama persis** dengan bagian teks di `baris`, tanpa tanda baca di ujungnya.
- Nama tipe dan teks bawah yang terlalu panjang **mengecil otomatis** supaya muat, tetapi tetap cek di `index.html`. Usahakan panjangnya mirip dengan yang lama.
- Status bar: `nilai` (0 sampai 100) menentukan panjang bar, `label` adalah teks di ujung kanan. Nilai di bawah 25 otomatis berwarna merah.
- Kamar 06 memakai `labelAkhir` untuk angka setelah glitch.
- Jangan memakai em dash.
- Mengubah teks **tidak mengubah suara VO**. Kalau kalimat VO ikut berubah, baca bagian 5.

## 4. Ubah waktu

Bagian `versi.master` di `konten.js`. Semua angka memakai detik dengan **titik** untuk desimal, misalnya `8.05`.

| Yang diubah | Dihitung dari |
|---|---|
| `vo` setiap kamar, `glitch`, `penutup.mulai`, `vo9`, `vo10` | Awal video |
| `isyarat` (nama, ciri, ciri2, sorot, selesai) | Awal klip VO kamar itu |

Pintu, kartu, teks bawah, stabilo, dan efek suara mengikuti angka ini secara otomatis. **VO ikut bergeser** karena klip VO setiap kamar diletakkan di angka `vo`.

Kalau satu kamar digeser, geser juga kamar-kamar sesudahnya, `glitch`, dan `penutup`. Kalau durasi total berubah, ubah juga `durasi: 71`.

Musik latar **tidak ikut bergeser otomatis**. Lihat bagian 6.

## 5. Ganti voice over

VO lengkap ada di `aset/vo/VO lengkap (animasi 04).mp3` dan sudah dipotong menjadi 10 klip di `aset/vo/siap/`:

| Klip | Isi |
|---|---|
| 01, 02 | Hook |
| 03 sampai 08 | Kamar 01 sampai 06 |
| 09 | "Jadi, kamu kamar nomor berapa? Tulis di komentar..." |
| 10 | "Semangat UAS, rek!" |

Titik potong di `src/siapkan-vo.mjs` hanya cocok untuk file VO yang sekarang. **Jangan menimpa file itu.**

**Kalau hanya satu kalimat yang diganti:** buat kalimat itu dengan suara dan pengaturan ElevenLabs yang sama, simpan sebagai WAV di `aset/vo/siap/` dengan nama baru, misalnya `05-baru.wav`, lalu minta Claude memasangnya dan menyesuaikan waktunya.

**Kalau seluruh VO diganti,** simpan file baru dengan nama lain, misalnya `VO lengkap v2.mp3`, lalu minta Claude mencari titik potong dan waktu katanya.

Kalau gambar dan waktu animasi tidak berubah, cukup perbarui audionya:

```bash
node src/render.mjs --audio-saja
```

## 6. Musik dan efek suara

Musik ada di `aset/musik/backsound-tipe-anak-kost.wav`. Musik ini dibuat khusus untuk video ini oleh `src/buat-musik.mjs`, tanpa sampel atau rekaman dari luar. Musik berhenti mendadak saat glitch (detik 59,1) dan masuk lagi di penutup.

Pengaturannya ada di `konten.js`:

```js
musik: { berkas: 'aset/musik/backsound-tipe-anak-kost.wav', volume: 0.42 },
```

- **Ubah volume:** kalau terlalu keras, coba `0.32`. Kalau terlalu pelan, coba `0.52`. Volume musik turun otomatis saat VO berbicara.
- **Hilangkan musik:** ganti baris itu menjadi `musik: null,`.
- Kalau waktu adegan berubah, sesuaikan waktu di `src/buat-musik.mjs`, lalu buat ulang musiknya (file lama ditimpa):

```bash
node src/buat-musik.mjs
```

Efek suara ada di `aset/efek-suara/`. Sebagian besar dibuat oleh `src/buat-efek.mjs`. Empat efek (`muncul`, `notifikasi-lembut`, `transisi`, `hp-getar`) disalin dari `aset-bersama/efek-suara/`. Waktu dan volume setiap efek diatur di bagian `EFEK SUARA` dalam `src/jadwal.js`.

Setelah mengubah musik atau efek suara, jalankan perintah `--audio-saja` di bagian 5.

## 7. Render ulang video

```bash
node src/render.mjs
```

- Video disimpan di `hasil/nusa-tipe-anak-kost-akhir-semester.mp4`. **File lama dengan nama yang sama akan ditimpa.**
- `hasil/gambar/` berisi video tanpa suara yang dibutuhkan `--audio-saja`. Jangan diunggah atau dihapus.
- Render penuh memakan waktu cukup lama karena setiap frame digambar ulang di Chrome.
- Setiap render meninggalkan folder berawalan `render-animasi-` dan `audio-animasi-` di direktori sementara macOS. Folder ini tidak dihapus otomatis.

## 8. Ubah cover

Teks cover ada di `COVER` pada `cover.html`. Setelah diubah, jalankan:

```bash
node src/cover.mjs
```

Hasilnya `hasil/cover-tipe-anak-kost.png` (1080 x 1920). Isi penting sengaja berada di antara Y 300 dan 1620 supaya tetap utuh saat dipotong 3:4 (TikTok) atau 4:5 (Instagram) di grid profil.

## Kalau ada masalah

| Pesan atau masalah | Solusi |
|---|---|
| `SyntaxError` di `konten.js` | Cek koma, tanda kutip, atau kurung yang hilang di bagian yang baru diubah. |
| `index.html` kosong | Cek `konten.js`, lalu buka konsol Chrome (Option + Command + J) untuk melihat pesan galat. |
| Stabilo tidak muncul | Pastikan `sorot` sama persis dengan teks di `baris`, termasuk huruf besar dan kecil. |
| `File suara tidak ada` | Cek nama dan lokasi file yang disebutkan. Jalankan `node src/buat-efek.mjs` kalau efek suara hilang. |
| `Chrome tidak bisa dibuka` | Pastikan Google Chrome ada di folder Applications. |

## Isi folder

| Lokasi | Isi |
|---|---|
| `konten.js` | Teks, warna, waktu, dan pengaturan musik |
| `index.html` | Preview animasi tanpa suara |
| `cover.html` | Desain cover |
| `aset/` | Font, logo, VO, musik, dan efek suara untuk video ini |
| `hasil/` | Video akhir dan cover |
| `preview/` | Style frame dan gambar cek |
| `src/lorong.js` | Lorong 3D, pintu, dan penghuni yang melongok |
| `src/karakter.js` | Enam karakter yang digambar lewat kode |
| `src/kamar.js` | Kartu karakter, teks bawah, dan stabilo |
| `src/ruang/` | Isi kamar 01 sampai 06 |
| `src/animasi.js` | Urutan adegan, kamera, glitch, dan penutup |
| `naskah-vo.md` | Naskah VO beserta tag ElevenLabs |
