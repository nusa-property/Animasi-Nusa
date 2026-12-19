// Lorong kost dalam ruang 3D sederhana. Setiap frame, semua titik diproyeksikan ulang
// dari posisi kamera, sehingga gerak maju-mundur kamera punya perspektif yang benar.
// Satuan ruang: meter. Sumbu x ke kanan, y ke atas, z menjauh dari kamera.
globalThis.buatLorong = (wadah, { warna, aksen }) => {
  const NS = 'http://www.w3.org/2000/svg';
  const LEBAR = 2.4;
  const TINGGI = 2.75;
  const UJUNG = 14.6; // dinding belakang
  const XK = -LEBAR / 2;
  const XN = LEBAR / 2;
  const kam = { x: 0, y: 1.58, z: -1, yaw: 0, pitch: 0, f: 760, cx: 540, cy: 1010 };

  // Pintu 01, 03, 05 di kiri; 02, 04, 06 di kanan; berselang-seling makin jauh.
  const PINTU = [
    { sisi: -1, z: 2.6 }, { sisi: 1, z: 4.3 }, { sisi: -1, z: 6.3 },
    { sisi: 1, z: 8.0 }, { sisi: -1, z: 10.0 }, { sisi: 1, z: 11.7 },
  ].map((p, i) => ({ ...p, nomor: String(i + 1).padStart(2, '0'), aksen: aksen[i], lebar: 0.86, tinggi: 2.05 }));
  const LAMPU = [1.5, 5.3, 9.1, 12.9];

  const el = (tag, attr = {}, induk = wadah) => {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attr)) e.setAttribute(k, v);
    induk.appendChild(e);
    return e;
  };

  // ───────── PROYEKSI ─────────
  function keKamera([X, Y, Z]) {
    const dx = X - kam.x; const dy = Y - kam.y; const dz = Z - kam.z;
    const c = Math.cos(kam.yaw); const s = Math.sin(kam.yaw);
    const x = dx * c - dz * s; const z1 = dx * s + dz * c;
    const cp = Math.cos(kam.pitch); const sp = Math.sin(kam.pitch);
    return [x, dy * cp - z1 * sp, dy * sp + z1 * cp];
  }
  const DEKAT = 0.06;
  const potongTitik = (a, b) => {
    const t = (DEKAT - a[2]) / (b[2] - a[2]);
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, DEKAT];
  };
  // Memotong poligon pada bidang dekat kamera supaya titik di belakang kamera tidak terbalik.
  function potongDekat(titik) {
    const hasil = [];
    for (let i = 0; i < titik.length; i += 1) {
      const a = titik[i]; const b = titik[(i + 1) % titik.length];
      const aIn = a[2] >= DEKAT; const bIn = b[2] >= DEKAT;
      if (aIn) hasil.push(a);
      if (aIn !== bIn) hasil.push(potongTitik(a, b));
    }
    return hasil;
  }
  const keLayar = ([x, y, z]) => [kam.cx + (kam.f * x) / z, kam.cy - (kam.f * y) / z];
  const titikLayar = (p) => keLayar(keKamera(p));
  const kedalaman = (p) => keKamera(p)[2];
  function teksPoligon(titik3d) {
    const t = potongDekat(titik3d.map(keKamera));
    if (t.length < 3) return '';
    return t.map((p) => keLayar(p).map((n) => n.toFixed(1)).join(',')).join(' ');
  }
  function aturGaris(e, a3, b3) {
    let a = keKamera(a3); let b = keKamera(b3);
    if (a[2] < DEKAT && b[2] < DEKAT) { e.setAttribute('visibility', 'hidden'); return; }
    if (a[2] < DEKAT) a = potongTitik(a, b);
    if (b[2] < DEKAT) b = potongTitik(b, a);
    const [p, q] = [keLayar(a), keLayar(b)];
    e.setAttribute('visibility', 'visible');
    e.setAttribute('x1', p[0].toFixed(1)); e.setAttribute('y1', p[1].toFixed(1));
    e.setAttribute('x2', q[0].toFixed(1)); e.setAttribute('y2', q[1].toFixed(1));
  }

  // Persegi panjang di dinding samping (z0..z1, y0..y1 pada x tertentu), di lantai, dan di plafon.
  const dindingSamping = (x, z0, z1, y0, y1) => [[x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0]];
  const datar = (x0, x1, z0, z1, y = 0) => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
  const elips = (cx, cz, rx, rz, y, n = 28) => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [cx + rx * Math.cos(a), y, cz + rz * Math.sin(a)];
  });

  // ───────── WARNA ─────────
  const W = {
    plafon: '#3E4A6E', dinding: '#C9D2E4', dindingBawah: '#97A7C6', garisDinding: '#00184F',
    plint: '#6F80A6', lantai: '#CDBFA8', nat: '#B8A990', belakang: '#BEC8DD', kusen: '#EEF1F6',
    pintu: warna.biru, pintuSisi: '#000B29', panel: '#163374',
  };
  const KESET = ['#7C5A47', '#4F6B5A', '#8A4D57', '#5A5F86', '#7A6A44', '#4E6A86'];

  // ───────── ELEMEN ─────────
  const defs = el('defs');
  defs.innerHTML = `
    <filter id="lr-blur-besar" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="34"/></filter>
    <filter id="lr-blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16"/></filter>
    <radialGradient id="lr-vinyet" cx="50%" cy="54%" r="72%">
      <stop offset="0.5" stop-color="#030817" stop-opacity="0"/>
      <stop offset="1" stop-color="#030817" stop-opacity="0.6"/>
    </radialGradient>
    <radialGradient id="lr-gelap" gradientUnits="userSpaceOnUse" cx="540" cy="740" r="980">
      <stop offset="0" stop-color="#02050F" stop-opacity="0"/>
      <stop offset="0.16" stop-color="#02050F" stop-opacity="0.15"/>
      <stop offset="0.5" stop-color="#02050F" stop-opacity="0.82"/>
      <stop offset="1" stop-color="#02050F" stop-opacity="0.94"/>
    </radialGradient>
    <linearGradient id="lr-langit" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0A1533"/><stop offset="1" stop-color="#1C2D59"/>
    </linearGradient>`;

  const g = {};
  g.belakang = el('polygon', { fill: W.belakang });
  g.belakangBawah = el('polygon', { fill: W.dindingBawah });
  g.jendela = el('polygon', { fill: W.kusen });
  g.langit = el('polygon', { fill: 'url(#lr-langit)' });
  g.bulan = el('circle', { fill: '#F4EBD0' });
  g.bintang = [[-0.32, 1.95], [0.1, 1.82], [0.34, 2.0], [-0.12, 1.62], [0.4, 1.55]].map(([x, y]) => ({ x, y, e: el('circle', { fill: '#FFFFFF', opacity: 0.8 }) }));
  g.palangJendela = el('polygon', { fill: W.kusen });
  g.plafon = el('polygon', { fill: W.plafon });
  g.garisPlafon = el('g', { stroke: '#36415F', 'stroke-width': 3 });
  const garisPlafon = [];
  for (let z = -2.6; z <= UJUNG; z += 1.2) garisPlafon.push({ a: [XK, TINGGI, z], b: [XN, TINGGI, z], e: el('line', {}, g.garisPlafon) });
  g.lantai = el('polygon', { fill: W.lantai });
  g.nat = el('g', { stroke: W.nat, 'stroke-width': 2.5 });
  const garisNat = [];
  for (const x of [-0.6, 0, 0.6]) garisNat.push({ a: [x, 0, -4], b: [x, 0, UJUNG], e: el('line', {}, g.nat) });
  for (let z = -3.6; z <= UJUNG; z += 0.6) garisNat.push({ a: [XK, 0, z], b: [XN, 0, z], e: el('line', {}, g.nat) });
  g.genangan = LAMPU.map(() => el('polygon', { fill: '#FFF0CF', opacity: 0.3, filter: 'url(#lr-blur-besar)' }));

  const sisiDinding = [-1, 1].map((s) => {
    const x = s * LEBAR / 2;
    return {
      s, x,
      atas: el('polygon', { fill: W.dinding }),
      bawah: el('polygon', { fill: W.dindingBawah }),
      garis: el('polygon', { fill: W.garisDinding }),
      plint: el('polygon', { fill: W.plint }),
    };
  });

  // Keset di depan setiap pintu, dan sandal di depan beberapa pintu.
  g.keset = PINTU.map((_, i) => el('polygon', { fill: KESET[i] }));
  const SANDAL = [
    { pintu: 0, dx: 0.42, dz: -0.75, warna: '#2F6FD6', putar: 0.35 },
    { pintu: 3, dx: 0.45, dz: 0.75, warna: '#D9534A', putar: -0.5 },
    { pintu: 4, dx: 0.4, dz: -0.7, warna: '#3A3F4F', putar: 0.2 },
  ];
  const bentukSandal = (cx, cz, putar) => {
    const n = 20; const t = [];
    for (let i = 0; i < n; i += 1) {
      const a = (i / n) * Math.PI * 2;
      const lebar = 0.05 * (Math.sin(a) > 0 ? 1.05 : 0.85);
      const x = lebar * Math.cos(a); const z = 0.135 * Math.sin(a);
      t.push([cx + x * Math.cos(putar) - z * Math.sin(putar), 0.005, cz + x * Math.sin(putar) + z * Math.cos(putar)]);
    }
    return t;
  };
  const taliSandal = (cx, cz, putar) => [[-0.046, -0.02], [0, 0.085], [0.046, -0.02]].map(([x, z]) => [cx + x * Math.cos(putar) - z * Math.sin(putar), 0.01, cz + x * Math.sin(putar) + z * Math.cos(putar)]);
  g.sandal = SANDAL.map((s) => ({
    ...s,
    sol: [0, 1].map(() => el('polygon', { fill: s.warna })),
    tali: [0, 1].map(() => el('polyline', { fill: 'none', stroke: '#F2F2F2', 'stroke-width': 3, 'stroke-linejoin': 'round' })),
  }));

  // Pintu: kusen, lubang angin, meteran listrik, lubang pintu (cahaya kamar), daun pintu, nomor, gagang, tumpahan cahaya.
  const pintu = PINTU.map((p, i) => {
    const kelompok = el('g');
    const tumpahan = el('polygon', { fill: p.aksen, opacity: 0, filter: 'url(#lr-blur)' }, kelompok);
    const meteran = el('polygon', { fill: '#D9DDE4' }, kelompok);
    const layarMeteran = el('polygon', { fill: '#7FC79A' }, kelompok);
    const kusen = el('polygon', { fill: W.kusen }, kelompok);
    const roster = el('polygon', { fill: '#5E6B8C' }, kelompok);
    const celahRoster = [0, 1, 2, 3].map(() => el('polygon', { fill: '#2A3352' }, kelompok));
    const lubang = el('polygon', { fill: '#FFE9C4' }, kelompok);
    const cahayaDalam = el('polygon', { fill: p.aksen, opacity: 0.5 }, kelompok);
    const klip = el('clipPath', { id: `lr-klip-${i}` }, defs);
    const klipPoli = el('polygon', {}, klip);
    const daunG = el('g', {}, kelompok);
    const daun = el('polygon', { fill: W.pintu }, daunG);
    const tebal = el('polygon', { fill: W.pintuSisi }, daunG);
    const panel = [0, 1].map(() => el('polygon', { fill: 'none', stroke: W.panel, 'stroke-width': 3 }, daunG));
    const pelat = el('polygon', { fill: '#FFFFFF' }, daunG);
    const nomor = el('text', { 'font-family': 'Montserrat', 'font-weight': 800, 'font-size': 100, 'text-anchor': 'middle', fill: warna.biru }, daunG);
    nomor.textContent = p.nomor;
    const gagang = el('polygon', { fill: '#C9CED8' }, daunG);
    const penghuni = el('g', {}, kelompok); // tempat karakter yang melongok (untuk penutup)
    return { ...p, indeks: i, daunG, melongok: 0, kelompok, tumpahan, meteran, layarMeteran, kusen, roster, celahRoster, lubang, cahayaDalam, klipPoli, daun, tebal, panel, pelat, nomor, gagang, penghuni, buka: 0, nyala: 0 };
  });

  g.lampu = LAMPU.map(() => ({
    pendar: el('polygon', { fill: '#FFF3DA', opacity: 0.4, filter: 'url(#lr-blur)' }),
    rangka: el('polygon', { fill: '#DADFE8' }),
    tabung: el('polygon', { fill: '#FFFDF5' }),
  }));
  g.vinyet = el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: 'url(#lr-vinyet)', 'pointer-events': 'none' });
  // Lorong menggelap, kecuali di sekitar satu lampu yang tetap menyala (lihat perbarui).
  g.gelap = el('rect', { x: 0, y: 0, width: 1080, height: 1920, fill: 'url(#lr-gelap)', opacity: 0, 'pointer-events': 'none' });
  const gradGelap = defs.querySelector('#lr-gelap');

  // Titik di bidang daun pintu: u dari engsel ke ujung bebas (0..lebar), v tinggi (meter).
  // Engsel di sisi yang jauh dari kamera. Pintu membuka ke arah lorong sampai 95 derajat,
  // jadi daunnya mengayun ke arah kamera dan cahaya kamar terlihat dari lubang pintu.
  const sudutDaun = (p) => p.buka * (Math.PI / 180) * 95;
  function titikDaun(p, u, v) {
    const a = sudutDaun(p);
    return [p.sisi * LEBAR / 2 - p.sisi * u * Math.sin(a), v, p.z + p.lebar / 2 - u * Math.cos(a)];
  }

  // Memetakan kotak lokal (lebar x tinggi) ke jajar genjang hasil proyeksi tiga titik.
  function matriksAfin(p00, p10, p01, lebarLokal, tinggiLokal) {
    const a = (p10[0] - p00[0]) / lebarLokal; const b = (p10[1] - p00[1]) / lebarLokal;
    const c = (p01[0] - p00[0]) / tinggiLokal; const d = (p01[1] - p00[1]) / tinggiLokal;
    return `matrix(${a} ${b} ${c} ${d} ${p00[0]} ${p00[1]})`;
  }

  function perbaruiPintu(p) {
    const xd = p.sisi * (LEBAR / 2 - 0.003);
    const z0 = p.z - p.lebar / 2; const z1 = p.z + p.lebar / 2;
    // Meteran token listrik di samping pintu, di sisi yang dekat kamera.
    p.meteran.setAttribute('points', teksPoligon(dindingSamping(xd, z0 - 0.42, z0 - 0.24, 1.42, 1.68)));
    p.layarMeteran.setAttribute('points', teksPoligon(dindingSamping(p.sisi * (LEBAR / 2 - 0.004), z0 - 0.39, z0 - 0.27, 1.58, 1.64)));
    p.kusen.setAttribute('points', teksPoligon(dindingSamping(xd, z0 - 0.07, z1 + 0.07, 0, p.tinggi + 0.08)));
    // Lubang angin (roster) di atas pintu.
    p.roster.setAttribute('points', teksPoligon(dindingSamping(xd, z0, z1, p.tinggi + 0.16, p.tinggi + 0.38)));
    p.celahRoster.forEach((e, j) => {
      const za = z0 + 0.06 + j * 0.2; const zb = za + 0.14;
      e.setAttribute('points', teksPoligon(dindingSamping(p.sisi * (LEBAR / 2 - 0.004), za, zb, p.tinggi + 0.2, p.tinggi + 0.34)));
    });
    const lubang = teksPoligon(dindingSamping(p.sisi * (LEBAR / 2 - 0.004), z0, z1, 0, p.tinggi));
    p.lubang.setAttribute('points', lubang);
    p.klipPoli.setAttribute('points', lubang);
    p.cahayaDalam.setAttribute('points', lubang);
    p.cahayaDalam.setAttribute('opacity', 0.25 + 0.35 * p.nyala);

    const d = [[0, 0], [p.lebar, 0], [p.lebar, p.tinggi], [0, p.tinggi]].map(([u, v]) => titikDaun(p, u, v));
    // buka negatif: pintu membuka ke dalam kamar, jadi daunnya hanya terlihat lewat lubang pintu.
    if (p.buka < 0) p.daunG.setAttribute('clip-path', `url(#lr-klip-${p.indeks})`); else p.daunG.removeAttribute('clip-path');
    p.daun.setAttribute('points', teksPoligon(d));
    // Tebal daun pintu terlihat saat pintu berputar.
    const a = sudutDaun(p);
    const [nx, nz] = [p.sisi * Math.cos(a) * 0.045, -Math.sin(a) * 0.045];
    const ujung = [[p.lebar, 0], [p.lebar, p.tinggi]].map(([u, v]) => titikDaun(p, u, v));
    const ujungTebal = ujung.map(([X, Y, Z]) => [X - nx, Y, Z - nz]);
    p.tebal.setAttribute('points', teksPoligon([ujung[0], ujung[1], ujungTebal[1], ujungTebal[0]]));
    p.panel.forEach((e, j) => {
      const [v0, v1] = j === 0 ? [1.12, 1.9] : [0.15, 0.98];
      e.setAttribute('points', teksPoligon([[0.14, v0], [p.lebar - 0.14, v0], [p.lebar - 0.14, v1], [0.14, v1]].map(([u, v]) => titikDaun(p, u, v))));
    });
    // Pelat nomor di tengah panel atas. Di pintu kiri, arah u berlawanan dengan arah baca.
    const pu0 = p.lebar / 2 - 0.15; const pu1 = p.lebar / 2 + 0.15;
    const pl = [[pu0, 1.48], [pu1, 1.48], [pu1, 1.7], [pu0, 1.7]].map(([u, v]) => titikDaun(p, u, v));
    p.pelat.setAttribute('points', teksPoligon(pl));
    // Pelat nomor hanya terlihat dari sisi luar daun pintu. Sisi mana yang menghadap kamera
    // dihitung dari arah permukaan daun, jadi nomor tidak pernah tampil terbalik.
    const normal = [-p.sisi * Math.cos(a), Math.sin(a)];
    const tengah = titikDaun(p, p.lebar / 2, 1.5);
    const hadap = normal[0] * (kam.x - tengah[0]) + normal[1] * (kam.z - tengah[2]);
    const sisiLuar = p.buka < 0 ? 0 : Math.min(1, Math.max(0, hadap * 6)) * (1 - Math.min(1, Math.max(0, (a * 180 / Math.PI - 45) / 20)));
    p.pelat.setAttribute('opacity', sisiLuar);
    p.nomor.setAttribute('opacity', sisiLuar);
    if (sisiLuar > 0 && Math.min(...pl.map(kedalaman)) > DEKAT * 2) {
      const [ua, ub] = p.sisi < 0 ? [pu1 - 0.02, pu0 + 0.02] : [pu0 + 0.02, pu1 - 0.02];
      const [a0, b0, c0] = [titikDaun(p, ua, 1.68), titikDaun(p, ub, 1.68), titikDaun(p, ua, 1.5)].map(titikLayar);
      p.nomor.setAttribute('x', 150); p.nomor.setAttribute('y', 112);
      p.nomor.setAttribute('transform', matriksAfin(a0, b0, c0, 300, 130));
      p.nomor.setAttribute('visibility', 'visible');
    } else p.nomor.setAttribute('visibility', 'hidden');
    const gu = p.lebar - 0.09; // gagang di sisi bebas, jauh dari engsel
    p.gagang.setAttribute('points', teksPoligon([[gu - 0.035, 0.98], [gu + 0.02, 0.98], [gu + 0.02, 1.02], [gu - 0.035, 1.02]].map(([u, v]) => titikDaun(p, u, v))));

    // Cahaya kamar tumpah ke lantai lorong.
    const panjang = 1.4 * p.buka;
    const xIn = p.sisi * LEBAR / 2; const xOut = xIn - p.sisi * panjang;
    p.tumpahan.setAttribute('points', teksPoligon([[xIn, 0.01, z0], [xIn, 0.01, z1], [xOut, 0.01, z1 + 0.5 * p.buka], [xOut, 0.01, z0 - 0.15 * p.buka]]));
    p.tumpahan.setAttribute('opacity', 0.42 * p.buka);

    // Penghuni berdiri di ambang pintu lalu mencondongkan badan ke lorong.
    // Ukurannya dibesarkan sedikit untuk pintu yang jauh supaya wajahnya tetap terbaca.
    if (p.melongok > 0 && p.penghuni.firstChild) {
      const m = p.melongok;
      const kaki = [p.sisi * (LEBAR / 2 - 0.02 - 0.12 * m), 0, p.z - 0.12];
      const dalam = kedalaman(kaki);
      if (dalam > DEKAT * 4) {
        const [x, y] = titikLayar(kaki);
        const besar = 1.1 + Math.max(0, dalam - 4) * 0.085;
        const s = (kam.f * (1.62 / 960) * besar) / dalam;
        p.penghuni.setAttribute('visibility', 'visible');
        p.penghuni.setAttribute('opacity', Math.min(1, m * 2.5).toFixed(3));
        p.penghuni.firstChild.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)}) rotate(${(-p.sisi * 9 * m).toFixed(2)}) translate(0 -700)`);
      } else p.penghuni.setAttribute('visibility', 'hidden');
    } else p.penghuni.setAttribute('visibility', 'hidden');
  }

  // Memasang gambar penghuni (karakter berdiri, titik (0,0) di pangkal leher, telapak di y 700).
  function pasangPenghuni(i, svg) {
    pintu[i].penghuni.innerHTML = `<g>${svg}</g>`;
  }

  function perbarui(st) {
    Object.assign(kam, st.kamera);
    PINTU.forEach((_, i) => { pintu[i].buka = st.pintu?.[i] ?? 0; pintu[i].nyala = st.nyala?.[i] ?? 0; pintu[i].melongok = st.melongok?.[i] ?? 0; });

    g.plafon.setAttribute('points', teksPoligon(datar(XK, XN, -4, UJUNG, TINGGI)));
    garisPlafon.forEach((n) => aturGaris(n.e, n.a, n.b));
    g.lantai.setAttribute('points', teksPoligon(datar(XK, XN, -4, UJUNG)));
    garisNat.forEach((n) => aturGaris(n.e, n.a, n.b));
    g.belakang.setAttribute('points', teksPoligon([[XK, 0, UJUNG], [XN, 0, UJUNG], [XN, TINGGI, UJUNG], [XK, TINGGI, UJUNG]]));
    g.belakangBawah.setAttribute('points', teksPoligon([[XK, 0, UJUNG], [XN, 0, UJUNG], [XN, 1.0, UJUNG], [XK, 1.0, UJUNG]]));
    g.jendela.setAttribute('points', teksPoligon([[-0.62, 1.12, UJUNG], [0.62, 1.12, UJUNG], [0.62, 2.28, UJUNG], [-0.62, 2.28, UJUNG]]));
    g.langit.setAttribute('points', teksPoligon([[-0.56, 1.18, UJUNG], [0.56, 1.18, UJUNG], [0.56, 2.22, UJUNG], [-0.56, 2.22, UJUNG]]));
    g.palangJendela.setAttribute('points', teksPoligon([[-0.02, 1.18, UJUNG], [0.02, 1.18, UJUNG], [0.02, 2.22, UJUNG], [-0.02, 2.22, UJUNG]]));
    const posBulan = [0.3, 1.98, UJUNG];
    const [bx, by] = titikLayar(posBulan);
    g.bulan.setAttribute('cx', bx); g.bulan.setAttribute('cy', by);
    g.bulan.setAttribute('r', (0.09 * kam.f) / kedalaman(posBulan));
    for (const b of g.bintang) {
      const pos = [b.x, b.y, UJUNG];
      const [x, y] = titikLayar(pos);
      b.e.setAttribute('cx', x); b.e.setAttribute('cy', y); b.e.setAttribute('r', (0.012 * kam.f) / kedalaman(pos));
    }

    for (const d of sisiDinding) {
      d.atas.setAttribute('points', teksPoligon(dindingSamping(d.x, -4, UJUNG, 0, TINGGI)));
      d.bawah.setAttribute('points', teksPoligon(dindingSamping(d.x, -4, UJUNG, 0, 1.0)));
      d.garis.setAttribute('points', teksPoligon(dindingSamping(d.x, -4, UJUNG, 0.98, 1.04)));
      d.plint.setAttribute('points', teksPoligon(dindingSamping(d.x, -4, UJUNG, 0, 0.1)));
    }
    LAMPU.forEach((z, i) => {
      const kedip = st.kedip?.[i] ?? 1;
      g.genangan[i].setAttribute('points', teksPoligon(elips(0, z, 1.0, 1.4, 0.002)));
      g.genangan[i].setAttribute('opacity', 0.3 * (0.3 + 0.7 * kedip));
      const l = g.lampu[i];
      l.rangka.setAttribute('points', teksPoligon(datar(-0.09, 0.09, z - 0.62, z + 0.62, TINGGI - 0.001)));
      l.tabung.setAttribute('points', teksPoligon(datar(-0.045, 0.045, z - 0.58, z + 0.58, TINGGI - 0.04)));
      l.tabung.setAttribute('fill', kedip > 0.5 ? '#FFFDF5' : '#A9B0BF');
      l.pendar.setAttribute('points', teksPoligon(elips(0, z, 0.5, 0.9, TINGGI - 0.01)));
      l.pendar.setAttribute('opacity', 0.42 * kedip);
    });
    PINTU.forEach((p, i) => {
      const xIn = p.sisi * LEBAR / 2; const xOut = xIn - p.sisi * 0.5;
      g.keset[i].setAttribute('points', teksPoligon(datar(Math.min(xIn, xOut), Math.max(xIn, xOut), p.z - 0.36, p.z + 0.36, 0.006).map(([x, y, z]) => [x - p.sisi * 0.04, y, z])));
    });
    for (const s of g.sandal) {
      const p = PINTU[s.pintu];
      const cx = p.sisi * (LEBAR / 2 - s.dx); const cz = p.z + s.dz;
      [[cx - 0.06, cz, s.putar], [cx + 0.065, cz + 0.04, s.putar + 0.12]].forEach(([x, z, r], j) => {
        s.sol[j].setAttribute('points', teksPoligon(bentukSandal(x, z, r)));
        const tali = potongDekat(taliSandal(x, z, r).map(keKamera));
        s.tali[j].setAttribute('points', tali.length === 3 ? tali.map((q) => keLayar(q).map((n) => n.toFixed(1)).join(',')).join(' ') : '');
      });
    }
    pintu.forEach(perbaruiPintu);
    // Pintu yang jauh digambar lebih dulu supaya pintu dekat menutupinya.
    [...pintu].sort((a, b) => kedalaman([b.sisi, 1, b.z]) - kedalaman([a.sisi, 1, a.z])).forEach((p) => wadah.insertBefore(p.kelompok, g.lampu[0].pendar));
    const [lx, ly] = titikLayar([0, TINGGI - 0.05, LAMPU[0]]);
    gradGelap.setAttribute('cx', lx.toFixed(1)); gradGelap.setAttribute('cy', (ly + 120).toFixed(1));
    g.gelap.setAttribute('opacity', st.gelap ?? 0);
  }

  return { perbarui, pasangPenghuni, titikLayar, kedalaman, pintu, PINTU, LAMPU, LEBAR, TINGGI, kamera: kam };
};
