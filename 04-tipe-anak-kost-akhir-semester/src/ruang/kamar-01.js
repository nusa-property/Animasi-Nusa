// KAMAR 01: SI PALING SKS
// Malam di kamar: jam berputar dari 22.00 ke 02.00, cangkir kopi bertambah, mata makin berat.
// Setiap kamar punya gambar(k), siapkan(ruang), dan perbarui(r, u, p, w):
//   u = detik sejak ruang tampil, p = kemajuan 0..1, w = waktu penting (detik sejak ruang tampil).
KAMAR.ruang[0] = (() => {
  const { warna } = KONTEN;
  const { jepit, mulus } = KAMAR.bantu;
  return {
    gambar(k) {
      const cangkir = [
        { x: 742, jenis: 'mug', warna: '#F4EFE6' }, { x: 842, jenis: 'kertas', warna: '#E9E2D4' },
        { x: 938, jenis: 'mug', warna: '#3E6FB8' }, { x: 790, jenis: 'kaleng', warna: '#2E8C7A' },
        { x: 892, jenis: 'mug', warna: '#E07A4F' },
      ];
      const gambarCangkir = (c, j) => {
        const lapis = j >= 3 ? 'translate(0 -6)' : '';
        let s = '';
        if (c.jenis === 'mug') {
          s = `<path d="M-34 -96H34V-14Q34 0 20 0H-20Q-34 0 -34 -14Z" fill="${c.warna}"/>
            <path d="M34 -78Q62 -76 60 -50Q58 -28 34 -30" fill="none" stroke="${c.warna}" stroke-width="10"/>
            <ellipse cx="0" cy="-96" rx="34" ry="8" fill="#4A2E22"/>
            <path d="M-34 -96H-20V-4Q-34 -4 -34 -14Z" fill="#000000" opacity="0.08"/>`;
        } else if (c.jenis === 'kertas') {
          s = `<path d="M-32 -112H32L24 0H-24Z" fill="${c.warna}"/>
            <path d="M-31 -78H31L29 -50H-29Z" fill="#B98A5E"/>
            <rect x="-36" y="-124" width="72" height="14" rx="5" fill="#F4F1EA"/>`;
        } else {
          s = `<rect x="-26" y="-104" width="52" height="104" rx="9" fill="${c.warna}"/>
            <rect x="-26" y="-78" width="52" height="34" fill="#F4EFE6" opacity="0.9"/>
            <rect x="-20" y="-110" width="40" height="8" rx="4" fill="#B9C0CC"/>`;
        }
        return `<g class="cangkir" data-urut="${j}" transform="translate(${c.x} 1300) ${lapis}"><g class="cangkir-gerak">${s}</g></g>`;
      };
      const garisJam = Array.from({ length: 12 }, (_, j) => {
        const a = (j / 12) * Math.PI * 2;
        const panjang = j % 3 === 0 ? 18 : 9;
        return `<line x1="${Math.sin(a) * 78}" y1="${-Math.cos(a) * 78}" x2="${Math.sin(a) * (78 - panjang)}" y2="${-Math.cos(a) * (78 - panjang)}" stroke="${warna.biru}" stroke-width="${j % 3 === 0 ? 7 : 4}" stroke-linecap="round"/>`;
      }).join('');
      // Stabilo di tangan kanan, digambar di antara lengan dan telapak tangan.
      const stabilo = `<g transform="translate(70 262) rotate(-32)"><rect x="-10" y="-70" width="22" height="96" rx="7" fill="${k.aksen}"/><rect x="-10" y="-70" width="22" height="22" rx="5" fill="#5A3B12"/><rect x="-6" y="-12" width="14" height="30" rx="4" fill="#FFFFFF" opacity="0.35"/></g>`;
      const orang = KARAKTER.dudukDiMeja('k1', {
        kiri: { tanganX: 100, tanganY: 270, sikuX: 190, sikuY: 252 },
        kanan: { tanganX: 70, tanganY: 268, sikuX: 186, sikuY: 250, pegang: stabilo },
      });
      return `
        <defs>
          <radialGradient id="k1-lampu" cx="250" cy="1180" r="760" gradientUnits="userSpaceOnUse">
            <stop offset="0" stop-color="#FFC877" stop-opacity="0.55"/>
            <stop offset="0.55" stop-color="#FFB25C" stop-opacity="0.12"/>
            <stop offset="1" stop-color="#FFB25C" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="k1-kerucut" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#FFE2A8" stop-opacity="0.55"/><stop offset="1" stop-color="#FFE2A8" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <rect width="1080" height="1920" fill="#27345F"/>
        <rect y="1180" width="1080" height="740" fill="#223056"/>
        <!-- jendela malam -->
        <g transform="translate(92 684)">
          <rect x="-14" y="-14" width="318" height="378" rx="10" fill="#DDE3EE"/>
          <rect width="290" height="350" rx="4" fill="#0E1A3D"/>
          <circle cx="206" cy="86" r="36" fill="#F4EBD0"/><circle cx="222" cy="74" r="32" fill="#0E1A3D"/>
          <circle cx="62" cy="64" r="3.5" fill="#FFFFFF"/><circle cx="118" cy="150" r="2.5" fill="#FFFFFF" opacity="0.8"/>
          <circle cx="242" cy="214" r="3" fill="#FFFFFF" opacity="0.7"/><circle cx="40" cy="250" r="2.5" fill="#FFFFFF" opacity="0.6"/>
          <path d="M0 300L40 270L64 284L98 252L132 276L170 246L206 272L240 258L290 288V350H0Z" fill="#17254D"/>
          <rect x="141" width="8" height="350" fill="#DDE3EE"/>
          <rect y="171" width="290" height="8" fill="#DDE3EE"/>
          <path d="M-30 -24H44Q38 120 52 340Q20 352 -30 346Z" fill="#4C5E95"/>
          <path d="M4 -24Q-2 150 10 344" fill="none" stroke="#3D4E84" stroke-width="8"/>
          <path d="M320 -24H246Q252 120 238 340Q270 352 320 346Z" fill="#4C5E95"/>
          <path d="M286 -24Q292 150 280 344" fill="none" stroke="#3D4E84" stroke-width="8"/>
          <rect x="-46" y="-36" width="382" height="14" rx="7" fill="#8E9BBE"/>
        </g>
        <!-- catatan tempel -->
        <g transform="translate(770 1000) rotate(4)"><rect width="92" height="92" fill="#F7D774"/><rect x="16" y="26" width="58" height="7" rx="3" fill="#C9A746"/><rect x="16" y="44" width="44" height="7" rx="3" fill="#C9A746"/></g>
        <g transform="translate(880 1030) rotate(-6)"><rect width="92" height="92" fill="#F2A3B3"/><rect x="16" y="28" width="56" height="7" rx="3" fill="#C97C8C"/><rect x="16" y="46" width="36" height="7" rx="3" fill="#C97C8C"/></g>
        <g transform="translate(822 1118) rotate(2)"><rect width="84" height="84" fill="#9FD3C7"/><rect x="14" y="26" width="52" height="7" rx="3" fill="#6FA699"/></g>
        <!-- jam dinding -->
        <g id="k1-jam" transform="translate(856 820)">
          <circle r="104" fill="#0F1E47"/>
          <circle r="92" fill="#F6F2E9"/>
          ${garisJam}
          <line class="jarum-jam" x1="0" y1="10" x2="0" y2="-46" stroke="${warna.biru}" stroke-width="10" stroke-linecap="round"/>
          <line class="jarum-menit" x1="0" y1="12" x2="0" y2="-70" stroke="${warna.biru}" stroke-width="6" stroke-linecap="round"/>
          <circle r="9" fill="${k.aksen}"/>
        </g>
        <rect width="1080" height="1920" fill="url(#k1-lampu)"/>
        <!-- penghuni -->
        <g id="k1-orang" transform="translate(540 1004) scale(1.1)">${orang.badan}</g>
        <!-- meja -->
        <rect x="30" y="1296" width="1020" height="36" rx="8" fill="#C68C59"/>
        <rect x="30" y="1326" width="1020" height="594" fill="#8F5C37"/>
        <rect x="30" y="1326" width="1020" height="14" fill="#7A4D2D"/>
        <g fill="none" stroke="#7A4D2D" stroke-width="6">
          <rect x="96" y="1560" width="400" height="170" rx="10"/><rect x="584" y="1560" width="400" height="170" rx="10"/>
          <rect x="96" y="1760" width="400" height="190" rx="10"/><rect x="584" y="1760" width="400" height="190" rx="10"/>
        </g>
        <g fill="#D7A36F"><rect x="246" y="1630" width="100" height="18" rx="9"/><rect x="734" y="1630" width="100" height="18" rx="9"/>
          <rect x="246" y="1836" width="100" height="18" rx="9"/><rect x="734" y="1836" width="100" height="18" rx="9"/></g>
        <path d="M30 1460H1050" stroke="#7F5131" stroke-width="3" opacity="0.6"/>
        <!-- buku terbuka -->
        <g transform="translate(540 1298)">
          <path d="M-150 0L-140 -26Q-70 -40 0 -24Q70 -40 140 -26L150 0Z" fill="#F7F4EC"/>
          <path d="M0 -24V0" stroke="#D6CFC0" stroke-width="3"/>
          <path d="M-120 -16H-30M-120 -8H-40M30 -16H120M40 -8H116" stroke="#C9C1B1" stroke-width="3"/>
          <path d="M-150 0H150" stroke="#2F5DA8" stroke-width="8" stroke-linecap="round"/>
        </g>
        <g id="k1-lengan" transform="translate(540 1004) scale(1.1)">${orang.lengan}</g>
        <!-- tumpukan buku -->
        <g transform="translate(300 1300)">
          <rect x="-86" y="-34" width="170" height="34" rx="5" fill="#4E7BC4"/>
          <rect x="-76" y="-66" width="158" height="32" rx="5" fill="#E0A44E"/>
          <rect x="-90" y="-96" width="164" height="30" rx="5" fill="#7C5AA6"/>
          <rect x="-86" y="-30" width="8" height="26" fill="#3C64A8"/><rect x="-76" y="-62" width="8" height="24" fill="#C68A38"/>
        </g>
        <!-- lampu belajar -->
        <g transform="translate(150 1300)">
          <polygon points="58,-236 250,10 -40,10" fill="url(#k1-kerucut)"/>
          <ellipse cx="0" cy="-8" rx="62" ry="12" fill="#2E3B63"/>
          <rect x="-58" y="-16" width="116" height="16" rx="8" fill="#3A4A7A"/>
          <path d="M-6 -14L-30 -150L58 -236" fill="none" stroke="#3A4A7A" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="-30" cy="-150" r="12" fill="#2E3B63"/>
          <g transform="translate(58 -236) rotate(38)"><path d="M-60 0Q-56 -62 0 -66Q56 -62 60 0Z" fill="${k.aksen}"/><ellipse cx="0" cy="0" rx="58" ry="12" fill="#FFF1CF"/></g>
        </g>
        ${cangkir.map(gambarCangkir).join('')}
        <g id="k1-uap" opacity="0">
          <path class="uap" d="M0 0C-14 -20 14 -36 0 -58C-12 -76 8 -90 2 -104" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity="0.6"/>
        </g>`;
    },
    siapkan(ruang) {
      return {
        jarumJam: ruang.querySelector('.jarum-jam'),
        jarumMenit: ruang.querySelector('.jarum-menit'),
        cangkir: [...ruang.querySelectorAll('.cangkir')].sort((a, b) => a.dataset.urut - b.dataset.urut),
        kepala: ruang.querySelector('#k1-orang .kepala'),
        lengan: ruang.querySelector('#k1-lengan .lengan-kanan'),
        kelopak: [...ruang.querySelectorAll('#k1-orang [class^="kelopak"]')],
        kantung: ruang.querySelector('#k1-orang .kantung'),
        uap: ruang.querySelector('#k1-uap'),
      };
    },
    perbarui(r, t, p) {
      // Jam berputar dari 22.00 ke 02.00, makin lama makin cepat.
      const jalan = mulus(p * 1.08) * 0.75 + p * 0.25;
      const jam = 22 + 4 * jepit(jalan);
      r.jarumJam.setAttribute('transform', `rotate(${(jam % 12) * 30})`);
      r.jarumMenit.setAttribute('transform', `rotate(${(jam % 1) * 360})`);
      // Cangkir bertambah satu per satu.
      r.cangkir.forEach((c, j) => {
        const muncul = 0.12 + j * 0.15;
        const q = jepit((p - muncul) / 0.05);
        const pantul = q < 1 ? 1 - Math.pow(1 - q, 3) * Math.cos(q * 9) : 1;
        c.firstElementChild.setAttribute('transform', `translate(0 ${(1 - q) * -40}) scale(${0.9 + 0.1 * pantul} ${pantul})`);
        c.setAttribute('opacity', q > 0 ? 1 : 0);
      });
      const terakhir = r.cangkir[Math.max(0, Math.min(4, Math.floor((p - 0.12) / 0.15)))];
      const tr = terakhir.getAttribute('transform').match(/translate\(([\d.]+) ([\d.]+)\)/);
      r.uap.setAttribute('transform', `translate(${tr[1]} ${Number(tr[2]) - 118})`);
      r.uap.setAttribute('opacity', p > 0.12 ? 0.5 + 0.2 * Math.sin(t * 5) : 0);
      r.uap.firstElementChild.setAttribute('transform', `translate(${Math.sin(t * 3) * 4} ${-(t * 14) % 10})`);
      // Mata makin berat, sesekali berkedip, kepala mulai terantuk.
      const berat = 6 + 12 * mulus(p);
      const kedip = [1.3, 3.6, 5.6].some((w) => t > w && t < w + 0.16) ? 24 : 0;
      const antuk = p > 0.7 ? Math.max(0, Math.sin((p - 0.7) / 0.3 * Math.PI * 1.5)) : 0;
      r.kelopak.forEach((e) => e.setAttribute('transform', `translate(0 ${-24 + Math.min(24, berat + kedip + antuk * 6)})`));
      r.kantung.setAttribute('opacity', 0.35 + 0.5 * mulus(p));
      r.kepala.setAttribute('transform', `rotate(${-2 + 1.5 * Math.sin(t * 1.3) + antuk * 5} 0 -40) translate(0 ${antuk * 10})`);
      // Tangan kanan sesekali menyapukan stabilo di buku.
      const sapu = Math.max(0, Math.sin(t * 2.2)) ** 2;
      r.lengan.setAttribute('transform', `translate(${-14 * sapu} ${2 * sapu})`);
    },
  };
})();
