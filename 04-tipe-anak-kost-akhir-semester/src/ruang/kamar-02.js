// KAMAR 02: SI PINDAH MARKAS
// Adegan A: di kamar kost, perhatian ke mana-mana (HP bergetar, kasur memanggil).
// Adegan B: pindah ke kafe. Tiga jam kemudian langit sudah gelap, es sudah cair,
// dan yang dikerjakan baru mengganti font judul.
KAMAR.ruang[1] = (() => {
  const { warna } = KONTEN;
  const { jepit, campur, mulus, keluar3, masuk3, fase, pantul, aman } = KAMAR.bantu;

  // Laptop tampak belakang. Tanpa logo merek, hanya stiker bentuk sederhana.
  const laptop = (aksen) => `
    <rect x="-150" y="-200" width="300" height="194" rx="14" fill="#C3C9D4"/>
    <rect x="-150" y="-200" width="300" height="194" rx="14" fill="none" stroke="#AEB5C2" stroke-width="5"/>
    <rect x="58" y="-168" width="54" height="40" rx="10" fill="${aksen}" transform="rotate(8 85 -148)"/>
    <circle cx="-92" cy="-60" r="17" fill="#F4F1EA"/><circle cx="-92" cy="-60" r="7" fill="#E07A4F"/>
    <rect x="-176" y="-10" width="352" height="12" rx="6" fill="#8F96A5"/>`;

  // Judul dokumen berganti-ganti huruf. Huruf terakhir yang dipakai saat "ting".
  const GAYA_JUDUL = [
    { font: 'Montserrat', berat: 800, gaya: 'normal', ukuran: 46 },
    { font: 'Belleza', berat: 400, gaya: 'normal', ukuran: 52 },
    { font: 'Georgia, serif', berat: 400, gaya: 'italic', ukuran: 50 },
    { font: 'Courier New, monospace', berat: 700, gaya: 'normal', ukuran: 44 },
    { font: 'Montserrat', berat: 300, gaya: 'normal', ukuran: 46 },
    { font: 'Georgia, serif', berat: 700, gaya: 'normal', ukuran: 48 },
  ];

  return {
    gambar(k) {
      const kamarA = KARAKTER.dudukDiMeja('k2', {
        kiri: { tanganX: 70, tanganY: 262, sikuX: 186, sikuY: 246 },
        kanan: { tanganX: 70, tanganY: 262, sikuX: 186, sikuY: 246 },
      });
      const kafeB = KARAKTER.dudukDiMeja('k2', {
        ekspresi: { mulut: 'senyum' },
        kiri: { tanganX: 70, tanganY: 262, sikuX: 186, sikuY: 246 },
        kanan: { tanganX: 70, tanganY: 262, sikuX: 186, sikuY: 246 },
      });
      const garisGetar = `<g class="getar" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round">
        <path d="M-74 -36Q-86 -18 -74 0"/><path d="M-92 -46Q-110 -18 -92 10"/>
        <path d="M74 -36Q86 -18 74 0"/><path d="M92 -46Q110 -18 92 10"/></g>`;
      return `
        <defs>
          <clipPath id="k2-sapu"><rect class="k2-sapu-rect" x="-1300" y="0" width="1200" height="1920"/></clipPath>
          <linearGradient id="k2-langit" x1="0" y1="0" x2="0" y2="1">
            <stop class="k2-langit-a" offset="0" stop-color="#F7B267"/><stop class="k2-langit-b" offset="1" stop-color="#F9DDA4"/>
          </linearGradient>
          <radialGradient id="k2-pendar" cx="0.5" cy="0" r="1">
            <stop offset="0" stop-color="#FFD98E" stop-opacity="0.55"/><stop offset="1" stop-color="#FFD98E" stop-opacity="0"/>
          </radialGradient>
        </defs>

        <!-- ADEGAN A: kamar kost sore hari -->
        <g id="k2-a">
          <rect width="1080" height="1920" fill="#E9DCC7"/>
          <rect y="1210" width="1080" height="710" fill="#C49A73"/>
          <path d="M0 1210H1080" stroke="#B0855F" stroke-width="8"/>
          <!-- poster dan rak -->
          <g transform="translate(120 640)">
            <rect width="190" height="250" rx="6" fill="#FFFFFF"/>
            <rect x="16" y="16" width="158" height="170" fill="#2F6B5E"/>
            <circle cx="95" cy="96" r="46" fill="#F7B267"/>
            <path d="M16 186L70 130L110 160L174 104V186Z" fill="#235247"/>
            <rect x="16" y="204" width="110" height="10" rx="5" fill="#C9CDD6"/><rect x="16" y="224" width="70" height="10" rx="5" fill="#C9CDD6"/>
          </g>
          <!-- kasur di belakang kiri -->
          <g transform="translate(0 1010)">
            <rect x="-20" y="0" width="420" height="230" rx="26" fill="#FFFFFF"/>
            <rect x="-20" y="110" width="430" height="140" rx="24" fill="#7FA7D9"/>
            <path d="M-20 110Q120 70 250 120Q330 150 410 128V250H-20Z" fill="#6A93C8"/>
            <rect x="40" y="36" width="190" height="80" rx="34" fill="#F4F1EA"/>
            <rect x="-20" y="236" width="430" height="40" rx="8" fill="#8C6A4E"/>
          </g>
          <g class="k2-zzz" opacity="0" fill="#6A93C8" font-weight="800">
            <text x="250" y="980" font-size="44">z</text><text x="290" y="940" font-size="56">z</text>
          </g>
          <!-- kipas angin berdiri -->
          <g transform="translate(940 860)">
            <rect x="-8" y="60" width="16" height="300" fill="#B9C0CC"/>
            <ellipse cx="0" cy="364" rx="70" ry="16" fill="#9AA2B1"/>
            <circle r="96" fill="#E9EEF5" stroke="#B9C0CC" stroke-width="8"/>
            <g class="k2-baling">${[0, 120, 240].map((a) => `<ellipse cx="0" cy="-46" rx="26" ry="46" fill="#9FC3E8" transform="rotate(${a})"/>`).join('')}</g>
            <circle r="18" fill="#7D8798"/>
          </g>
          <g class="k2-a-pergi"><g id="k2-a-orang" transform="translate(560 1010)">${kamarA.badan}</g></g>
          <!-- meja -->
          <rect x="250" y="1266" width="830" height="30" rx="8" fill="#9C6B45"/>
          <rect x="250" y="1292" width="830" height="628" fill="#7D5434"/>
          <g class="k2-a-pergi2"><g transform="translate(560 1010)">${kamarA.lengan}</g>
          <g transform="translate(560 1272)">${laptop(k.aksen)}</g></g>
          <!-- HP di meja -->
          <g id="k2-hp" transform="translate(860 1262)">
            <g class="k2-hp-gerak">
              <rect x="-50" y="-26" width="100" height="26" rx="8" fill="#20263A"/>
              <rect x="-44" y="-24" width="88" height="18" rx="5" fill="#7CE0C6" class="k2-hp-layar" opacity="0.3"/>
              <g transform="translate(0 -24)">${garisGetar}</g>
            </g>
          </g>
        </g>

        <!-- ADEGAN B: kafe -->
        <g id="k2-b" clip-path="url(#k2-sapu)">
          <rect width="1080" height="1920" fill="#2E4A45"/>
          <!-- jendela besar -->
          <g transform="translate(560 560)">
            <rect x="-14" y="-14" width="488" height="700" rx="12" fill="#1F3531"/>
            <rect width="460" height="672" rx="6" fill="url(#k2-langit)"/>
            <g class="k2-kota" fill="#3B5550">
              <rect x="20" y="470" width="90" height="202"/><rect x="120" y="420" width="70" height="252"/>
              <rect x="200" y="500" width="120" height="172"/><rect x="330" y="440" width="110" height="232"/>
            </g>
            <g class="k2-jendela-kota" fill="#FFE29A" opacity="0">
              ${[[36, 500], [70, 540], [136, 450], [150, 520], [222, 530], [270, 590], [350, 470], [396, 530], [360, 600]].map(([x, y]) => `<rect x="${x}" y="${y}" width="18" height="22" rx="3"/>`).join('')}
            </g>
            <rect x="222" width="16" height="672" fill="#1F3531"/>
            <rect y="330" width="460" height="16" fill="#1F3531"/>
          </g>
          <!-- lampu gantung -->
          ${[180, 420].map((x) => `<g transform="translate(${x} 0)">
            <rect x="-3" y="0" width="6" height="660" fill="#1A2B28"/>
            <path d="M-70 720Q-66 660 0 656Q66 660 70 720Z" fill="#E8B04B"/>
            <ellipse cx="0" cy="720" rx="70" ry="12" fill="#FFF1CF"/>
            <ellipse cx="0" cy="760" rx="170" ry="120" fill="url(#k2-pendar)"/>
          </g>`).join('')}
          <!-- rak dan tanaman -->
          <rect x="40" y="980" width="300" height="16" rx="6" fill="#8C6A4E"/>
          <g transform="translate(90 980)"><rect x="-26" y="-70" width="52" height="70" rx="10" fill="#D9C2A0"/><rect x="-22" y="-84" width="44" height="16" rx="5" fill="#8C6A4E"/></g>
          <g transform="translate(170 980)"><rect x="-22" y="-58" width="44" height="58" rx="10" fill="#C77E5A"/></g>
          <g transform="translate(270 980)">
            <path d="M-30 0L-24 -50H24L30 0Z" fill="#E9E2D4"/>
            <path d="M0 -50Q-50 -110 -40 -160Q-10 -120 0 -50Q10 -140 46 -170Q50 -110 0 -50" fill="#5FA37D"/>
          </g>
          <!-- jam kafe -->
          <g id="k2-jam" transform="translate(190 860)">
            <rect x="-54" y="-54" width="108" height="108" rx="20" fill="#F4F1EA"/>
            <line class="k2-jarum-jam" y2="-28" stroke="${warna.biru}" stroke-width="8" stroke-linecap="round"/>
            <line class="k2-jarum-menit" y2="-40" stroke="${warna.biru}" stroke-width="5" stroke-linecap="round"/>
            <circle r="7" fill="${k.aksen}"/>
          </g>
          <g id="k2-b-orang" transform="translate(360 1030)"><g class="k2-b-tubuh">${kafeB.badan}</g></g>
          <!-- meja bundar kafe -->
          <rect x="330" y="1290" width="60" height="640" fill="#1A2B28"/>
          <ellipse cx="360" cy="1272" rx="330" ry="40" fill="#E9E4DA"/>
          <rect x="30" y="1268" width="660" height="22" fill="#D2CCBF"/>
          <ellipse cx="360" cy="1268" rx="330" ry="36" fill="#F4F1EA"/>
          <g transform="translate(360 1030)"><g class="k2-b-lengan">${kafeB.lengan}</g></g>
          <g transform="translate(330 1266)">${laptop(k.aksen)}</g>
          <!-- es kopi tanpa merek -->
          <g transform="translate(600 1262)">
            <path d="M-38 -150H38L30 0H-30Z" fill="#FFFFFF" opacity="0.35"/>
            <clipPath id="k2-gelas"><path d="M-36 -148H36L30 0H-30Z"/></clipPath>
            <g clip-path="url(#k2-gelas)">
              <rect class="k2-kopi" x="-40" y="-120" width="80" height="130" fill="#A9774E"/>
              <g class="k2-es" fill="#FFFFFF" opacity="0.75">
                <rect x="-24" y="-116" width="24" height="24" rx="5" transform="rotate(12 -12 -104)"/>
                <rect x="4" y="-104" width="22" height="22" rx="5" transform="rotate(-10 15 -93)"/>
                <rect x="-14" y="-84" width="22" height="22" rx="5"/>
              </g>
            </g>
            <rect x="-42" y="-158" width="84" height="12" rx="6" fill="#FFFFFF" opacity="0.8"/>
            <rect x="6" y="-236" width="12" height="90" rx="6" fill="${k.aksen}" transform="rotate(10 12 -150)"/>
            <ellipse class="k2-embun" cx="0" cy="2" rx="40" ry="7" fill="#9CC7E0" opacity="0"/>
          </g>
          <!-- layar laptop diperbesar -->
          <g id="k2-layar" opacity="0">
            <g class="k2-layar-gerak">
              <path d="M600 940L470 1080L690 960Z" fill="#FFFFFF"/>
              <rect x="540" y="610" width="470" height="350" rx="28" fill="#FFFFFF"/>
              <rect x="540" y="610" width="470" height="62" rx="28" fill="#E7EBF3"/>
              <rect x="540" y="644" width="470" height="28" fill="#E7EBF3"/>
              <circle cx="576" cy="641" r="9" fill="#C3C9D4"/><circle cx="604" cy="641" r="9" fill="#C3C9D4"/>
              <rect x="842" y="624" width="148" height="36" rx="10" fill="#FFFFFF"/>
              <text x="860" y="650" font-size="22" font-weight="700" fill="${warna.biru}">Font</text>
              <path d="M962 636L972 648L982 636" fill="none" stroke="${warna.biru}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
              <text class="k2-judul" x="775" y="760" text-anchor="middle" fill="${warna.biru}">${aman('Tugas Akhir')}</text>
              <rect class="k2-sorot-judul" x="640" y="718" width="270" height="58" rx="6" fill="${k.warnaStabilo}" opacity="0"/>
              <rect class="k2-kursor" x="584" y="812" width="5" height="40" fill="${warna.biru}"/>
              <g fill="#E7EBF3"><rect x="584" y="872" width="380" height="12" rx="6"/><rect x="584" y="900" width="300" height="12" rx="6"/></g>
            </g>
          </g>
        </g>
        <rect class="k2-garis-sapu" x="-100" y="0" width="70" height="1920" fill="${k.aksen}"/>`;
    },

    siapkan(g) {
      const q = (s) => g.querySelector(s);
      return {
        sapu: q('.k2-sapu-rect'), garisSapu: q('.k2-garis-sapu'),
        baling: q('.k2-baling'), zzz: q('.k2-zzz'),
        hp: q('.k2-hp-gerak'), hpLayar: q('.k2-hp-layar'), getar: q('.getar'),
        kepalaA: q('#k2-a-orang .kepala'), pergi: [...g.querySelectorAll('.k2-a-pergi, .k2-a-pergi2')], mataA: q('#k2-a-orang .mata-biasa'),
        langitA: q('.k2-langit-a'), langitB: q('.k2-langit-b'),
        kota: q('.k2-jendela-kota'), kotaGedung: q('.k2-kota'),
        jarumJam: q('.k2-jarum-jam'), jarumMenit: q('.k2-jarum-menit'),
        kopi: q('.k2-kopi'), es: q('.k2-es'), embun: q('.k2-embun'),
        tubuhB: q('.k2-b-tubuh'), lenganB: q('.k2-b-lengan'), kepalaB: q('#k2-b-orang .kepala'),
        orangB: q('#k2-b-orang'),
        layar: q('#k2-layar'), layarGerak: q('.k2-layar-gerak'),
        judul: q('.k2-judul'), sorotJudul: q('.k2-sorot-judul'), kursor: q('.k2-kursor'),
      };
    },

    perbarui(r, u, p, w) {
      const [ciri1, ciri2] = w.ciri;
      // ── Adegan A: perhatian terpecah ──
      r.baling.setAttribute('transform', `rotate(${u * 620})`);
      const getar = (u > 0.35 && u < 1.3) || (u > 1.7 && u < 2.0);
      r.hp.setAttribute('transform', getar ? `translate(${Math.sin(u * 90) * 4} 0) rotate(${Math.sin(u * 70) * 3})` : '');
      r.getar.setAttribute('opacity', getar ? 1 : 0);
      r.hpLayar.setAttribute('opacity', u > 0.35 && u < 2.2 ? 1 : 0.3);
      // Kepala menoleh ke HP, lalu ke kasur, lalu menyerah dan pergi membawa laptop.
      const keHp = mulus(fase(u, 0.45, 0.25)) * (1 - mulus(fase(u, 1.2, 0.25)));
      const keKasur = mulus(fase(u, 1.45, 0.25)) * (1 - mulus(fase(u, 2.05, 0.2)));
      const berdiri = keluar3(fase(u, 2.2, 0.3));
      const jalan = masuk3(fase(u, 2.5, 0.85));
      const langkah = Math.abs(Math.sin((u - 2.5) * 11)) * 14 * (jalan > 0 && jalan < 1 ? 1 : 0);
      r.pergi.forEach((e) => e.setAttribute('transform', `translate(${jalan * 760} ${-130 * berdiri - langkah})`));
      r.kepalaA.setAttribute('transform', `translate(${keHp * 10 - keKasur * 12} ${keKasur * 4}) rotate(${keHp * 6 - keKasur * 8} 0 -40)`);
      r.mataA.setAttribute('transform', `translate(${keHp * 7 - keKasur * 8} ${keKasur * -2})`);
      r.zzz.setAttribute('opacity', keKasur);
      r.zzz.setAttribute('transform', `translate(0 ${-keKasur * 20})`);

      // ── Sapuan ke adegan B, sesaat sebelum VO menyebut "pindah ke kafe" ──
      const s = mulus(fase(u, w.sorot[0] - 0.25, 0.5));
      const xs = campur(-80, 1080, s);
      r.sapu.setAttribute('x', xs - 1200);
      r.garisSapu.setAttribute('x', xs);
      r.garisSapu.setAttribute('opacity', s > 0 && s < 1 ? 1 : 0);

      // ── Adegan B: kafe ──
      const b = u - (w.sorot[0] + 0.1);
      // Tiga jam berlalu: langit sore jadi malam, jam berputar, es mencair.
      const malam = mulus(fase(u, ciri2 - 0.1, 0.9));
      const warnaLangit = (a, c) => {
        const h = (x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16));
        const [p0, p1] = [h(a), h(c)];
        return `rgb(${p0.map((v, i) => Math.round(campur(v, p1[i], malam))).join(',')})`;
      };
      r.langitA.setAttribute('stop-color', warnaLangit('#F7B267', '#0E1A3D'));
      r.langitB.setAttribute('stop-color', warnaLangit('#F9DDA4', '#2B3F70'));
      r.kota.setAttribute('opacity', malam);
      r.kotaGedung.setAttribute('fill', warnaLangit('#3B5550', '#18284D'));
      const jam = 15 + 3 * malam + Math.max(0, b) * 0.05;
      r.jarumJam.setAttribute('transform', `rotate(${(jam % 12) * 30})`);
      r.jarumMenit.setAttribute('transform', `rotate(${(jam % 1) * 360})`);
      r.kopi.setAttribute('y', -120 + 92 * malam);
      r.es.setAttribute('opacity', 0.75 * (1 - malam));
      r.es.setAttribute('transform', `translate(0 ${malam * 40}) scale(${1 - malam * 0.4})`);
      r.embun.setAttribute('opacity', 0.6 * malam);
      // Badan melorot pelan setelah tiga jam.
      const lesu = malam;
      r.orangB.setAttribute('transform', `translate(360 ${1030 + lesu * 18})`);
      r.kepalaB.setAttribute('transform', `rotate(${Math.sin(b * 1.4) * 1.5 - lesu * 4} 0 -40)`);
      r.lenganB.setAttribute('transform', `translate(0 ${Math.sin(b * 16) * (malam > 0.5 ? 0 : 2)})`);

      // Layar diperbesar muncul, judul berganti huruf terus.
      const muncul = pantul(fase(u, w.sorot[1] - 0.55, 0.5));
      r.layar.setAttribute('opacity', jepit(muncul * 3));
      r.layarGerak.setAttribute('transform', `translate(775 960) scale(${0.6 + 0.4 * muncul}) translate(-775 -960)`);
      const ganti = w.sorot[1] - 0.15;
      const akhirGanti = w.ting;
      let i = 0;
      if (u > ganti) i = Math.min(GAYA_JUDUL.length - 1, 1 + Math.floor((u - ganti) / ((akhirGanti - ganti) / (GAYA_JUDUL.length - 1))));
      if (u >= akhirGanti) i = GAYA_JUDUL.length - 1;
      const gj = GAYA_JUDUL[i];
      r.judul.setAttribute('font-family', gj.font);
      r.judul.setAttribute('font-weight', gj.berat);
      r.judul.setAttribute('font-style', gj.gaya);
      r.judul.setAttribute('font-size', gj.ukuran);
      // Judul tersorot (seperti dipilih) selama huruf masih berganti.
      r.sorotJudul.setAttribute('opacity', u > ganti && u < akhirGanti ? 0.8 : 0);
      r.kursor.setAttribute('opacity', Math.floor(u * 2.2) % 2 === 0 ? 1 : 0);
    },
  };
})();
