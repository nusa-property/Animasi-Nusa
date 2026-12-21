// Rumah di kampung. Dinding krem hangat dan lantai tegel, supaya langsung terasa beda dari kamar kost yang biru.
// Dunia selebar 3300, garis lantai di y = 1330. Kamera memilih bagian yang terlihat:
//   0-560 pintu depan, 600-980 jendela krepyak, 1000-1620 ruang keluarga,
//   1700-2500 ruang makan, 2600-3300 dapur dengan kulkas.
// kamar() adalah kamar tidur di rumah, dunia tersendiri selebar 2200.
globalThis.RUMAH = (() => {
  const C = {
    dinding: '#F8E6C8', dindingBawah: '#EBCD9F', lisDinding: '#FFF6E6', lantai: '#EBD9BE', lantaiGaris: '#D8C09C', motif: '#D2B286',
    kayu: '#B9773F', kayuGelap: '#8B5428', kayuTerang: '#D69A5E', daun: '#5FA672', daunGelap: '#3F8253',
    biru: '#00184F', biruTerang: '#1F55C4', kuning: '#FFC93C', merah: '#E8604F', putih: '#FFFFFF', bayang: '#A9763F',
  };
  const kotak = (x, y, w, h, f, rx = 0, l = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${l}/>`;
  const bayangan = (x, y, l, o = 0.25) => `<ellipse cx="${x}" cy="${y}" rx="${l}" ry="${l * 0.08}" fill="${C.bayang}" opacity="${o}"/>`;

  // Dinding, lambris, lantai tegel. Dipakai rumah dan kamar.
  function dasar(lebar, dinding = C.dinding) {
    const garisY = [1440, 1580, 1750, 1960];
    const tegel = [];
    garisY.forEach((y, i) => {
      const atas = i ? garisY[i - 1] : 1334; const lebarTegel = 150 + i * 40;
      for (let x = -600 + (i % 2) * lebarTegel / 2; x < lebar + 600; x += lebarTegel) {
        tegel.push(`<path d="M${x} ${atas}V${y}" stroke="${C.lantaiGaris}" stroke-width="5"/>`);
        const cx = x + lebarTegel / 2; const cy = (atas + y) / 2; const u = (y - atas) * 0.26;
        tegel.push(`<path d="M${cx} ${cy - u}L${cx + u * 1.3} ${cy}L${cx} ${cy + u}L${cx - u * 1.3} ${cy}Z" fill="${C.motif}" opacity="0.55"/>`);
      }
    });
    return `${kotak(-600, -700, lebar + 1200, 2100, dinding)}${kotak(-600, 1080, lebar + 1200, 250, C.dindingBawah)}
      ${kotak(-600, 1066, lebar + 1200, 20, C.lisDinding)}
      ${kotak(-600, 1330, lebar + 1200, 1500, C.lantai)}${tegel.join('')}
      ${garisY.map((y) => `<path d="M-600 ${y}H${lebar + 600}" stroke="${C.lantaiGaris}" stroke-width="5"/>`).join('')}
      ${kotak(-600, 1306, lebar + 1200, 28, C.kayuGelap)}`;
  }

  // ───────── PINTU DEPAN ─────────
  // buka: 0 tertutup sampai 1 terbuka. Di baliknya teras yang terang.
  function pintuDepan(buka = 0) {
    const panel = (x, y, w, h) => `${kotak(x, y, w, h, C.kayu, 10)}${kotak(x + 12, y + 12, w - 24, h - 24, C.kayuTerang, 6)}`;
    return `<g>${kotak(96, 586, 392, 748, C.kayuGelap, 10)}
      <g>${kotak(120, 610, 344, 722, '#CFEBFF')}<path d="M120 1060H464V1332H120Z" fill="#E7D3A8"/>
        <path d="M120 1060Q200 980 290 1030Q360 960 464 1020V1060H120Z" fill="${C.daun}"/><circle cx="210" cy="760" r="56" fill="#FFF3C4"/>
        <path d="M330 1060V990M330 1000Q300 960 270 970M330 1010Q370 970 400 984" stroke="${C.daunGelap}" stroke-width="10" fill="none" stroke-linecap="round"/></g>
      <g transform="translate(120 0) scale(${1 - buka * 0.74} 1)">${kotak(0, 610, 344, 722, C.kayu, 4)}
        ${panel(34, 650, 128, 300)}${panel(182, 650, 128, 300)}${panel(34, 980, 128, 310)}${panel(182, 980, 128, 310)}
        <circle cx="300" cy="972" r="14" fill="${C.kuning}"/><rect x="292" y="990" width="16" height="30" rx="6" fill="${C.kayuGelap}"/></g>
      ${kotak(60, 1310, 468, 24, '#9C6B45', 6)}</g>`;
  }

  // ───────── JENDELA KREPYAK ─────────
  function jendela(x, y, malam = false) {
    const daunJendela = (dx, s) => `<g transform="translate(${dx} 0) scale(${s} 1)">${kotak(0, 0, 120, 360, '#6FA9B8', 6)}${Array.from({ length: 11 }, (_, i) => kotak(12, 18 + i * 30, 96, 16, '#5A8F9E', 4)).join('')}</g>`;
    return `<g transform="translate(${x} ${y})">${daunJendela(-126, 1)}${daunJendela(486, -1)}
      ${kotak(0, 0, 360, 360, C.putih, 10)}${kotak(18, 18, 324, 324, malam ? '#1C2E66' : '#BFE3FF', 4)}
      ${malam ? '<circle cx="250" cy="96" r="30" fill="#FFE9A8"/>' : `<path d="M18 342V230Q80 170 150 214Q230 150 342 210V342Z" fill="${C.daun}"/><path d="M18 342V280Q120 250 190 290Q260 250 342 276V342Z" fill="${C.daunGelap}"/><circle cx="96" cy="96" r="34" fill="#FFF3C4"/>`}
      ${kotak(172, 18, 16, 324, C.putih)}${kotak(18, 172, 324, 16, C.putih)}${kotak(-20, 352, 400, 24, C.putih, 8)}</g>`;
  }

  // ───────── RUANG KELUARGA ─────────
  // Foto keluarga: siluet sederhana, tidak memakai wajah siapa pun.
  const fotoKeluarga = (x, y) => `<g transform="translate(${x} ${y}) rotate(-1.5)">${kotak(8, 10, 300, 220, C.bayang, 10, 'opacity="0.3"')}${kotak(0, 0, 300, 220, C.kayuGelap, 10)}${kotak(16, 16, 268, 188, '#F4E9D6', 4)}
    ${[[80, 120, '#963329', 34], [150, 104, '#2A3768', 38], [220, 126, '#1F55C4', 28]].map(([cx, cy, w, u]) => `<circle cx="${cx}" cy="${cy - u * 1.4}" r="${u * 0.7}" fill="#D9A47C"/><path d="M${cx - u * 1.1} 204Q${cx - u * 1.1} ${cy - u * 0.4} ${cx} ${cy - u * 0.4}Q${cx + u * 1.1} ${cy - u * 0.4} ${cx + u * 1.1} 204Z" fill="${w}"/>`).join('')}</g>`;
  const jamDinding = (x, y) => `<g transform="translate(${x} ${y})"><circle cx="5" cy="8" r="74" fill="${C.bayang}" opacity="0.3"/><circle r="74" fill="${C.kayuGelap}"/><circle r="60" fill="#FFF8EC"/>
    ${Array.from({ length: 12 }, (_, i) => `<path d="M0 -52V${i % 3 ? -46 : -40}" stroke="${C.kayuGelap}" stroke-width="${i % 3 ? 4 : 7}" stroke-linecap="round" transform="rotate(${i * 30})"/>`).join('')}
    <path d="M0 6V-28" stroke="${C.biru}" stroke-width="8" stroke-linecap="round" transform="rotate(120)"/><path d="M0 8V-42" stroke="${C.biru}" stroke-width="6" stroke-linecap="round"/><circle r="7" fill="${C.merah}"/></g>`;
  // Sofa panjang bersarung kain hijau, tampak depan. Dudukan di y = 1150.
  const sofa = (x) => `<g transform="translate(${x} 0)">${bayangan(300, 1328, 330)}
    ${kotak(0, 900, 600, 250, '#4E8A60', 40)}${kotak(30, 930, 540, 180, '#5FA672', 30)}
    ${[0, 1, 2].map((i) => kotak(40 + i * 178, 950, 164, 150, '#6DB57F', 24)).join('')}
    ${kotak(-40, 1010, 90, 230, '#4E8A60', 36)}${kotak(550, 1010, 90, 230, '#4E8A60', 36)}${kotak(20, 1120, 560, 120, '#5FA672', 22)}
    ${kotak(20, 1238, 20, 80, C.kayuGelap, 6)}${kotak(560, 1238, 20, 80, C.kayuGelap, 6)}
    <g transform="translate(120 1000) rotate(-8)">${kotak(-50, -50, 100, 100, C.kuning, 24)}<path d="M-30 -30L30 30M30 -30L-30 30" stroke="#E5A91F" stroke-width="6" stroke-linecap="round"/></g></g>`;
  const pot = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${bayangan(0, 0, 70)}<path d="M-56 -120H56L44 0H-44Z" fill="${C.merah}"/>${kotak(-64, -136, 128, 26, '#C94838', 10)}
    <path d="M0 -136C-10 -220 -80 -260 -110 -300C-60 -290 -20 -250 0 -200C10 -270 50 -330 100 -350C70 -300 30 -240 14 -136Z" fill="${C.daun}"/><path d="M0 -136C20 -200 70 -230 120 -236C80 -210 40 -170 20 -136Z" fill="${C.daunGelap}"/></g>`;

  // ───────── RUANG MAKAN ─────────
  // Meja makan bertaplak, tampak depan. Permukaan meja di y = 1050. isi: SVG di atas meja (lauk).
  const kursi = (x) => `<g transform="translate(${x} 0)">${kotak(-70, 830, 140, 220, C.kayuGelap, 14)}${kotak(-52, 852, 104, 176, C.kayu, 8)}${kotak(-22, 852, 44, 176, C.kayuTerang, 6)}</g>`;
  const mejaMakan = (x, isi = '', kursiBelakang = true) => `<g transform="translate(${x} 0)">${bayangan(380, 1326, 420)}
    ${kursiBelakang ? `${kursi(170)}${kursi(590)}` : ''}
    ${kotak(30, 1060, 30, 266, C.kayuGelap, 8)}${kotak(700, 1060, 30, 266, C.kayuGelap, 8)}
    <path d="M-10 1040H770L790 1180Q760 1196 730 1180Q700 1196 670 1180Q640 1196 610 1180Q580 1196 550 1180Q520 1196 490 1180Q460 1196 430 1180Q400 1196 370 1180Q340 1196 310 1180Q280 1196 250 1180Q220 1196 190 1180Q160 1196 130 1180Q100 1196 70 1180Q40 1196 10 1180Q-16 1196 -30 1180Z" fill="#FFF7EA"/>
    ${Array.from({ length: 8 }, (_, i) => kotak(-4 + i * 98, 1040, 48, 140, '#F2B6A8', 0, 'opacity="0.5"')).join('')}
    ${Array.from({ length: 3 }, (_, i) => kotak(-10, 1066 + i * 44, 790, 22, '#F2B6A8', 0, 'opacity="0.35"')).join('')}
    ${kotak(-14, 1030, 788, 22, '#FFFFFF', 11)}${isi}</g>`;
  const lampuGantung = (x, nyala = 1) => `<g transform="translate(${x} -190)"><path d="M0 -500V560" stroke="${C.kayuGelap}" stroke-width="6"/>
    ${nyala ? `<path d="M-60 640L-300 1230H300L60 640Z" fill="#FFE9A8" opacity="${0.14 * nyala}"/>` : ''}<path d="M-90 640Q-90 560 0 556Q90 560 90 640Z" fill="${C.biruTerang}"/><ellipse cx="0" cy="642" rx="34" ry="16" fill="#FFF3C4"/></g>`;
  const kalender = (x, y) => `<g transform="translate(${x} ${y})">${kotak(6, 10, 150, 190, C.bayang, 10, 'opacity="0.3"')}${kotak(0, 0, 150, 190, C.putih, 10)}<path d="M0 10Q0 0 10 0H140Q150 0 150 10V46H0Z" fill="${C.biruTerang}"/>
    ${Array.from({ length: 20 }, (_, i) => kotak(15 + (i % 5) * 26, 62 + Math.floor(i / 5) * 30, 17, 17, i === 11 ? C.merah : '#E4DCCB', 4)).join('')}<path d="M36 -8V12M114 -8V12" stroke="${C.biru}" stroke-width="7" stroke-linecap="round"/></g>`;

  // ───────── DAPUR ─────────
  // Kulkas dua pintu. buka: 0 sampai 1, pintu bawah membuka ke kiri dan isinya bercahaya.
  function kulkas(x, buka = 0) {
    const isi = buka < 0.02 ? '' : `<g>${kotak(24, 672, 292, 630, '#FFFBEA', 6)}<path d="M24 672H316V1302H24Z" fill="#FFF3C4" opacity="${0.7 * buka}"/>
      ${[880, 1080].map((y) => kotak(24, y, 292, 12, '#CFE3F5')).join('')}
      ${[64, 104, 144].map((cx) => `<ellipse cx="${cx}" cy="852" rx="18" ry="22" fill="#FFF6E2" stroke="#E9D8B4" stroke-width="3"/>`).join('')}
      ${kotak(178, 770, 50, 108, C.merah, 10)}${kotak(184, 756, 38, 20, '#C94838', 6)}${kotak(240, 796, 64, 82, '#8FD0A0', 12)}
      <path d="M44 1078Q50 1000 96 1000Q140 1000 146 1078Z" fill="${C.daun}"/><path d="M70 1010Q96 960 120 1010" stroke="${C.daunGelap}" stroke-width="7" fill="none"/>
      ${kotak(170, 994, 124, 84, '#F0A35B', 14)}<path d="M176 1016H288" stroke="#fff" stroke-width="6" opacity="0.7"/>
      ${kotak(44, 1186, 70, 104, '#F4F6FB', 10)}${kotak(52, 1172, 54, 20, C.biruTerang, 6)}${kotak(136, 1206, 74, 84, C.kuning, 14)}${kotak(228, 1206, 70, 84, '#F3A8B4', 14)}</g>`;
    return `<g transform="translate(${x} 0)">${bayangan(170, 1328, 190)}
      ${kotak(0, 330, 340, 998, '#DDE7F2', 26)}${kotak(12, 344, 316, 970, '#EEF4FA', 20)}
      ${kotak(12, 344, 316, 300, '#F6FAFD', 18)}<path d="M286 430V560" stroke="#B9C8D9" stroke-width="12" stroke-linecap="round"/>
      ${isi}
      <g transform="translate(12 0) scale(${1 - buka * 1.6} 1)">${kotak(0, 660, 316, 654, '#F6FAFD', 18)}<path d="M274 720V900" stroke="#B9C8D9" stroke-width="12" stroke-linecap="round"/>
        ${kotak(40, 760, 90, 60, C.kuning, 8)}${kotak(150, 790, 60, 60, C.merah, 30)}</g>
      ${kotak(0, 646, 340, 14, '#C7D4E3')}${kotak(30, 1312, 40, 18, '#9AA9BC', 6)}${kotak(270, 1312, 40, 18, '#9AA9BC', 6)}</g>`;
  }
  const rakPiring = (x) => `<g transform="translate(${x} 0)">${kotak(0, 1000, 520, 330, C.kayu, 10)}${kotak(16, 1016, 488, 296, C.kayuTerang, 6)}${kotak(258, 1016, 6, 296, C.kayu)}
    ${kotak(-12, 984, 544, 28, '#F4F6FB', 8)}<g transform="translate(60 984)">${kotak(0, -70, 120, 70, '#B9C8D9', 12)}${kotak(10, -84, 100, 18, '#9AA9BC', 8)}</g>
    ${[0, 1, 2, 3, 4].map((i) => `<ellipse cx="${330 + i * 30}" cy="930" rx="14" ry="58" fill="${i % 2 ? '#FFFFFF' : '#CFE3F5'}" stroke="#9AA9BC" stroke-width="3"/>`).join('')}
    <path d="M300 990V900H480V990" fill="none" stroke="#9AA9BC" stroke-width="6"/></g>`;

  // opsi: { pintu, kulkas, malam, lauk (SVG di atas meja makan), mejaTanpaKursi, belakangMeja (SVG di antara dinding dan meja, misalnya tokoh yang duduk) }
  function gambar({ pintu = 0, kulkas: k = 0, malam = false, lauk = '', mejaTanpaKursi = false, belakangMeja = '' } = {}) {
    return `${dasar(3300)}${pintuDepan(pintu)}${jendela(620, 520, malam)}${pot(800, 1330, 0.9)}
      ${fotoKeluarga(1080, 560)}${jamDinding(1500, 640)}${sofa(1010)}
      ${kalender(1690, 600)}${lampuGantung(2120, malam ? 1 : 0.5)}${belakangMeja}${mejaMakan(1740, lauk, !mejaTanpaKursi)}
      ${jendela(2720, 480, malam)}${rakPiring(2640)}${kulkas(3230, k)}`;
  }

  // ───────── KAMAR DI RUMAH ─────────
  // Kamar sejak kecil: dinding peach, kasur bersprei motif, rak buku, poster lama. Kasur tampak samping, kepala kasur di kiri.
  const kasur = (x, y, lipatan = '') => `<g transform="translate(${x} ${y})">${bayangan(440, 318, 470)}
    ${kotak(0, -40, 46, 356, C.kayuGelap, 16)}${kotak(834, 90, 40, 226, C.kayuGelap, 14)}${kotak(24, 210, 830, 60, C.kayu, 8)}
    ${kotak(40, 120, 804, 100, '#FFFFFF', 30)}
    <path d="M300 112Q330 96 380 100L800 104Q850 108 848 150V232Q700 246 560 232Q420 218 300 240Z" fill="#F3A8B4"/>
    ${[380, 480, 580, 680, 780].map((cx, i) => `<circle cx="${cx}" cy="${150 + (i % 2) * 40}" r="16" fill="#FFF3F5"/><circle cx="${cx}" cy="${150 + (i % 2) * 40}" r="6" fill="${C.kuning}"/>`).join('')}
    <path d="M60 130C60 70 90 58 150 58H214C262 58 270 90 262 130Z" fill="#FFF7EA"/><path d="M84 112Q150 128 236 110" stroke="#E9D8B4" stroke-width="6" fill="none" stroke-linecap="round"/>
    ${lipatan}</g>`;
  const rakBuku = (x) => `<g transform="translate(${x} 0)">${bayangan(150, 1328, 170)}${kotak(0, 700, 300, 628, C.kayu, 10)}${[720, 900, 1080].map((y) => kotak(14, y, 272, 164, C.kayuGelap, 4)).join('')}
    ${[[720, ['#E8604F', '#1F55C4', '#FFC93C', '#5FA672', '#F3A8B4']], [900, ['#2A3768', '#F0A35B', '#B79AE8', '#E8604F']], [1080, ['#5FA672', '#FFC93C', '#1F55C4']]].map(([y, w]) => w.map((c, i) => kotak(26 + i * 46, y + 30 + (i % 2) * 14, 38, 134 - (i % 2) * 14, c, 5)).join('')).join('')}
    <g transform="translate(220 1080)"><circle cx="0" cy="96" r="44" fill="#C98F5C"/><circle cx="-30" cy="60" r="16" fill="#C98F5C"/><circle cx="30" cy="60" r="16" fill="#C98F5C"/><circle cx="-14" cy="92" r="5" fill="#3A2416"/><circle cx="14" cy="92" r="5" fill="#3A2416"/><ellipse cx="0" cy="108" rx="10" ry="7" fill="#3A2416"/></g></g>`;
  const posterLama = (x, y) => `<g transform="translate(${x} ${y}) rotate(4)">${kotak(0, 0, 170, 220, '#fff', 8)}${kotak(12, 12, 146, 196, '#B9DDF7', 4)}<path d="M85 46L98 84L138 84L106 108L118 146L85 122L52 146L64 108L32 84L72 84Z" fill="${C.kuning}"/><path d="M70 -8H100V12H70Z" fill="#F3A8B4"/></g>`;
  function kamar({ malam = false, lipatan = '' } = {}) {
    return `${dasar(2200, '#FBE1CF')}${jendela(980, 470, malam)}${posterLama(420, 600)}${jamDinding(1640, 640)}
      ${kasur(700, 1010, lipatan)}${rakBuku(1700)}${pot(160, 1330, 0.95)}`;
  }

  return { gambar, kamar, pintuDepan, jendela, mejaMakan, kulkas, sofa, C, kotak };
})();
