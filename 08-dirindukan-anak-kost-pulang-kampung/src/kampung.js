// Benda dan tokoh pendukung khusus video ini: koper, lauk, bekal ibu, kerabat, dan HP grup chat.
// Titik (0, 0) di tengah dasar benda kecuali disebutkan lain.
globalThis.KAMPUNG = (() => {
  const B = '#00184F';
  const r = (n) => Math.round(n * 10) / 10;
  const kotak = (x, y, w, h, f, rx = 0, l = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${l}/>`;
  const uap = (x, y, t, n = 3, u = 1, o = 0.85) => `<g fill="none" stroke="#fff" stroke-width="${8 * u}" stroke-linecap="round" opacity="${o}">${Array.from({ length: n }, (_, i) => {
    const dx = (i - (n - 1) / 2) * 30 * u; const a = Math.sin(t * 4 + i * 2) * 8 * u;
    return `<path d="M${r(x + dx)} ${y}Q${r(x + dx - 12 * u + a)} ${r(y - 20 * u)} ${r(x + dx)} ${r(y - 40 * u)}T${r(x + dx)} ${r(y - 80 * u)}"/>`;
  }).join('')}</g>`;

  // ───────── KOPER ─────────
  // Koper rebah dilihat dari samping. Engsel tutup di ujung kiri.
  // tutup: sudut tutup dalam derajat (0 = rapat, negatif = terbuka). isi: SVG yang menyembul di celah. gembung: 0 sampai 1.
  function koper({ tutup = 0, isi = '', gembung = 0, zip = 1 } = {}) {
    const g = gembung * 14;
    const dasar = `<path d="M-262 -96Q-270 -${48 + g} -262 -6Q-262 0 -250 0H250Q262 0 262 -6Q270 -${48 + g} 262 -96Z" fill="#E8604F"/>
      <path d="M-240 -40H240" stroke="#C94838" stroke-width="10" stroke-linecap="round"/>
      ${kotak(-180, -96, 30, 96, '#FFC93C', 4)}${kotak(150, -96, 30, 96, '#FFC93C', 4)}
      <circle cx="-220" cy="6" r="14" fill="#2A3768"/><circle cx="220" cy="6" r="14" fill="#2A3768"/>`;
    const tutupnya = `<g transform="rotate(${tutup} -262 -96)"><path d="M-262 -96Q-270 -${140 + g} -250 -186H250Q270 -${140 + g} 262 -96Z" fill="#F0735F"/>
      <path d="M-230 -150H230" stroke="#E8604F" stroke-width="10" stroke-linecap="round"/>
      ${kotak(-180, -186, 30, 90, '#FFC93C', 4)}${kotak(150, -186, 30, 90, '#FFC93C', 4)}
      ${kotak(-60, -206, 120, 30, '#2A3768', 14)}${kotak(-40, -200, 80, 14, '#F0735F', 7)}
      <g transform="translate(200 -150) rotate(8)"><path d="M0 0L-30 -12" stroke="#2A3768" stroke-width="4"/>${kotak(-80, -30, 60, 40, '#FFF3C4', 6)}<circle cx="-30" cy="-12" r="5" fill="#2A3768"/></g></g>`;
    const ujung = -258 + 516 * zip;
    const resleting = tutup > -1 ? `<path d="M-258 -96H${r(ujung)}" stroke="#2A3768" stroke-width="6" stroke-dasharray="10 6"/>${kotak(r(ujung - 26), -104, 26, 18, '#FFC93C', 5)}` : '';
    return `<g><ellipse cx="0" cy="12" rx="290" ry="20" fill="#A9763F" opacity="0.25"/>${dasar}${isi}${tutupnya}${resleting}</g>`;
  }
  // Kaus kaki bergaris yang menyembul keluar dari koper.
  const kausKaki = () => `<g><path d="M-14 0V-74Q-14 -86 -2 -86H20Q30 -86 30 -74V-24Q30 -6 44 0L64 6Q78 12 74 26Q70 36 56 34L6 26Q-14 22 -14 0Z" fill="#FFC93C"/>
    <path d="M-14 -66H30M-14 -46H30" stroke="#1F55C4" stroke-width="9"/><path d="M-14 -86H30V-76H-14Z" fill="#fff"/></g>`;

  // ───────── LAUK ─────────
  const piring = (rx = 100) => `<ellipse cx="0" cy="0" rx="${rx}" ry="${rx * 0.22}" fill="#DCE7F5"/><ellipse cx="0" cy="-4" rx="${rx * 0.92}" ry="${rx * 0.19}" fill="#fff"/>`;
  const bakulNasi = (t = 0) => `<g>${uap(0, -150, t, 3, 0.8)}<ellipse cx="0" cy="-86" rx="86" ry="56" fill="#fff"/><ellipse cx="-20" cy="-108" rx="30" ry="16" fill="#F4F6FB"/>
    <path d="M-88 -80H88L66 0H-66Z" fill="#D9A55B"/>${[-60, -30, 0, 30, 60].map((x) => `<path d="M${x} -80L${x * 0.75} 0" stroke="#B9823E" stroke-width="5"/>`).join('')}
    ${[-56, -30].map((y) => `<path d="M${-88 - y * 0.27} ${y}H${88 + y * 0.27}" stroke="#B9823E" stroke-width="5"/>`).join('')}${kotak(-92, -88, 184, 16, '#B9823E', 8)}</g>`;
  const paha = (a) => `<g transform="rotate(${a})"><path d="M-8 -10Q-60 -40 -56 -4Q-52 28 -10 12Z" fill="#C97A2C"/><path d="M-6 -4L40 -2" stroke="#F4E3C6" stroke-width="16" stroke-linecap="round"/><circle cx="44" cy="-8" r="10" fill="#F4E3C6"/><circle cx="46" cy="6" r="10" fill="#F4E3C6"/><path d="M-46 -12Q-36 -22 -22 -18" stroke="#E5A34F" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
  const piringAyam = () => `<g>${piring(104)}<g transform="translate(-40 -26)">${paha(-12)}</g><g transform="translate(32 -24) scale(-1 1)">${paha(-8)}</g><g transform="translate(-4 -50)">${paha(4)}</g></g>`;
  const tempe = (a) => `<g transform="rotate(${a})">${kotak(-34, -16, 68, 32, '#E7B54E', 8)}${[-18, 0, 18].map((x, i) => `<circle cx="${x}" cy="${(i % 2) * 8 - 4}" r="4" fill="#C98A2E"/>`).join('')}</g>`;
  const piringTempe = () => `<g>${piring(96)}<g transform="translate(-32 -22)">${tempe(-8)}</g><g transform="translate(34 -20)">${tempe(10)}</g><g transform="translate(0 -44)">${tempe(-2)}</g></g>`;
  const mangkukSayur = (t = 0) => `<g>${uap(0, -110, t, 3, 0.7)}<ellipse cx="0" cy="-78" rx="84" ry="20" fill="#F2D58A"/>
    ${[[-44, -80, '#F0832D'], [-10, -84, '#5FA672'], [26, -78, '#F0832D'], [52, -84, '#5FA672'], [4, -74, '#FFF3C4']].map(([x, y, w]) => `<circle cx="${x}" cy="${y}" r="11" fill="${w}"/>`).join('')}
    <path d="M-88 -78Q0 -44 88 -78Q84 -12 40 0H-40Q-84 -12 -88 -78Z" fill="#F4F6FB"/><path d="M-80 -50Q0 -22 80 -50" fill="none" stroke="#1F55C4" stroke-width="7"/></g>`;
  const cobek = () => `<g><path d="M-70 -40Q0 -20 70 -40Q66 0 40 0H-40Q-66 0 -70 -40Z" fill="#5B5550"/><ellipse cx="0" cy="-40" rx="70" ry="16" fill="#6E6862"/><ellipse cx="0" cy="-40" rx="56" ry="11" fill="#D9372B"/>
    ${[-24, 4, 26].map((x) => `<circle cx="${x}" cy="-42" r="4" fill="#F08A4B"/>`).join('')}<path d="M30 -48L84 -96" stroke="#6E6862" stroke-width="20" stroke-linecap="round"/></g>`;
  const gelasTeh = () => `<g><path d="M-30 -96H30L24 0H-24Z" fill="#F7E9C8" opacity="0.5"/><path d="M-27 -70H27L24 0H-24Z" fill="#B5652B" opacity="0.9"/><path d="M-30 -96H30L24 0H-24Z" fill="none" stroke="#fff" stroke-width="5" opacity="0.8"/></g>`;
  // Semua lauk di atas meja makan. Koordinat mengikuti RUMAH.mejaMakan (permukaan meja y = 1040).
  // p: 0 sampai 1 seberapa banyak lauk yang sudah muncul (untuk animasi lauk berdatangan).
  function laukMeja(t = 0, p = 1) {
    const daftar = [
      [100, 1036, bakulNasi(t)], [300, 1034, piringAyam()], [500, 1036, mangkukSayur(t)], [670, 1034, piringTempe()],
      [190, 1060, cobek()], [600, 1064, gelasTeh()], [400, 1066, `<g>${piring(90)}<ellipse cx="0" cy="-20" rx="56" ry="24" fill="#fff"/></g>`],
    ];
    return daftar.map(([x, y, isi], i) => {
      const q = Math.min(1, Math.max(0, p * daftar.length - i)); if (q <= 0) return '';
      const s = q >= 1 ? 1 : 1 - Math.exp(-6.5 * q) * Math.cos(q * 12);
      return `<g transform="translate(${x} ${y}) scale(${r(s * 100) / 100})">${isi}</g>`;
    }).join('');
  }

  // ───────── BEKAL DARI IBU ─────────
  const toples = () => `<g><path d="M-58 -150H58V-10Q58 0 48 0H-48Q-58 0 -58 -10Z" fill="#D8ECF7" opacity="0.85"/>
    ${Array.from({ length: 16 }, (_, i) => `<rect x="${-46 + (i % 4) * 24}" y="${-120 + Math.floor(i / 4) * 28}" width="22" height="10" rx="4" fill="${i % 3 ? '#C9772A' : '#9E5A1E'}" transform="rotate(${(i * 37) % 60 - 30} ${-35 + (i % 4) * 24} ${-115 + Math.floor(i / 4) * 28})"/>`).join('')}
    <path d="M-58 -150H58V-10Q58 0 48 0H-48Q-58 0 -58 -10Z" fill="none" stroke="#fff" stroke-width="6" opacity="0.8"/>${kotak(-64, -178, 128, 34, '#E8483F', 10)}<path d="M-40 -136V-20" stroke="#fff" stroke-width="8" opacity="0.5" stroke-linecap="round"/></g>`;
  const botolSambal = () => `<g><path d="M-38 -150Q-38 -170 -22 -176V-196H22V-176Q38 -170 38 -150V-8Q38 0 30 0H-30Q-38 0 -38 -8Z" fill="#C8281E"/>${kotak(-26, -220, 52, 30, '#2A3768', 8)}
    ${kotak(-34, -118, 68, 60, '#FFF3C4', 6)}<path d="M-20 -96H20M-14 -80H14" stroke="#C8281E" stroke-width="6" stroke-linecap="round"/><path d="M-24 -150V-20" stroke="#fff" stroke-width="6" opacity="0.35" stroke-linecap="round"/></g>`;
  // Tas jinjing kain. isi: SVG yang menyembul dari atas tas.
  const tas = (isi = '', gembung = 0) => `<g>${isi}<path d="M-${150 + gembung * 12} -220Q-${156 + gembung * 16} -110 -140 0H140Q${156 + gembung * 16} -110 ${150 + gembung * 12} -220Z" fill="#1F55C4"/>
    <path d="M-90 -220Q-90 -330 0 -330Q90 -330 90 -220" fill="none" stroke="#173F97" stroke-width="18" stroke-linecap="round"/>
    <path d="M-150 -196H150" stroke="#3B72E0" stroke-width="12"/><circle cx="0" cy="-110" r="40" fill="#FFC93C"/><path d="M-16 -108L-2 -94L20 -124" stroke="#1F55C4" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;

  // ───────── CUCIAN TERLIPAT ─────────
  const lipatan = (t = 0, kilau = 1) => {
    const w = [['#FFFFFF', '#CBD6EA'], ['#F3A8B4', '#D98391'], ['#3B72E0', '#2654B5'], ['#FFC93C', '#E0A51D'], ['#58B79B', '#3C937A']];
    const bintang = (x, y, u) => `<path d="M0 -${u}Q${u * 0.14} -${u * 0.14} ${u} 0Q${u * 0.14} ${u * 0.14} 0 ${u}Q-${u * 0.14} ${u * 0.14} -${u} 0Q-${u * 0.14} -${u * 0.14} 0 -${u}Z" fill="#fff" transform="translate(${x} ${y})"/>`;
    return `<g>${w.map(([a, b], i) => `<g transform="translate(${(i % 2) * 8 - 4} ${-i * 34})">${kotak(-110, -34, 220, 36, a, 10)}<path d="M-100 -16H100" stroke="${b}" stroke-width="5" stroke-linecap="round"/></g>`).join('')}
      ${kilau > 0 ? [[-140, -150, 26], [130, -110, 20], [90, -210, 16]].map(([x, y, u], i) => bintang(x, y, u * kilau * (0.6 + 0.4 * Math.abs(Math.sin(t * 5 + i))))).join('') : ''}</g>`;
  };

  // ───────── BARANG TITIPAN DI HARI KETIGA ─────────
  const kantongGula = () => `<g><path d="M-50 -120Q-56 -60 -48 0H48Q56 -60 50 -120Z" fill="#F4F6FB"/><path d="M-50 -120Q-30 -136 -10 -122Q10 -136 30 -122Q44 -134 50 -120" fill="#E1E8F2"/>
    ${kotak(-36, -84, 72, 44, '#1F55C4', 8)}<text y="-55" text-anchor="middle" font-size="22" font-weight="900" fill="#fff">GULA</text></g>`;
  const kunciMotor = () => `<g><circle cx="0" cy="0" r="22" fill="none" stroke="#9AA9BC" stroke-width="7"/><path d="M14 14L60 60M44 44L56 36M52 52L64 44" stroke="#9AA9BC" stroke-width="9" stroke-linecap="round"/><rect x="-40" y="-70" width="40" height="52" rx="12" fill="#E8483F"/></g>`;
  // Kasur gulung yang dipikul.
  const kasurGulung = () => `<g><rect x="-170" y="-70" width="340" height="140" rx="70" fill="#F3A8B4"/>${[-110, -40, 30, 100].map((x) => `<path d="M${x} -66V66" stroke="#E58C9B" stroke-width="8"/>`).join('')}<ellipse cx="170" cy="0" rx="40" ry="70" fill="#F7C3CB"/><path d="M150 0a20 30 0 1 0 40 0a12 18 0 1 0 -24 0" fill="none" stroke="#E58C9B" stroke-width="6"/></g>`;

  // ───────── KERABAT ─────────
  // Setengah badan, gaya lebih sederhana dari tokoh utama. Titik (0, 0) di pangkal leher.
  // jenis: 'om' (kumis, kemeja batik hijau), 'tante' (rambut keriting, baju ungu), 'budhe' (kerudung, baju cokelat).
  // tanya: 0 sampai 1, mulut membuka dan alis naik.
  function kerabat(jenis, { tanya = 0, lihat = 0, t = 0 } = {}) {
    const S = {
      om: { kulit: '#D9A07A', baju: '#3F8253', motif: '#A7D7B2', rambut: '#2B2220' },
      tante: { kulit: '#EDB98F', baju: '#8E6BC4', motif: '#C9B5EC', rambut: '#3A2622' },
      budhe: { kulit: '#E0A77E', baju: '#9C6B45', motif: '#E7C9A6', rambut: '#F1E2C6' },
    }[jenis];
    const kepala = jenis === 'budhe'
      ? `<path d="M-96 -110C-100 -200 -50 -236 0 -236C50 -236 100 -200 96 -110C96 -40 70 20 0 30C-70 20 -96 -40 -96 -110Z" fill="${S.rambut}"/>`
      : jenis === 'tante'
        ? `${[[-74, -170], [-40, -206], [0, -216], [40, -206], [74, -170], [-86, -120], [86, -120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="40" fill="${S.rambut}"/>`).join('')}`
        : `<path d="M-78 -150C-78 -206 -40 -222 0 -222C40 -222 78 -206 78 -150Q60 -180 0 -184Q-60 -180 -78 -150Z" fill="${S.rambut}"/>`;
    const naik = tanya * 10; const ma = 1 - tanya * 0.15;
    const wajah = `<ellipse cx="0" cy="-118" rx="76" ry="88" fill="${S.kulit}"/>
      ${jenis === 'budhe' ? `<path d="M-80 -150C-70 -200 -30 -212 0 -212C30 -212 70 -200 80 -150Q40 -178 0 -178Q-40 -178 -80 -150Z" fill="${S.rambut}"/><path d="M-76 -150Q0 -186 76 -150" fill="none" stroke="#E2CFAD" stroke-width="8"/>` : ''}
      ${jenis === 'tante' ? `<path d="M-74 -150Q-40 -196 0 -186Q40 -196 74 -150Q40 -170 0 -162Q-40 -170 -74 -150Z" fill="${S.rambut}"/>` : ''}
      ${[-1, 1].map((s) => `<ellipse cx="${s * 30 + lihat * 6}" cy="-126" rx="${9 * ma + 2}" ry="${11 * ma + 2}" fill="#221A2B"/><circle cx="${s * 30 + lihat * 6 + 3}" cy="-130" r="3.5" fill="#fff"/>
        <path d="M${s * 16} ${-150 - naik}Q${s * 30} ${-160 - naik} ${s * 44} ${-152 - naik + s * 0}" fill="none" stroke="#2A1A17" stroke-width="7" stroke-linecap="round"/>`).join('')}
      <ellipse cx="-48" cy="-92" rx="14" ry="8" fill="#E57B6A" opacity="0.4"/><ellipse cx="48" cy="-92" rx="14" ry="8" fill="#E57B6A" opacity="0.4"/>
      <path d="M-4 -110Q-8 -100 4 -99" fill="none" stroke="#B9754F" stroke-width="5" stroke-linecap="round"/>
      ${tanya > 0.1 ? `<ellipse cx="0" cy="-70" rx="${12 + tanya * 6}" ry="${4 + tanya * 12}" fill="#7C2430"/>` : `<path d="M-18 -74Q0 -62 18 -74" fill="none" stroke="#5E2B2A" stroke-width="6" stroke-linecap="round"/>`}
      ${jenis === 'om' ? `<path d="M-30 -88Q-14 -96 0 -88Q14 -96 30 -88Q20 -78 0 -84Q-20 -78 -30 -88Z" fill="${S.rambut}"/>` : ''}
      ${jenis === 'tante' ? `<circle cx="-78" cy="-96" r="7" fill="#FFC93C"/><circle cx="78" cy="-96" r="7" fill="#FFC93C"/>` : ''}`;
    const badan = `<path d="M-130 200C-130 80 -90 20 -40 10Q0 30 40 10C90 20 130 80 130 200Z" fill="${S.baju}"/>
      ${jenis === 'om' ? [[-80, 110], [-40, 70], [60, 90], [90, 150], [-20, 150], [30, 180]].map(([x, y]) => `<path d="M${x - 14} ${y}L${x} ${y - 14}L${x + 14} ${y}L${x} ${y + 14}Z" fill="${S.motif}"/>`).join('') + '<path d="M-40 12L0 60L40 12" fill="none" stroke="#2D6B41" stroke-width="8" stroke-linejoin="round"/>' : ''}
      ${jenis === 'tante' ? '<path d="M-40 10Q0 48 40 10" fill="none" stroke="#C9B5EC" stroke-width="10"/>' : ''}
      ${jenis === 'budhe' ? `<path d="M-110 120C-120 40 -80 -10 -60 -30H60C80 -10 120 40 110 120Q0 150 -110 120Z" fill="${S.rambut}"/>` : ''}`;
    const goyang = Math.sin(t * 3 + jenis.length) * 2;
    return `<g transform="rotate(${goyang})">${jenis === 'budhe' ? '' : kepala}${badan}${jenis === 'budhe' ? kepala : ''}${wajah}</g>`;
  }

  // ───────── HP GRUP CHAT ─────────
  // Tampilan generik, tidak meniru aplikasi tertentu. Titik (0, 0) di tengah HP. p: 0 sampai 1 pesan bermunculan.
  function hpGrup({ nama, pesan, p = 1, t = 0 }) {
    const W = 380; const H = 760;
    let y = -H / 2 + 190;
    const isi = pesan.map((m, i) => {
      const q = Math.min(1, Math.max(0, p * pesan.length - i)); const yy = y;
      if (m.foto) { y += 230; return q <= 0 ? '' : `<g transform="translate(-150 ${yy}) scale(${q})" opacity="${q}"><text x="0" y="0" font-size="20" font-weight="800" fill="#E8604F">${m.dari}</text>${kotak(0, 10, 230, 190, '#fff', 18)}${kotak(12, 22, 206, 166, '#14275F', 12)}
        <g transform="translate(115 150) scale(0.62)">${BENDA.mangkuk(t)}</g><circle cx="190" cy="46" r="12" fill="#FFE9A8"/></g>`; }
      const lebar = Math.min(300, Math.max(...m.baris.map((b) => TEKS.lebar(b, 26, 600))) + 40); const tinggi = m.baris.length * 32 + 44;
      y += tinggi + 26;
      const kanan = m.saya; const x = kanan ? W / 2 - 24 - lebar : -W / 2 + 24;
      return q <= 0 ? '' : `<g transform="translate(${x} ${yy}) scale(${q})" opacity="${q}">${kotak(0, 0, lebar, tinggi, kanan ? '#1F55C4' : '#fff', 20)}
        ${m.dari ? `<text x="20" y="28" font-size="20" font-weight="800" fill="${m.warna || '#E8604F'}">${m.dari}</text>` : ''}
        ${m.baris.map((b, j) => `<text x="20" y="${(m.dari ? 58 : 36) + j * 32}" font-size="26" font-weight="600" fill="${kanan ? '#fff' : B}">${b}</text>`).join('')}</g>`;
    }).join('');
    return `<g><rect x="${-W / 2 - 22}" y="${-H / 2 - 22}" width="${W + 44}" height="${H + 44}" rx="56" fill="#16224F"/>
      <clipPath id="layar-grup"><rect x="${-W / 2}" y="${-H / 2}" width="${W}" height="${H}" rx="38"/></clipPath>
      <g clip-path="url(#layar-grup)">${kotak(-W / 2, -H / 2, W, H, '#E6EEF9')}
        ${kotak(-W / 2, -H / 2, W, 140, '#00184F')}<circle cx="${-W / 2 + 64}" cy="${-H / 2 + 86}" r="34" fill="#FFC93C"/>
        <path d="M${-W / 2 + 46} ${-H / 2 + 104}V${-H / 2 + 80}L${-W / 2 + 64} ${-H / 2 + 66}L${-W / 2 + 82} ${-H / 2 + 80}V${-H / 2 + 104}Z" fill="#00184F"/>
        <text x="${-W / 2 + 114}" y="${-H / 2 + 82}" font-size="30" font-weight="800" fill="#fff">${nama}</text>
        <text x="${-W / 2 + 114}" y="${-H / 2 + 114}" font-size="20" font-weight="600" fill="#A9C3F7">12 anggota</text>
        ${isi}</g>
      <rect x="-50" y="${-H / 2 - 6}" width="100" height="22" rx="11" fill="#16224F"/></g>`;
  }

  return { koper, kausKaki, laukMeja, bakulNasi, piringAyam, piringTempe, mangkukSayur, cobek, gelasTeh, toples, botolSambal, tas, lipatan, kantongGula, kunciMotor, kasurGulung, kerabat, hpGrup, uap };
})();
