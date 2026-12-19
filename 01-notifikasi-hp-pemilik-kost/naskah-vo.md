# Naskah VO: Notifikasi HP Pemilik Kost

Untuk ElevenLabs, model **Eleven v4**. Total 9 file suara.

## Cara pakai

1. Pakai satu suara yang sama untuk semua file, sebaiknya suara dengan referensi Bahasa Indonesia.
2. Salin isi satu kotak, termasuk tag `[...]`, lalu buat suaranya. Tag mengatur nada dan seharusnya tidak ikut dibacakan.
3. Pakai nilai Stability dan Similarity yang sama untuk semua file.
4. Cek durasinya, lalu unduh dengan nama yang tertulis di atas kotak.
5. Simpan semua file di folder `aset/vo/` di dalam folder animasi ini.

Ejaan "hape", "kos", dan "vila" hanya untuk pelafalan. Teks di layar tetap "HP", "kost", dan "villa".

## Babak 1: Hook

**File `01`** (maksimal 4 detik)

```text
[warm, conversational tone] Ini isi hape pemilik kos setiap hari.
```

## Babak 2: Masalah

**File `02`** (maksimal 9,5 detik)

```text
[measured, slightly weary voice] Dari pagi sampai hampir tengah malam, pesannya terus masuk. Yang tanya kamar, yang telat bayar, sampai yang lapor keran bocor.
```

**File `03`** (maksimal 2,3 detik)

```text
[low, thoughtful voice] Itu baru SATU properti.
```

## Babak 3: Biaya tersembunyi

**File `04`** (maksimal 2,8 detik)

```text
[low, steady voice] Kamar kosong bukan cuma sepi.
```

**File `05`** (maksimal 8 detik). Pilih salah satu versi.

Versi A, disarankan:

```text
[measured, steady voice] Tiga kamar... dikali harga sewa... dikali lama kosong. Itulah pemasukan yang hilang.
```

Versi B, sesuai rumus di brief awal:

```text
[measured, steady voice] Tiga kamar... dikali harga sewa... dikali dua belas bulan. Itulah pemasukan yang hilang.
```

## Babak 4: Solusi

**File `06`** (maksimal 2,6 detik)

```text
[warm, confident voice] Biar Nusa Property yang urus.
```

**File `07-12`** (satu file untuk enam layanan, maksimal 2,5 detik per kalimat, tidak termasuk jeda)

Dibuat sekaligus supaya nada keenam kalimatnya sama. Jeda di antara kalimat dipakai untuk memotong file ini menjadi enam klip.

```text
[warm, clear voice] Kamar Anda dipasarkan.

[brief pause] Penghuni dicek sebelum masuk.

[brief pause] Tagihan diurus dan dicatat.

[brief pause] Kerusakan ditangani.

[brief pause] Laporan bulanannya rapi.

[brief pause] Bagi hasilnya transparan.
```

## Babak 5: Resolusi

**File `13`** (maksimal 3,5 detik)

```text
[warm, calm voice] Anda cukup terima laporannya.
```

## Babak 6: CTA

**File `14`** (maksimal 5,2 detik)

```text
[warm, inviting voice] Kos atau vila, kami bantu kelola. Hubungi Nusa Property.
```

Nomor WhatsApp tidak dibacakan karena tidak muat dalam 6 detik. Nomornya tetap tampil di layar.

## Kalau hasilnya kurang pas

| Masalah | Solusi |
|---|---|
| Tag ikut dibacakan atau muncul suara aneh | Buat ulang. Kalau masih terjadi, hapus tagnya. |
| "Property" terdengar aneh | Ganti menjadi `Properti` di file `06` dan `14`. |
| "hape" terdengar aneh | Ganti menjadi `ha-pe`. |
| "SATU" terlalu ditekan atau dieja per huruf | Ganti menjadi `satu`. |
| Terlalu lambat | Hapus tag, atau ganti `...` menjadi koma. v4 tidak punya pengaturan Speed. |
| Nada antarfile terlalu berbeda | Naikkan Stability, lalu buat ulang semua file dengan nilai yang sama. |
| Jeda antarkalimat di file `07-12` kurang jelas | Buat ulang. Kalau masih kurang jelas, buat enam file terpisah bernama `07` sampai `12`, tanpa `[brief pause]` dan dengan `[warm, clear voice]` di awal setiap kalimat. |
