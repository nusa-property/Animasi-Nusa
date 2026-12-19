// Karakter anak kost. Gaya flat tanpa garis tepi; bayangan memakai bentuk warna yang lebih gelap.
// Titik (0, 0) adalah pangkal leher. Kepala di atasnya, badan di bawahnya.
// Bagian yang bisa digerakkan diberi class: kepala, mata-*, mulut-*, kelopak-kiri, kelopak-kanan,
// kantung, lengan-kiri, lengan-kanan, kaki.
globalThis.KARAKTER = (() => {
  let nomorSalinan = 0;

  // Penampilan setiap penghuni. Satu kamar = satu karakter.
  const DATA = {
    k1: { // Si Paling SKS: perempuan, rambut dicepol dengan pensil, berkacamata, hoodie
      kulit: '#E7B48D', kulitGelap: '#CF946B', pipi: '#E88F7A',
      rambut: '#2B1E1C', rambutTerang: '#3F2C28',
      baju: '#A2475A', bajuGelap: '#7F3446', bajuTerang: '#B85A6D',
      celana: '#3A3F5C', celanaGelap: '#2D3149', sepatu: '#F2F2F2', solSepatu: '#C9CDD6',
      gayaRambut: 'cepol', kacamata: true, atasan: 'hoodie', bawahan: 'celana',
    },
    k2: { // Si Pindah Markas: laki-laki, rambut belah samping, kemeja flanel terbuka di atas kaos putih
      kulit: '#C98B62', kulitGelap: '#AC7049', pipi: '#C77762',
      rambut: '#1E1715', rambutTerang: '#352722',
      baju: '#2F6B5E', bajuGelap: '#235247', bajuTerang: '#3D8070', dalaman: '#F4F1EA',
      celana: '#3E5A8A', celanaGelap: '#304873', sepatu: '#F2F2F2', solSepatu: '#C9CDD6',
      gayaRambut: 'samping', atasan: 'kemeja', bawahan: 'celana', laki: true,
    },
    k3: { // Si Ketua Kelompok Dadakan: perempuan, rambut bob berponi, kardigan
      kulit: '#E3AC84', kulitGelap: '#C98E66', pipi: '#E8907C',
      rambut: '#3A2620', rambutTerang: '#563A30',
      baju: '#E0A845', bajuGelap: '#BF8A2E', bajuTerang: '#EDBE66', dalaman: '#FFFFFF',
      celana: '#5B7FB0', celanaGelap: '#4A6A97', sepatu: '#7A4B2E', solSepatu: '#5E3922',
      gayaRambut: 'bob', atasan: 'kardigan', bawahan: 'celana',
    },
    k4: { // Si Ngitung Hari Pulang: laki-laki, rambut cepak, kaos biru, celana pendek, sandal
      kulit: '#B9805A', kulitGelap: '#9C6643', pipi: '#B56E5A',
      rambut: '#1A1514', rambutTerang: '#2E2420',
      baju: '#2C5DA8', bajuGelap: '#22498A', bajuTerang: '#3A6FC0',
      celana: '#6D7486', celanaGelap: '#575E70', sepatu: '#2B2F3A', solSepatu: '#1D2029',
      gayaRambut: 'cepak', atasan: 'kaos', bawahan: 'pendek', laki: true,
    },
    k5: { // Si Mode Hemat: laki-laki, rambut keriting, kaos abu-abu, sarung kotak-kotak
      kulit: '#D29B72', kulitGelap: '#B67D55', pipi: '#CF8670',
      rambut: '#1C1615', rambutTerang: '#2F2522',
      baju: '#8A93A6', bajuGelap: '#717A8E', bajuTerang: '#9DA6B8',
      sarung: '#7A2E3B', sarungGaris: '#C9A44C', sarungGelap: '#5E2230', sepatu: '#3B3F4C', solSepatu: '#2A2D37',
      gayaRambut: 'keriting', atasan: 'kaos', bawahan: 'sarung', laki: true,
    },
    k6: { // Si Santai Banget: perempuan, rambut panjang tergerai, piyama
      kulit: '#E9B892', kulitGelap: '#D29A72', pipi: '#EC927F',
      rambut: '#2E1F1B', rambutTerang: '#46302A',
      baju: '#F3A9BC', bajuGelap: '#DB8CA1', bajuTerang: '#F9C2D0', motif: '#FFFFFF',
      celana: '#F3A9BC', celanaGelap: '#DB8CA1', sepatu: '#FFFFFF', solSepatu: '#D9D2E8',
      gayaRambut: 'panjang', atasan: 'piyama', bawahan: 'celana',
    },
  };

  // ───────── WAJAH ─────────
  // ekspresi.mata: biasa | lebar | senang. ekspresi.mulut: datar | senyum | lebar | kaget | sedih | miring.
  // Semua varian digambar, lalu animasi memilih mana yang tampil lewat ubahEkspresi().
  function wajah(d, id, { arah = 0, mata = 'biasa', mulut = 'datar', alis = 'biasa' } = {}) {
    const gx = arah * 6;
    const xm = [-31, 31].map((x) => x + gx);
    const klip = xm.map((x, i) => `<clipPath id="${id}-mata-${i}"><ellipse cx="${x}" cy="-122" rx="9" ry="11"/></clipPath>`).join('');
    const mataBiasa = (x, i) => `
      <ellipse cx="${x}" cy="-122" rx="9" ry="11" fill="#1D1F33"/>
      <circle cx="${x + 3}" cy="-126" r="2.6" fill="#FFFFFF" opacity="0.9"/>
      <g clip-path="url(#${id}-mata-${i})">
        <g class="kelopak-${i ? 'kanan' : 'kiri'}" transform="translate(0 -24)">
          <rect x="${x - 14}" y="-160" width="28" height="27" fill="${d.kulit}"/>
          <rect x="${x - 14}" y="-135.5" width="28" height="3" fill="#1D1F33"/>
        </g>
      </g>`;
    const mataLebar = (x) => `<circle cx="${x}" cy="-124" r="17" fill="#FFFFFF"/><circle cx="${x}" cy="-123" r="8" fill="#1D1F33"/><circle cx="${x + 2.5}" cy="-126" r="2.4" fill="#FFFFFF"/>`;
    const mataSenang = (x) => `<path d="M${x - 11} -118Q${x} -134 ${x + 11} -118" fill="none" stroke="#1D1F33" stroke-width="5.5" stroke-linecap="round"/>`;
    const alisBentuk = {
      biasa: [`M${xm[0] - 16} -150Q${xm[0]} -158 ${xm[0] + 15} -151`, `M${xm[1] - 15} -151Q${xm[1]} -158 ${xm[1] + 16} -150`],
      naik: [`M${xm[0] - 16} -160Q${xm[0]} -170 ${xm[0] + 15} -162`, `M${xm[1] - 15} -162Q${xm[1]} -170 ${xm[1] + 16} -160`],
      sedih: [`M${xm[0] - 16} -150Q${xm[0]} -152 ${xm[0] + 14} -160`, `M${xm[1] - 14} -160Q${xm[1]} -152 ${xm[1] + 16} -150`],
      datar: [`M${xm[0] - 16} -150L${xm[0] + 15} -150`, `M${xm[1] - 15} -150L${xm[1] + 16} -150`],
    };
    const mulutBentuk = {
      datar: `<path d="M${gx - 15} -64Q${gx} -67 ${gx + 15} -64" fill="none" stroke="#7A3B36" stroke-width="5" stroke-linecap="round"/>`,
      sedih: `<path d="M${gx - 15} -61Q${gx} -71 ${gx + 15} -61" fill="none" stroke="#7A3B36" stroke-width="5" stroke-linecap="round"/>`,
      senyum: `<path d="M${gx - 18} -70Q${gx} -54 ${gx + 18} -70" fill="none" stroke="#7A3B36" stroke-width="5" stroke-linecap="round"/>`,
      miring: `<path d="M${gx - 16} -64Q${gx + 2} -62 ${gx + 17} -72" fill="none" stroke="#7A3B36" stroke-width="5" stroke-linecap="round"/>`,
      lebar: `<path d="M${gx - 24} -74Q${gx} -74 ${gx + 24} -74Q${gx + 20} -44 ${gx} -44Q${gx - 20} -44 ${gx - 24} -74Z" fill="#7A2F2C"/><path d="M${gx - 20} -73H${gx + 20}V-67Q${gx} -64 ${gx - 20} -67Z" fill="#FFFFFF"/><path d="M${gx - 10} -50Q${gx} -56 ${gx + 10} -50Q${gx} -45 ${gx - 10} -50Z" fill="#E07A72"/>`,
      kaget: `<ellipse cx="${gx}" cy="-60" rx="12" ry="16" fill="#7A2F2C"/>`,
    };
    const varian = (kelas, isi, aktif) => Object.entries(isi).map(([nama, s]) => `<g class="${kelas}-${nama}"${nama === aktif ? '' : ' display="none"'}>${s}</g>`).join('');
    return `<defs>${klip}</defs>
      <ellipse cx="-80" cy="-118" rx="14" ry="20" fill="${d.kulitGelap}"/>
      <ellipse cx="80" cy="-118" rx="14" ry="20" fill="${d.kulitGelap}"/>
      <path d="M-79 -150C-80 -212 -44 -236 0 -236C44 -236 80 -212 79 -150L77 -112C74 -62 ${d.laki ? '46 -28' : '42 -30'} 0 ${d.laki ? -27 : -30}C${d.laki ? '-46 -28' : '-42 -30'} -74 -62 -77 -112Z" fill="${d.kulit}"/>
      <path d="M-64 -70C-48 -44 -24 -32 0 -31C24 -32 48 -44 64 -70C50 -56 26 -46 0 -46C-26 -46 -50 -56 -64 -70Z" fill="${d.kulitGelap}" opacity="0.35"/>
      <ellipse cx="${-50 + gx}" cy="-88" rx="17" ry="10" fill="${d.pipi}" opacity="${d.laki ? 0.18 : 0.32}"/>
      <ellipse cx="${50 + gx}" cy="-88" rx="17" ry="10" fill="${d.pipi}" opacity="${d.laki ? 0.18 : 0.32}"/>
      <g class="kantung" opacity="0">
        <path d="M${xm[0] - 14} -106Q${xm[0]} -96 ${xm[0] + 14} -106" fill="none" stroke="#9C6A55" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M${xm[1] - 14} -106Q${xm[1]} -96 ${xm[1] + 14} -106" fill="none" stroke="#9C6A55" stroke-width="3.5" stroke-linecap="round"/>
      </g>
      ${varian('mata', { biasa: xm.map(mataBiasa).join(''), lebar: xm.map(mataLebar).join(''), senang: xm.map(mataSenang).join('') }, mata)}
      ${varian('alis', Object.fromEntries(Object.entries(alisBentuk).map(([n, [a, b]]) => [n, `<path d="${a}" fill="none" stroke="${d.rambut}" stroke-width="${d.laki ? 7.5 : 6}" stroke-linecap="round"/><path d="${b}" fill="none" stroke="${d.rambut}" stroke-width="${d.laki ? 7.5 : 6}" stroke-linecap="round"/>`])), alis)}
      <path d="M${gx * 1.4 - 2} -110Q${gx * 1.4 - 8} -92 ${gx * 1.4 + 2} -88" fill="none" stroke="${d.kulitGelap}" stroke-width="4.5" stroke-linecap="round"/>
      ${varian('mulut', mulutBentuk, mulut)}
      ${d.kacamata ? `<g fill="none" stroke="#24263A" stroke-width="5">
        <circle cx="${xm[0]}" cy="-122" r="29"/><circle cx="${xm[1]}" cy="-122" r="29"/>
        <path d="M${xm[0] + 29} -126Q${gx} -136 ${xm[1] - 29} -126"/>
        <path d="M${xm[0] - 29} -126L-79 -132M${xm[1] + 29} -126L79 -132"/>
      </g>
      <path d="M${xm[0] - 14} -138L${xm[0] - 4} -146" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.55"/>
      <path d="M${xm[1] - 14} -138L${xm[1] - 4} -146" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" opacity="0.55"/>` : ''}`;
  }

  // ───────── RAMBUT ─────────
  const garis = (dd, warna, tebal) => `<path d="${dd}" fill="none" stroke="${warna}" stroke-width="${tebal}" stroke-linecap="round"/>`;
  const RAMBUT = {
    cepol: {
      belakang: (d) => `
        <g class="cepol">
          <rect x="-66" y="-322" width="10" height="120" rx="4" fill="#F2C14E" transform="rotate(-62 -10 -262)"/>
          <rect x="-66" y="-322" width="10" height="16" rx="3" fill="#E8838B" transform="rotate(-62 -10 -262)"/>
          <circle cx="6" cy="-262" r="44" fill="${d.rambut}"/>
          ${garis('M-30 -270C-22 -302 22 -310 44 -282', d.rambutTerang, 7)}
          ${garis('M40 -248C54 -238 60 -226 56 -214', d.rambut, 8)}
          ${garis('M-26 -292C-40 -306 -38 -320 -28 -326', d.rambut, 6)}
        </g>`,
      depan: (d) => `
        <path d="M-84 -136C-90 -206 -52 -244 0 -244C52 -244 92 -210 85 -136C78 -170 64 -192 38 -204C22 -184 -8 -176 -40 -180C-58 -176 -74 -160 -84 -136Z" fill="${d.rambut}"/>
        ${garis('M4 -238C-6 -214 -24 -198 -46 -190', d.rambutTerang, 6)}
        ${garis('M-80 -148C-88 -116 -84 -92 -74 -78', d.rambut, 7)}
        ${garis('M80 -150C90 -124 88 -100 80 -86', d.rambut, 6)}
        ${garis('M-20 -182C-30 -164 -28 -150 -20 -142', d.rambut, 6)}`,
    },
    samping: {
      belakang: () => '',
      depan: (d) => `
        <path d="M-84 -132C-92 -214 -48 -254 6 -252C62 -250 96 -212 86 -132C82 -160 76 -176 66 -186C40 -176 10 -184 -12 -198C-34 -186 -60 -170 -84 -132Z" fill="${d.rambut}"/>
        <path d="M-12 -198C10 -222 52 -226 80 -204C62 -214 30 -212 6 -196Z" fill="${d.rambutTerang}"/>
        <rect x="-86" y="-152" width="12" height="40" rx="6" fill="${d.rambut}"/>
        <rect x="74" y="-152" width="12" height="40" rx="6" fill="${d.rambut}"/>`,
    },
    bob: {
      belakang: (d) => `<path d="M-100 -150C-104 -230 -56 -258 0 -258C56 -258 104 -230 100 -150L104 -44Q60 -30 0 -32Q-60 -30 -104 -44Z" fill="${d.rambut}"/>`,
      depan: (d) => `
        <path d="M-90 -120C-96 -214 -50 -250 0 -250C50 -250 96 -214 90 -120C86 -150 80 -168 70 -176L-70 -176C-80 -168 -86 -150 -90 -120Z" fill="${d.rambut}"/>
        <path d="M-74 -178Q-40 -160 -2 -164Q36 -160 74 -178L70 -198Q0 -214 -70 -198Z" fill="${d.rambut}"/>
        ${garis('M-40 -236C-10 -248 30 -244 56 -226', d.rambutTerang, 7)}`,
    },
    cepak: {
      belakang: () => '',
      depan: (d) => `
        <path d="M-82 -142C-88 -214 -46 -246 0 -246C46 -246 88 -214 82 -142C78 -176 58 -200 30 -206C10 -198 -12 -198 -32 -206C-58 -198 -76 -176 -82 -142Z" fill="${d.rambut}"/>
        <path d="M-40 -236C-16 -246 24 -244 48 -230" fill="none" stroke="${d.rambutTerang}" stroke-width="6" stroke-linecap="round"/>`,
    },
    keriting: {
      belakang: (d) => [[-70, -196, 34], [-40, -232, 36], [0, -246, 38], [40, -232, 36], [72, -198, 32], [86, -158, 22], [-86, -158, 22]]
        .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${d.rambut}"/>`).join(''),
      depan: (d) => `
        <path d="M-84 -148C-86 -196 -50 -220 0 -220C50 -220 86 -196 84 -148C70 -170 50 -176 30 -172C10 -184 -14 -184 -32 -172C-52 -178 -72 -170 -84 -148Z" fill="${d.rambut}"/>
        ${[[-52, -186], [-18, -196], [18, -196], [52, -186]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="22" fill="${d.rambut}"/>`).join('')}
        ${garis('M-30 -246C-14 -256 6 -258 22 -252', d.rambutTerang, 6)}
        ${garis('M30 -230C44 -236 58 -232 66 -222', d.rambutTerang, 5)}`,
    },
    panjang: {
      // Bagian belakang berhenti di rahang supaya tidak menutupi badan; helai depan yang turun ke bahu.
      belakang: (d) => `<path d="M-96 -150C-100 -232 -54 -258 0 -258C54 -258 100 -232 96 -150L104 -40Q50 -28 0 -30Q-50 -28 -104 -40Z" fill="${d.rambut}"/>`,
      depan: (d) => `
        <path d="M-90 -110C-98 -214 -50 -252 0 -252C50 -252 98 -214 90 -110C84 -158 66 -190 30 -204C16 -190 6 -176 2 -160C-6 -180 -24 -196 -46 -202C-70 -188 -84 -156 -90 -110Z" fill="${d.rambut}"/>
        <path d="M-92 -120Q-104 -30 -96 70Q-84 96 -62 84Q-70 -20 -76 -120Z" fill="${d.rambut}"/>
        <path d="M92 -120Q104 -30 96 70Q84 96 62 84Q70 -20 76 -120Z" fill="${d.rambut}"/>
        ${garis('M-34 -240C-10 -250 24 -246 50 -230', d.rambutTerang, 7)}`,
    },
  };

  // ───────── BADAN ATAS ─────────
  const leher = (d) => `<rect x="-27" y="-48" width="54" height="64" rx="14" fill="${d.kulit}"/>
    <path d="M-27 -30Q0 -12 27 -30L27 -16Q0 2 -27 -16Z" fill="${d.kulitGelap}" opacity="0.55"/>`;
  const torso = (warna, bawah = 300) => `<path d="M-124 60C-122 24 -94 6 -54 2L54 2C94 6 122 24 124 60L118 ${bawah}Q0 ${bawah + 14} -118 ${bawah}Z" fill="${warna}"/>`;
  const ATASAN = {
    hoodie: (d) => `
      <path d="M-92 18C-100 -20 -64 -46 0 -46C64 -46 100 -20 92 18Z" fill="${d.bajuGelap}"/>
      ${leher(d)}
      <path d="M-128 60C-126 24 -96 6 -54 2L54 2C96 6 126 24 128 60L140 420L-140 420Z" fill="${d.baju}"/>
      <path d="M-54 2C-40 26 -20 34 0 34C20 34 40 26 54 2C40 12 20 16 0 16C-20 16 -40 12 -54 2Z" fill="${d.bajuGelap}"/>
      <path d="M-22 26L-26 112" stroke="#F3EDE4" stroke-width="6" stroke-linecap="round"/>
      <path d="M22 26L27 104" stroke="#F3EDE4" stroke-width="6" stroke-linecap="round"/>
      <circle cx="-26" cy="116" r="5" fill="#F3EDE4"/><circle cx="27" cy="108" r="5" fill="#F3EDE4"/>
      <path d="M-128 60C-126 24 -96 6 -54 2L-60 14C-92 22 -112 40 -114 70Z" fill="${d.bajuTerang}" opacity="0.6"/>`,
    kaos: (d) => `
      ${leher(d)}
      ${torso(d.baju)}
      <path d="M-40 2Q0 34 40 2Q0 20 -40 2Z" fill="${d.bajuGelap}"/>
      <path d="M-34 4Q0 30 34 4" fill="none" stroke="${d.bajuGelap}" stroke-width="8"/>
      <path d="M-124 60C-122 24 -94 6 -54 2L-58 12C-90 20 -108 38 -110 70Z" fill="${d.bajuTerang}" opacity="0.6"/>`,
    kemeja: (d) => `
      ${leher(d)}
      ${torso(d.dalaman)}
      <path d="M-34 4Q0 26 34 4" fill="none" stroke="#DCD6CB" stroke-width="7"/>
      <path d="M-124 60C-122 24 -94 6 -54 2L-40 0L-22 60L-36 300L-118 300Z" fill="${d.baju}"/>
      <path d="M124 60C122 24 94 6 54 2L40 0L22 60L36 300L118 300Z" fill="${d.baju}"/>
      <path d="M-40 0L-62 -14L-56 34L-24 56Z" fill="${d.bajuGelap}"/>
      <path d="M40 0L62 -14L56 34L24 56Z" fill="${d.bajuGelap}"/>
      <g stroke="${d.bajuGelap}" stroke-width="6" opacity="0.8">
        <path d="M-110 120H-36M-112 200H-36M-114 270H-36M110 120H36M112 200H36M114 270H36"/>
        <path d="M-84 40V296M-60 30V296M84 40V296M60 30V296" stroke-width="4" opacity="0.6"/>
      </g>`,
    kardigan: (d) => `
      ${leher(d)}
      ${torso(d.dalaman)}
      <path d="M-30 4Q0 22 30 4" fill="none" stroke="#E4E0D8" stroke-width="6"/>
      <path d="M-124 60C-122 24 -94 6 -54 2L-30 4L-14 300L-118 300Z" fill="${d.baju}"/>
      <path d="M124 60C122 24 94 6 54 2L30 4L14 300L118 300Z" fill="${d.baju}"/>
      <path d="M-30 4L-14 300M30 4L14 300" stroke="${d.bajuGelap}" stroke-width="7"/>
      <circle cx="-24" cy="110" r="6" fill="${d.bajuGelap}"/><circle cx="-20" cy="180" r="6" fill="${d.bajuGelap}"/><circle cx="-17" cy="250" r="6" fill="${d.bajuGelap}"/>`,
    piyama: (d) => `
      ${leher(d)}
      ${torso(d.baju)}
      <path d="M-46 2L0 58L46 2L64 6L28 40L0 64L-28 40L-64 6Z" fill="${d.bajuTerang}"/>
      <path d="M0 64V300" stroke="${d.bajuGelap}" stroke-width="5"/>
      <circle cx="0" cy="110" r="6" fill="#FFFFFF"/><circle cx="0" cy="180" r="6" fill="#FFFFFF"/><circle cx="0" cy="250" r="6" fill="#FFFFFF"/>
      ${[[-80, 100], [-60, 200], [-92, 250], [70, 90], [88, 170], [54, 260]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${d.motif}" opacity="0.7"/>`).join('')}`,
  };

  // ───────── LENGAN ─────────
  // Lengan dari bahu ke siku ke tangan. pendek: lengan baju sampai siku, lengan bawah terlihat kulitnya.
  // pegang: SVG benda yang dipegang, digambar sebelum telapak tangan supaya jari menutupinya.
  function lengan(d, sisi, { siku, tangan, pendek = false, pegang = '', warna } = {}) {
    const s = sisi;
    const bahu = [s * 108, 52];
    const w = warna || (d.atasan === 'kemeja' || d.atasan === 'kardigan' ? d.baju : d.baju);
    const wGelap = d.bajuGelap;
    const atas = `M${bahu[0]} ${bahu[1]}L${siku[0]} ${siku[1]}`;
    const bawah = `M${siku[0]} ${siku[1]}L${tangan[0]} ${tangan[1]}`;
    const isi = pendek
      ? `<path d="${bawah}" fill="none" stroke="${d.kulitGelap}" stroke-width="56" stroke-linecap="round"/>
         <path d="${bawah}" fill="none" stroke="${d.kulit}" stroke-width="48" stroke-linecap="round"/>
         <path d="${atas}" fill="none" stroke="${wGelap}" stroke-width="76" stroke-linecap="round"/>
         <path d="${atas}" fill="none" stroke="${w}" stroke-width="66" stroke-linecap="round"/>`
      : `<path d="${atas} L${tangan[0]} ${tangan[1]}" fill="none" stroke="${wGelap}" stroke-width="76" stroke-linecap="round" stroke-linejoin="round"/>
         <path d="${atas} L${tangan[0]} ${tangan[1]}" fill="none" stroke="${w}" stroke-width="66" stroke-linecap="round" stroke-linejoin="round"/>`;
    return `<g class="lengan-${s < 0 ? 'kiri' : 'kanan'}">${isi}${pegang}
      <circle cx="${tangan[0]}" cy="${tangan[1]}" r="27" fill="${d.kulit}"/>
      <path d="M${tangan[0] - 12} ${tangan[1] + 12}Q${tangan[0]} ${tangan[1] + 20} ${tangan[0] + 12} ${tangan[1] + 12}" fill="none" stroke="${d.kulitGelap}" stroke-width="4" stroke-linecap="round"/>
    </g>`;
  }

  // Lengan bertumpu di meja (dipakai karakter yang duduk di balik meja).
  function lenganDiMeja(d, sisi, { tanganX = 80, tanganY = 266, sikuX = 176, sikuY = 250, pegang = '' } = {}) {
    const s = sisi;
    const bahu = [s * 108, 52];
    const siku = [s * sikuX, sikuY];
    const tangan = [s * tanganX, tanganY];
    const ujungLengan = [tangan[0] + s * 30, tangan[1] - 4];
    return `<g class="lengan-${s < 0 ? 'kiri' : 'kanan'}">
      <path d="M${bahu[0]} ${bahu[1]}L${siku[0]} ${siku[1]}L${ujungLengan[0]} ${ujungLengan[1]}" fill="none" stroke="${d.bajuGelap}" stroke-width="80" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M${bahu[0]} ${bahu[1]}L${siku[0]} ${siku[1]}L${ujungLengan[0]} ${ujungLengan[1]}" fill="none" stroke="${d.baju}" stroke-width="70" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M${siku[0] - s * 6} ${siku[1] + 16}L${ujungLengan[0]} ${ujungLengan[1] + 16}" stroke="${d.bajuGelap}" stroke-width="16" stroke-linecap="round" opacity="0.7"/>
      <rect x="${ujungLengan[0] - 22}" y="${ujungLengan[1] - 32}" width="44" height="64" rx="16" fill="${d.bajuGelap}"/>
      ${pegang}
      <ellipse cx="${tangan[0]}" cy="${tangan[1]}" rx="31" ry="25" fill="${d.kulit}"/>
      <path d="M${tangan[0] - s * 10} ${tangan[1] + 14}Q${tangan[0] - s * 26} ${tangan[1] + 8} ${tangan[0] - s * 28} ${tangan[1] - 6}" fill="none" stroke="${d.kulitGelap}" stroke-width="4" stroke-linecap="round"/>
    </g>`;
  }

  // ───────── KAKI ─────────
  function kaki(d, { kiri = [-50, 690], kanan = [50, 690] } = {}) {
    const telapak = (x, y, s) => `<path d="M${x - 34} ${y + 4}Q${x - 34} ${y - 26} ${x} ${y - 26}Q${x + s * 44} ${y - 24} ${x + s * 46} ${y + 4}Z" fill="${d.sepatu}"/><rect x="${x - 36}" y="${y}" width="${82}" height="10" rx="5" fill="${d.solSepatu}" transform="translate(${s < 0 ? -10 : 0} 0)"/>`;
    if (d.bawahan === 'sarung') {
      return `<g class="kaki">
        <path d="M${kiri[0]} 560L${kiri[0] - 2} ${kiri[1] - 20}" stroke="${d.kulit}" stroke-width="40" stroke-linecap="round"/>
        <path d="M${kanan[0]} 560L${kanan[0] + 2} ${kanan[1] - 20}" stroke="${d.kulit}" stroke-width="40" stroke-linecap="round"/>
        ${telapak(kiri[0], kiri[1], -1)}${telapak(kanan[0], kanan[1], 1)}
        <path d="M-118 280L118 280L132 ${kiri[1] - 60}Q0 ${kiri[1] - 40} -132 ${kiri[1] - 60}Z" fill="${d.sarung}"/>
        <g stroke="${d.sarungGaris}" stroke-width="6" opacity="0.85"><path d="M-122 360H122M-126 470H126M-130 580H130"/></g>
        <g stroke="${d.sarungGelap}" stroke-width="14" opacity="0.7"><path d="M-60 284L-66 ${kiri[1] - 50}M10 284L10 ${kiri[1] - 46}M76 284L82 ${kiri[1] - 52}"/></g>
        <path d="M-118 280H118L120 312Q0 324 -120 312Z" fill="${d.sarungGelap}"/>
      </g>`;
    }
    const pendek = d.bawahan === 'pendek';
    const kakiSatu = ([x, y]) => {
      const pinggul = [x * 0.9, 300];
      const lutut = [x * 1.02, 500];
      return pendek
        ? `<path d="M${pinggul[0]} ${pinggul[1]}L${lutut[0]} ${lutut[1]}L${x} ${y - 20}" fill="none" stroke="${d.kulitGelap}" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/>
           <path d="M${pinggul[0]} ${pinggul[1]}L${lutut[0]} ${lutut[1]}L${x} ${y - 20}" fill="none" stroke="${d.kulit}" stroke-width="50" stroke-linecap="round" stroke-linejoin="round"/>`
        : `<path d="M${pinggul[0]} ${pinggul[1]}L${lutut[0]} ${lutut[1]}L${x} ${y - 22}" fill="none" stroke="${d.celanaGelap}" stroke-width="76" stroke-linecap="round" stroke-linejoin="round"/>
           <path d="M${pinggul[0]} ${pinggul[1]}L${lutut[0]} ${lutut[1]}L${x} ${y - 22}" fill="none" stroke="${d.celana}" stroke-width="68" stroke-linecap="round" stroke-linejoin="round"/>`;
    };
    return `<g class="kaki">
      ${kakiSatu(kiri)}${kakiSatu(kanan)}
      ${pendek ? `<path d="M-114 280H114L120 450L12 456L0 360L-12 456L-120 450Z" fill="${d.celana}"/><path d="M-114 280H114L116 306H-116Z" fill="${d.celanaGelap}"/>`
        : `<path d="M-114 280H114L106 340H-106Z" fill="${d.celana}"/><path d="M-114 280H114L116 300H-116Z" fill="${d.celanaGelap}"/>`}
      ${telapak(kiri[0], kiri[1], -1)}${telapak(kanan[0], kanan[1], 1)}
    </g>`;
  }

  // ───────── RAKITAN ─────────
  function kepala(d, id, ekspresi) {
    const r = RAMBUT[d.gayaRambut];
    return `<g class="kepala">${r.belakang(d)}${wajah(d, id, ekspresi)}${r.depan(d)}</g>`;
  }
  const idBaru = () => { nomorSalinan += 1; return `kr${nomorSalinan}`; };

  // Berdiri, tampak depan. Lengan diatur lewat opsi.kiri dan opsi.kanan: { siku, tangan, pegang }.
  function berdiri(kode, opsi = {}) {
    const d = DATA[kode];
    const id = idBaru();
    const pendek = d.atasan === 'kaos';
    const lenganKiri = { siku: [-150, 200], tangan: [-150, 330], ...opsi.kiri, pendek };
    const lenganKanan = { siku: [150, 200], tangan: [150, 330], ...opsi.kanan, pendek };
    return `<g class="karakter" id="${id}">
      ${kaki(d, opsi.kaki)}
      <g class="badan">${ATASAN[d.atasan](d)}</g>
      ${kepala(d, id, opsi.ekspresi)}
      ${opsi.tanpaLengan ? '' : lengan(d, -1, lenganKiri) + lengan(d, 1, lenganKanan)}
    </g>`;
  }

  // Duduk di balik meja, tampak depan.
  // Hasilnya dua bagian: badan (digambar sebelum meja) dan lengan (digambar setelah meja).
  function dudukDiMeja(kode, opsi = {}) {
    const d = DATA[kode];
    const id = idBaru();
    const lenganNya = opsi.lenganBebas
      ? `${lengan(d, -1, opsi.kiri)}${lengan(d, 1, opsi.kanan)}`
      : `${lenganDiMeja(d, -1, opsi.kiri)}${lenganDiMeja(d, 1, opsi.kanan)}`;
    return {
      badan: `<g class="karakter" id="${id}"><g class="badan">${ATASAN[d.atasan](d)}</g>${kepala(d, id, opsi.ekspresi)}</g>`,
      lengan: `<g class="lengan">${lenganNya}</g>`,
    };
  }

  // Melongok dari pintu: kepala dan bahu saja, untuk penutup.
  function melongok(kode, ekspresi = { mulut: 'senyum' }) {
    const d = DATA[kode];
    const id = idBaru();
    return `<g class="karakter" id="${id}">
      <g class="badan">${ATASAN[d.atasan](d)}</g>
      ${kepala(d, id, ekspresi)}
    </g>`;
  }

  // Mengganti ekspresi yang tampil. Contoh: ubahEkspresi(el, 'mulut', 'kaget').
  function ubahEkspresi(akar, bagian, nama) {
    akar.querySelectorAll(`[class^="${bagian}-"]`).forEach((g) => {
      const n = g.getAttribute('class').slice(bagian.length + 1);
      if (['biasa', 'lebar', 'senang', 'datar', 'senyum', 'kaget', 'sedih', 'miring', 'naik'].includes(n)) {
        g.setAttribute('display', n === nama ? 'inline' : 'none');
      }
    });
  }

  return { DATA, berdiri, dudukDiMeja, melongok, ubahEkspresi, lengan, kepala };
})();
