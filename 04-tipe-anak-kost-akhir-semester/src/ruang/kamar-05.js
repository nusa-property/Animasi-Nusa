// KAMAR 05: SI MODE HEMAT
// Fase 1: dompet dibalik dan diguncang, yang keluar cuma ngengat dan debu.
// Fase 2: deretan mie instan tanpa merek beda warna (beda rasa) muncul di meja lipat, mie mentah digigit.
KAMAR.ruang[4] = (() => {
  const { jepit, campur, mulus, keluar3, masuk3, fase, pantul, gambarLengan } = KAMAR.bantu;
  const ORANG = { x: 540, y: 1000, s: 1.05 };
  // Bungkus mie: warna berbeda menandakan rasa berbeda. Tanpa tulisan dan tanpa logo.
  const BUNGKUS = [
    { x: 190, y: 1252, w: '#D9534A', r: -8 }, { x: 300, y: 1252, w: '#4F9A5B', r: 6 },
    { x: 245, y: 1180, w: '#E58A2E', r: -3 }, { x: 860, y: 1252, w: '#8A62C4', r: 4 },
    { x: 960, y: 1252, w: '#2F7FC1', r: -6 },
  ];
  const bungkus = (b, j) => `<g class="k5-bungkus" data-urut="${j}" transform="translate(${b.x} ${b.y}) rotate(${b.r})">
    <g class="k5-bungkus-gerak">
      <path d="M-54 -78Q0 -86 54 -78L58 0Q0 6 -58 0Z" fill="${b.w}"/>
      <path d="M-54 -78L-62 -84M-50 -78L-50 -88M54 -78L62 -84M50 -78L50 -88" stroke="${b.w}" stroke-width="5"/>
      <ellipse cx="0" cy="-36" rx="34" ry="24" fill="#FFFFFF" opacity="0.92"/>
      <path d="M-22 -38Q-14 -48 -6 -38T10 -38T26 -38" fill="none" stroke="#E2B04A" stroke-width="5" stroke-linecap="round"/>
      <path d="M-22 -30Q-14 -40 -6 -30T10 -30T24 -30" fill="none" stroke="#E2B04A" stroke-width="5" stroke-linecap="round"/>
      <path d="M-54 -14H56" stroke="#000000" stroke-width="6" opacity="0.12"/>
    </g>
  </g>`;
  const ngengat = `<g class="k5-ngengat">
    <path class="k5-sayap" d="M0 0Q-34 -30 -40 -2Q-30 14 0 0Q30 14 40 -2Q34 -30 0 0Z" fill="#B8AE9C"/>
    <ellipse cx="0" cy="2" rx="6" ry="14" fill="#7D7466"/>
    <path d="M-2 -10Q-10 -24 -16 -26M2 -10Q10 -24 16 -26" fill="none" stroke="#7D7466" stroke-width="2.5"/>
  </g>`;
  const mieMentah = `<g transform="translate(18 -30) rotate(-12)"><rect x="-38" y="-28" width="76" height="56" rx="10" fill="#F2CF73"/>
    <path d="M-30 -14Q-22 -24 -14 -14T2 -14T18 -14T32 -14M-30 2Q-22 -8 -14 2T2 2T18 2T32 2M-30 16Q-22 6 -14 16T2 16T18 16T32 16" fill="none" stroke="#D9A93F" stroke-width="4"/>
    <path class="k5-gigitan" d="M38 -28A16 16 0 0 0 38 4Z" fill="#E4DCC0" opacity="0"/></g>`;
  const keLokal = ([x, y]) => [(x - ORANG.x) / ORANG.s, (y - ORANG.y) / ORANG.s];

  return {
    gambar(k) {
      const sedih = KARAKTER.dudukDiMeja('k5', { ekspresi: { mulut: 'sedih', alis: 'sedih' }, lenganBebas: true, kiri: { siku: [-170, 200], tangan: [-70, 90] }, kanan: { siku: [170, 200], tangan: [70, 90] } });
      return `
        <rect width="1080" height="1920" fill="#EDE2C4"/>
        <rect y="1290" width="1080" height="630" fill="#A88E6A"/>
        <path d="M0 1290H1080" stroke="#957A57" stroke-width="8"/>
        <!-- kalender dinding tanpa nama bulan: tanggal terakhir dilingkari -->
        <g transform="translate(110 660)">
          <rect width="250" height="270" rx="12" fill="#FFFFFF"/>
          <rect width="250" height="54" rx="12" fill="${k.aksen}"/><rect y="30" width="250" height="24" fill="${k.aksen}"/>
          ${Array.from({ length: 28 }, (_, j) => `<rect x="${18 + (j % 7) * 32}" y="${74 + Math.floor(j / 7) * 44}" width="22" height="22" rx="4" fill="#E7EBF3"/>`).join('')}
          <rect x="18" y="250" width="22" height="0" fill="none"/>
          <circle cx="${18 + 6 * 32 + 11}" cy="${74 + 3 * 44 + 11}" r="22" fill="none" stroke="#E2574C" stroke-width="5"/>
        </g>
        <!-- rak dinding berisi tumpukan mie instan tanpa merek -->
        <rect x="690" y="960" width="330" height="16" rx="6" fill="#957A57"/>
        <rect x="690" y="740" width="330" height="16" rx="6" fill="#957A57"/>
        <path d="M710 976V1010M1000 976V1010M710 756V790M1000 756V790" stroke="#7C6446" stroke-width="10"/>
        ${[['#D9534A', '#4F9A5B', '#E58A2E', '#8A62C4'], ['#2F7FC1', '#D9534A', '#F0A23B', '#4F9A5B']].map((tumpuk, a) => [0, 1, 2].map((kol) => tumpuk.slice(0, 4 - (kol === 2 ? 1 : 0)).map((w, j) => {
          const x = 720 + kol * 100; const y = (a ? 960 : 740) - 30 - j * 32;
          return `<rect x="${x}" y="${y}" width="86" height="30" rx="8" fill="${tumpuk[(j + kol) % 4]}"/><ellipse cx="${x + 43}" cy="${y + 15}" rx="18" ry="9" fill="#FFFFFF" opacity="0.85"/>`;
        }).join('')).join('')).join('')}
        <g id="k5-orang" transform="translate(${ORANG.x} ${ORANG.y}) scale(${ORANG.s})">${sedih.badan}</g>
        <!-- dompet terbuka -->
        <g class="k5-dompet">
          <g class="k5-dompet-gerak">
            <path d="M-98 -6L-6 -46L-6 50L-98 84Z" fill="#7A4B2E"/>
            <path d="M98 -6L6 -46L6 50L98 84Z" fill="#8D5A38"/>
            <path d="M-86 4L-14 -26V36L-86 66Z" fill="#B57B52"/>
            <path d="M86 4L14 -26V36L86 66Z" fill="#B57B52"/>
            <rect x="-8" y="-48" width="16" height="100" rx="6" fill="#5E3922"/>
          </g>
        </g>
        <g class="k5-debu" fill="#CFC4AE">
          ${[[-40, 0, 18], [10, 12, 24], [50, -6, 16], [-10, 30, 14]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}
        </g>
        <g class="k5-angin" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity="0">
          <path d="M120 1010Q260 990 360 1020Q400 1034 380 1056"/><path d="M90 1090Q230 1076 330 1096"/><path d="M700 1000Q820 984 960 1004"/>
        </g>
        <g class="k5-ngengat-pos">${ngengat}</g>
        <!-- meja lipat -->
        <rect x="110" y="1250" width="860" height="30" rx="10" fill="#6C4A8F"/>
        <rect x="110" y="1276" width="860" height="16" fill="#563A74"/>
        <rect x="170" y="1290" width="26" height="200" fill="#563A74"/><rect x="884" y="1290" width="26" height="200" fill="#563A74"/>
        <!-- semangkuk mie dengan uap -->
        <g class="k5-mangkuk" transform="translate(690 1254)">
          <path d="M-82 -54H82Q78 0 0 4Q-78 0 -82 -54Z" fill="#FFFFFF"/>
          <path d="M-82 -54H82Q80 -40 74 -30H-74Q-80 -40 -82 -54Z" fill="#E5E9F0"/>
          <path d="M-60 -56Q-48 -70 -36 -56T-12 -56T12 -56T36 -56T60 -56" fill="none" stroke="#F2CF73" stroke-width="9" stroke-linecap="round"/>
          <circle cx="30" cy="-62" r="10" fill="#4F9A5B"/><ellipse cx="-24" cy="-62" rx="16" ry="9" fill="#FFF3D6"/><circle cx="-24" cy="-62" r="6" fill="#F0A23B"/>
          <g class="k5-uap" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" opacity="0.7">
            <path d="M-30 -80Q-44 -104 -30 -128"/><path d="M10 -84Q-4 -112 12 -140"/>
          </g>
        </g>
        ${BUNGKUS.map(bungkus).join('')}
        <g transform="translate(${ORANG.x} ${ORANG.y}) scale(${ORANG.s})"><g class="k5-lengan-kiri"></g><g class="k5-lengan-kanan"></g></g>
        <g class="k5-remah" fill="#F2CF73">${[0, 1, 2, 3, 4, 5].map((j) => `<rect class="k5-remah-i" x="-5" y="-5" width="10" height="10" rx="2"/>`).join('')}</g>`;
    },

    siapkan(g) {
      const q = (s) => g.querySelector(s);
      return {
        orang: q('#k5-orang'), kepala: q('#k5-orang .kepala'),
        dompet: q('.k5-dompet'), dompetGerak: q('.k5-dompet-gerak'), debu: q('.k5-debu'), angin: q('.k5-angin'),
        ngengat: q('.k5-ngengat-pos'), sayap: q('.k5-sayap'),
        bungkus: [...g.querySelectorAll('.k5-bungkus')], mangkuk: q('.k5-mangkuk'), uap: q('.k5-uap'),
        lenganKiri: q('.k5-lengan-kiri'), lenganKanan: q('.k5-lengan-kanan'),
        remah: [...g.querySelectorAll('.k5-remah-i')], akar: g,
      };
    },

    perbarui(r, u, p, w) {
      const [ciri1, ciri2] = w.ciri;
      const guncang = w.sorot[0] + 0.1;
      const ganti = ciri2 - 0.15; // fase 2 dimulai
      const f2 = u >= ganti;
      // Ekspresi: sedih saat dompet kosong, bangga saat memamerkan mie.
      KARAKTER.ubahEkspresi(r.orang, 'mulut', f2 ? 'senyum' : 'sedih');
      KARAKTER.ubahEkspresi(r.orang, 'alis', f2 ? 'naik' : 'sedih');
      KARAKTER.ubahEkspresi(r.orang, 'mata', f2 ? 'senang' : 'biasa');

      // ── Fase 1: dompet ──
      const angkat = mulus(fase(u, 0.2, 0.5));
      const g1 = fase(u, guncang, 0.6);
      const getar = g1 > 0 && g1 < 1 ? Math.sin(u * 60) * 10 : 0;
      const dompetPos = [540 + getar, campur(1240, 1080, angkat) - 20 * Math.sin(g1 * Math.PI)];
      const turunDompet = masuk3(fase(u, ganti - 0.3, 0.3));
      r.dompet.setAttribute('transform', `translate(${dompetPos[0]} ${dompetPos[1] + turunDompet * 400}) rotate(${180 + getar * 0.6})`);
      r.dompet.setAttribute('opacity', f2 ? 0 : 1);
      // Debu jatuh dan mengembang, angin berembus, ngengat terbang keluar.
      const d1 = fase(u, guncang + 0.05, 0.9);
      r.debu.setAttribute('opacity', d1 > 0 && d1 < 1 ? 0.9 * (1 - d1) : 0);
      r.debu.setAttribute('transform', `translate(540 ${1140 + 60 * d1}) scale(${0.4 + 1.2 * keluar3(d1)})`);
      const a1 = fase(u, guncang + 0.1, 1.0);
      r.angin.setAttribute('opacity', a1 > 0 && a1 < 1 ? Math.sin(a1 * Math.PI) : 0);
      r.angin.setAttribute('transform', `translate(${-80 + 160 * a1} 0)`);
      const n1 = fase(u, guncang + 0.05, 1.8);
      r.ngengat.setAttribute('opacity', n1 > 0 && n1 < 1 ? 1 : 0);
      r.ngengat.setAttribute('transform', `translate(${540 + 260 * n1 + Math.sin(n1 * 14) * 30} ${1120 - 520 * n1})`);
      r.sayap.setAttribute('transform', `scale(1 ${0.4 + 0.6 * Math.abs(Math.sin(u * 30))})`);

      // ── Fase 2: mie ──
      const v = u - ganti;
      r.bungkus.forEach((b, j) => {
        const q = pantul(fase(v, 0.1 + j * 0.16, 0.35));
        b.setAttribute('opacity', q > 0 ? 1 : 0);
        b.firstElementChild.setAttribute('transform', `translate(0 ${(1 - jepit(q)) * -60}) scale(${0.8 + 0.2 * q} ${q})`);
      });
      const mk = pantul(fase(v, 0.05, 0.35));
      r.mangkuk.setAttribute('opacity', mk > 0 ? 1 : 0);
      r.mangkuk.setAttribute('transform', `translate(690 1254) scale(${mk})`);
      r.uap.setAttribute('transform', `translate(${Math.sin(u * 3) * 5} ${-((u * 20) % 14)})`);

      // Lengan. Fase 1: dua tangan memegang dompet. Fase 2: tangan kanan membawa mie mentah ke mulut.
      const kriuk = w.sorot[1] + 0.75;
      if (!f2) {
        const [dx, dy] = keLokal([dompetPos[0], dompetPos[1] + turunDompet * 400]);
        gambarLengan(r.lenganKiri, 'k5', -1, { tangan: [dx - 92, dy + 20], tekuk: 1 });
        gambarLengan(r.lenganKanan, 'k5', 1, { tangan: [dx + 92, dy + 20], tekuk: -1 });
      } else {
        gambarLengan(r.lenganKiri, 'k5', -1, { tangan: [-110, 238], tekuk: 1 });
        const keMulut = mulus(fase(u, kriuk - 0.45, 0.4)) * (1 - mulus(fase(u, kriuk + 0.45, 0.4)));
        const tangan = [campur(130, 46, keMulut), campur(150, -30, keMulut)];
        gambarLengan(r.lenganKanan, 'k5', 1, { tangan, tekuk: -1, pegang: `<g transform="translate(${tangan[0]} ${tangan[1]})">${mieMentah}</g>` });
        const gigit = r.lenganKanan.querySelector('.k5-gigitan');
        if (gigit) gigit.setAttribute('opacity', u > kriuk ? 1 : 0);
      }
      // Remah mie berhamburan saat digigit.
      const rm = fase(u, kriuk, 0.6);
      r.remah.forEach((e, j) => {
        const a = -2.4 + j * 0.45;
        const jarak = 40 + 110 * keluar3(rm);
        e.setAttribute('opacity', rm > 0 && rm < 1 ? 1 - rm : 0);
        e.setAttribute('transform', `translate(${560 + Math.cos(a) * jarak} ${930 + Math.sin(a) * jarak * 0.6 + 200 * rm * rm}) rotate(${j * 40 + rm * 200})`);
      });
      r.kepala.setAttribute('transform', `rotate(${Math.sin(u * 1.5) * 2 + (u > kriuk && u < kriuk + 0.3 ? 3 : 0)} 0 -40)`);
    },
  };
})();
