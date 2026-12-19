# Naskah VO: Edukasi Kelola Kost

Judul: **"Katanya, punya kost tinggal terima uang. Benarkah?"** Durasi rencana: 62 detik.

Untuk ElevenLabs, model **Eleven v4**. Semua kalimat dibuat dalam **satu kali generate**, lalu hasilnya dipotong menjadi 13 klip.

## Cara pakai

1. Salin seluruh isi kotak di bawah, termasuk semua tag `[...]`. Teks yang sama juga ada di `naskah-vo-sekali-generate.txt`.
2. Buat dengan satu suara, sebaiknya suara dengan referensi Bahasa Indonesia.
3. Dengarkan sampai selesai. Pastikan ke-13 bagian lengkap dan urut, tag tidak ikut dibacakan, dan jeda antarbagian terdengar jelas.
4. Unduh sebagai satu file dengan nama **`VO Lengkap`**, lalu simpan di `aset/vo/`. Pakai WAV kalau tersedia, atau MP3 dengan bitrate tertinggi. **Jangan dipotong atau diedit.**

`[long pause]` dipakai sebagai tanda pemisah. Durasi file boleh lebih dari 62 detik karena jedanya nanti dipotong.

Ejaan "kos" dan "vila" hanya untuk pelafalan. Teks di layar tetap "kost" dan "villa". Nomor WhatsApp hanya tampil di layar.

## Teks untuk disalin

```text
[curious, conversational tone] Katanya, punya kos tinggal terima uang... Benarkah?

[long pause]

[measured, slightly weary voice] Dari pagi sampai malam, pesan terus masuk.

[long pause]

[low, thoughtful voice] Ternyata, banyak yang harus diurus.

[long pause]

[low, steady voice] Kamar kosong bukan cuma sepi.

[long pause]

[measured, steady voice] Tiga kamar, dikali harga sewa, dikali lama kosong. Itulah pemasukan yang hilang.

[long pause]

[low, steady voice] Padahal, sebagian biaya tetap berjalan.

[long pause]

[warm, clear voice] Tiga kebiasaan ini bisa membantu.

[long pause]

Satu, beri informasi yang jelas dan balas dengan cepat.

[long pause]

Dua, catat pembayaran, jatuh tempo, dan keluhan.

[long pause]

Tiga, cek fasilitas secara rutin, jangan tunggu rusak.

[long pause]

[warm, calm voice] Punya kos atau sedang mencari kos, tiga hal ini patut dicek.

[long pause]

[warm, conversational tone] Butuh bantuan mengelolanya?

[long pause]

[warm, inviting voice] Kos atau vila, kami bantu kelola. Hubungi Nusa Property.
```

## Batas durasi setiap klip

Bagian ini hanya untuk pengecekan. Jangan disalin ke ElevenLabs. Batasnya tidak termasuk jeda antarklip.

| Klip | Bagian | Kalimat | Maks. (detik) |
|---|---|---|---|
| 01 | Hook | Katanya, punya kos tinggal terima uang... Benarkah? | 4,3 |
| 02 | Pesan masuk | Dari pagi sampai malam, pesan terus masuk. | 4 |
| 03 | Banyak diurus | Ternyata, banyak yang harus diurus. | 3,2 |
| 04 | Kamar kosong | Kamar kosong bukan cuma sepi. | 2,8 |
| 05 | Rumus | Tiga kamar, dikali harga sewa, dikali lama kosong. Itulah pemasukan yang hilang. | 7,2 |
| 06 | Biaya berjalan | Padahal, sebagian biaya tetap berjalan. | 3,5 |
| 07 | Pembuka kebiasaan | Tiga kebiasaan ini bisa membantu. | 3 |
| 08 | Kebiasaan 1 | Satu, beri informasi yang jelas dan balas dengan cepat. | 5 |
| 09 | Kebiasaan 2 | Dua, catat pembayaran, jatuh tempo, dan keluhan. | 5 |
| 10 | Kebiasaan 3 | Tiga, cek fasilitas secara rutin, jangan tunggu rusak. | 5 |
| 11 | Kesimpulan | Punya kos atau sedang mencari kos, tiga hal ini patut dicek. | 5,3 |
| 12 | Penghubung | Butuh bantuan mengelolanya? | 2,4 |
| 13 | CTA | Kos atau vila, kami bantu kelola. Hubungi Nusa Property. | 5 |

## Kalau hasilnya kurang pas

| Masalah | Solusi |
|---|---|
| Jeda antarbagian kurang jelas | Buat ulang. Kalau masih kurang jelas, ganti semua `[long pause]` menjadi `[pauses]`. |
| Tag ikut dibacakan atau muncul suara aneh | Buat ulang. Kalau masih terjadi, hapus tag nada yang bermasalah. Pertahankan `[long pause]`. |
| Ada kalimat yang terlewat, berubah, atau diulang | Buat ulang semuanya. |
| Hanya satu kalimat yang kurang bagus | Buat ulang kalimat itu saja dengan suara dan pengaturan yang sama. Beri nama sesuai nomor klip, misalnya `05 Rumus`, lalu simpan di `aset/vo/`. File `VO Lengkap` tetap dipakai untuk klip lainnya. |
| "Property" terdengar aneh | Ganti menjadi `Properti` di bagian terakhir. |

Folder `aset/vo/cadangan/` berisi tiga klip dari versi promosi. Klip itu tidak dipakai kalau `VO Lengkap` sudah sesuai.
