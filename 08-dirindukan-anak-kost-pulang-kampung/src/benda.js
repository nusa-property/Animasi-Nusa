// Benda khusus video ini. Titik (0, 0) di tengah benda kecuali disebutkan lain.
globalThis.BENDA = (() => {
  const B = '#00184F';
  const r = (n) => Math.round(n * 10) / 10;
  // Uang kertas generik, tidak meniru uang asli.
  const uang = () => `<g><rect x="-62" y="-32" width="124" height="64" rx="7" fill="#4FB286"/><rect x="-53" y="-23" width="106" height="46" rx="4" fill="none" stroke="#CFF1DF" stroke-width="4"/><circle r="17" fill="#CFF1DF"/><text y="8" text-anchor="middle" font-size="20" font-weight="800" fill="#2C7F5B">Rp</text></g>`;
  // Dompet lipat terbuka, dilihat dari depan. isi: SVG yang mengintip dari kantong.
  const dompet = (isi = '') => `<g><path d="M-96 -44Q-96 -58 -82 -58H82Q96 -58 96 -44V40H-96Z" fill="#6B3B22"/>${isi}
    <path d="M-100 -26Q-100 -34 -92 -34L-4 -28V62H-86Q-100 62 -100 48Z" fill="#A8623A"/><path d="M100 -26Q100 -34 92 -34L4 -28V62H86Q100 62 100 48Z" fill="#A8623A"/>
    <path d="M-4 -28H4V62H-4Z" fill="#7F4628"/><path d="M-88 -20L-16 -15V50H-80Q-88 50 -88 42ZM88 -20L16 -15V50H80Q88 50 88 42Z" fill="none" stroke="#E0A274" stroke-width="4" stroke-dasharray="11 8"/>
    <rect x="-78" y="4" width="52" height="30" rx="5" fill="#8A4E2D"/><rect x="26" y="4" width="52" height="30" rx="5" fill="#8A4E2D"/></g>`;
  // Kartu notifikasi generik.
  const notifikasi = (judul, isi) => `<g><rect x="-206" y="-58" width="424" height="132" rx="30" fill="${B}" opacity="0.18"/><rect x="-212" y="-66" width="424" height="132" rx="30" fill="#fff"/>
    <rect x="-188" y="-42" width="84" height="84" rx="22" fill="#E8483F"/><path d="M-165 -24H-127V24L-136 17L-146 24L-156 17L-165 24Z" fill="#fff"/><path d="M-156 -10H-136M-156 3H-136" stroke="#E8483F" stroke-width="5" stroke-linecap="round"/>
    <text x="-84" y="-8" font-size="35" font-weight="800" fill="${B}">${judul}</text><text x="-84" y="33" font-size="27" font-weight="600" fill="#5B6890">${isi}</text></g>`;
  // ───────── CUCIAN ─────────
  const WARNA = [['#E8604F', '#C94838'], ['#FFC93C', '#E0A51D'], ['#FFFFFF', '#CBD6EA'], ['#3B72E0', '#2654B5'], ['#58B79B', '#3C937A'], ['#F3A8B4', '#D98391'], ['#2A3768', '#1B2549'], ['#B79AE8', '#9374CB']];
  const KAIN = {
    kaos: ([a, b]) => `<path d="M-46 -62L-100 -34L-84 12L-56 2L-60 70Q0 84 60 68L56 2L86 10L100 -36L46 -62Q0 -36 -46 -62Z" fill="${a}"/><path d="M-46 -62Q0 -36 46 -62Q0 -20 -46 -62Z" fill="${b}"/><path d="M-30 64Q-20 20 -38 -6M24 66Q10 30 30 0" stroke="${b}" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    gumpal: ([a, b]) => `<path d="M-96 34C-112 -6 -78 -26 -60 -34C-44 -66 -4 -60 14 -46C48 -62 84 -38 84 -12C112 4 108 42 82 50C30 66 -60 66 -96 34Z" fill="${a}"/><path d="M-58 -30Q-24 -8 -34 30M14 -44Q34 -14 18 26M82 -10Q58 4 62 34" stroke="${b}" stroke-width="7" fill="none" stroke-linecap="round"/>`,
    kaki: ([a, b]) => `<path d="M-26 -50H20V14Q20 26 34 30L62 38Q76 46 68 62Q60 70 44 68L-8 58Q-26 52 -26 32Z" fill="${a}"/><path d="M-26 -50H20V-32H-26Z" fill="${b}"/><path d="M-26 -14H20" stroke="${b}" stroke-width="7"/>`,
    celana: ([a, b]) => `<path d="M-52 -70H52L66 72H16L0 -10L-16 72H-66Z" fill="${a}"/><path d="M-52 -70H52L54 -50H-54Z" fill="${b}"/>`,
  };
  // Gunungan cucian. Titik (0, 0) di tengah dasar. tinggi dan lebar dalam piksel, p = 0 sampai 1 seberapa banyak yang sudah mendarat.
  function gunung(lebar, tinggi, p = 1) {
    let benih = 7; const acak = () => { benih = (benih * 16807) % 2147483647; return benih / 2147483647; };
    const baris = Math.max(2, Math.round(tinggi / 62)); const isi = [];
    for (let b = 0; b < baris; b += 1) {
      const f = b / (baris - 1); const w = lebar * (1 - Math.pow(f, 1.25) * 0.8);
      const n = Math.max(f > 0.85 ? 1 : 2, Math.round(w / 88));
      for (let i = 0; i < n; i += 1) {
        const x = n === 1 ? 0 : -w / 2 + 50 + (w - 100) * (i / (n - 1));
        isi.push([x + (acak() - 0.5) * 34, -46 - f * (tinggi - 92) + (acak() - 0.5) * 22, (acak() - 0.5) * 70, acak()]);
      }
    }
    const dasar = `<path d="M${-lebar / 2} 0Q${r(-lebar * 0.3)} ${r(-tinggi * 0.55)} 0 ${r(-tinggi * 0.9)}Q${r(lebar * 0.3)} ${r(-tinggi * 0.55)} ${lebar / 2} 0Z" fill="#2654B5" opacity="${p >= 1 ? 1 : 0}"/>`;
    const jenis = ['gumpal', 'kaos', 'gumpal', 'kaki', 'celana', 'kaos'];
    return dasar + isi.slice(0, Math.ceil(isi.length * p)).map(([x, y, a, k], i) => `<g transform="translate(${r(x)} ${r(y)}) rotate(${r(a)})">${KAIN[jenis[(i * 5 + Math.floor(k * 6)) % 6]](WARNA[(i * 3 + Math.floor(k * 3)) % 8])}</g>`).join('');
  }
  const dompetTutup = () => `<g><path d="M-54 -50H50Q62 -50 62 -38V50Q62 62 50 62H-54Z" fill="#A8623A"/><path d="M-54 -50H-40V62H-54Q-62 62 -62 50V-38Q-62 -50 -54 -50Z" fill="#7F4628"/><path d="M-30 -38H50V50H-30" fill="none" stroke="#E0A274" stroke-width="4" stroke-dasharray="11 8"/></g>`;
  const sayap = (k) => [-1, 1].map((s) => `<g transform="translate(${s * 56} -8) scale(${s} 1) rotate(${-k * 46})"><path d="M0 0C14 -44 62 -62 96 -50C84 -40 88 -30 74 -24C78 -12 62 -6 52 -6C42 8 14 12 0 0Z" fill="#fff"/><path d="M16 -14Q40 -34 68 -38M22 -4Q40 -16 56 -18" stroke="#CBD6EA" stroke-width="5" fill="none" stroke-linecap="round"/></g>`).join('');
  const uangTerbang = (k) => `<g>${sayap(k)}${uang()}</g>`;
  const ngengat = (k) => `<g><g transform="scale(${0.45 + Math.abs(k) * 0.55} 1)"><path d="M0 0C-12 -34 -46 -34 -44 -8C-42 12 -14 14 0 2C14 14 42 12 44 -8C46 -34 12 -34 0 0Z" fill="#B9A58C"/><circle cx="-26" cy="-10" r="6" fill="#8A765E"/><circle cx="26" cy="-10" r="6" fill="#8A765E"/></g><rect x="-5" y="-18" width="10" height="34" rx="5" fill="#6B5A46"/><path d="M-2 -18L-12 -32M2 -18L12 -32" stroke="#6B5A46" stroke-width="3.5" stroke-linecap="round"/></g>`;
  // Bungkus mi instan generik, tanpa merek.
  const bungkusMi = () => `<g><path d="M-92 -66L-80 -74L-68 -66L-56 -74L-44 -66L-32 -74L-20 -66L-8 -74L4 -66L16 -74L28 -66L40 -74L52 -66L64 -74L76 -66L92 -72V72L80 66L68 74L56 66L44 74L32 66L20 74L8 66L-4 74L-16 66L-28 74L-40 66L-52 74L-64 66L-76 74L-92 66Z" fill="#F0532D"/>
    <path d="M-92 -40H92V-14Q0 14 -92 -14Z" fill="#FFC93C"/><text y="-13" text-anchor="middle" font-size="28" font-weight="900" fill="${B}">MI INSTAN</text>
    <ellipse cx="0" cy="32" rx="58" ry="25" fill="#fff"/><g fill="none" stroke="#F2B22B" stroke-width="6" stroke-linecap="round"><path d="M-40 32Q-28 18 -16 32T8 32T32 32"/><path d="M-30 42Q-18 30 -6 42T18 42T36 40"/><path d="M-28 22Q-14 12 0 22T28 21"/></g><path d="M-82 -58V58" stroke="#fff" stroke-width="7" opacity="0.28"/></g>`;
  // Mangkuk mi. t dipakai untuk uap.
  const mangkuk = (t = 0) => `<g><g fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity="0.85">${[-34, 0, 34].map((x, i) => { const a = Math.sin(t * 4 + i * 2) * 8; return `<path d="M${x} -62Q${x - 14 + a} -82 ${x} -102T${x} -142"/>`; }).join('')}</g>
    <ellipse cx="0" cy="-26" rx="88" ry="22" fill="#F6E3B4"/><g fill="none" stroke="#F2B22B" stroke-width="8" stroke-linecap="round"><path d="M-70 -28Q-52 -44 -34 -28T2 -28T38 -28T70 -28"/><path d="M-56 -18Q-38 -32 -20 -18T16 -18T54 -18"/></g><ellipse cx="26" cy="-34" rx="24" ry="13" fill="#fff"/><circle cx="26" cy="-35" r="9" fill="#FFB52E"/><path d="M-48 -38L-30 -32M-12 -42L0 -34" stroke="#58B79B" stroke-width="7" stroke-linecap="round"/>
    <path d="M-92 -26Q0 8 92 -26Q88 46 40 58H-40Q-88 46 -92 -26Z" fill="#1F55C4"/><path d="M-84 6Q0 36 84 6" fill="none" stroke="#fff" stroke-width="8"/><path d="M60 -32L128 -112M76 -28L142 -98" stroke="#A8713F" stroke-width="8" stroke-linecap="round"/></g>`;
  const hpBelakang = () => `<g><rect x="-50" y="-96" width="100" height="192" rx="20" fill="#16224F"/><rect x="-43" y="-89" width="86" height="178" rx="15" fill="#FFC93C"/><rect x="-34" y="-80" width="38" height="52" rx="12" fill="#16224F"/><circle cx="-15" cy="-66" r="8" fill="#5E7AC0"/><circle cx="-15" cy="-44" r="8" fill="#5E7AC0"/></g>`;
  const hpDepan = (nyala = 1) => `<g><rect x="-50" y="-96" width="100" height="192" rx="20" fill="#16224F"/><rect x="-42" y="-86" width="84" height="172" rx="12" fill="${nyala ? '#BFE0FF' : '#24336B'}"/>${nyala ? '<circle cy="-36" r="22" fill="#fff"/><circle cy="-42" r="9" fill="#1F55C4"/><path d="M-15 -22Q0 -36 15 -22" fill="#1F55C4"/><circle cx="-20" cy="48" r="13" fill="#E8483F"/><circle cx="20" cy="48" r="13" fill="#35B36B"/>' : ''}</g>`;
  const bendera = (k) => `<g><path d="M0 0V-110" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M4 -108Q34 ${-124 + k * 6} 58 -106T106 -104L88 -82L106 -58Q82 ${-50 - k * 6} 58 -62T4 -62Z" fill="#E8483F"/></g>`;
  return { dompetTutup, uangTerbang, ngengat, bungkusMi, mangkuk, hpBelakang, hpDepan, bendera, uang, dompet, notifikasi, gunung, KAIN, WARNA };
})();
