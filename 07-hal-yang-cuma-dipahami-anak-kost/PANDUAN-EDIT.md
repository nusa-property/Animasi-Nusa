# Panduan Edit: Hal yang Cuma Dipahami Anak Kost

Teks dan waktu diubah di **`konten.js`**. Buka dengan editor teks biasa, ubah, simpan, lalu render ulang.

## 1. Buka folder project di Terminal

```bash
cd "/Users/mac/Documents/Kerja/Nusa Property/Animasi Nusa/07-hal-yang-cuma-dipahami-anak-kost"
```

## 2. Lihat hasil edit tanpa render

Buka `index.html` di Chrome, lalu putar atau geser animasinya (tanpa suara). Untuk mengambil gambar beberapa detik sekaligus:

```bash
node src/storyboard.mjs preview/cek.png 3.5 13.7 24 38.5
```

## 3. Ubah teks

- Satu isi di dalam `teks: [ ]` sama dengan satu baris di layar. `sorot: true` berarti kotaknya kuning. `ukuran` adalah besar huruf.
- Teks yang terlalu panjang mengecil otomatis, tetapi tetap cek hasilnya.
- Ubah hanya teks di antara tanda kutip. Jangan hapus koma atau kurungnya.
- Mengubah teks **tidak mengubah suara VO**.

## 4. Ubah waktu

Bagian `waktu` di `konten.js`, dalam detik dari awal video, memakai titik untuk desimal. `vo` adalah kapan klip suara mulai. Efek suara mengikuti angka ini. Setelah mengubah waktu, buat ulang musiknya supaya tetap pas:

```bash
node src/buat-musik.mjs
```

## 5. Voice over

Rekaman asli ada di `aset/vo/` dan sudah dipotong menjadi klip di `aset/vo/siap/`. Jangan menimpa rekaman asli.

Suara ibu punya tiga pilihan nada. Ganti `suaraIbu: 'ibu-2'` di `konten.js` menjadi `'ibu-1'` atau `'ibu-3'`, lalu jalankan dua perintah ini:

```bash
node src/siapkan-vo.mjs
```

```bash
node src/render.mjs --audio-saja
```

Kalau seluruh rekaman VO diganti, titik potong di `src/siapkan-vo.mjs` harus dicari ulang. Minta Claude mengerjakannya.

## 6. Musik dan efek suara

Musik dan efek suara dibuat khusus lewat kode, tanpa sampel dari luar. Volume musik diatur di `musik: { ..., volume: 0.5 }`. Waktu dan volume setiap efek ada di `src/jadwal.js`. Setelah mengubahnya, cukup jalankan:

```bash
node src/render.mjs --audio-saja
```

## 7. Render video

```bash
node src/render.mjs
```

Hasilnya `hasil/nusa-hal-yang-cuma-dipahami-anak-kost.mp4`. **File lama dengan nama yang sama ditimpa.** Folder `hasil/gambar/` dipakai oleh `--audio-saja`, jadi jangan dihapus atau diunggah.

## 8. Ubah cover

Teks cover ada di `COVER` pada `cover.html`. Setelah diubah, jalankan:

```bash
node src/cover.mjs
```

Isi penting berada di antara Y 300 dan 1620 supaya tetap utuh saat dipotong di grid profil.
