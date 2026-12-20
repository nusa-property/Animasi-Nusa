// Kamar kost yang sama untuk semua adegan. Lebar dunia 2700, garis lantai di y = 1330.
// Kamera memilih bagian mana yang terlihat: kiri pintu dan cucian, tengah kasur, kanan meja dan lemari.
globalThis.RUANG = (() => {
  const C = { dinding: '#D3E3FB', dindingBawah: '#BFD4F6', lantai: '#E3B98A', lantaiGaris: '#D2A473', plint: '#FFFFFF', kayu: '#C98F5C', kayuGelap: '#A8713F', kayuTerang: '#DDA975', biru: '#00184F', biruTerang: '#1F55C4', kuning: '#FFC93C', putih: '#FFFFFF', bayang: '#7C97C9' };
  const kotak = (x, y, w, h, f, rx = 0, l = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${l}/>`;

  function pintu(buka = 0) {
    return `<g>${kotak(96, 596, 372, 736, C.putih, 10)}${kotak(120, 620, 324, 712, '#12265C')}
      <g transform="translate(120 0) scale(${1 - buka * 0.72} 1)">${kotak(0, 620, 324, 712, '#2E62CF', 4)}${kotak(44, 668, 236, 250, '#2553B4', 12)}${kotak(44, 970, 236, 300, '#2553B4', 12)}
      <circle cx="284" cy="944" r="15" fill="${C.kuning}"/></g></g>`;
  }
  // Baju tergantung di belakang pintu dan kalender di dinding.
  const kalender = (x, y) => `<g transform="translate(${x} ${y})">${kotak(6, 10, 170, 210, C.bayang, 12, 'opacity="0.35"')}${kotak(0, 0, 170, 210, C.putih, 12)}<path d="M0 12Q0 0 12 0H158Q170 0 170 12V52H0Z" fill="#E8604F"/>
    ${Array.from({ length: 20 }, (_, i) => kotak(17 + (i % 5) * 29, 70 + Math.floor(i / 5) * 33, 19, 19, i === 18 ? C.kuning : '#D5DEEF', 5)).join('')}<path d="M40 -8V14M130 -8V14" stroke="${C.biru}" stroke-width="8" stroke-linecap="round"/></g>`;

  function jendela(malam) {
    return `<g transform="translate(1090 470)">
      ${kotak(0, 0, 400, 400, C.putih, 14)}${kotak(22, 22, 356, 356, malam ? '#14275F' : '#8CC4F8', 6)}
      ${malam ? `<circle cx="280" cy="106" r="38" fill="#FFE9A8"/><circle cx="264" cy="96" r="34" fill="#14275F"/>${[[70, 80], [130, 150], [210, 70], [320, 200], [90, 230]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff"/>`).join('')}`
        : `<g fill="#fff" opacity="0.92"><ellipse cx="116" cy="130" rx="58" ry="22"/><circle cx="104" cy="112" r="28"/><circle cx="138" cy="118" r="20"/><ellipse cx="290" cy="212" rx="46" ry="16"/><circle cx="284" cy="198" r="21"/></g>`}
      <path d="M22 378V312L92 270L162 312V284L240 240L318 290V264L378 300V378Z" fill="${malam ? '#0D1C4A' : '#5E93DD'}"/>
      ${kotak(192, 22, 16, 356, C.putih)}${kotak(22, 192, 356, 16, C.putih)}${kotak(-18, 396, 436, 26, C.putih, 8)}
      <path d="M-40 -22H440" stroke="${C.kayuGelap}" stroke-width="14" stroke-linecap="round"/>
      <path d="M-30 -18H96C92 130 70 280 34 404H-30Z" fill="${C.kuning}"/><path d="M430 -18H304C308 130 330 280 366 404H430Z" fill="${C.kuning}"/>
      <path d="M4 -16V400M44 -16Q40 220 14 400M396 -16V400M356 -16Q360 220 386 400" stroke="#E5A91F" stroke-width="7" fill="none"/></g>`;
  }
  // Kasur dipan dilihat dari samping. Kepala kasur di kiri.
  const kasur = () => `<g transform="translate(820 1010)">
    <ellipse cx="440" cy="372" rx="470" ry="26" fill="#A9763F" opacity="0.28"/>
    ${kotak(0, 0, 42, 366, C.kayuGelap, 16)}${kotak(838, 130, 36, 236, C.kayuGelap, 14)}${kotak(24, 250, 830, 64, C.kayu, 8)}
    ${kotak(40, 158, 804, 104, '#FFFFFF', 30)}
    <path d="M60 170C60 110 90 98 150 98H214C262 98 270 130 262 170Z" fill="${C.kuning}"/><path d="M84 152Q150 168 236 150" stroke="#E5A91F" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M300 148Q330 132 380 136L800 140Q850 144 848 190V276Q700 290 560 276Q420 262 300 284Z" fill="${C.biruTerang}"/>
    <path d="M300 148Q330 132 380 136L392 137Q372 210 384 272Q340 274 300 284Z" fill="#8FB4F5"/>
    <path d="M470 160V250M580 156V262M690 158V268M800 164V262" stroke="#3F74DE" stroke-width="10" stroke-linecap="round"/></g>`;
  const jam = (x, y, h = 10, m = 10) => `<g transform="translate(${x} ${y})"><circle cx="5" cy="9" r="88" fill="${C.bayang}" opacity="0.35"/><circle r="88" fill="${C.biru}"/><circle r="72" fill="#fff"/>
    ${Array.from({ length: 12 }, (_, i) => `<path d="M0 -62V${i % 3 ? -55 : -48}" stroke="${C.biru}" stroke-width="${i % 3 ? 5 : 8}" stroke-linecap="round" transform="rotate(${i * 30})"/>`).join('')}
    <path d="M0 6V-32" stroke="${C.biru}" stroke-width="10" stroke-linecap="round" transform="rotate(${h * 30 + m / 2})"/><path d="M0 8V-50" stroke="${C.biru}" stroke-width="7" stroke-linecap="round" transform="rotate(${m * 6})"/><circle r="8" fill="${C.kuning}"/></g>`;
  const meja = () => `<g transform="translate(1760 1040)"><ellipse cx="170" cy="320" rx="200" ry="20" fill="#A9763F" opacity="0.28"/>
    ${kotak(20, 30, 28, 284, C.kayuGelap, 6)}${kotak(292, 30, 28, 284, C.kayuGelap, 6)}${kotak(48, 40, 244, 84, C.kayu)}${kotak(132, 72, 76, 14, C.kayuGelap, 7)}${kotak(-4, 8, 348, 36, C.kayuTerang, 10)}
    <g transform="translate(30 8)">${kotak(0, -34, 130, 34, '#E8604F', 6)}${kotak(10, -64, 112, 30, '#F4F6FB', 6)}${kotak(4, -92, 122, 28, C.biruTerang, 6)}</g>
    <g transform="translate(262 8)">${kotak(-36, -12, 72, 12, C.biru, 6)}<path d="M0 -10L-22 -92L22 -150" stroke="${C.biru}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-8 -176L58 -132L22 -96Q-26 -120 -8 -176Z" fill="${C.kuning}"/></g></g>`;
  function lemari(buka = 0) {
    return `<g transform="translate(2190 640)"><ellipse cx="200" cy="704" rx="226" ry="20" fill="#A9763F" opacity="0.28"/>${kotak(0, 0, 400, 692, C.kayu, 16)}${kotak(20, 22, 360, 640, '#6E4525', 8)}
      ${buka > 0.02 ? `${kotak(20, 236, 360, 16, C.kayuGelap)}${kotak(20, 452, 360, 16, C.kayuGelap)}` : ''}
      <g transform="translate(20 0) scale(${1 - buka * 0.8} 1)">${kotak(0, 22, 178, 640, C.kayuTerang, 6)}${kotak(24, 50, 130, 584, C.kayu, 8)}${kotak(156, 310, 12, 72, C.biru, 6)}</g>
      <g transform="translate(380 0) scale(${-(1 - buka * 0.8)} 1)">${kotak(0, 22, 178, 640, C.kayuTerang, 6)}${kotak(24, 50, 130, 584, C.kayu, 8)}${kotak(156, 310, 12, 72, C.biru, 6)}</g></g>`;
  }
  const poster = () => `<g transform="translate(836 640) rotate(-3)">${kotak(0, 0, 160, 214, '#fff', 8)}${kotak(12, 12, 136, 190, '#FFDF8A', 4)}<circle cx="80" cy="84" r="34" fill="#F08A4B"/><path d="M12 202V150L58 112L92 146L116 124L148 152V202Z" fill="${C.biruTerang}"/><path d="M62 -8H98V10H62Z" fill="#8FB4F5"/></g>`;

  // opsi: { malam, buka: pintu, lemari, jam: [jam, menit], keranjang: SVG tambahan di belakang tokoh }
  function gambar({ malam = false, pintu: p = 0, lemari: l = 0, jam: w = [10, 10] } = {}) {
    return `${kotak(-600, -700, 3900, 2100, C.dinding)}${kotak(-600, 1080, 3900, 250, C.dindingBawah)}${kotak(-600, 1072, 3900, 14, '#FFFFFF', 0, 'opacity="0.75"')}
      ${kotak(-600, 1330, 3900, 1500, C.lantai)}${[1440, 1580, 1750, 1960].map((y) => `<path d="M-600 ${y}H3300" stroke="${C.lantaiGaris}" stroke-width="6"/>`).join('')}
      ${[[200, 1333, 1440], [900, 1333, 1440], [1650, 1333, 1440], [2300, 1333, 1440], [520, 1440, 1580], [1300, 1440, 1580], [2000, 1440, 1580], [120, 1580, 1750], [980, 1580, 1750], [1760, 1580, 1750], [2420, 1580, 1750]].map(([x, a, b]) => `<path d="M${x} ${a}V${b}" stroke="${C.lantaiGaris}" stroke-width="6"/>`).join('')}
      ${kotak(-600, 1306, 3900, 28, C.plint)}
      ${pintu(p)}${kalender(566, 660)}${poster()}${jendela(malam)}${jam(1980, 620, ...w)}${kasur()}${meja()}${lemari(l)}`;
  }
  return { gambar, jam, C, kotak };
})();
