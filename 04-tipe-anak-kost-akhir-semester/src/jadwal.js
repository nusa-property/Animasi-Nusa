// Menghitung waktu adegan, VO, dan efek suara dari konten.js.
// Dipakai bersama oleh animasi.js dan render.mjs supaya gambar dan suara selalu selaras.
globalThis.hitungJadwal = (namaVersi) => {
  const K = globalThis.KONTEN;
  const v = K.versi[namaVersi];
  if (!v) throw new Error(`Versi "${namaVersi}" tidak ada di konten.js`);
  const P = v.penutup;

  const kamar = v.kamar.map((k, i) => {
    const mulai = k.vo - 0.1; // pintu mulai terbuka saat VO menyebut nomor kamar
    const kunci = ['ciri', 'ciri2'];
    return {
      indeks: i,
      mulai,
      vo: k.vo,
      masukRuang: mulai + 1.0, // cahaya kamar menutup layar, lalu ruang kamar tampil
      nama: k.vo + k.isyarat.nama,
      // Waktu tampil setiap teks bawah.
      ciri: K.kamar[i].ciri.map((_, j) => k.vo + k.isyarat[kunci[j]]),
      // Kapan stabilo disapukan: saat frasa itu diucapkan VO.
      sorot: K.kamar[i].ciri.map((_, j) => k.vo + (k.isyarat.sorot?.[j] ?? k.isyarat[kunci[j]] + 0.9)),
      voSelesai: k.vo + k.isyarat.selesai,
    };
  });
  kamar.forEach((k, i) => { k.akhir = i + 1 < kamar.length ? kamar[i + 1].mulai : P.mulai; });
  // Status bar terisi setelah teks bawah terakhir muncul.
  kamar.forEach((k) => { k.statusIsi = k.ciri[k.ciri.length - 1] + 0.9; });
  // Kamar 02: judul selesai berganti huruf tepat setelah VO mengucapkan "font".
  if (kamar[1]) kamar[1].ting = kamar[1].sorot[1] + 0.95;

  const penutup = {
    mulai: P.mulai,
    tanya: P.vo9 + P.isyarat9.tanya - 0.1,
    ajakan: P.vo9 + P.isyarat9.ajakan - 0.1,
    sorot: P.vo9 + (P.isyarat9.sorot ?? P.isyarat9.ajakan + 2),
    gelap: P.vo10 - 0.35,
    salam: P.vo10,
    logo: P.vo10 + 0.9,
  };

  // ───────── EFEK SUARA ─────────
  const efek = [];
  const tambah = (nama, mulai, volume) => efek.push({ berkas: `aset/efek-suara/${nama}.wav`, mulai, volume });
  tambah('dengung-lampu', 0, 0.55);
  [0.25, 0.4, 0.9, 2.6, 5.2].forEach((w) => tambah('lampu-kedip', w, 0.35));
  tambah('jreng', v.hook.vo1 + 0.05, 0.55);
  tambah('langkah-kaki', v.hook.vo2 + 0.2, 0.5);
  tambah('muncul', v.hook.vo2 + 1.45, 0.25);
  kamar.forEach((k, i) => {
    tambah('pintu-buka', k.mulai + 0.05, 0.55);
    tambah('desir-masuk', k.mulai + 0.5, 0.45);
    tambah('kartu-masuk', k.nama - 0.1, 0.4);
    k.ciri.forEach((w) => tambah('muncul', w - 0.1, 0.22));
    K.kamar[i].status.forEach((_, j) => tambah('bar-isi', k.statusIsi + j * 0.35, 0.22));
    if (i > 0) tambah('transisi', k.mulai - 0.2, 0.35);
  });
  const [k1, k2, k3, k4, k5, k6] = kamar;
  if (k1) tambah('detak-cepat', k1.masukRuang, 0.5);
  if (k2) {
    // HP bergetar saat penghuni sedang mencoba fokus.
    tambah('hp-getar', k2.masukRuang + 0.35, 0.5);
    tambah('hp-getar', k2.masukRuang + 1.7, 0.4);
    tambah('ketik', k2.ciri[1] + 0.3, 0.45);
    tambah('ting', k2.ting, 0.5);
  }
  if (k3) {
    tambah('notifikasi-lembut', k3.ciri[0] - 0.55, 0.5);
    tambah('jangkrik', k3.ciri[0] + 0.2, 0.55);
    tambah('ketik', k3.ciri[1] + 0.5, 0.4);
  }
  if (k4) [0, 1, 2, 3, 4, 5].forEach((j) => tambah('spidol', k4.masukRuang + 0.5 + j * 0.62, 0.45));
  if (k5) {
    tambah('angin-dompet', k5.sorot[0] + 0.1, 0.6);
    tambah('kriuk', k5.sorot[1] + 0.75, 0.6);
  }
  if (k6) {
    tambah('record-scratch', v.glitch, 0.7);
    tambah('glitch', v.glitch + 0.05, 0.45);
  }
  tambah('desir-mundur', penutup.mulai, 0.45);
  tambah('muncul', penutup.tanya, 0.3);
  tambah('muncul', penutup.ajakan, 0.25);
  tambah('lampu-mati', penutup.gelap + 0.05, 0.4);
  tambah('denting-akhir', penutup.logo - 0.05, 0.4);

  const vo = [
    { berkas: 'aset/vo/siap/01.wav', mulai: v.hook.vo1, volume: 1 },
    { berkas: 'aset/vo/siap/02.wav', mulai: v.hook.vo2, volume: 1 },
    ...kamar.map((k, i) => ({ berkas: `aset/vo/siap/${String(i + 3).padStart(2, '0')}.wav`, mulai: k.vo, volume: 1 })),
    { berkas: 'aset/vo/siap/09.wav', mulai: P.vo9, volume: 1 },
    { berkas: 'aset/vo/siap/10.wav', mulai: P.vo10, volume: 1 },
  ];
  return { nama: namaVersi, durasi: v.durasi, hook: v.hook, kamar, glitch: v.glitch, penutup, efek, vo };
};
