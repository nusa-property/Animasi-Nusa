// Tujuh adegan. Setiap adegan adalah fungsi waktu: diberi detik t, menghasilkan gambar SVG.
globalThis.ADEGAN = (() => {
  const K = KONTEN; const T = K.waktu; const X = KARAKTER; const D = BENDA; const B = '#00184F';
  // ───────── ALAT BANTU GERAK ─────────
  const jepit = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const fase = (t, a, d) => jepit((t - a) / d);
  const campur = (a, b, p) => Array.isArray(a) ? a.map((x, i) => x + (b[i] - x) * p) : a + (b - a) * p;
  const mulus = (x) => { const t = jepit(x); return t * t * (3 - 2 * t); };
  const keluar = (x) => 1 - (1 - jepit(x)) ** 3;
  const masuk = (x) => jepit(x) ** 3;
  const pantul = (x) => { const t = jepit(x); return t >= 1 ? 1 : t <= 0 ? 0 : 1 - Math.exp(-6.5 * t) * Math.cos(t * 12); };
  const sin = Math.sin;
  // Getaran kamera yang mereda setelah benturan di detik a.
  const getar = (t, a, kuat = 16, lama = 0.5) => { const p = fase(t, a, lama); if (t < a || p >= 1) return [0, 0]; const k = kuat * (1 - p) ** 2; return [sin(t * 91) * k, sin(t * 77 + 1) * k]; };
  const jumlah = (...v) => v.reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
  const kamera = ([cx, cy, z], isi, [gx, gy] = [0, 0], putar = 0) => `<g transform="translate(${540 + gx} ${960 + gy}) rotate(${putar}) scale(${z}) translate(${-cx} ${-cy})">${isi}</g>`;
  const amp = (nama, mulai, t) => { const a = VO_MULUT[nama]; const i = (t - mulai - 0.03) * 30; if (i < 0 || i >= a.length) return 0; const j = Math.floor(i); return campur(a[j], a[j + 1] ?? 0, i - j); };
  const bicara = (e, a) => a < 0.06 ? e : { ...e, mulut: { w: campur(e.mulut.w, 27, 0.5) * (1 - 0.12 * a), h: Math.max(e.mulut.h * 0.35, 6 + a * 34), c: Math.max(2, e.mulut.c), gigi: 0.7 } };
  const kedip = (t, geser = 0) => { const p = (t + geser) % 2.9; return p < 0.13 ? Math.abs(p - 0.065) / 0.065 : 1; };
  const berkedip = (e, t, g) => ({ ...e, buka: Math.min(e.buka, Math.max(0.04, e.buka * kedip(t, g))) });
  const bayangan = (x, y, l, o = 0.28) => `<ellipse cx="${x}" cy="${y}" rx="${l}" ry="${l * 0.13}" fill="#A9763F" opacity="${o}"/>`;
  const taruh = (x, y, isi, { s = 1, a = 0, sx, sy, o = 1 } = {}) => o <= 0 || s <= 0 ? '' : `<g transform="translate(${x} ${y}) rotate(${a}) scale(${sx ?? s} ${sy ?? s})" opacity="${o}">${isi}</g>`;
  const teks = (baris, y, t, mulai, opsi = {}) => t < mulai ? '' : TEKS.besar(baris, y, { ...opsi, muncul: (i) => pantul(fase(t, mulai + i * 0.11, 0.55)) });
  const label = (teksnya, t, mulai, selesai = 1e9) => { if (t < mulai) return ''; const p = keluar(fase(t, mulai, 0.35)) * (1 - masuk(fase(t, selesai, 0.18))); return p <= 0.01 ? '' : `<g transform="translate(0 ${(1 - p) * -200})">${TEKS.label(teksnya)}</g>`; };
  const ledakan = (x, y, p, n, r, warna) => p <= 0 || p >= 1 ? '' : Array.from({ length: n }, (_, i) => `<path d="M0 ${-(r * (0.5 + 0.7 * keluar(p)))}V${-(r * (0.5 + 0.7 * keluar(p)) + r * 0.34 * (1 - p))}" transform="translate(${x} ${y}) rotate(${i * 360 / n + 8})" stroke="${warna}" stroke-width="${13 * (1 - p) + 2}" stroke-linecap="round"/>`).join('');

  // ───────── 1. OPENING ─────────
  function opening(t) {
    const W = T.opening; const jalan = mulus(fase(t, 0.15, 1.05));
    const s = campur(0.8, 1.16, jalan); const x = campur(300, 655, jalan); const kakiY = campur(1352, 1608, jalan);
    const langkah = jalan > 0 && jalan < 1 ? sin(t * 15) : 0;
    const bebas = t > 1.75 && t < 2.6 ? sin(Math.PI * fase(t, 1.85, 0.6)) : 0;
    const uang = fase(t, W.uang, 0.4); const santai = mulus(fase(t, W.santai, 0.3)); const kaget = fase(t, W.tagihan, 0.12);
    const panik = mulus(fase(t, W.dompet, 0.16));
    let e = X.lebur(X.EKSPRESI.bahagia, X.EKSPRESI.sumringah, 0); let ki = [-118, 200]; let ka = [118, 200]; let bk = 'santai'; let bkKiri; let miring = sin(t * 5) * 2; let mk = sin(t * 5 + 1) * 3; let belakang = false; let pegang = '';
    if (t < 1.3) { ka = campur([150, -70], [130, 120], mulus(fase(t, 0.7, 0.5))); bk = 'buka'; ki = [-120, 180 + langkah * 30]; bkKiri = 'santai'; }
    else if (t < W.uang) { const p = pantul(fase(t, 1.8, 0.5)); ki = campur([-120, 190], [-165, -90], p); ka = campur([120, 190], [165, -90], p); bk = p > 0.3 ? 'buka' : 'santai'; if (bebas > 0.1) e = X.EKSPRESI.sumringah; }
    else if (t < W.santai) { const p = pantul(uang); ki = campur([-165, -90], [-118, 190], Math.min(1, p)); bkKiri = 'santai'; ka = campur([165, -90], [140, t < W.uang + 0.5 ? 20 : -100], p); bk = 'buka'; e = { ...X.EKSPRESI.bahagia, lihat: [0.5, -0.6] }; }
    else if (t < W.tagihan) { belakang = santai > 0.5; ki = campur([-118, 190], [-62, -120], santai); ka = campur([140, -100], [62, -120], santai); e = X.EKSPRESI.sumringah; miring = sin(t * 4) * 3; }
    else {
      const arah = t < W.cucian ? [1, -0.1] : t < W.dompet ? [-1, 0.6] : [0, 0];
      const a = { ...X.ekspresi('cemas', { besar: 1.22, pupil: 0.7, lihat: arah }), pucat: 0.3 };
      e = X.lebur(a, X.EKSPRESI.panik, panik); ki = campur([-176, -36 + 10 * sin(t * 30)], [-92, -52], pantul(fase(t, W.dompet, 0.45))); ka = campur([176, -36 - 10 * sin(t * 30)], [92, -52], pantul(fase(t, W.dompet, 0.45))); bk = 'buka';
      miring = t < W.cucian ? campur(0, -5, pantul(kaget)) : t < W.dompet ? campur(-5, 3, pantul(fase(t, W.cucian, 0.4))) : sin(t * 34) * 1.3;
      mk = miring * 0.8;
    }
    const loncat = bebas * 26 + (t > W.tagihan ? 30 * sin(Math.PI * fase(t, W.tagihan, 0.24)) + 30 * sin(Math.PI * fase(t, W.dompet, 0.26)) : 0) + Math.abs(langkah) * 22;
    const y = kakiY - 580 * s - loncat;
    const gepeng = 1 - 0.05 * (bebas ? sin(Math.PI * fase(t, 1.72, 0.16)) : 0) + 0.012 * sin(t * 6);
    const uangnya = t < W.uang + 0.3 || t > W.uang + 2.75 ? '' : Array.from({ length: 9 }, (_, i) => {
      const q = t - W.uang - 0.3 - i * 0.045; if (q < 0) return ''; const vx = (i - 4) * 190 + (i % 2) * 50; const py = 860 - (760 + (i % 3) * 150) * q + 720 * q * q;
      return taruh(845 + vx * q * 1.1 - 60 * q + sin(q * 6 + i) * 22, py, D.uang(), { a: sin(q * 5 + i * 2) * 50, sx: 0.8, sy: 0.8 * Math.max(0.25, Math.abs(sin(q * 5 + i))) });
    }).join('');
    const pc = fase(t, W.cucian, 0.45); const jatuh = masuk(fase(t, W.cucian - 0.22, 0.24));
    const cuci = t < W.cucian - 0.22 ? '' : taruh(345, campur(-300, 1560, jatuh), D.gunung(440, 500), { sx: jatuh < 1 ? 0.9 : 1 + 0.16 * Math.exp(-5 * pc) * Math.cos(pc * 16), sy: jatuh < 1 ? 1.12 : 1 - 0.22 * Math.exp(-5 * pc) * Math.cos(pc * 16) });
    const pn = pantul(fase(t, W.tagihan, 0.45)); const notif = t < W.tagihan ? '' : taruh(campur(1500, 985, Math.min(pn, 1.08)), 985, D.notifikasi(K.notifikasi.judul, K.notifikasi.isi), { s: 0.86, a: 5 + sin(t * 40) * 4 * (1 - fase(t, W.tagihan, 0.5)) });
    const jd = fase(t, W.dompet - 0.2, 0.22); const qd = fase(t, W.dompet, 0.5); const k = t - W.dompet;
    const dompet = t < W.dompet - 0.2 ? '' : taruh(1010, campur(300, 1230, masuk(jd)), D.dompet(), { s: 1.2, a: 12 + (1 - qd) * sin(qd * 18) * 16 })
      + (k > 0.15 ? taruh(1010 + sin(k * 3.2) * 58, 1122 - k * 10 + sin(k * 9) * 8, D.ngengat(sin(t * 30)), { s: 0.95 * pantul(fase(t, W.dompet + 0.15, 0.4)), a: sin(k * 5) * 16 }) : '');
    const z = [campur(560, 690, jalan), 900, campur(1.12, 1.05, jalan)];
    return kamera(z, RUANG.gambar({ pintu: campur(0.55, 0.9, keluar(fase(t, 0, 0.35))) })
      + bayangan(x, kakiY + 8, 150 * s * (1 - loncat / 260)) + cuci + uangnya
      + X.berdiri({ x, y, skala: s, gepeng, ekspresi: berkedip(e, t, 0.9), miring, miringKepala: mk, ekor: t > W.dompet ? -24 + sin(t * 30) * 5 : sin(t * 6 - 1) * 12 - (loncat > 10 ? 18 : 0), lenganBelakang: belakang, kaki: langkah ? [[-46, 580 - Math.max(0, langkah) * 60], [46, 580 - Math.max(0, -langkah) * 60]] : undefined, kiri: { tangan: ki, bentuk: bkKiri || bk, putar: t > W.dompet ? 6 : undefined }, kanan: { tangan: ka, bentuk: bk, putar: t > W.dompet ? -6 : undefined } })
      + ledakan(655, 800, fase(t, W.dompet, 0.4), 14, 330, '#FFFFFF') + notif + dompet,
    jumlah(getar(t, W.tagihan, 12), getar(t, W.cucian, 26), getar(t, W.dompet, 22, 0.7)))
      + teks(K.judul, 236, t, W.judul, { skala: 1 + 0.035 * sin(Math.PI * fase(t, W.dompet, 0.3)) });
  }

  // ───────── 2. TANGGAL TUA ─────────
  function tanggalTua(t) {
    const W = T.dompet; const x = 1700; const y = 900; const s = 1.3;
    const a = amp('02', W.vo, t); const buka = pantul(fase(t, W.mulai + 0.35, 0.4));
    const kocok = t > W.kocok && t < W.terbang + 0.1 ? 1 : 0; const gk = kocok * sin(t * 46) * 26; const gy = kocok * Math.abs(sin(t * 46)) * -24;
    const tb = fase(t, W.terbang, 0.75); const sadar = mulus(fase(t, W.terbang + 0.05, 0.2)); const panik = mulus(fase(t, W.zoom, 0.12));
    let e = X.ekspresi('damai', { alis: [8, 0], lihat: [0, t < W.vo + 0.9 ? 0.9 : 0.1], buka: 1 }); e = bicara(e, a);
    if (kocok) e = X.ekspresi('cemas', { lihat: [0, 1] });
    if (t >= W.terbang) e = X.lebur(X.ekspresi('cemas', { besar: 1.2, pupil: 0.8, lihat: [campur(0, 1, tb), campur(0.6, -1, tb)] }), { ...X.EKSPRESI.panik, lihat: [0, 0.8], mulut: { w: 46, h: 40, c: -10, gigi: 1 } }, panik);
    const isi = t < W.terbang ? taruh(0, -44 - kocok * Math.abs(sin(t * 23)) * 16, D.uang(), { a: -5 }) : '';
    const punch = t < W.zoom ? 0 : t < W.zoom + 0.42 ? pantul(fase(t, W.zoom, 0.3)) : 1 - mulus(fase(t, W.zoom + 0.42, 0.22));
    const dekat = mulus(fase(t, W.zoom + 0.42, 0.22));
    const dasar = [1700, 945, campur(1.35, 1.42, fase(t, W.mulai, 3.5))];
    const z = campur(campur(dasar, [1700, 985, 1.62], dekat), [1700, 915, 2.25], punch);
    const kx = x + gk; const ky = y + 176 + gy; const k = t - W.zoom;
    const dom = buka < 0.25 ? taruh(0, 0, D.dompetTutup(), { s: 1.16 }) : taruh(0, 0, D.dompet(isi), { sx: 1.16 * Math.min(1.1, buka), sy: 1.16 });
    return kamera(z, RUANG.gambar({ jam: [10, 8 + t % 60 / 6] })
      + bayangan(x, 1664, 190) + X.berdiri({ x, y: y + sin(t * 4) * 3, skala: s, ekspresi: berkedip(e, t, 1.6), miringKepala: kocok ? sin(t * 23) * 5 : campur(4, 0, panik) + sin(t * 2.4) * 2, ekor: sin(t * 3) * 6 + kocok * sin(t * 40) * 12, kiri: { tangan: [-74 + gk / s, 150 + gy / s], bentuk: 'genggam', putar: 20 }, kanan: { tangan: [74 + gk / s, 150 + gy / s], bentuk: 'genggam', putar: -20 } })
      + `<g transform="translate(${kx} ${ky}) rotate(${kocok * sin(t * 46) * 7})">${dom}<g transform="translate(0 14)"><ellipse cx="-104" cy="22" rx="15" ry="28" fill="${X.W.kulit}"/><ellipse cx="104" cy="22" rx="15" ry="28" fill="${X.W.kulit}"/></g></g>`
      + (k > 0.12 ? taruh(1700 + sin(k * 3) * 46, 1010 - k * 40, D.ngengat(sin(t * 30)), { s: 0.62, a: sin(k * 5) * 18 }) : '')
      + (tb > 0 && tb < 1 ? taruh(campur(1700, 2260, tb ** 0.6), 1020 - keluar(tb) * 480 + sin(tb * 14) * 26, D.uangTerbang(sin(t * 32)), { s: 1.12, a: -14 + sin(tb * 14) * 8 }) : ''),
    getar(t, W.zoom, 20))
      + label(K.dompet.label, t, W.mulai + 0.25, W.zoom - 0.18) + teks(K.dompet.teks, 1300, t, W.teks);
  }

  // ───────── 3. CUCIAN ─────────
  function cucian(t) {
    const W = T.cucian; const a = amp('03', W.vo, t); const g = fase(t, W.gunung, 0.95); const naik = g <= 0 ? 0 : pantul(g);
    const lempar = fase(t, W.lempar, 0.5); const kaget = mulus(fase(t, W.gunung + 0.08, 0.16)); const s = 1.14; const x = campur(690, 640, pantul(fase(t, W.gunung, 0.5)));
    let e = bicara(X.ekspresi('cuek', { lihat: [t < W.lempar ? 0.7 : 0.9, 0.35] }), a);
    e = X.lebur(berkedip(e, t, 0.4), X.ekspresi('panik', { lihat: [0.8, campur(0.3, -0.9, naik)], mulut: { w: 34, h: 60, c: -8, gigi: 1 } }), kaget);
    const kain = D.KAIN.kaos(D.WARNA[5]); const ayun = sin(t * 3.4) * 7;
    const tg = t < W.lempar ? [236, 70 - 70 * masuk(fase(t, W.lempar - 0.25, 0.25))] : campur([236, 0], [150, 190], keluar(fase(t, W.lempar, 0.25)));
    const di = [x + tg[0] * s, 900 + tg[1] * s + 84];
    const baju = lempar >= 1 ? '' : lempar <= 0 ? taruh(...di, kain, { s: 1.02, a: ayun }) : taruh(campur(di[0], 1010, lempar), campur(di[1], 1480, lempar) - sin(Math.PI * lempar) * 210, kain, { a: lempar * 300 });
    const ki = campur([-70, 238], [-92, -52], pantul(fase(t, W.gunung + 0.05, 0.4))); const ka = kaget > 0 ? campur([150, 190], [92, -52], pantul(fase(t, W.gunung + 0.05, 0.4))) : tg;
    const gempa = t > W.gunung - 0.35 ? (1 - fase(t, W.gunung + 0.2, 0.9)) * 13 * fase(t, W.gunung - 0.35, 0.3) : 0;
    const kecil = taruh(1010, 1560, D.gunung(270, 150), { sx: 1 + 0.1 * sin(Math.PI * fase(t, W.lempar + 0.46, 0.25)), sy: 1 - 0.2 * sin(Math.PI * fase(t, W.lempar + 0.46, 0.25)), a: gempa * sin(t * 50) * 0.2 });
    const besar = g <= 0 ? '' : taruh(1030, 1580, D.gunung(640, 900), { sx: campur(0.45, 1, naik), sy: campur(0.14, 1, naik) })
      + (naik > 0.8 ? taruh(1030, 1580 - 890 * naik, D.bendera(sin(t * 9)), { s: pantul(fase(t, W.gunung + 0.5, 0.45)) * 1.15 }) : '');
    const z = campur(campur([850, 985, 1.28], [850, 985, 1.36], fase(t, W.mulai, 3)), [850, 930, 1.06], mulus(fase(t, W.gunung, 0.4)));
    const awan = naik > 0.85 ? [[-150, 455, 0.9], [215, 400, 0.8]].map(([dx, dy, u], i) => taruh(1030 + dx + sin(t * 1.4 + i) * 16, 1580 - dy * 1.45, '<g fill="#fff"><ellipse rx="78" ry="26"/><circle cx="-22" cy="-22" r="32"/><circle cx="22" cy="-16" r="26"/></g>', { s: u * pantul(fase(t, W.gunung + 0.65 + i * 0.1, 0.4)) })).join('') : '';
    return kamera(z, RUANG.gambar({ jam: [4, 20] }) + bayangan(x, 900 + 580 * s + 8, 170) + (g <= 0 ? kecil : '')
      + besar + X.berdiri({ x, y: 900 - 46 * sin(Math.PI * fase(t, W.gunung, 0.28)), skala: s, ekspresi: e, miring: campur(sin(t * 3) * 1.2, -4 + sin(t * 32) * 1, kaget), miringKepala: campur(5 + sin(t * 2.5) * 2, -8, kaget), ekor: campur(sin(t * 3) * 7, -26, kaget), kiri: { tangan: ki, bentuk: kaget > 0.3 ? 'buka' : 'genggam', putar: kaget > 0.3 ? 6 : undefined }, kanan: { tangan: ka, tekuk: t < W.lempar ? 1 : undefined, bentuk: kaget > 0.3 ? 'buka' : 'genggam', putar: kaget > 0.3 ? -6 : t < W.lempar ? 150 : undefined } })
      + baju + awan, jumlah(getar(t, W.gunung + 0.3, 24, 0.7), [sin(t * 88) * gempa, sin(t * 71) * gempa]))
      + label(K.cucian.label, t, W.mulai + 0.25) + teks(K.cucian.teks, 1330, t, W.teks);
  }

  // ───────── 4. MI INSTAN ─────────
  const sinarMutar = (cx, cy, t, n, w1, o = 1) => `<g transform="translate(${cx} ${cy}) rotate(${t * 14})" opacity="${o}">${Array.from({ length: n }, (_, i) => `<path d="M0 0L-170 -1900H170Z" fill="${w1}" transform="rotate(${i * 360 / n})"/>`).join('')}</g>`;
  const kilau = (x, y, u, w = '#fff') => `<path d="M0 -${u}Q${u * 0.14} -${u * 0.14} ${u} 0Q${u * 0.14} ${u * 0.14} 0 ${u}Q-${u * 0.14} ${u * 0.14} -${u} 0Q-${u * 0.14} -${u * 0.14} 0 -${u}Z" fill="${w}" transform="translate(${x} ${y})"/>`;
  function miInstan(t) {
    const W = T.mi; const a = amp('04', W.vo, t);
    if (t < W.epik) {
      const buka = pantul(fase(t, W.buka, 0.5)); const temu = fase(t, W.buka + 0.35, 0.3); const s = 1.12; const x = 2030;
      const e = X.lebur(X.ekspresi('cemas', { lihat: [1, 0.1], mulut: { w: 20, h: 0, c: -4, gigi: 0 } }), X.ekspresi('takjub', { lihat: [0.9, 0.1] }), mulus(temu));
      const raih = campur([104, 200], [172, 40], mulus(fase(t, W.mulai + 0.1, 0.28)));
      return kamera(campur([2240, 985, 1.2], [2330, 985, 1.5], mulus(fase(t, W.buka + 0.45, 0.8))), RUANG.gambar({ lemari: Math.min(1, buka * 0.96), jam: [7, 0] })
        + (temu > 0 ? `<clipPath id="isi-lemari"><rect x="2210" y="662" width="360" height="640"/></clipPath><g clip-path="url(#isi-lemari)"><circle cx="2390" cy="1010" r="${230 * pantul(temu)}" fill="#FFC93C" opacity="0.3"/><g transform="translate(2390 1010) scale(0.32) translate(-2390 -1010)">${sinarMutar(2390, 1010, t, 9, '#FFE08A', 0.6 * temu)}</g></g>` : '')
        + (buka > 0.15 ? taruh(2390, 1018 - 10 * sin(t * 6) * temu, D.bungkusMi(), { s: 0.92 }) + (temu > 0 ? kilau(2482, 930, 34 * Math.abs(sin(t * 7))) + kilau(2300, 1082, 24 * Math.abs(sin(t * 7 + 1.4))) : '') : '')
        + bayangan(x, 900 + 580 * s + 8, 160) + X.berdiri({ x, y: 900 - 34 * sin(Math.PI * fase(t, W.buka + 0.35, 0.25)), skala: s, ekspresi: e, miring: 3, miringKepala: 6, ekor: sin(t * 4) * 6, kanan: { tangan: raih, bentuk: 'buka', putar: 70 } }))
        + label(K.mi.label, t, W.mulai + 0.25);
    }
    // Adegan epik: latar gelap, sinar emas, bungkus mi diangkat seperti harta karun.
    const p = keluar(fase(t, W.epik, 0.6)); const q = t - W.epik; const angkat = pantul(fase(t, W.epik + 0.05, 0.9)); const s = 1.34; const y = 980;
    let e = X.ekspresi('takjub', { lihat: [0, -1] }); e = bicara(e, a); if (t > W.teks + 0.1) e = X.ekspresi('sumringah');
    const mx = 540;
    return `<rect width="1080" height="1920" fill="#0A1D5C"/><radialGradient id="epik"><stop offset="0" stop-color="#FFE9A6"/><stop offset="0.35" stop-color="#F5B52E" stop-opacity="0.75"/><stop offset="1" stop-color="#F5B52E" stop-opacity="0"/></radialGradient>`
      + '<radialGradient id="sinar" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1500"><stop offset="0" stop-color="#FFD35C"/><stop offset="0.35" stop-color="#F5B52E" stop-opacity="0.7"/><stop offset="0.62" stop-color="#4C7CF0" stop-opacity="0.45"/><stop offset="1" stop-color="#2E5FD8" stop-opacity="0.3"/></radialGradient>' + sinarMutar(540, 560, t, 12, 'url(#sinar)', 0.8 * p) + `<circle cx="540" cy="560" r="${620 * p + sin(t * 3) * 18}" fill="url(#epik)"/>`
      + kamera([540, 960, campur(1, 1.07, fase(t, W.epik, 4))],
        `<ellipse cx="540" cy="1850" rx="620" ry="250" fill="#142C78"/>` + X.berdiri({ x: 540, y, skala: s, ekspresi: e, miring: sin(q * 1.6) * 1.2, miringKepala: sin(q * 1.8) * 3, ekor: -10 + sin(q * 4) * 14, lenganBelakang: angkat > 0.5, kiri: { tangan: campur([-96, 150], [-104, -268], angkat), panjang: campur(112, 168, jepit(angkat)), bentuk: 'genggam', putar: 10 }, kanan: { tangan: campur([96, 150], [104, -268], angkat), panjang: campur(112, 168, jepit(angkat)), bentuk: 'genggam', putar: -10 } })
        + taruh(mx + sin(q * 1.6) * 8, y + campur(200, -376, angkat), D.bungkusMi() + [-1, 1].map((u) => `<ellipse cx="${u * 92}" cy="10" rx="13" ry="24" fill="${X.W.kulit}"/>`).join(''), { s: 1.46, a: sin(q * 1.6) * 1.5 })
        + Array.from({ length: 14 }, (_, i) => { const f = (q * 0.22 + i * 0.137) % 1; return kilau(90 + (i * 271) % 900, 1250 - f * 1050, (10 + (i % 4) * 7) * sin(Math.PI * f) * p, i % 3 ? '#FFE08A' : '#FFFFFF'); }).join(''))
      + (q < 0.3 ? `<rect width="1080" height="1920" fill="#fff" opacity="${1 - q / 0.3}"/>` : '')
      + label(K.mi.label, t, 0) + teks(K.mi.teks, 1330, t, W.teks);
  }

  // ───────── KASUR DILIHAT DARI ATAS ─────────
  function kasurAtas(malam) {
    const k = RUANG.kotak; const c = malam ? { l: '#3E4A7C', g: '#343F6C', s: '#A9BCEB', s2: '#8FA5DC', b: '#D3A43A', b2: '#B58A2A', kd: '#2F3A69', h: '#263059' } : { l: '#E3B98A', g: '#D2A473', s: '#FFFFFF', s2: '#E1EAF9', b: '#FFC93C', b2: '#E5A91F', kd: '#C98F5C', h: '#A8713F' };
    return { c, svg: `${k(-600, -600, 2300, 3300, c.l)}${[-380, -160, 60, 1020, 1240, 1460].map((x) => `<path d="M${x} -600V2700" stroke="${c.g}" stroke-width="7"/>`).join('')}
      ${k(96, 330, 900, 2300, '#000', 40, 'opacity="0.13"')}${k(86, 250, 908, 300, c.h, 34)}${k(86, 250, 908, 60, c.kd, 30)}${k(110, 520, 860, 2100, c.s, 44)}
      <path d="M150 900Q240 980 180 1100M900 820Q830 900 890 1010M870 1150Q800 1200 850 1290" stroke="${c.s2}" stroke-width="12" fill="none" stroke-linecap="round"/>
      <path d="M250 560Q540 520 830 560Q880 700 840 930Q540 975 240 930Q200 700 250 560Z" fill="${c.b}"/><path d="M290 620Q250 740 290 880M790 620Q830 740 790 880" stroke="${c.b2}" stroke-width="10" fill="none" stroke-linecap="round"/>` };
  }
  const jamDigital = (menit, aktif) => { const h = Math.floor(menit / 60) % 24; const m = Math.floor(menit % 60); const z = (n) => String(n).padStart(2, '0');
    return `<g><rect x="-206" y="-86" width="424" height="196" rx="40" fill="#000" opacity="0.2"/><rect x="-212" y="-98" width="424" height="196" rx="40" fill="#fff"/><rect x="-186" y="-74" width="372" height="148" rx="24" fill="#0A1433"/>
      <text text-anchor="middle" y="38" font-size="106" font-weight="800" fill="${aktif ? '#FF7A5C' : '#FFC93C'}" style="font-variant-numeric:tabular-nums">${z(h)}.${z(m)}</text><rect x="-150" y="96" width="46" height="20" rx="8" fill="#CBD6EA"/><rect x="104" y="96" width="46" height="20" rx="8" fill="#CBD6EA"/></g>`; };

  // ───────── 5. NIAT TIDUR CEPAT ─────────
  function tidur(t) {
    const W = T.tidur; const a = amp('05', W.vo, t); const p = mulus(fase(t, W.putar, W.berhenti - W.putar)); const menit = 22 * 60 + (t < W.putar ? Math.min(2, (t - W.mulai)) : 2 + p * 238);
    const { c, svg } = kasurAtas(true); const s = 1.4; const y = 985; const mutar = p > 0 && p < 1;
    let e = X.lebur(X.ekspresi('damai', { lihat: [0, 0.9], buka: 0.86 }), X.ekspresi('ngantuk', { lihat: [0, 1], buka: 0.46, besar: 1.12, alis: [2, 9] }), p); e = bicara(berkedip(e, t, 1.1), a);
    const cahaya = 0.3 + 0.06 * sin(t * 9) + 0.04 * sin(t * 23);
    const selimut = `<path d="M-330 150Q-160 118 0 136Q170 118 330 150L360 1000H-360Z" fill="#2449A6"/><path d="M-330 150Q-160 118 0 136Q170 118 330 150L334 196Q170 166 0 182Q-160 166 -334 196Z" fill="#7E9BDD"/><path d="M-190 260Q-160 400 -210 560M180 250Q150 380 200 540" stroke="#1B3985" stroke-width="10" fill="none" stroke-linecap="round"/>`;
    const jempol = sin(t * (mutar ? 26 : 8)) * 7;
    const bulan = `<path d="M${campur(-700, 700, p)} -200L${campur(-300, 1100, p)} -200L${campur(100, 1500, p)} 2200L${campur(-300, 1100, p)} 2200Z" fill="#BFD4FF" opacity="0.13"/>`;
    const z = [540, 960, campur(1, 1.06, fase(t, W.mulai, 5.8))];
    return kamera(z, svg + bulan + X.berdiri({ x: 540, y: y + sin(t * 2) * 3, skala: s, ekspresi: e, tanpaKaki: true, selimut: `${selimut}<circle cx="0" cy="-60" r="250" fill="none"/>`, miringKepala: sin(t * 1.1) * 2, ekor: -46,
      antara: `<radialGradient id="layar"><stop offset="0" stop-color="#CFE6FF" stop-opacity="${cahaya}"/><stop offset="1" stop-color="#CFE6FF" stop-opacity="0"/></radialGradient><ellipse cx="0" cy="70" rx="220" ry="190" fill="url(#layar)"/><g transform="translate(0 132) scale(0.92)">${D.hpBelakang()}</g>`,
      kiri: { tangan: [-54, 150 + jempol * 0.4], bentuk: 'genggam', putar: 24 }, kanan: { tangan: [54, 150 + jempol], bentuk: 'genggam', putar: -24 } })
      + taruh(540, 432, jamDigital(menit, p >= 1), { s: mutar ? 1.05 + 0.03 * sin(t * 60) : 1 + 0.12 * (1 - fase(t, W.berhenti, 0.3)) * (p >= 1 ? 1 : 0), a: mutar ? sin(t * 70) * 1.6 : 0 }), mutar ? [sin(t * 60) * 3, 0] : getar(t, W.berhenti, 14))
      + `<rect width="1080" height="1920" fill="#0A1433" opacity="0.1"/>` + label(K.tidur.label, t, W.mulai + 0.25) + teks(K.tidur.teks, 1350, t, W.teks);
  }

  // ───────── 6. TELEPON DARI RUMAH ─────────
  function balon(x, y, l, baris, { ekor = 'bawah', warna = '#fff', isi = B, u = 58, s = 1, nama, ex = 0 }) {
    l = Math.max(...baris.map((b) => TEKS.lebar(b, u, 800))) + 110; const t = baris.length * u * 1.22 + 52 + (nama ? 40 : 0); if (s <= 0) return '';
    return `<g transform="translate(${x} ${y}) scale(${s})"><path d="${ekor === 'bawah' ? `M${ex - 34} ${t / 2 - 6}L${ex + 6} ${t / 2 + 58}L${ex + 40} ${t / 2 - 6}Z` : `M${ex - 34} ${-t / 2 + 6}L${ex + 6} ${-t / 2 - 58}L${ex + 40} ${-t / 2 + 6}Z`}" fill="${warna}"/><rect x="${-l / 2}" y="${-t / 2}" width="${l}" height="${t}" rx="44" fill="${warna}"/>
      ${nama ? `<text y="${-t / 2 + 54}" text-anchor="middle" font-size="32" font-weight="800" fill="#E8483F">${nama}</text>` : ''}${baris.map((b, i) => `<text y="${-t / 2 + (nama ? 40 : 0) + 26 + u * 0.95 + i * u * 1.22}" text-anchor="middle" font-size="${u}" font-weight="800" fill="${isi}">${b}</text>`).join('')}</g>`;
  }
  function telepon(t) {
    const W = T.telepon; const a = amp('06', W.voJawab, t); const s = 1.06; const x = 1400; const y0 = 822;
    const dering = t > W.dering && t < W.angkat; const snap = pantul(fase(t, W.angkat, 0.4)); const bangun = fase(t, W.angkat, 0.12);
    const lirik = mulus(fase(t, W.lihatMi, 0.3));
    let e = X.ekspresi('ngantuk', { lihat: [dering ? 1 : 0, dering ? 0.7 : 0.5] });
    if (bangun > 0) e = X.lebur(e, { ...X.EKSPRESI.bahagia, buka: 1, kantung: 0, kilau: 0.8 }, mulus(bangun));
    if (t > W.voIbu + 0.2 && t < W.voJawab - 0.1) e = { ...X.EKSPRESI.bahagia, mulut: { w: 40, h: 0, c: 18, gigi: 0 } };
    if (t > W.voJawab - 0.1) e = X.lebur({ ...X.EKSPRESI.bahagia }, X.ekspresi('cemas', { lihat: [1, 0.35], pucat: 0.2, mulut: { w: 46, h: 20, c: 6, gigi: 1 } }), lirik);
    e = bicara(berkedip(e, t, 0.2), a);
    const lemas = 1 - Math.min(1, snap); const tangan = campur([120, 262], [102, -54], snap);
    const hp = (n) => `<g transform="translate(${n[0]} ${n[1]})">${D.hpDepan(1)}</g>`;
    const z1 = campur([1400, 860, 1.36], [1640, 890, 1.2], mulus(fase(t, W.lihatMi, 0.45))); const z = campur(z1, [1885, 960, 2.35], mulus(fase(t, W.zoomMi, 0.4)));
    const hpKasur = t < W.angkat ? taruh(1622 + (dering ? sin(t * 80) * 5 : 0), 1110, D.hpDepan(dering ? 1 : 0), { s: 0.86, a: 78 + (dering ? sin(t * 70) * 5 : 0) })
      + (dering ? [0, 1, 2].map((i) => { const f = (t * 2.2 + i / 3) % 1; return `<circle cx="1622" cy="1110" r="${70 + f * 120}" fill="none" stroke="#FFC93C" stroke-width="${10 * (1 - f)}" opacity="${1 - f}"/>`; }).join('') : '') : '';
    const pk = t < W.dering ? 0 : pantul(fase(t, W.dering, 0.4)) * (1 - masuk(fase(t, W.angkat + 0.1, 0.15)));
    const panggilan = pk <= 0 ? '' : taruh(540, 400, `<g><rect x="-300" y="-72" width="612" height="156" rx="44" fill="${B}" opacity="0.18"/><rect x="-306" y="-82" width="612" height="156" rx="44" fill="#fff"/><circle cx="-226" cy="-4" r="50" fill="#FFC93C"/><circle cx="-226" cy="-16" r="19" fill="${B}"/><path d="M-260 30Q-226 -14 -192 30Q-226 52 -260 30Z" fill="${B}"/><text x="-154" y="-12" font-size="48" font-weight="800" fill="${B}">${K.telepon.pemanggil}</text><text x="-154" y="34" font-size="31" font-weight="600" fill="#5B6890">${K.telepon.panggilan}</text><circle cx="232" cy="-4" r="42" fill="#35B36B"/><path d="M214 -22Q210 8 244 16L252 4L240 -5L233 1Q226 -4 225 -11L231 -17L224 -30Z" fill="#fff"/></g>`, { s: pk, a: sin(t * 50) * 2 });
    const keringat = lirik > 0.5 ? `<path d="M0 -24Q20 6 0 16Q-20 6 0 -24Z" fill="#7CC4F5" transform="translate(${x - 118} ${y0 - 190 + ((t * 1.1) % 1) * 46}) scale(1.2)"/>` : '';
    const dagu = lemas * 8;
    return kamera(z, RUANG.gambar({ jam: [8, 0] })
      + taruh(1885, 1000, D.mangkuk(t), { s: 0.92 })
      + `<ellipse cx="${x}" cy="1222" rx="250" ry="22" fill="#123A93" opacity="0.5"/>` + X.berdiri({ x, y: y0 + dagu - 40 * sin(Math.PI * fase(t, W.angkat, 0.26)), skala: s, duduk: true, ayun: sin(t * 5) * 8 * Math.min(1, snap), ekspresi: e, miring: 0, miringKepala: lemas * -15 + sin(t * 3) * 2 * Math.min(1, snap) + lirik * 4, geserKepala: [0, lemas * 16], ekor: lemas * 26 + sin(t * 5) * 8 - 20 * sin(Math.PI * fase(t, W.angkat, 0.3)), kiri: { tangan: campur([-120, 262], [-128, 244], snap), bentuk: 'santai' }, kanan: { tangan, bentuk: 'genggam', putar: campur(150, 10, snap), pegang: snap > 0.15 ? `<g transform="translate(${tangan[0] + 4} ${tangan[1] - 26}) rotate(8) scale(0.74)">${D.hpBelakang()}</g>` : '' } }) + hpKasur + keringat
      + ledakan(x, y0 - 120, fase(t, W.angkat, 0.35), 12, 250, '#FFC93C')
      + (t > W.zoomMi + 0.25 ? kilau(1800, 905, 26 * Math.abs(sin(t * 6))) : ''),
    dering ? [sin(t * 70) * 3, 0] : [0, 0])
      + label(K.telepon.label, t, W.mulai + 0.2, W.zoomMi - 0.05) + panggilan
      + (t > W.voIbu - 0.12 && t < W.voJawab + 0.1 ? balon(690, 400, 620, [K.telepon.ibu], { nama: 'Ibu', s: pantul(fase(t, W.voIbu - 0.12, 0.4)) * (1 - masuk(fase(t, W.voJawab - 0.08, 0.16))), ex: -60 }) : '')
      + (t > W.voJawab - 0.05 ? balon(540, 1440, 660, K.telepon.jawab, { ekor: 'atas', warna: B, isi: '#fff', u: 68, ex: campur(0, -170, mulus(fase(t, W.lihatMi, 0.45))), s: pantul(fase(t, W.voJawab - 0.05, 0.4)) * (1 - masuk(fase(t, W.zoomMi + 0.2, 0.18))) }) : '');
  }

  // ───────── 7. CLOSING ─────────
  function penutup(t) {
    const W = T.penutup; const { svg } = kasurAtas(false); const q = t - W.mulai;
    if (t < W.logo + 0.35) {
      const lihat = q < 0.9 ? [0, 0] : q < 1.5 ? campur([0, 0], [-1, 0.1], mulus(fase(q, 0.9, 0.2))) : q < 2.2 ? campur([-1, 0.1], [1, 0], mulus(fase(q, 1.5, 0.22))) : campur([1, 0], [0, 0], mulus(fase(q, 2.2, 0.2)));
      const senyum = mulus(fase(q, 2.9, 0.3)); let e = X.lebur(X.ekspresi('damai', { buka: 1, lihat }), X.ekspresi('damai', { mulut: { w: 40, h: 22, c: 18, gigi: 1 }, pipi: 0.8, alis: [10, 2], buka: 1 }), senyum);
      if (q > 4.2) e = X.EKSPRESI.sumringah; else e = berkedip(e, q, 0.6);
      const z = campur([540, 820, 1.42], [540, 1010, 0.84], mulus(fase(q, 0.5, 1.7)));
      const pakai = fase(t, W.logo, 0.35);
      const utama = kamera(z, svg
        + taruh(-24, 1040, D.KAIN.kaos(D.WARNA[5]), { a: -24, s: 1.1 }) + taruh(6, 1260, D.KAIN.kaki(D.WARNA[7]), { a: 30 }) + taruh(1072, 760, D.dompet(), { a: 14, s: 0.82 }) + taruh(1072, 1120, D.bungkusMi(), { a: -14, s: 0.86 }) + taruh(0, 760, D.hpDepan(0), { a: -16, s: 0.92 })
        + X.berdiri({ x: 540, y: 985 + sin(t * 2.2) * 4, skala: 1.4, ekspresi: e, miringKepala: lihat[0] * 7 + sin(t * 1.5) * 1.5, ekor: -44 + lihat[0] * 6, lenganBelakang: true, nyeker: true, kiri: { tangan: [-66, -128] }, kanan: { tangan: [66, -128] }, kaki: [[-70, 590 + sin(t * 4) * 6], [70, 590 - sin(t * 4) * 6]] }))
        + teks(K.penutup.teks, 1240, t, W.teks);
      if (pakai <= 0) return utama;
      return utama + `<g transform="translate(0 ${1920 * (1 - keluar(pakai))})">${kartuLogo(t)}</g>`;
    }
    return kartuLogo(t);
  }
  function kartuLogo(t) {
    const W = T.penutup; const m = W.logo + 0.1; const P = K.penutup; const p1 = pantul(fase(t, m + 0.1, 0.5)); const o2 = mulus(fase(t, m + 0.3, 0.3)); const o3 = mulus(fase(t, m + 0.5, 0.3));
    const lambai = sin(t * 11) * 26;
    return `<rect width="1080" height="1930" fill="${B}"/><circle cx="540" cy="1660" r="520" fill="#0E2E7A"/><circle cx="540" cy="1660" r="390" fill="#1A45A8"/>
      ${taruh(540, 350, `<g transform="scale(0.27) translate(-427 -443)">${ASET['logo/logo-nusa-lambang-putih']}</g>`, { s: p1 })}
      <text x="540" y="552" text-anchor="middle" font-family="Belleza" font-size="68" letter-spacing="7" fill="#fff" opacity="${o2}">NUSA PROPERTY</text>
      <g opacity="${o2}"><text x="540" y="690" text-anchor="middle" font-size="66" font-weight="800" fill="#FFC93C">${P.tanya}</text></g>
      <g opacity="${o3}">${P.ajakan.map((b, i) => `<text x="540" y="${778 + i * 68}" text-anchor="middle" font-size="52" font-weight="700" fill="#fff">${b}</text>`).join('')}<text x="540" y="938" text-anchor="middle" font-size="38" font-weight="600" fill="#A9C3F7">${P.akun}</text></g>
      ${X.berdiri({ x: 540, y: campur(2100, 1390, keluar(fase(t, m + 0.1, 0.45))), skala: 1.3, ekspresi: X.EKSPRESI.sumringah, miringKepala: sin(t * 5.5) * 4, ekor: sin(t * 6) * 10, kanan: { tangan: [150 + lambai * 0.7, -70], bentuk: 'buka', putar: lambai * 0.8 }, kiri: { tangan: [-92, 220] } })}`;
  }

  const urut = [['opening', opening], ['dompet', tanggalTua], ['cucian', cucian], ['mi', miInstan], ['tidur', tidur], ['telepon', telepon], ['penutup', penutup]];
  // Pergantian adegan: sapuan miring kuning dan biru yang menutup layar tepat di waktu ganti.
  function sapuan(t) {
    return urut.slice(1).map(([n]) => { const p = (t - T[n].mulai + 0.2) / 0.42; if (p <= 0 || p >= 1) return ''; const x = campur(-2500, 1500, p * p * (3 - 2 * p));
      return `<g transform="translate(${x} 0)"><path d="M-60 -20H1900L1640 1940H-320Z" fill="#FFC93C"/><path d="M60 -20H1780L1520 1940H-200Z" fill="${B}"/></g>`; }).join('');
  }
  function gambar(t) { let pilih = urut[0]; for (const u of urut) if (t >= T[u[0]].mulai) pilih = u; return pilih[1](t) + sapuan(t); }
  return { gambar, urut };
})();
