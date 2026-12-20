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
  return { besar, label, lebar };
})();
