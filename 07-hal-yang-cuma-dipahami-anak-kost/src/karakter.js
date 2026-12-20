// Mahasiswi kost, tokoh utama. Titik (0, 0) adalah pangkal leher, kepala di atas dan badan di bawahnya.
// Semua bagian dihitung dari angka, jadi ekspresi dan pose bisa berubah halus setiap frame.
globalThis.KARAKTER = (() => {
  const W = {
    kulit: '#EDB98F', kulitGelap: '#D3946A', pipi: '#EE8273',
    rambut: '#432D29', rambutTerang: '#6A4A42', alis: '#1F1211', ikat: '#FFC93C',
    baju: '#1F55C4', bajuGelap: '#173F97', bajuTerang: '#3B72E0', lis: '#FFFFFF',
    celana: '#2A3768', celanaGelap: '#1E2950', garisCelana: '#FFFFFF', kelopak: '#E2A67B',
    mata: '#221A2B', mulut: '#7C2430', lidah: '#EE7C7A', garis: '#5E2B2A',
  };
  const r = (n) => Math.round(n * 100) / 100;
  let nomor = 0;

  // ───────── EKSPRESI ─────────
  // buka: kelopak 0 (tertutup) sampai 1. besar: ukuran mata. pupil: ukuran bola mata. lihat: arah pandang [-1..1].
  // senyumMata: 1 = mata melengkung bahagia. alis: [naik, miring] (miring + = cemas, - = galak).
  // mulut: { w: setengah lebar, h: bukaan, c: lengkung (+ senyum, - cemberut), gigi }.
  const EKSPRESI = {
    biasa: { buka: 1, besar: 1, pupil: 1, lihat: [0, 0], senyumMata: 0, alis: [0, 0], mulut: { w: 20, h: 0, c: 5, gigi: 0 }, pipi: 0.35, pucat: 0 },
    bahagia: { buka: 1, besar: 1.04, pupil: 1.15, lihat: [0, 0], senyumMata: 0, alis: [10, 2], mulut: { w: 44, h: 40, c: 16, gigi: 1 }, pipi: 0.6, pucat: 0 },
    sumringah: { buka: 1, besar: 1, pupil: 1, lihat: [0, 0], senyumMata: 1, alis: [14, 3], mulut: { w: 52, h: 48, c: 20, gigi: 1 }, pipi: 0.75, pucat: 0 },
    panik: { buka: 1, besar: 1.34, pupil: 0.5, lihat: [0, 0], senyumMata: 0, alis: [26, 15], mulut: { w: 38, h: 66, c: -8, gigi: 1 }, pipi: 0.15, pucat: 1 },
    cemas: { buka: 1, besar: 1.1, pupil: 0.8, lihat: [0, 0.5], senyumMata: 0, alis: [8, 16], mulut: { w: 40, h: 24, c: -7, gigi: 1 }, pipi: 0.3, pucat: 0.5 },
    cuek: { buka: 0.55, besar: 1, pupil: 1, lihat: [0.5, 0.2], senyumMata: 0, alis: [4, -3], mulut: { w: 22, h: 0, c: 8, gigi: 0 }, pipi: 0.35, pucat: 0 },
    takjub: { buka: 1, besar: 1.26, pupil: 1.45, lihat: [0, 0], senyumMata: 0, alis: [20, 9], mulut: { w: 24, h: 28, c: 8, gigi: 0 }, pipi: 0.8, pucat: 0, kilau: 1 },
    ngantuk: { buka: 0.36, besar: 1, pupil: 1, lihat: [0, 0.4], senyumMata: 0, alis: [-2, 7], mulut: { w: 16, h: 0, c: -2, gigi: 0 }, pipi: 0.3, pucat: 0, kantung: 1 },
    damai: { buka: 0.8, besar: 1, pupil: 1.05, lihat: [0, 0], senyumMata: 0, alis: [4, 3], mulut: { w: 32, h: 0, c: 15, gigi: 0 }, pipi: 0.6, pucat: 0 },
  };
  const lebur = (a, b, p) => {
    if (Array.isArray(a)) return a.map((x, i) => lebur(x, b[i], p));
    if (a && typeof a === 'object') return Object.fromEntries(Object.keys({ ...a, ...b }).map((k) => [k, lebur(a[k] ?? 0, b[k] ?? 0, p)]));
    return a + ((b ?? 0) - a) * p;
  };
  const ekspresi = (nama, ubah = {}) => ({ ...EKSPRESI[nama], ...ubah });

  // ───────── WAJAH ─────────
  function mulutnya({ w, h, c, gigi }, id) {
    const y = -62;
    if (h < 3) return `<path d="M${-w} ${y - c * 0.5}Q0 ${y + c * 1.4} ${w} ${y - c * 0.5}" fill="none" stroke="${W.garis}" stroke-width="6.5" stroke-linecap="round"/>`;
    const ya = y - h * 0.42; const yb = y + h * 0.62;
    const sudut = ya + (c < 0 ? -c * 1.2 + h * 0.3 : 0);
    const bentuk = c >= 0
      ? `M${-w} ${r(ya - c * 0.25)}Q0 ${r(ya + c * 0.55)} ${w} ${r(ya - c * 0.25)}C${r(w * 0.98)} ${r(yb - h * 0.12)} ${r(w * 0.55)} ${r(yb)} 0 ${r(yb)}C${r(-w * 0.55)} ${r(yb)} ${r(-w * 0.98)} ${r(yb - h * 0.12)} ${-w} ${r(ya - c * 0.25)}Z`
      : `M${r(-w * 0.95)} ${r(sudut)}C${r(-w * 0.9)} ${r(ya - h * 0.12)} ${r(w * 0.9)} ${r(ya - h * 0.12)} ${r(w * 0.95)} ${r(sudut)}C${r(w * 1.12)} ${r(yb)} ${r(w * 0.6)} ${r(yb + h * 0.06)} 0 ${r(yb + h * 0.06)}C${r(-w * 0.6)} ${r(yb + h * 0.06)} ${r(-w * 1.12)} ${r(yb)} ${r(-w * 0.95)} ${r(sudut)}Z`;
    return `<clipPath id="${id}-m"><path d="${bentuk}"/></clipPath><path d="${bentuk}" fill="${W.mulut}"/>
      <g clip-path="url(#${id}-m)"><ellipse cx="0" cy="${r(yb + h * 0.06)}" rx="${r(w * 0.62)}" ry="${r(h * 0.36)}" fill="${W.lidah}"/>
      ${gigi > 0.05 ? `<rect x="${-w * 1.2}" y="${r(ya - h * 0.3 - 8)}" width="${w * 2.4}" height="${r(h * 0.3 + 8 + Math.min(14, h * 0.26) * gigi)}" rx="5" fill="#FFFFFF"/>` : ''}</g>`;
  }
  function matanya(e, id) {
    const jarak = 46; const y = -126;
    const rx = 22 * e.besar; const ry = 26 * e.besar;
    return [-1, 1].map((s) => {
      const x = s * jarak;
      if (e.senyumMata > 0.5) return `<path d="M${x - 25} ${y + 8}Q${x} ${y - 30} ${x + 25} ${y + 8}" fill="none" stroke="${W.mata}" stroke-width="9" stroke-linecap="round"/>`;
      const px = x + e.lihat[0] * 9 - s * 2; const py = y + e.lihat[1] * 11 + 1;
      const p = 14 * e.pupil;
      const tutup = y - ry + (1 - e.buka) * ry * 2;
      const kilau = e.kilau || 0;
      return `<clipPath id="${id}-e${s}"><ellipse cx="${x}" cy="${y}" rx="${r(rx)}" ry="${r(ry)}"/></clipPath>
        <ellipse cx="${x}" cy="${y}" rx="${r(rx)}" ry="${r(ry)}" fill="#FFFFFF"/>
        <g clip-path="url(#${id}-e${s})">
          <ellipse cx="${r(px)}" cy="${r(py)}" rx="${r(p)}" ry="${r(p * 1.14)}" fill="${W.mata}"/>
          <circle cx="${r(px + p * 0.34)}" cy="${r(py - p * 0.42)}" r="${r(p * (0.32 + kilau * 0.1))}" fill="#FFFFFF"/>
          ${kilau > 0.1 ? `<circle cx="${r(px - p * 0.4)}" cy="${r(py + p * 0.45)}" r="${r(p * 0.2 * kilau)}" fill="#FFFFFF"/>` : ''}
          ${e.buka < 0.99 ? `<rect x="${x - rx - 4}" y="${r(y - ry - 4)}" width="${r(rx * 2 + 8)}" height="${r(tutup - (y - ry) + 4)}" fill="${W.kelopak}"/>` : ''}
        </g>
        ${e.buka < 0.99
          ? `<path d="M${r(x - rx * 0.98)} ${r(tutup)}H${r(x + rx * 0.98)}" stroke="${W.mata}" stroke-width="7" stroke-linecap="round"/>`
          : `<path d="M${r(x - rx * 0.95)} ${r(y - ry * 0.42)}Q${r(x - rx * 0.6)} ${r(y - ry * 1.08)} ${x} ${r(y - ry * 1.05)}Q${r(x + rx * 0.6)} ${r(y - ry * 1.08)} ${r(x + rx * 0.95)} ${r(y - ry * 0.42)}" fill="none" stroke="${W.mata}" stroke-width="6.5" stroke-linecap="round"/>`}
        <path d="M${r(x + s * rx * 0.9)} ${r(Math.max(y - ry * 0.5, tutup))}l${s * 11} -8" stroke="${W.mata}" stroke-width="6" stroke-linecap="round"/>
        ${e.kantung > 0.1 ? `<path d="M${x - 18} ${y + ry + 7}Q${x} ${y + ry + 16} ${x + 18} ${y + ry + 7}" fill="none" stroke="${W.kulitGelap}" stroke-width="5" stroke-linecap="round"/>` : ''}`;
    }).join('');
  }
  // Alis digambar di atas poni supaya ekspresinya selalu terbaca.
  function alisnya(e) {
    return [-1, 1].map((s) => {
      const x = s * 46; const y = -126; const naik = e.alis[0]; const m = e.alis[1];
      const yy = y - 40 - naik;
      return `<path d="M${x - s * 20} ${r(yy - m * 0.8)}Q${x} ${r(yy - 9 - Math.abs(m) * 0.1)} ${x + s * 23} ${r(yy + 4 + m * 0.6)}" fill="none" stroke="${W.alis}" stroke-width="8.5" stroke-linecap="round"/>`;
    }).join('');
  }

  function kepala({ ekspresi: e, miring = 0, geser = [0, 0], ekor = 0, id }) {
    const helai = (d, w, t) => `<path d="${d}" fill="none" stroke="${w}" stroke-width="${t}" stroke-linecap="round"/>`;
    return `<g class="kepala" transform="translate(${r(geser[0])} ${r(geser[1])}) rotate(${r(miring)} 0 -30) translate(0 -14) scale(0.8)">
      <g class="ekor" transform="rotate(${r(ekor)} 62 -246)">
        <path d="M54 -254C88 -316 172 -312 190 -236C206 -160 176 -70 206 4C160 -8 124 -56 122 -124C121 -188 104 -226 62 -230Z" fill="${W.rambut}"/>
        <path d="M94 -280C138 -288 162 -250 158 -190C156 -150 152 -118 156 -84" fill="none" stroke="${W.rambutTerang}" stroke-width="9" stroke-linecap="round"/>
      </g>
      <path d="M-122 -126C-130 -226 -68 -272 4 -272C78 -272 130 -222 122 -126C120 -92 108 -64 92 -50L-92 -50C-108 -64 -120 -92 -122 -126Z" fill="${W.rambut}"/>
      <ellipse cx="-114" cy="-112" rx="17" ry="23" fill="${W.kulitGelap}"/><ellipse cx="114" cy="-112" rx="17" ry="23" fill="${W.kulitGelap}"/>
      <circle cx="-118" cy="-90" r="6" fill="${W.ikat}"/><circle cx="118" cy="-90" r="6" fill="${W.ikat}"/>
      <path d="M-110 -150C-110 -220 -60 -246 0 -246C60 -246 110 -220 110 -150C112 -96 98 -50 60 -26C36 -11 14 -8 0 -8C-14 -8 -36 -11 -60 -26C-98 -50 -112 -96 -110 -150Z" fill="${W.kulit}"/>
      ${e.pucat > 0.02 ? `<path d="M-110 -150C-110 -220 -60 -246 0 -246C60 -246 110 -220 110 -150L109 -132Q0 -176 -109 -132Z" fill="#6E8FD8" opacity="${r(e.pucat * 0.38)}"/>` : ''}
      <ellipse cx="-74" cy="-82" rx="20" ry="12" fill="${W.pipi}" opacity="${r(e.pipi * 0.62)}"/><ellipse cx="74" cy="-82" rx="20" ry="12" fill="${W.pipi}" opacity="${r(e.pipi * 0.62)}"/>
      ${matanya(e, id)}
      <path d="M-5 -100Q-9 -88 4 -87" fill="none" stroke="${W.kulitGelap}" stroke-width="6" stroke-linecap="round"/>
      ${mulutnya(e.mulut, id)}
      <path d="M-120 -118C-128 -214 -74 -270 2 -272C80 -272 130 -214 120 -118C114 -152 102 -180 82 -200C62 -186 34 -186 12 -206C-10 -176 -56 -164 -88 -176C-104 -162 -114 -144 -120 -118Z" fill="${W.rambut}"/>
      ${helai('M12 -206C2 -192 -14 -182 -30 -177', W.rambutTerang, 6)}
      ${helai('M-70 -238C-40 -258 -4 -262 28 -256', W.rambutTerang, 9)}
      <path d="M-121 -170C-130 -100 -126 -44 -106 -14C-108 -52 -108 -96 -100 -150Z" fill="${W.rambut}"/>
      <path d="M121 -170C130 -100 126 -44 106 -14C108 -52 108 -96 100 -150Z" fill="${W.rambut}"/>
      <path d="M44 -258C50 -278 78 -282 88 -264C92 -250 76 -236 62 -240C50 -242 42 -250 44 -258Z" fill="${W.ikat}"/>
      <path d="M58 -270Q62 -258 60 -244M74 -272Q76 -260 72 -244" fill="none" stroke="#DB9E1B" stroke-width="4" stroke-linecap="round"/>
      ${alisnya(e)}
    </g>`;
  }

  // ───────── BADAN ─────────
  const badan = () => `
    <rect x="-21" y="-40" width="42" height="64" rx="18" fill="${W.kulit}"/>
    <path d="M-21 -16Q0 6 21 -16V2Q0 20 -21 2Z" fill="${W.kulitGelap}" opacity="0.7"/>
    <path d="M-88 50C-86 20 -62 8 -34 3Q0 30 34 3C62 8 86 20 88 50C84 110 80 170 86 268Q0 284 -86 268C-80 170 -84 110 -88 50Z" fill="${W.baju}"/>
    <path d="M56 274C66 200 62 130 60 70L88 50C84 110 80 170 86 268Q72 272 56 274Z" fill="${W.bajuGelap}" opacity="0.55"/>
    <path d="M-35 3Q0 34 35 3" fill="none" stroke="${W.lis}" stroke-width="8" stroke-linecap="round"/>
    <path d="M22 92H58V124Q58 132 50 132H30Q22 132 22 124Z" fill="${W.bajuGelap}" opacity="0.75"/><path d="M22 98H58" stroke="${W.lis}" stroke-width="5"/>
    <path d="M-62 264Q-40 246 -20 250M-70 236Q-54 228 -44 230" fill="none" stroke="${W.bajuGelap}" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`;

  // Siku dihitung dari bahu dan tangan. tekuk 1 atau -1 menentukan arah siku.
  function siku(a, b, l, tekuk) {
    const dx = b[0] - a[0]; const dy = b[1] - a[1]; const L = Math.hypot(dx, dy) || 1e-6;
    const d = Math.min(L, l * 2 - 0.5); const t = Math.sqrt(Math.max(0, l * l - d * d / 4));
    return [a[0] + dx / L * d / 2 - dy / L * t * tekuk, a[1] + dy / L * d / 2 + dx / L * t * tekuk];
  }
  // bentuk: 'buka' (jari terbuka), 'genggam', atau 'santai'. putar: arah telapak dalam derajat.
  function telapak([x, y], sisi, bentuk, putar) {
    const jari = (a, l, t = 13) => { const q = (a - 90) * Math.PI / 180; return `<path d="M0 0L${r(Math.cos(q) * l)} ${r(Math.sin(q) * l)}" stroke="${W.kulit}" stroke-width="${t}" stroke-linecap="round"/>`; };
    const isi = bentuk === 'buka'
      ? `${jari(-34, 42)}${jari(-11, 48)}${jari(12, 47)}${jari(34, 40)}<path d="M0 6L${-sisi * 34} ${-4}" stroke="${W.kulit}" stroke-width="14" stroke-linecap="round"/><circle r="25" fill="${W.kulit}"/>`
      : bentuk === 'genggam'
        ? `<rect x="-25" y="-26" width="50" height="48" rx="21" fill="${W.kulit}"/><path d="M-9 -24V-8M6 -24V-8" stroke="${W.kulitGelap}" stroke-width="4" stroke-linecap="round"/><path d="M${-sisi * 20} 6Q${-sisi * 6} -4 ${sisi * 8} 2" fill="none" stroke="${W.kulitGelap}" stroke-width="5" stroke-linecap="round"/>`
        : `<ellipse rx="23" ry="26" fill="${W.kulit}"/><path d="M${sisi * 14} -2L${sisi * 22} -18" stroke="${W.kulit}" stroke-width="14" stroke-linecap="round"/><path d="M-6 -24V-10M7 -23V-10" stroke="${W.kulitGelap}" stroke-width="3.5" stroke-linecap="round"/>`;
    return `<g transform="translate(${r(x)} ${r(y)}) rotate(${r(putar)})">${isi}</g>`;
  }
  // Lengan kaos pendek. pegang digambar sebelum telapak, jadi jari menutupinya.
  function lengan(sisi, { tangan, tekuk, bentuk = 'santai', putar, pegang = '', panjang = 112 }) {
    const bahu = [sisi * 70, 46]; const l = panjang;
    const D = Math.hypot(tangan[0] - bahu[0], tangan[1] - bahu[1]);
    const t = D > l * 2 - 2 ? [bahu[0] + (tangan[0] - bahu[0]) * (l * 2 - 2) / D, bahu[1] + (tangan[1] - bahu[1]) * (l * 2 - 2) / D] : tangan;
    // Tanpa tekuk, siku dipilih yang mengarah ke luar badan.
    const [s1, s2] = [siku(bahu, t, l, 1), siku(bahu, t, l, -1)];
    const s = tekuk ? (tekuk > 0 ? s1 : s2) : (sisi * s1[0] > sisi * s2[0] ? s1 : s2);
    const arah = Math.atan2(t[1] - s[1], t[0] - s[0]) * 180 / Math.PI + 90;
    const uj = [bahu[0] + (s[0] - bahu[0]) * 0.62, bahu[1] + (s[1] - bahu[1]) * 0.62];
    const ll = [bahu[0] + (s[0] - bahu[0]) * 0.72, bahu[1] + (s[1] - bahu[1]) * 0.72];
    const g = (a, b, w, t2, cap = 'round') => `<path d="M${r(a[0])} ${r(a[1])}L${r(b[0])} ${r(b[1])}" stroke="${w}" stroke-width="${t2}" stroke-linecap="${cap}"/>`;
    return `<g class="lengan" fill="none">
      <path d="M${r(uj[0])} ${r(uj[1])}L${r(s[0])} ${r(s[1])}L${r(t[0])} ${r(t[1])}" stroke="${W.kulit}" stroke-width="35" stroke-linecap="round" stroke-linejoin="round"/>
      ${g(uj, ll, W.lis, 62, 'butt')}<circle cx="${bahu[0]}" cy="${bahu[1]}" r="31" fill="${W.bajuGelap}"/>${g(bahu, uj, W.bajuGelap, 62, 'butt')}<circle cx="${bahu[0]}" cy="${bahu[1]}" r="27" fill="${W.baju}"/>${g(bahu, uj, W.baju, 54, 'butt')}
      ${pegang}${telapak(t, sisi, bentuk, putar ?? arah)}</g>`;
  }

  // Kaki berdiri. kaki: [[x, y] kiri, [x, y] kanan] adalah letak telapak.
  function kaki([a, b] = [[-46, 580], [46, 580]], nyeker = false) {
    const satu = ([x, y], s) => {
      const p = [s * 42, 290]; const l = siku(p, [x, y - 40], Math.max(112, Math.hypot(x - p[0], y - 40 - p[1]) / 2 + 0.4), -s);
      const j = `M${p[0]} ${p[1]}Q${r(l[0])} ${r(l[1])} ${x} ${y - 52}`;
      return `<path d="M${x} ${y - 60}V${y - 16}" stroke="${W.kulit}" stroke-width="30" stroke-linecap="round"/>
        <path d="M${x - s * 19} ${y}Q${x - s * 22} ${y - 30} ${x} ${y - 32}Q${x + s * 36} ${y - 28} ${x + s * 46} ${y}Z" fill="${W.kulit}"/>
        ${nyeker ? `<path d="M${x + s * 24} ${y - 3}V${y - 11}M${x + s * 34} ${y - 3}V${y - 10}" stroke="${W.kulitGelap}" stroke-width="3.5" stroke-linecap="round"/>` : `<path d="M${x - s * 24} ${y + 5}H${x + s * 50}" stroke="${W.bajuTerang}" stroke-width="12" stroke-linecap="round"/>
        <path d="M${x + s * 6} ${y - 26}L${x + s * 26} ${y}" stroke="${W.ikat}" stroke-width="8" stroke-linecap="round"/>`}
        <path d="${j}" fill="none" stroke="${W.celanaGelap}" stroke-width="78"/><path d="${j}" fill="none" stroke="${W.celana}" stroke-width="70"/>
        <path d="${j}" fill="none" stroke="${W.garisCelana}" stroke-width="6" transform="translate(${s * 20} 0)"/>
        <path d="M${x - 33} ${y - 56}H${x + 33}" stroke="${W.celanaGelap}" stroke-width="16" stroke-linecap="round"/>`;
    };
    return `<g class="kaki">${satu(a, -1)}${satu(b, 1)}<path d="M-82 262H82L80 350Q40 358 0 336Q-40 358 -80 350Z" fill="${W.celana}"/></g>`;
  }

  // Duduk bersila, tampak depan. Alas duduk di y = 372.
  function kakiDuduk() {
    const g = (d, w, l) => `<path d="${d}" fill="none" stroke="${w}" stroke-width="${l}" stroke-linecap="round" stroke-linejoin="round"/>`;
    const telapakKaki = (s) => `<g transform="translate(${s * 74} 344) rotate(${s * -14})"><ellipse rx="40" ry="20" fill="${W.kulit}"/><path d="M${s * 22} 8V-2M${s * 31} 5V-3" stroke="${W.kulitGelap}" stroke-width="3.5" stroke-linecap="round"/></g>`;
    const satu = (s) => g(`M${s * 44} 276Q${s * 130} 268 ${s * 172} 318`, W.celanaGelap, 80) + g(`M${s * 44} 276Q${s * 130} 268 ${s * 172} 318`, W.celana, 72);
    const betis = (s) => g(`M${s * 172} 326Q${s * 90} 350 ${-s * 26} 334`, W.celanaGelap, 72) + g(`M${s * 172} 326Q${s * 90} 350 ${-s * 26} 334`, W.celana, 64) + g(`M${s * 164} 344Q${s * 90} 364 ${-s * 10} 350`, '#FFFFFF', 5);
    return `<g class="kaki"><ellipse cx="0" cy="292" rx="92" ry="44" fill="${W.celana}"/>${satu(-1)}${satu(1)}${telapakKaki(1)}${betis(-1)}${telapakKaki(-1)}${betis(1)}</g>`;
  }

  // Rakitan. duduk: kaki duduk. lenganBelakang: kedua lengan di belakang kepala.
  // antara: SVG yang digambar di depan badan tetapi di belakang tangan (misalnya dompet).
  function berdiri(o = {}) {
    nomor += 1; const id = `kr${nomor}`;
    const e = typeof o.ekspresi === 'object' ? o.ekspresi : EKSPRESI[o.ekspresi || 'biasa'];
    const ki = { tangan: [-104, 258], ...o.kiri }; const ka = { tangan: [104, 258], ...o.kanan };
    const L = lengan(-1, ki) + lengan(1, ka);
    const k = kepala({ ekspresi: e, miring: o.miringKepala, geser: o.geserKepala, ekor: o.ekor, id });
    return `<g class="karakter" transform="translate(${r(o.x ?? 0)} ${r(o.y ?? 0)}) rotate(${r(o.miring ?? 0)} 0 ${580 * (o.skala ?? 1)}) translate(0 ${r(580 * (o.skala ?? 1) * (1 - (o.gepeng ?? 1)))}) scale(${r((o.skala ?? 1) * (2 - (o.gepeng ?? 1)) * 1000) / 1000} ${r((o.skala ?? 1) * (o.gepeng ?? 1) * 1000) / 1000})">
      ${o.tanpaKaki ? '' : o.duduk ? kakiDuduk(o.ayun) : kaki(o.kaki, o.nyeker)}${o.lenganBelakang ? L : ''}${badan()}${o.selimut || ''}${k}${o.antara || ''}${o.lenganBelakang ? '' : L}</g>`;
  }
  return { W, EKSPRESI, ekspresi, lebur, kepala, badan, lengan, kaki, berdiri, siku };
})();
