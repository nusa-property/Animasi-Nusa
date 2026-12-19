// KAMAR 06: SI SANTAI BANGET
// Rebahan di kasur, laptop di pangkuan, episode demi episode. Buku di meja masih terbungkus plastik.
// Fase 2: tangan melambai santai. Lalu glitch: bar panik meloncat dan dia kaget (diatur bersama animasi.js).
KAMAR.ruang[5] = (() => {
  const { warna } = KONTEN;
  const { jepit, campur, mulus, keluar3, masuk3, fase, pantul, gambarLengan } = KAMAR.bantu;
  const ORANG = { x: 540, y: 1020, s: 1.05 };

  return {
    gambar(k) {
      const orang = KARAKTER.berdiri('k6', { ekspresi: { mata: 'biasa', mulut: 'senyum' }, tanpaLengan: true, kaki: { kiri: [-50, 690], kanan: [50, 690] } });
      return `
        <defs>
          <radialGradient id="k6-cahaya-layar" cx="540" cy="1040" r="380" gradientUnits="userSpaceOnUse">
            <stop offset="0" stop-color="#BFD3FF" stop-opacity="0.45"/><stop offset="1" stop-color="#BFD3FF" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="k6-lampu" cx="930" cy="1010" r="360" gradientUnits="userSpaceOnUse">
            <stop offset="0" stop-color="#FFD9A0" stop-opacity="0.5"/><stop offset="1" stop-color="#FFD9A0" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1080" height="1920" fill="#3D3866"/>
        <rect y="1300" width="1080" height="620" fill="#2C2850"/>
        <rect width="1080" height="1920" fill="url(#k6-lampu)"/>
        <!-- jendela malam -->
        <g transform="translate(70 640)">
          <rect x="-12" y="-12" width="224" height="284" rx="10" fill="#5A5490"/>
          <rect width="200" height="260" rx="4" fill="#191B3F"/>
          <circle cx="140" cy="70" r="26" fill="#F4EBD0"/><circle cx="152" cy="62" r="22" fill="#191B3F"/>
          <circle cx="44" cy="50" r="3" fill="#FFFFFF"/><circle cx="80" cy="150" r="2.5" fill="#FFFFFF" opacity="0.7"/>
          <rect x="94" width="12" height="260" fill="#5A5490"/>
        </g>
        <!-- kepala kasur dan bantal -->
        <rect x="180" y="760" width="720" height="560" rx="40" fill="#6B5A9E"/>
        <rect x="210" y="790" width="660" height="40" rx="20" fill="#7D6CB2"/>
        <rect x="230" y="880" width="290" height="170" rx="60" fill="#F4F1EA" transform="rotate(-6 375 965)"/>
        <rect x="560" y="880" width="290" height="170" rx="60" fill="#E7E2F3" transform="rotate(5 705 965)"/>
        <!-- penghuni rebahan -->
        <g id="k6-orang" transform="translate(${ORANG.x} ${ORANG.y}) scale(${ORANG.s})">
          ${orang}
          <g class="k6-lengan-kiri"></g><g class="k6-lengan-kanan"></g>
        </g>
        <g class="k6-tetes" opacity="0" fill="#8FD0F0">
          <path d="M650 800Q636 830 650 842Q664 830 650 800Z"/><path d="M430 790Q418 816 430 826Q442 816 430 790Z"/>
        </g>
        <rect width="1080" height="1920" fill="url(#k6-cahaya-layar)" class="k6-cahaya"/>
        <!-- selimut menutupi kaki -->
        <path d="M120 1150Q300 1110 540 1130Q800 1110 960 1150L1000 1920H80Z" fill="#9C86D9"/>
        <path d="M120 1150Q300 1110 540 1130Q800 1110 960 1150L966 1190Q760 1160 540 1176Q300 1160 116 1192Z" fill="#B5A3E6"/>
        <path d="M300 1240Q420 1280 560 1250M640 1290Q760 1320 880 1280" fill="none" stroke="#8A73C9" stroke-width="8" stroke-linecap="round"/>
        <!-- laptop di pangkuan, tampak belakang -->
        <g class="k6-laptop" transform="translate(540 1220)">
          <rect x="-160" y="-200" width="320" height="196" rx="14" fill="#E6E1F2"/>
          <path d="M-60 -150L-40 -168L-20 -150L-40 -132Z" fill="${k.aksen}"/>
          <circle cx="80" cy="-70" r="24" fill="#F7D774"/><circle cx="72" cy="-76" r="4" fill="#3D3866"/><circle cx="88" cy="-76" r="4" fill="#3D3866"/>
          <path d="M70 -64Q80 -56 90 -64" fill="none" stroke="#3D3866" stroke-width="3" stroke-linecap="round"/>
          <rect x="-186" y="-8" width="372" height="12" rx="6" fill="#B9B2CF"/>
        </g>
        <!-- label episode -->
        <g class="k6-episode">
          <path d="M268 1050L330 1104L300 1048Z" fill="#FFFFFF"/>
          <rect x="70" y="980" width="290" height="76" rx="38" fill="#FFFFFF"/>
          <circle cx="114" cy="1018" r="24" fill="${k.aksen}"/><path d="M106 1004L128 1018L106 1032Z" fill="#FFFFFF"/>
          <text class="k6-ep" x="150" y="1031" font-size="34" font-weight="800" fill="${warna.biru}">Episode 7</text>
        </g>
        <!-- meja kecil: lampu, camilan, buku masih terbungkus plastik -->
        <g transform="translate(930 1150)">
          <rect x="-110" y="0" width="220" height="190" rx="10" fill="#5A4A8A"/>
          <rect x="-120" y="-14" width="240" height="22" rx="8" fill="#6E5CA6"/>
          <rect x="-78" y="56" width="156" height="12" rx="6" fill="#47396F"/>
          <g transform="translate(40 -14)">
            <rect x="-6" y="-150" width="12" height="150" fill="#C9C1E6"/>
            <path d="M-56 -150L-38 -240H38L56 -150Z" fill="#F7D774"/>
            <ellipse cx="0" cy="-2" rx="42" ry="9" fill="#C9C1E6"/>
          </g>
          <g transform="translate(-50 -14)" class="k6-buku">
            <rect x="-66" y="-36" width="132" height="36" rx="5" fill="#D9534A"/>
            <rect x="-66" y="-36" width="132" height="10" rx="4" fill="#B9413A"/>
            <rect x="-72" y="-42" width="144" height="46" rx="8" fill="#FFFFFF" opacity="0.18"/>
            <path class="k6-kilap" d="M-40 -40L-26 -40L-46 2L-60 2Z" fill="#FFFFFF" opacity="0.7"/>
            <path d="M58 -42L70 -32L60 -24" fill="none" stroke="#FFFFFF" stroke-width="3" opacity="0.6"/>
          </g>
        </g>
        <g class="k6-not" fill="#FFFFFF" opacity="0">
          <path d="M0 0V-40L22 -46V-6" fill="none" stroke="#FFFFFF" stroke-width="5"/><circle cx="-6" cy="0" r="8"/><circle cx="16" cy="-6" r="8"/>
        </g>`;
    },

    siapkan(g) {
      const q = (s) => g.querySelector(s);
      return {
        orang: q('#k6-orang'), kepala: q('#k6-orang .kepala'),
        lenganKiri: q('.k6-lengan-kiri'), lenganKanan: q('.k6-lengan-kanan'),
        ep: q('.k6-ep'), episode: q('.k6-episode'), cahaya: q('.k6-cahaya'), kilap: q('.k6-kilap'),
        tetes: q('.k6-tetes'), laptop: q('.k6-laptop'), not: q('.k6-not'),
      };
    },

    perbarui(r, u, p, w) {
      const [ciri1, ciri2] = w.ciri;
      const kaget = u >= w.glitch;
      // Episode bertambah terus selama maraton.
      const ep = 7 + (u > w.sorot[0] + 0.25 ? 1 : 0) + (u > ciri2 + 1.4 ? 1 : 0);
      r.ep.textContent = `Episode ${ep}`;
      const ganti = [w.sorot[0] + 0.25, ciri2 + 1.4].some((x) => u > x && u < x + 0.25);
      r.episode.setAttribute('transform', `translate(215 1018) scale(${ganti ? 1.08 : 1}) translate(-215 -1018)`);
      r.episode.setAttribute('opacity', kaget ? 0 : keluar3(fase(u, 0.3, 0.4)));
      // Cahaya layar berkedip pelan seperti adegan berganti.
      r.cahaya.setAttribute('opacity', 0.75 + 0.25 * Math.sin(u * 2.7) * Math.sin(u * 1.3));
      r.kilap.setAttribute('transform', `translate(${((u * 60) % 200) - 40} 0)`);
      // Not musik melayang (musik santai).
      const nt = (u * 0.5) % 1;
      r.not.setAttribute('opacity', kaget ? 0 : Math.sin(nt * Math.PI) * 0.7);
      r.not.setAttribute('transform', `translate(${700 + nt * 60} ${900 - nt * 120})`);

      // Ekspresi: senyum menonton, mata terpejam santai di fase 2, terbelalak saat glitch.
      KARAKTER.ubahEkspresi(r.orang, 'mata', kaget ? 'lebar' : u > ciri2 ? 'senang' : 'biasa');
      KARAKTER.ubahEkspresi(r.orang, 'mulut', kaget ? 'kaget' : 'senyum');
      KARAKTER.ubahEkspresi(r.orang, 'alis', kaget ? 'naik' : 'biasa');
      r.tetes.setAttribute('opacity', kaget ? 1 : 0);
      const lonjak = kaget ? pantul(fase(u, w.glitch, 0.35)) : 0;
      r.orang.setAttribute('transform', `translate(${ORANG.x + (kaget ? Math.sin(u * 90) * 4 : 0)} ${ORANG.y - 60 * lonjak + Math.sin(u * 1.2) * 4}) scale(${ORANG.s})`);
      r.laptop.setAttribute('transform', `translate(540 ${1220 - 30 * lonjak}) rotate(${-4 * lonjak})`);
      r.kepala.setAttribute('transform', `rotate(${kaget ? 0 : -6 + Math.sin(u * 1.1) * 2} 0 -40)`);

      // Lengan. Fase 1: kedua tangan di laptop. Fase 2: tangan kanan melambai santai. Glitch: kedua tangan ke pipi.
      if (kaget) {
        gambarLengan(r.lenganKiri, 'k6', -1, { tangan: [-170, -170], siku: [-220, -10] });
        gambarLengan(r.lenganKanan, 'k6', 1, { tangan: [170, -170], siku: [220, -10] });
      } else {
        const lambai = mulus(fase(u, ciri2 + 0.1, 0.35)) * (1 - mulus(fase(u, w.selesai + 0.05, 0.3)));
        gambarLengan(r.lenganKiri, 'k6', -1, { tangan: [-80, 200], tekuk: 1 });
        const goyang = Math.sin(u * 9) * 40 * lambai;
        gambarLengan(r.lenganKanan, 'k6', 1, { tangan: [campur(80, 250 + goyang, lambai), campur(200, -60, lambai)], siku: [campur(170, 250, lambai), campur(210, 130, lambai)] });
      }
    },
  };
})();
