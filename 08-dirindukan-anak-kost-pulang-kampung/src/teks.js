// Teks besar di layar: potongan stiker miring. Baris yang disorot berwarna kuning.
globalThis.TEKS = (() => {
  const B = '#00184F'; const aman = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const kanvas = document.createElement('canvas').getContext('2d');
  const lebar = (t, u, w = 900) => { kanvas.font = `${w} ${u}px Montserrat`; return kanvas.measureText(t).width; };
  // baris: [{ teks, sorot, ukuran }]. y = tepi atas tumpukan. maks = lebar maksimal sebelum teks diperkecil.
  function besar(baris, y, { miring = -2.5, maks = 900, skala = 1, x = 540, muncul } = {}) {
    let yy = 0;
    const isi = baris.map((b, i) => {
      let u = b.ukuran || 84; const l0 = lebar(b.teks, u); if (l0 > maks) u *= maks / l0;
      const l = lebar(b.teks, u); const t = u * 1.3; const p = muncul ? muncul(i) : 1;
      const s = `<g transform="translate(0 ${yy + t / 2}) scale(${p})"><rect x="${-l / 2 - 30 + 7}" y="${-t / 2 + 9}" width="${l + 60}" height="${t}" rx="18" fill="${B}" opacity="0.25"/><rect x="${-l / 2 - 30}" y="${-t / 2}" width="${l + 60}" height="${t}" rx="18" fill="${b.sorot ? '#FFC93C' : B}"/><text y="${u * 0.36}" text-anchor="middle" font-size="${u}" font-weight="900" letter-spacing="${-u * 0.015}" fill="${b.sorot ? B : '#fff'}">${aman(b.teks)}</text></g>`;
      yy += t - 4; return s;
    }).join('');
    return `<g transform="translate(${x} ${y}) rotate(${miring}) scale(${skala})">${isi}</g>`;
  }
  // Label kecil di atas: judul adegan.
  function label(teks, y = 236) {
    const u = 42; const l = lebar(teks, u, 800);
    return `<g transform="translate(540 ${y})"><rect x="${-l / 2 - 40}" y="-40" width="${l + 80}" height="86" rx="43" fill="${B}" opacity="0.2"/><rect x="${-l / 2 - 40}" y="-46" width="${l + 80}" height="86" rx="43" fill="#fff"/><text y="12" text-anchor="middle" font-size="${u}" font-weight="800" fill="${B}">${aman(teks)}</text></g>`;
  }
  // Penanda hari dan meteran "Kangen kost" di bagian atas. meter: 0 sampai 1. kedip: 0 sampai 1, meteran penuh berkedip merah.
  function hud(hari, meter, { judul = 'Kangen kost', y = 236, kedip = 0, t = 0, s = 1 } = {}) {
    const L = 820; const x0 = -L / 2; const bx = x0 + 268; const bw = 360;
    const merah = meter > 0.75; const nyala = kedip > 0 ? 0.55 + 0.45 * Math.cos(t * 14) : 1;
    const isi = Math.max(0, Math.min(1, meter)) * (bw - 16);
    return `<g transform="translate(540 ${y}) scale(${s})">
      <rect x="${x0 + 6}" y="-50" width="${L}" height="112" rx="56" fill="${B}" opacity="0.2"/><rect x="${x0}" y="-58" width="${L}" height="112" rx="56" fill="#fff"/>
      <rect x="${x0 + 12}" y="-46" width="220" height="88" rx="44" fill="${B}"/><text x="${x0 + 122}" y="13" text-anchor="middle" font-size="44" font-weight="900" fill="#fff" letter-spacing="1">${aman(hari)}</text>
      <text x="${bx}" y="-14" font-size="30" font-weight="800" fill="${B}">${aman(judul)}</text>
      <rect x="${bx}" y="2" width="${bw}" height="38" rx="12" fill="#E6EEF9"/><rect x="${bx + bw + 4}" y="12" width="12" height="18" rx="4" fill="#C9D5EA"/>
      ${isi > 1 ? `<rect x="${bx + 8}" y="9" width="${isi}" height="24" rx="7" fill="${merah ? '#E8483F' : '#FFC93C'}" opacity="${merah ? nyala : 1}"/>` : ''}
      <text x="${-x0 - 34}" y="20" text-anchor="end" font-size="46" font-weight="900" fill="${merah ? '#E8483F' : B}">${Math.round(meter * 100)}%</text></g>`;
  }
  return { besar, label, lebar, hud };
})();
