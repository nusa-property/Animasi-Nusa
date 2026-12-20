// Menghitung jadwal VO dan efek suara dari konten.js. Dipakai oleh render.mjs.
globalThis.hitungJadwal = () => {
  const K = globalThis.KONTEN; const T = K.waktu; const efek = [];
  const e = (nama, mulai, volume) => efek.push({ berkas: `aset/efek-suara/${nama}.wav`, mulai: Math.max(0, mulai), volume });
  const o = T.opening; e('pintu-buka', 0, 0.45); e('lompat', 1.8, 0.3); e('desir-masuk', o.uang + 0.1, 0.35); e('kilau', o.uang + 0.25, 0.2);
  e('record-scratch', o.tagihan - 0.1, 0.55); e('notifikasi-lembut', o.tagihan + 0.05, 0.6); e('hp-getar', o.tagihan + 0.1, 0.45); e('kain-jatuh', o.cucian, 0.85); e('hantam', o.dompet, 0.7); e('angin-dompet', o.dompet + 0.5, 0.22);
  const d = T.dompet; e('muncul', d.mulai + 0.35, 0.3); e('kocok-dompet', d.kocok, 0.6); e('uang-terbang', d.terbang, 0.6); e('hantam', d.zoom, 0.75); e('angin-dompet', d.zoom + 0.1, 0.45); e('kartu-masuk', d.teks, 0.4);
  const c = T.cucian; e('desir-masuk', c.lempar - 0.1, 0.3); e('kain-jatuh', c.lempar + 0.46, 0.55); e('gemuruh', c.gunung - 0.2, 0.8); e('kartu-masuk', c.teks, 0.4); e('muncul', c.gunung + 0.55, 0.35);
  const m = T.mi; e('lemari-buka', m.buka, 0.55); e('kilau', m.buka + 0.4, 0.45); e('hantam', m.epik, 0.4); e('kilau', m.epik + 0.15, 0.4); e('kartu-masuk', m.teks, 0.4);
  const s = T.tidur; e('jangkrik', s.mulai + 0.1, 0.3); e('jam-berputar', s.putar, 0.6); e('ting', s.berhenti, 0.45); e('kartu-masuk', s.teks, 0.4);
  const p = T.telepon; e('dering-hp', p.dering, 0.6); e('hp-getar', p.dering + 0.05, 0.4); e('lompat', p.angkat, 0.45); e('muncul', p.voIbu - 0.12, 0.3); e('muncul', p.voJawab - 0.05, 0.25); e('desir-masuk', p.lihatMi, 0.35); e('ting', p.zoomMi + 0.3, 0.45);
  const z = T.penutup; z.teks && [0, 0.11, 0.22].forEach((x) => e('muncul', z.teks + x, 0.25)); e('transisi', z.logo, 0.4); e('denting-akhir', z.logo + 0.35, 0.35);
  [d, c, m, s, p, z].forEach((x) => e('transisi', x.mulai - 0.3, 0.4));
  const v = (klip, mulai, volume = 1) => ({ berkas: `aset/vo/siap/${klip}.wav`, mulai, volume });
  return { durasi: T.durasi, efek, vo: [v('01', o.vo), v('02', d.vo), v('03', c.vo), v('04', m.vo), v('05', s.vo), v('ibu-telepon', p.voIbu), v('06', p.voJawab), v('07', z.vo)] };
};
