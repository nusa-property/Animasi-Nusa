// Sebelas potongan adegan. Setiap adegan adalah fungsi waktu: diberi detik t, menghasilkan gambar SVG.
globalThis.ADEGAN = (() => {
  const K = KONTEN; const T = K.waktu; const X = KARAKTER; const Q = KAMPUNG; const D = BENDA; const B = '#00184F';
  // ───────── ALAT BANTU GERAK ─────────
  const jepit = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const fase = (t, a, d) => jepit((t - a) / d);
  const campur = (a, b, p) => Array.isArray(a) ? a.map((x, i) => x + (b[i] - x) * p) : a + (b - a) * p;
  const mulus = (x) => { const t = jepit(x); return t * t * (3 - 2 * t); };
  const keluar = (x) => 1 - (1 - jepit(x)) ** 3;
  const masuk = (x) => jepit(x) ** 3;
  const pantul = (x) => { const t = jepit(x); return t >= 1 ? 1 : t <= 0 ? 0 : 1 - Math.exp(-6.5 * t) * Math.cos(t * 12); };
  const sin = Math.sin; const cos = Math.cos;
  const getar = (t, a, kuat = 16, lama = 0.5) => { const p = fase(t, a, lama); if (t < a || p >= 1) return [0, 0]; const k = kuat * (1 - p) ** 2; return [sin(t * 91) * k, sin(t * 77 + 1) * k]; };
  const jumlah = (...v) => v.reduce((a, b) => [a[0] + b[0], a[1] + b[1]], [0, 0]);
  const kamera = ([cx, cy, z], isi, [gx, gy] = [0, 0]) => `<g transform="translate(${540 + gx} ${960 + gy}) scale(${z}) translate(${-cx} ${-cy})">${isi}</g>`;
  const amp = (nama, mulai, t) => { const a = VO_MULUT[nama]; if (!a) return 0; const i = (t - mulai - 0.03) * 30; if (i < 0 || i >= a.length) return 0; const j = Math.floor(i); return campur(a[j], a[j + 1] ?? 0, i - j); };
  const bicara = (e, a) => a < 0.06 ? e : { ...e, mulut: { w: campur(e.mulut.w, 27, 0.5) * (1 - 0.12 * a), h: Math.max(e.mulut.h * 0.35, 6 + a * 34), c: Math.max(2, e.mulut.c), gigi: 0.7 } };
  const kedip = (t, geser = 0) => { const p = (t + geser) % 2.9; return p < 0.13 ? Math.abs(p - 0.065) / 0.065 : 1; };
  const berkedip = (e, t, g) => ({ ...e, buka: Math.min(e.buka, Math.max(0.04, e.buka * kedip(t, g))) });
  const bayangan = (x, y, l, o = 0.25) => `<ellipse cx="${x}" cy="${y}" rx="${l}" ry="${l * 0.12}" fill="#A9763F" opacity="${o}"/>`;
  const taruh = (x, y, isi, { s = 1, a = 0, sx, sy, o = 1 } = {}) => o <= 0 || s <= 0 ? '' : `<g transform="translate(${x} ${y}) rotate(${a}) scale(${sx ?? s} ${sy ?? s})" opacity="${o}">${isi}</g>`;
  const teks = (baris, y, t, mulai, opsi = {}) => t < mulai ? '' : TEKS.besar(baris, y, { ...opsi, muncul: (i) => pantul(fase(t, mulai + i * 0.11, 0.55)) });
  const ledakan = (x, y, p, n, r, warna) => p <= 0 || p >= 1 ? '' : Array.from({ length: n }, (_, i) => `<path d="M0 ${-(r * (0.5 + 0.7 * keluar(p)))}V${-(r * (0.5 + 0.7 * keluar(p)) + r * 0.34 * (1 - p))}" transform="translate(${x} ${y}) rotate(${i * 360 / n + 8})" stroke="${warna}" stroke-width="${13 * (1 - p) + 2}" stroke-linecap="round"/>`).join('');
  const kilau = (x, y, u, w = '#fff') => u <= 0.5 ? '' : `<path d="M0 -${u}Q${u * 0.14} -${u * 0.14} ${u} 0Q${u * 0.14} ${u * 0.14} 0 ${u}Q-${u * 0.14} ${u * 0.14} -${u} 0Q-${u * 0.14} -${u * 0.14} 0 -${u}Z" fill="${w}" transform="translate(${x} ${y})"/>`;
  const keringat = (x, y, s = 1) => `<path d="M0 -24Q20 6 0 16Q-20 6 0 -24Z" fill="#7CC4F5" transform="translate(${x} ${y}) scale(${s})"/>`;
  const iK = (k) => `${k}-${K.suaraIbu[k]}`;
  // Penanda hari. masuk: kapan meluncur turun dari atas (tanpa masuk = langsung tampil).
  const hud = (t, hari, meter, { masuk: m, kedip = 0, judul } = {}) => { const p = m === undefined ? 1 : keluar(fase(t, m, 0.4)); return p <= 0.01 ? '' : `<g transform="translate(0 ${(1 - p) * -260})">${TEKS.hud(hari, meter, { judul: judul || K.meteran.judul, kedip, t })}</g>`; };
  // Balon ucapan. ekor: 'bawah', 'atas', 'kiri', atau 'kanan'.
  function balon(x, y, baris, { ekor = 'bawah', ex = 0, u = 54, warna = '#fff', isi = B, nama, s = 1 } = {}) {
    if (s <= 0.01) return '';
    const l = Math.max(...baris.map((b) => TEKS.lebar(b, u, 800))) + 100; const tn = nama ? 40 : 0; const t = baris.length * u * 1.22 + 50 + tn;
    const e = ekor === 'kanan' ? `M${l / 2 - 70} ${t / 2 - 4}L${l / 2 + 50} ${t / 2 + 46}L${l / 2 - 14} ${t / 2 - 40}Z`
      : ekor === 'kiri' ? `M${-l / 2 + 70} ${t / 2 - 4}L${-l / 2 - 50} ${t / 2 + 46}L${-l / 2 + 14} ${t / 2 - 40}Z`
        : ekor === 'atas' ? `M${ex - 30} ${-t / 2 + 6}L${ex + 4} ${-t / 2 - 52}L${ex + 36} ${-t / 2 + 6}Z`
          : `M${ex - 30} ${t / 2 - 6}L${ex + 4} ${t / 2 + 52}L${ex + 36} ${t / 2 - 6}Z`;
    return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="${-l / 2 + 6}" y="${-t / 2 + 8}" width="${l}" height="${t}" rx="44" fill="${B}" opacity="0.18"/><path d="${e}" fill="${warna}"/><rect x="${-l / 2}" y="${-t / 2}" width="${l}" height="${t}" rx="44" fill="${warna}"/>
      ${nama ? `<text y="${-t / 2 + 50}" text-anchor="middle" font-size="32" font-weight="800" fill="#E8604F">${nama}</text>` : ''}
      ${baris.map((b, i) => `<text y="${-t / 2 + tn + 22 + u * 0.95 + i * u * 1.22}" text-anchor="middle" font-size="${u}" font-weight="800" fill="${isi}">${b}</text>`).join('')}</g>`;
  }
  // Balon yang muncul di detik a dan hilang di detik b.
  const balonWaktu = (t, a, b, x, y, baris, o = {}) => t < a || t > b + 0.2 ? '' : balon(x, y, baris, { ...o, s: pantul(fase(t, a, 0.4)) * (1 - masuk(fase(t, b, 0.18))) });
  // Tokoh rebahan: pangkal leher di (x, y), kepala ke kiri.
  const rebahan = (x, y, o) => `<g transform="translate(${x} ${y}) rotate(-90)">${X.berdiri({ ...o, x: 0, y: 0, nyeker: true })}</g>`;
  const sendok = `<g><path d="M0 0V-110" stroke="#B9C8D9" stroke-width="12" stroke-linecap="round"/><ellipse cx="0" cy="-130" rx="22" ry="30" fill="#CFDCEA"/></g>`;
  const garpu = `<g><path d="M0 0V-100" stroke="#B9C8D9" stroke-width="12" stroke-linecap="round"/><path d="M-18 -150V-112Q-18 -96 0 -96Q18 -96 18 -112V-150M0 -150V-100" stroke="#B9C8D9" stroke-width="9" fill="none" stroke-linecap="round"/></g>`;
  const centong = `<g><path d="M0 0V-120" stroke="#D69A5E" stroke-width="16" stroke-linecap="round"/><ellipse cx="0" cy="-150" rx="34" ry="44" fill="#E4B27C"/><ellipse cx="-6" cy="-160" rx="16" ry="18" fill="#fff"/></g>`;
  const pegang = (isi, [x, y], a = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${isi}</g>`;

  // ───────── 1. KOPER DI KAMAR KOST ─────────
  function koper(t) {
    const W = T.koper; const kx = 620; const ky = 1740; const s = 1.1;
    const k = jepit((t - 0.4) / 0.72, 0, 3); const lompat = t > 0.4 && t < W.rapat - 0.15 ? Math.abs(sin(Math.PI * k)) : 0;
    const tekan = t > 0.4 && t < W.rapat ? Math.max(0, 1 - Math.abs(sin(Math.PI * k)) * 4) : 0;
    const tutup = t < W.rapat ? -14 * (1 - mulus(fase(t, 0.4, W.rapat - 0.4))) - 2 * (1 - tekan) * (t < W.rapat - 0.3 ? 1 : 0) : 0;
    const zip = mulus(fase(t, W.rapat, 0.45));
    const kaos = pantul(fase(t, W.kaos, 0.45));
    const isi = tutup < -1.5 ? [[60, -120, -20, 0], [150, -112, 15, 3], [220, -104, -8, 1]].map(([x, y, a, w]) => taruh(x, y, D.KAIN.gumpal(D.WARNA[w]), { s: 0.5, a })).join('') : '';
    const ny = ky - 186 - 372 * s - lompat * 46 + tekan * 8;
    let e = X.EKSPRESI.sumringah; let ki = [-150, 250]; let ka = [150, 250]; let bk = 'santai';
    if (t > 0.35 && t < W.rapat) e = bicara({ ...X.EKSPRESI.bahagia, alis: [12, 2] }, amp('L1', W.vo, t));
    else if (t < W.kaos) { e = bicara(X.EKSPRESI.sumringah, amp('L1', W.vo, t)); const p = pantul(fase(t, W.rapat + 0.35, 0.4)); ki = campur(ki, [-170, -90], p); ka = campur(ka, [170, -90], p); bk = p > 0.3 ? 'buka' : 'santai'; }
    else { const p = mulus(fase(t, W.kaos + 0.1, 0.25)); e = X.lebur(X.EKSPRESI.sumringah, X.ekspresi('cemas', { lihat: [1, 0.7], mulut: { w: 30, h: 12, c: -3, gigi: 1 }, pucat: 0 }), p); ki = campur([-170, -90], [-150, 250], p); ka = campur([170, -90], [130, 180], p); }
    if (t < 0.35) e = X.EKSPRESI.sumringah;
    const gepeng = 1 - tekan * 0.06 + (t > W.rapat + 0.3 && t < W.rapat + 0.8 ? 0.03 * sin(Math.PI * fase(t, W.rapat + 0.3, 0.5)) : 0);
    return kamera([620, 1150, 1.25], RUANG.gambar({ pintu: 0 })
      + taruh(kx, ky, Q.koper({ tutup, isi, gembung: tekan + (t < W.rapat ? 0.3 : 0.6), zip }), { sx: 1 + tekan * 0.03, sy: 1 - tekan * 0.05 })
      + X.berdiri({ x: kx - 10, y: ny, skala: s, duduk: true, gepeng, ekspresi: berkedip(e, t, 0.4), miringKepala: sin(t * 6) * 3 + (t > W.kaos ? 6 * mulus(fase(t, W.kaos, 0.3)) : 0), ekor: sin(t * 7) * 12 - lompat * 14, kiri: { tangan: ki, bentuk: bk }, kanan: { tangan: ka, bentuk: bk } })
      + (t > W.kaos ? taruh(kx + 252, ky - 92, Q.kausKaki(), { s: kaos * 1.15, a: -40 + sin(t * 9) * 8 * (1 - fase(t, W.kaos, 1)) }) : '')
      + ledakan(kx + 262, ky - 110, fase(t, W.kaos, 0.35), 10, 110, '#FFC93C')
      + (t > W.kaos + 0.3 ? keringat(kx + 120, ny - 230, 1.1) : '')
      + ledakan(kx - 10, ny - 150, fase(t, W.rapat + 0.35, 0.4), 12, 280, '#FFC93C'),
    getar(t, W.kaos, 10))
      + teks(K.judul, 236, t, W.judul);
  }

  // ───────── 2. TIBA DI RUMAH: IBU MEMBUKA KOPER ─────────
  function tiba(t) {
    const W = T.tiba; const ix = 1060; const iy = 754; const is = 1.08; const ax = 1700; const ay = 820; const kx = 1330; const ky = 1150;
    const angkat = mulus(fase(t, W.buka, 0.3)); const loncat = keluar(fase(t, W.buka + 0.25, 0.3));
    const tutup = -(angkat * 40 + loncat * 75);
    const gunung = pantul(fase(t, W.buka + 0.25, 0.6));
    // Ibu
    let ie = X.EKSPRESI.sumringah; let iki = [-160, -60]; let ika = [160, -60]; let ib = 'buka';
    if (t > W.buka - 0.25) { const p = mulus(fase(t, W.buka - 0.25, 0.25)); ie = X.EKSPRESI.bahagia; iki = campur(iki, [-100, 250], p); ika = campur(ika, campur([44, 200], [70, 120], angkat), p); ib = 'genggam'; }
    if (t > W.buka + 0.3) { ie = X.ekspresi('takjub', { lihat: [0.6, 0.2] }); const p = pantul(fase(t, W.buka + 0.3, 0.4)); iki = campur([-100, 250], [-150, 120], p); ika = campur([70, 120], [-40, 70], p); }
    if (t > W.voIbu - 0.3) { const p = pantul(fase(t, W.voIbu - 0.3, 0.45)); ie = bicara(X.ekspresi('cuek', { lihat: [-0.2, -0.6], mulut: { w: 30, h: 14, c: 8, gigi: 1 }, alis: [16, -2] }), amp(iK('oleh'), W.voIbu, t)); ika = campur([-40, 70], [110, -150], p); iki = [-100, 250]; ib = 'genggam'; }
    if (t > W.voAnak) ie = X.ekspresi('sumringah', {});
    const kaosKaki = t > W.voIbu - 0.3 ? `<g transform="translate(${110} ${-150 - 40}) rotate(${10 + sin(t * 5) * 6})">${D.KAIN.kaki(D.WARNA[1])}</g>` : '';
    const ibu = X.berdiri({ tokoh: 'ibu', x: ix, y: iy, skala: is, ekspresi: berkedip(ie, t, 1.1), miringKepala: sin(t * 3) * 2 + (t > W.voIbu ? -5 : 0), kiri: { tangan: iki, bentuk: ib === 'buka' ? 'buka' : 'santai' }, kanan: { tangan: ika, bentuk: ib, pegang: kaosKaki } });
    // Anak
    let ae = X.EKSPRESI.bahagia; const lambai = t < W.buka ? sin(t * 11) * 24 : 0; let aka = t < W.buka ? [150 + lambai * 0.6, -80] : [104, 258]; let akb = t < W.buka ? 'buka' : 'santai'; let aki = [-104, 258];
    if (t > W.buka + 0.3) ae = X.ekspresi('cemas', { lihat: [-1, 0.3], mulut: { w: 40, h: 22, c: 8, gigi: 1 } });
    if (t > W.voAnak - 0.3) { const p = pantul(fase(t, W.voAnak - 0.3, 0.4)); ae = bicara(X.ekspresi('sumringah', {}), amp('L2', W.voAnak, t)); aka = campur([104, 258], [96, -40], p); akb = 'buka'; aki = [-110, 250]; }
    const anak = X.berdiri({ x: ax, y: ay, skala: 1.0, ekspresi: berkedip(ae, t, 0.3), miringKepala: (t > W.voAnak ? 6 : 0) + sin(t * 4) * 2, ekor: sin(t * 6) * 10, kiri: { tangan: aki }, kanan: { tangan: aka, bentuk: akb, putar: t > W.voAnak - 0.3 ? -10 : undefined } });
    // Cucian yang meluap dan beterbangan
    const terbang = t < W.buka + 0.25 ? '' : [[-1, 0], [1, 2], [-0.6, 4], [0.8, 6], [0.2, 5]].map(([v, w], i) => {
      const q = t - W.buka - 0.25 - i * 0.05; if (q < 0) return ''; const dur = 0.9; const qq = Math.min(q, dur);
      const x = kx + v * 520 * qq; const y = ky - 300 - 900 * qq + 1100 * qq * qq;
      return taruh(x, Math.min(y, 1430 + i * 18), D.KAIN[['kaos', 'gumpal', 'celana', 'kaos', 'gumpal'][i]](D.WARNA[w]), { s: 0.62, a: q < dur ? q * 400 * v : 160 * v });
    }).join('');
    const koperIsi = gunung > 0 ? taruh(0, -110, D.gunung(400, 420, Math.min(1, gunung * 1.4)), { sx: -0.9 * Math.min(1.08, gunung), sy: 0.9 * Math.min(1.12, gunung) }) : '';
    return kamera([1375, 850, 1.08], RUMAH.gambar({ pintu: 1 })
      + `<g transform="translate(${kx} ${ky}) scale(-1 1)">${Q.koper({ tutup, gembung: 0.6, zip: t < W.buka ? 1 : 0, isi: koperIsi })}</g>`
      + bayangan(ix, iy + 580 * is + 6, 150) + ibu + bayangan(ax, ay + 586, 140) + anak + terbang
      + ledakan(kx, ky - 260, fase(t, W.buka + 0.3, 0.4), 12, 250, '#FFC93C')
      + (t > W.buka + 0.4 && t < W.voAnak ? keringat(ax + 110, ay - 230, 1.1) : ''),
    getar(t, W.buka + 0.3, 18))
      + hud(t, K.meteran.hari1, 0, { masuk: W.hud })
      + balonWaktu(t, W.voIbu - 0.1, W.voAnak - 0.2, 400, 400, [K.tiba.ibu], { nama: 'Ibu', ex: 40 })
      + balonWaktu(t, W.voAnak - 0.05, T.makan.mulai - 0.3, 760, 470, [K.tiba.anak], { warna: '#1F55C4', isi: '#fff', ex: 120 });
  }

  // ───────── 3a. HARI 1: MAKAN ─────────
  function makan(t) {
    const W = T.makan; const a = amp('L3a', W.vo, t);
    const suap = [13.55, 14.45].reduce((m, x) => Math.max(m, sin(Math.PI * fase(t, x, 0.55))), 0);
    let e = X.ekspresi('takjub', { lihat: [0.2, 0.8] });
    if (t > W.vo) e = bicara(X.ekspresi('sumringah', {}), a);
    if (suap > 0.6) e = X.ekspresi('damai', { buka: 0.1, mulut: { w: 22, h: 0, c: 10, gigi: 0 }, pipi: 0.9 });
    const ka = campur([150, 20], [60, -70], suap);
    const anak = X.berdiri({ x: 1960, y: 850 + sin(t * 9) * 3, skala: 1.2, tanpaKaki: true, ekspresi: berkedip(e, t, 0.5), miringKepala: -4 + sin(t * 4) * 3, ekor: sin(t * 6) * 10,
      kiri: { tangan: [-150, 20], bentuk: 'genggam', putar: -8, pegang: pegang(garpu, [-150, 20], -8) },
      kanan: { tangan: ka, bentuk: 'genggam', putar: campur(8, -30, suap), pegang: pegang(sendok, ka, campur(8, -60, suap)) } });
    const ce = [-80 + sin(t * 5) * 10, 110 + Math.abs(sin(t * 5)) * 16];
    const ibu = X.berdiri({ tokoh: 'ibu', x: 2330, y: 610, skala: 1.18, ekspresi: berkedip(X.EKSPRESI.sumringah, t, 1.4), miringKepala: 5 + sin(t * 3) * 2,
      kiri: { tangan: ce, bentuk: 'genggam', putar: -6, pegang: pegang(centong, ce, -6) }, kanan: { tangan: [100, 200], bentuk: 'santai', putar: -150 } });
    return kamera([2135, 930, 1.13], RUMAH.gambar({ lauk: Q.laukMeja(t, fase(t, W.lauk, 0.9)), mejaTanpaKursi: true, belakangMeja: `${RUMAH.kotak(1890, 830, 140, 220, '#8B5428', 14)}${anak}${ibu}` })
      + (t > W.lauk + 0.9 ? [[1800, 1000], [2480, 960], [2000, 960]].map(([x, y], i) => kilau(x, y, 18 * Math.abs(sin(t * 4 + i * 1.7)), '#FFF3C4')).join('') : ''))
      + hud(t, K.meteran.hari1, 0) + teks(K.makan, 1440, t, W.teks);
  }

  // ───────── 3b. HARI 1: KULKAS ─────────
  function kulkas(t) {
    const W = T.kulkas; const k = keluar(fase(t, W.buka, 0.35)); const a = amp('L3b', W.vo, t);
    let e = X.ekspresi('takjub', { lihat: [1, -0.1] }); if (t > W.vo + 0.2) e = bicara({ ...X.EKSPRESI.takjub, lihat: [1, 0], mulut: { w: 30, h: 26, c: 10, gigi: 0 } }, a);
    const p = pantul(fase(t, W.buka + 0.1, 0.45));
    const anak = X.berdiri({ x: 3010, y: 782, skala: 1.1, ekspresi: berkedip(e, t, 0.2), miringKepala: 4 + sin(t * 3) * 2, ekor: -8 + sin(t * 6) * 8,
      kiri: { tangan: campur([-104, 258], [-150, -60], p), bentuk: 'buka' }, kanan: { tangan: campur([150, 60], [170, -90], p), bentuk: 'buka' } });
    const cahaya = k > 0 ? `<path d="M3254 672L2700 420V1560L3254 1302Z" fill="#FFF3C4" opacity="${0.35 * k}"/>` : '';
    return kamera([3260, 940, 1.1], RUMAH.gambar({ kulkas: k }) + cahaya + bayangan(3010, 1426, 150) + anak
      + (k > 0.5 ? [[3300, 760, 0], [3500, 900, 1], [3420, 1150, 2], [3280, 1050, 3], [3180, 640, 4]].map(([x, y, , i], j) => kilau(x, y, 26 * Math.abs(sin(t * 5 + j * 1.3)) * k, j % 2 ? '#FFFFFF' : '#FFE08A')).join('') : '')
      + ledakan(3400, 980, fase(t, W.buka + 0.05, 0.45), 14, 380, '#FFE08A'))
      + hud(t, K.meteran.hari1, 0) + teks(K.kulkas, 1440, t, W.teks);
  }

  // ───────── 3c. HARI 1: CUCIAN WANGI ─────────
  function cucian(t) {
    const W = T.cucian; const a = amp('L3c', W.vo, t); const bangun = mulus(fase(t, W.bangun, 0.3));
    let e = X.ekspresi('damai', { buka: 0.04, mulut: { w: 34, h: 0, c: 16, gigi: 0 }, pipi: 0.8 });
    if (bangun > 0) e = X.lebur(e, X.ekspresi('sumringah', {}), bangun);
    if (t > W.vo && bangun < 0.5) e = { ...e, mulut: a > 0.06 ? { w: 26, h: 6 + a * 24, c: 8, gigi: 0.5 } : e.mulut };
    const lp = pantul(fase(t, W.lipatan, 0.45));
    const nafas = sin(t * 2.4) * 4;
    const anak = rebahan(1000, 1040 + nafas * 0.3, { skala: 0.95, ekspresi: e, miringKepala: 0, ekor: 60, kiri: { tangan: [-110, 250] }, kanan: { tangan: [110, 250] } });
    const selimut = `<path d="M1240 1000Q1250 960 1300 958H1540Q1574 960 1574 1000V1132H1240Z" fill="#F3A8B4"/><path d="M1250 1010H1564" stroke="#fff" stroke-width="12" opacity="0.6"/>`;
    const wangi = t > W.lipatan + 0.3 ? `<g fill="none" stroke="#F3A8B4" stroke-width="9" stroke-linecap="round" opacity="${0.8 * fase(t, W.lipatan + 0.3, 0.4)}">${[0, 1, 2].map((i) => { const f = ((t - W.lipatan) * 0.8 + i / 3) % 1; const x = 1420 - f * 420; const y = 900 - f * 60; return `<path d="M${x} ${y}q-20 -20 -40 0t-40 0" opacity="${sin(Math.PI * f)}"/>`; }).join('')}</g>` : '';
    return kamera([1137, 1000, 1.2], RUMAH.kamar({}) + anak + selimut
      + (lp > 0 ? taruh(1430, 965, Q.lipatan(t), { s: 0.72 * lp }) : '') + wangi
      + ledakan(1430, 880, fase(t, W.lipatan, 0.4), 12, 200, '#FFFFFF'))
      + hud(t, K.meteran.hari1, 0) + teks(K.cucian, 1420, t, W.teks);
  }

  // ───────── 4. HARI 3: DISURUH-SURUH ─────────
  function hari3(t) {
    const W = T.hari3; const bangun = t > W.gula + 0.35; const s = 1.05; const x = 1450; const kakiY = 1420;
    const gula = pantul(fase(t, W.gula + 0.85, 0.4)); const kunci = pantul(fase(t, W.antar + 0.5, 0.4)); const ksr = fase(t, W.kasur + 0.55, 0.3);
    const jatuh = masuk(ksr); const hantam = fase(t, W.kasur + 0.85, 0.5);
    const lelah = mulus(fase(t, W.vo, 0.6));
    const meter = 0.4 * mulus(fase(t, W.meter, 0.8));
    let isi;
    if (!bangun) {
      const e = t < W.gula + 0.05 ? X.ekspresi('damai', { buka: 0.7, mulut: { w: 34, h: 0, c: 16, gigi: 0 } }) : X.ekspresi('panik', { lihat: [-1, 0] });
      isi = rebahan(1030, 1040, { skala: 0.95, ekspresi: e, ekor: 60, kiri: { tangan: [-110, 250] }, kanan: { tangan: [110, 250] } });
    } else {
      const pop = pantul(fase(t, W.gula + 0.35, 0.35));
      let e = X.ekspresi('cemas', { lihat: [-1, 0], mulut: { w: 36, h: 18, c: 4, gigi: 1 } });
      if (t > W.antar) e = X.ekspresi('cemas', { lihat: [-1, 0.2], alis: [8, 18] });
      if (t > W.kasur + 0.85) e = X.lebur(X.ekspresi('panik', { lihat: [0, 0] }), X.ekspresi('ngantuk', { alis: [0, 14], mulut: { w: 30, h: 16, c: -6, gigi: 1 } }), lelah);
      if (t > W.vo) e = bicara(e, amp('L4a', W.vo, t) + amp('L4b', W.voB, t));
      const gepeng = (1 - 0.12 * sin(Math.PI * hantam)) * (1 - 0.04 * lelah) * (0.92 + 0.08 * pop);
      const ny = kakiY - 580 * s;
      const kiriT = [-150, 150]; const kananT = t > W.antar + 0.4 ? [160, 40] : [104, 258];
      isi = bayangan(x, kakiY + 6, 150) + X.berdiri({ x, y: ny, skala: s, gepeng, ekspresi: berkedip(e, t, 0.7), miring: sin(t * 3) * lelah * 2, miringKepala: lelah * -6, ekor: 20 - lelah * 30,
        kiri: { tangan: gula > 0 ? kiriT : [-104, 258], bentuk: 'genggam', pegang: gula > 0 ? pegang(Q.kantongGula(), [kiriT[0], kiriT[1] + 20], -6, 0.95 * gula) : '' },
        kanan: { tangan: kananT, bentuk: 'genggam', pegang: kunci > 0 ? pegang(Q.kunciMotor(), [kananT[0] + 10, kananT[1] - 30], 20 + sin(t * 9) * 8, 1.1 * kunci) : '' } })
        + (jatuh > 0 ? taruh(x, campur(-200, ny - 300, jatuh) + 10 * sin(Math.PI * hantam), Q.kasurGulung(), { s: 1.05, a: -6 + sin(t * 4) * 3 * lelah }) : '')
        + (t > W.kasur + 0.9 ? keringat(x - 150, ny - 210 + ((t * 1.3) % 1) * 30, 1.2) + keringat(x + 150, ny - 190, 0.9) : '')
        + ledakan(x, ny - 120, fase(t, W.gula + 0.35, 0.35), 10, 260, '#FFC93C');
    }
    const ucap = K.hari3.suruh;
    return kamera([1200, 930, 1.2], RUMAH.kamar({}) + isi, jumlah(getar(t, W.kasur + 0.85, 20), getar(t, W.gula + 0.35, 8)))
      + hud(t, K.meteran.hari3, meter)
      + balonWaktu(t, W.gula, W.antar - 0.15, 300, 470, [ucap[0]], { nama: 'Ibu', ekor: 'kiri', u: 50 })
      + balonWaktu(t, W.antar, W.kasur - 0.15, 280, 470, [ucap[1]], { nama: 'Ibu', ekor: 'kiri', u: 50 })
      + balonWaktu(t, W.kasur, W.vo - 0.1, 310, 470, [ucap[2]], { nama: 'Ibu', ekor: 'kiri', u: 50 })
      + teks(K.hari3.teks, 1500, t, W.teks);
  }

  // ───────── 5a. HARI 7: ACARA KELUARGA ─────────
  function hari7(t) {
    const W = T.hari7; const [t1, t2, t3] = W.tanya;
    const meter = t < t1 ? 0.4 : t < t2 ? campur(0.4, 0.6, pantul(fase(t, t1, 0.4))) : t < t3 ? campur(0.6, 0.8, pantul(fase(t, t2, 0.4))) : campur(0.8, 1, pantul(fase(t, t3, 0.4)));
    const panik = mulus(fase(t, t3, 0.3));
    const e = X.ekspresi('cemas', { mulut: { w: 48, h: 24, c: 12, gigi: 1 }, lihat: t < t2 ? [-0.6, 0.2] : t < t3 ? [0.7, 0.2] : [0.5, 0.6], alis: [10, 16 + panik * 4], pucat: 0.15 + panik * 0.25 });
    const masukK = (d) => keluar(fase(t, W.mulai + d, 0.45));
    const tanya = (a) => t < a ? 0 : Math.min(1, fase(t, a, 0.2)) * (0.6 + 0.4 * Math.abs(sin((t - a) * 9)));
    return kamera([1330, 960, 1.12], RUMAH.gambar({})
      + X.berdiri({ x: 1330, y: 1163, skala: 1.0, ekspresi: berkedip(e, t, 0.8), miringKepala: 3 + sin(t * 2.6) * 2, ekor: 6, kiri: { tangan: [-110, 250] }, kanan: { tangan: [96, -40 + sin(t * 10) * 6], bentuk: 'buka', putar: -10 } })
      + keringat(1235, 1010 + ((t * 1.2) % 1) * 30, 1.2) + (t > t2 ? keringat(1425, 1030 + ((t * 1.4) % 1) * 30, 0.9) : ''))
      + taruh(campur(1300, 1010, masukK(0.25)), 1430, Q.kerabat('budhe', { tanya: tanya(t2), lihat: -1, t }), { s: 1.2, a: -12 })
      + taruh(campur(-300, 130, masukK(0.05)), 1790, Q.kerabat('om', { tanya: tanya(t1), lihat: 1, t }), { s: 1.5, a: 8 })
      + taruh(campur(1350, 860, masukK(0.15)), 1870, Q.kerabat('tante', { tanya: tanya(t3), lihat: -1, t }), { s: 1.5, a: -5 })
      + balonWaktu(t, t1, 99, 330, 440, K.hari7.tanya[0], { ex: -120 })
      + balonWaktu(t, t2, 99, 740, 620, K.hari7.tanya[1], { ex: 150 })
      + balonWaktu(t, t3, 99, 420, 820, K.hari7.tanya[2], { ekor: 'kanan' })
      + hud(t, K.meteran.hari7, meter, { kedip: t > t3 + 0.4 ? 1 : 0 });
  }

  // ───────── 5b. HARI 7: GRUP CHAT KOST ─────────
  function hp(t) {
    const W = T.hp; const a = amp('L5b', W.vo, t);
    let e = X.ekspresi('damai', { buka: 1, lihat: [1, 0], alis: [6, 12], mulut: { w: 24, h: 0, c: 4, gigi: 0 } });
    if (t > W.vo) e = bicara(e, a);
    const anak = rebahan(1000, 1040, { skala: 0.95, ekspresi: berkedip(e, t, 1.2), ekor: 60, kiri: { tangan: [-110, 250] }, kanan: { tangan: [60, -150], bentuk: 'genggam' } });
    const selimut = `<path d="M1240 1000Q1250 960 1300 958H1540Q1574 960 1574 1000V1132H1240Z" fill="#E58C9B"/>`;
    const ph = pantul(fase(t, W.mulai + 0.15, 0.45));
    const pesan = fase(t, W.pesan, 1.1);
    return kamera([1150, 900, 1.0], RUMAH.kamar({ malam: true }) + `<rect x="-600" y="-700" width="3400" height="3600" fill="#14286B" opacity="0.32"/>`
      + `<ellipse cx="900" cy="1000" rx="260" ry="160" fill="#BFE0FF" opacity="0.22"/>` + anak + selimut)
      + taruh(700, 700, Q.hpGrup({ nama: K.grup.nama, pesan: K.grup.pesan, p: pesan, t }), { s: 0.9 * ph, a: 4 * (1 - ph) })
      + hud(t, K.meteran.hari7, 1, { kedip: 1 })
      + teks(K.hari7.teks, 1440, t, W.teks);
  }

  // ───────── 6. PAMIT: BEKAL DARI IBU ─────────
  function pamit(t) {
    const W = T.pamit; const ix = 330; const is = 1.08; const iy = 1440 - 580 * is; const tx = 600; const ty = 1480;
    const peluk = mulus(fase(t, W.peluk, 0.45)); const ax = campur(860, 560, peluk); const ay = 1450 - 580;
    const bekal = [Q.toples(), Q.botolSambal(), taruh(0, 0, Q.toples(), { s: 0.8 })];
    const masukB = W.bekal.map((b) => fase(t, b, 0.45));
    const gembung = masukB.reduce((m, q) => m + (q >= 1 ? 1 : 0), 0) / 3;
    const dalam = W.bekal.map((b, i) => masukB[i] >= 1 ? taruh([-70, 10, 80][i], [-210, -230, -200][i], bekal[i], { s: 0.9, a: [-12, 6, 14][i] }) : '').join('');
    const melayang = W.bekal.map((b, i) => { const q = masukB[i]; if (q <= 0 || q >= 1) return ''; const x = campur(ix + 150, tx + [-70, 10, 80][i], q); const y = campur(iy + 100, ty - 210, q) - 220 * sin(Math.PI * q); return taruh(x, y, bekal[i], { s: 0.9, a: q * 360 }); }).join('');
    // Ibu
    const kirim = W.bekal.reduce((m, b) => Math.max(m, sin(Math.PI * fase(t, b - 0.2, 0.5))), 0);
    let ie = X.EKSPRESI.bahagia; if (t > W.vo) ie = bicara(X.ekspresi('damai', { buka: 1, lihat: [1, 0], mulut: { w: 32, h: 0, c: 14, gigi: 0 } }), amp(iK('bawa'), W.vo, t));
    if (t > W.peluk) ie = X.ekspresi('damai', { buka: 0.05, mulut: { w: 30, h: 0, c: 14, gigi: 0 }, pipi: 0.8 });
    let ika = campur([150, 120], [190, -20], kirim); let iki = [-104, 250];
    if (peluk > 0) { ika = campur(ika, [150, 160], peluk); }
    const ibu = X.berdiri({ tokoh: 'ibu', x: ix, y: iy, skala: is, ekspresi: berkedip(ie, t, 1.1), miringKepala: 4 + peluk * 6, kiri: { tangan: iki }, kanan: { tangan: ika, bentuk: 'genggam' } });
    // Anak
    let ae = X.ekspresi('damai', { buka: 1, lihat: [-1, 0.4], mulut: { w: 26, h: 0, c: 10, gigi: 0 } });
    if (t > W.vo + 1.2) ae = X.ekspresi('damai', { buka: 1, lihat: [-1, 0], alis: [8, 12], kilau: 1, pupil: 1.3, mulut: { w: 30, h: 0, c: 8, gigi: 0 } });
    if (peluk > 0.5) ae = X.ekspresi('damai', { buka: 0.05, alis: [8, 12], mulut: { w: 30, h: 0, c: 12, gigi: 0 }, pipi: 0.9 });
    if (t > W.voAnak) ae = bicara(ae, amp('L6', W.voAnak, t));
    const aki = campur([-104, 258], [-200, 120], peluk); const aka = campur([104, 258], [-60, 160], peluk);
    const anak = X.berdiri({ x: ax, y: ay, skala: 1.0, ekspresi: berkedip(ae, t, 0.5), miring: -6 * peluk, miringKepala: -10 * peluk, ekor: 10 - peluk * 20, kiri: { tangan: aki, bentuk: 'santai' }, kanan: { tangan: aka, bentuk: 'santai' } });
    // Lengan ibu yang memeluk, digambar di atas badan anak.
    const lenganPeluk = peluk > 0.3 ? X.lenganSaja({ tokoh: 'ibu', x: ix, y: iy, skala: is, sisi: 1, tangan: [(ax + 90 - ix) / is, (ay + 60 - iy) / is], bentuk: 'santai', putar: -60 }) : '';
    const air = peluk > 0.6 ? [0, 1].map((i) => { const f = ((t - W.peluk) * 0.9 + i * 0.5) % 1; return `<path d="M0 -12Q10 2 0 8Q-10 2 0 -12Z" fill="#9FD3F7" transform="translate(${ax - 50 + i * 60} ${ay - 150 + f * 50}) scale(1.4)" opacity="${1 - f}"/>`; }).join('') : '';
    return kamera([600, 900, 1.15], RUMAH.gambar({ pintu: 1 })
      + bayangan(ix, iy + 580 * is + 6, 150) + ibu + bayangan(ax, ay + 586, 140) + anak + lenganPeluk + air
      + taruh(tx, ty, Q.tas(dalam, gembung)) + melayang
      + (peluk > 0.5 ? [[ix + 120, iy - 260], [ax + 40, ay - 280]].map(([x, y], i) => `<path d="M0 0C-14 -18 -40 -6 -30 14C-22 30 0 40 0 40C0 40 22 30 30 14C40 -6 14 -18 0 0Z" fill="#E8604F" transform="translate(${x} ${y - ((t * 0.7 + i * 0.5) % 1) * 60}) scale(${0.9 + 0.1 * sin(t * 6 + i)})" opacity="${0.9}"/>`).join('') : ''))
      + balonWaktu(t, W.vo - 0.1, W.peluk + 0.2, 440, 320, K.pamit.ibu, { nama: 'Ibu', ex: -150 })
      + balonWaktu(t, W.voAnak - 0.05, T.kost.mulai - 0.3, 760, 420, [K.pamit.anak], { warna: '#1F55C4', isi: '#fff', ex: -80 });
  }

  // ───────── 7. KEMBALI KE KOST ─────────
  function kost(t) {
    const W = T.kost; const rebah = t > W.rebah; const a = amp('L7', W.vo, t);
    const meter = mulus(fase(t, W.meter, 1.7));
    let isi;
    if (!rebah) {
      const reg = pantul(fase(t, W.mulai + 0.3, 0.5));
      const e = bicara(X.EKSPRESI.sumringah, a);
      isi = bayangan(1180, 1426, 150) + X.berdiri({ x: 1180, y: 1420 - 580 * 1.05, skala: 1.05, ekspresi: berkedip(e, t, 0.2), miringKepala: sin(t * 4) * 3, ekor: sin(t * 6) * 12, kiri: { tangan: campur([-104, 258], [-170, -100], reg), bentuk: 'buka' }, kanan: { tangan: campur([104, 258], [170, -100], reg), bentuk: 'buka' } });
    } else {
      const jatuh = pantul(fase(t, W.rebah, 0.5)); const rindu = mulus(fase(t, W.baris2, 0.4));
      let e = X.lebur(X.ekspresi('sumringah', {}), X.ekspresi('damai', { buka: 1, lihat: [0.6, 1], alis: [8, 12], mulut: { w: 28, h: 0, c: 8, gigi: 0 } }), rindu);
      e = bicara(berkedip(e, t, 0.9), a);
      isi = rebahan(1150, 1080 - 50 * (1 - jatuh), { skala: 0.98, ekspresi: e, ekor: 60, kiri: { tangan: [-110, 250] }, kanan: { tangan: campur([110, 250], [40, 200], rindu) } });
    }
    const tas = Q.tas(taruh(-70, -210, Q.toples(), { s: 0.9, a: -12 }) + taruh(10, -230, Q.botolSambal(), { s: 0.9, a: 6 }) + taruh(80, -200, Q.toples(), { s: 0.72, a: 14 }), 1);
    return kamera([1240, 1040, 1.15], RUANG.gambar({ pintu: 0.2 }) + isi + taruh(1520, 1480, tas, { s: 0.95 })
      + (rebah ? ledakan(1150, 1000, fase(t, W.rebah, 0.4), 12, 300, '#FFC93C') : ''))
      + (t > W.meter - 0.2 ? hud(t, K.meteran.diKost, meter, { masuk: W.meter - 0.2, judul: K.meteran.judulAkhir, kedip: meter > 0.99 ? 1 : 0 }) : '')
      + teks([K.kost[0]], 1480, t, W.vo + 0.1) + teks([K.kost[1]], 1600, t, W.baris2);
  }

  // ───────── 8. LOGO DAN AJAKAN ─────────
  function logo(t) {
    const W = T.logo; const m = W.mulai; const P = K.penutup;
    const p1 = pantul(fase(t, m + 0.2, 0.5)); const o2 = mulus(fase(t, m + 0.4, 0.3)); const o3 = mulus(fase(t, m + 0.7, 0.3)); const lambai = sin(t * 11) * 26;
    const kartu = `<rect width="1080" height="1930" fill="${B}"/><circle cx="540" cy="1660" r="520" fill="#0E2E7A"/><circle cx="540" cy="1660" r="390" fill="#1A45A8"/>
      ${taruh(540, 350, `<g transform="scale(0.27) translate(-427 -443)">${ASET['logo/logo-nusa-lambang-putih']}</g>`, { s: p1 })}
      <text x="540" y="552" text-anchor="middle" font-family="Belleza" font-size="68" letter-spacing="7" fill="#fff" opacity="${o2}">NUSA PROPERTY</text>
      <g opacity="${o3}"><text x="540" y="700" text-anchor="middle" font-size="70" font-weight="900" fill="#FFC93C">${P.tanya}</text>
        <text x="540" y="790" text-anchor="middle" font-size="54" font-weight="700" fill="#fff">${P.ajakan}</text>
        <text x="540" y="880" text-anchor="middle" font-size="38" font-weight="600" fill="#A9C3F7">${P.akun}</text></g>
      ${X.berdiri({ x: 540, y: campur(2100, 1390, keluar(fase(t, m + 0.2, 0.45))), skala: 1.3, ekspresi: X.EKSPRESI.sumringah, miringKepala: sin(t * 5.5) * 4, ekor: sin(t * 6) * 10, kanan: { tangan: [150 + lambai * 0.7, -70], bentuk: 'buka', putar: lambai * 0.8 }, kiri: { tangan: [-150, 120], bentuk: 'genggam', pegang: pegang(Q.toples(), [-150, 150], -8, 0.95) } })}`;
    const naik = keluar(fase(t, m, 0.4));
    return kost(Math.min(t, m)) + `<g transform="translate(0 ${1930 * (1 - naik)})">${kartu}</g>`;
  }

  const urut = [['koper', koper], ['tiba', tiba], ['makan', makan], ['kulkas', kulkas], ['cucian', cucian], ['hari3', hari3], ['hari7', hari7], ['hp', hp], ['pamit', pamit], ['kost', kost], ['logo', logo]];
  // Pergantian adegan: sapuan miring kuning dan biru. Logo naik dari bawah, tanpa sapuan.
  function sapuan(t) {
    return urut.slice(1, -1).map(([n]) => { const p = (t - T[n].mulai + 0.2) / 0.42; if (p <= 0 || p >= 1) return ''; const x = campur(-2500, 1500, p * p * (3 - 2 * p));
      return `<g transform="translate(${x} 0)"><path d="M-60 -20H1900L1640 1940H-320Z" fill="#FFC93C"/><path d="M60 -20H1780L1520 1940H-200Z" fill="${B}"/></g>`; }).join('');
  }
  function gambar(t) { let pilih = urut[0]; for (const u of urut) if (t >= T[u[0]].mulai) pilih = u; return pilih[1](t) + sapuan(t); }
  return { gambar, urut };
})();
