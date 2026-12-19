# Panduan edit: Villa Hamulangga B9 (Nataru)

Video Reels/TikTok 9:16, 39,4 detik, 1080x1920, 30 fps.

## Hasil

- `hasil/villa-hamulangga-b9-nataru.mp4`: video final dengan suara (-14 LUFS).
- `hasil/cover-villa-hamulangga-b9-nataru.png`: cover 1080x1920.
- `hasil/gambar/villa-hamulangga-b9-nataru-tanpa-suara.mp4`: gambar saja, dipakai oleh `--audio-saja`.

## Alur video

| Detik | Isi |
|---|---|
| 0-2,9 | Layar kunci, hook "POV: teman kamu akhirnya serius mengajak liburan!", dua notifikasi grup |
| 2,9-10,2 | Chat grup Trip Nataru. Kamu membalas "serius nih?!", Fajar mengirim foto villa |
| 10,2-10,9 | Foto diketuk, membesar memenuhi layar dan berubah menjadi footage |
| 10,9-24,4 | Footage villa dengan VO 1-2, subtitle, dan label fasilitas |
| 24,4-27,4 | Pilar B9 dengan kartu nama villa (VO 3) |
| 27,4-32,4 | Pemandangan dan deretan villa (VO 4) |
| 32,4-39,4 | CTA, WhatsApp 0887-9986-666, logo Nusa Property (VO 5) |

## Mengubah isi

Semua teks, waktu, potongan footage, VO, dan efek suara ada di `konten.js`.
Pratinjau: buka `index.html` di Chrome. Footage tampil di belakang animasi dan ikut digeser.

## Menjalankan ulang

```bash
node src/siapkan-vo.mjs        # potong VO lengkap.mp3 menjadi aset/vo/siap/01-05.wav
node src/rakit-footage.mjs     # potong dan warnai footage, susun aset/footage/jalur-footage.mp4
node src/buat-musik.mjs        # buat backsound orisinal aset/musik/backsound-liburan-nataru.wav
node src/render.mjs            # render video final ke hasil/
```

- Hanya teks atau animasi yang berubah: cukup `node src/render.mjs`.
- Potongan footage berubah: jalankan `rakit-footage.mjs` dulu, lalu `render.mjs`.
- Hanya musik, VO, atau efek suara yang berubah: `node src/render.mjs --audio-saja` (sekitar 10 detik).
- Cek sebagian: `node src/render.mjs --dari 24 --sampai 30` (hasil di `preview/`).

## Catatan

- `siapkan-vo.mjs` hanya berlaku untuk file `VO lengkap.mp3` yang sekarang. Kalau VO diganti, titik potong dan waktu subtitle di `konten.js` harus dicari ulang.
- Ejaan khusus VO (vila, kualiti taim, Be Sembilan) hanya ada di naskah VO. Teks di layar tetap memakai villa, quality time, dan B9.
- Waktu bagian musik ditulis di `src/buat-musik.mjs`. Kalau potongan footage digeser, sesuaikan juga di sana.
- Footage asli ada di `aset-bersama/footage-villa/hamulangga-b9/` dan tidak diubah.
- Emoji, ikon, dan musik dibuat sendiri, tanpa aset dari luar. Tampilan chat tidak meniru aplikasi tertentu.
