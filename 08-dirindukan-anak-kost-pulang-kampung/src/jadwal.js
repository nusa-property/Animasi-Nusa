// Menghitung jadwal VO dan efek suara dari konten.js. Dipakai oleh render.mjs.
globalThis.hitungJadwal = () => {
  const K = globalThis.KONTEN; const T = K.waktu; const efek = [];
  const e = (nama, mulai, volume) => efek.push({ berkas: `aset/efek-suara/${nama}.wav`, mulai: Math.max(0, mulai), volume });
  const k = T.koper; [0.4, 1.12, 1.84].forEach((x) => e('lompat', x, 0.25)); [0.75, 1.47, 2.19].forEach((x) => e('kain-jatuh', x, 0.4)); e('resleting', k.rapat, 0.55); e('muncul', k.rapat + 0.35, 0.3); e('ting', k.kaos, 0.4); e('lompat', k.kaos + 0.02, 0.3);
  const w = T.tiba; e('pintu-buka', w.mulai + 0.1, 0.3); e('kartu-masuk', w.hud, 0.3); e('resleting', w.buka - 0.25, 0.4); e('gemuruh', w.buka - 0.1, 0.6); e('kain-jatuh', w.buka + 0.45, 0.6); e('kain-jatuh', w.buka + 1.1, 0.4); e('muncul', w.voIbu - 0.1, 0.25); e('muncul', w.voAnak - 0.05, 0.25);
  const m = T.makan; e('muncul', m.lauk, 0.3); e('kilau', m.lauk + 0.6, 0.3); e('kartu-masuk', m.teks, 0.35);
  const q = T.kulkas; e('kulkas-buka', q.buka, 0.6); e('kilau', q.buka + 0.1, 0.45); e('kartu-masuk', q.teks, 0.35);
  const c = T.cucian; e('jangkrik', c.mulai + 0.1, 0.12); e('kain-jatuh', c.lipatan, 0.4); e('kilau', c.lipatan + 0.1, 0.35); e('kartu-masuk', c.teks, 0.35); e('ting', c.bangun, 0.3);
  const h = T.hari3; e('bar-isi', h.meter, 0.3); [h.gula, h.antar, h.kasur].forEach((x) => e('muncul', x, 0.3)); e('lompat', h.gula + 0.35, 0.4); e('ting', h.gula + 0.85, 0.3); e('ting', h.antar + 0.5, 0.35); e('desir-masuk', h.kasur + 0.5, 0.35); e('hantam', h.kasur + 0.85, 0.55); e('kartu-masuk', h.teks, 0.35);
  const s = T.hari7; e('desir-masuk', s.mulai + 0.05, 0.3); s.tanya.forEach((x, i) => { e('muncul', x, 0.35); e('bar-isi', x + 0.05, 0.25); }); e('hp-getar', s.tanya[2] + 0.4, 0.25);
  const p = T.hp; e('hp-getar', p.mulai + 0.15, 0.35); [0, 0.55, 1.1].forEach((x) => e('notifikasi-lembut', p.pesan + x, 0.4)); e('kartu-masuk', p.teks, 0.35);
  const a = T.pamit; a.bekal.forEach((x) => { e('desir-masuk', x, 0.25); e('kain-jatuh', x + 0.45, 0.35); }); e('muncul', a.vo - 0.1, 0.25); e('kilau', a.peluk + 0.3, 0.25); e('muncul', a.voAnak - 0.05, 0.25);
  const t = T.kost; e('pintu-buka', t.mulai + 0.05, 0.3); e('lompat', t.rebah - 0.1, 0.3); e('kain-jatuh', t.rebah + 0.1, 0.5); e('kartu-masuk', t.vo + 0.1, 0.35); e('kartu-masuk', t.baris2, 0.35); e('bar-isi', t.meter, 0.35); e('ting', t.meter + 1.7, 0.35);
  const z = T.logo; e('desir-masuk', z.mulai, 0.4); e('denting-akhir', z.mulai + 0.35, 0.35);
  [T.tiba, T.makan, T.kulkas, T.cucian, T.hari3, T.hari7, T.hp, T.pamit, T.kost].forEach((x) => e('transisi', x.mulai - 0.3, 0.35));
  const v = (klip, mulai, volume = 1) => ({ berkas: `aset/vo/siap/${klip}.wav`, mulai, volume });
  const i = (kal) => `${kal}-${K.suaraIbu[kal]}`;
  return { durasi: T.durasi, efek, vo: [v('L1', k.vo), v(i('oleh'), w.voIbu), v('L2', w.voAnak), v('L3a', m.vo), v('L3b', q.vo), v('L3c', c.vo),
    v(i('gula'), h.gula), v(i('antar'), h.antar), v(i('kasur'), h.kasur), v('L4a', h.vo), v('L4b', h.voB), v('L5a', s.vo), v('L5b', p.vo), v(i('bawa'), a.vo), v('L6', a.voAnak), v('L7', t.vo)] };
};
