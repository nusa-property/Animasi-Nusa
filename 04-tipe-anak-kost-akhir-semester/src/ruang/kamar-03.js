// KAMAR 03: SI KETUA KELOMPOK DADAKAN
// Fase 1: HP di tangan. Pesan ke grup terkirim, dibaca lima orang, tidak ada yang membalas, jangkrik lewat.
// Fase 2: dia mengerjakan semuanya sendiri. Daftar pembagian tugas di dinding berubah jadi namanya semua.
KAMAR.ruang[2] = (() => {
  const { warna } = KONTEN;
  const { jepit, campur, mulus, keluar3, masuk3, fase, pantul, aman, gambarLengan } = KAMAR.bantu;
  const d = KARAKTER.DATA.k3;
  const WARNA_ANGGOTA = ['#4C9BE8', '#27A69A', '#F0A23B', '#A88BE8', '#7C8AA8'];

  const jangkrik = `<g class="k3-jangkrik-gerak">
    <path d="M-30 6L-46 26M-12 8L-20 28M10 8L4 28" stroke="#3E5B2E" stroke-width="5" stroke-linecap="round"/>
    <path d="M18 -4L44 -26L54 22" fill="none" stroke="#3E5B2E" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="0" cy="0" rx="40" ry="15" fill="#5E8A3A"/>
    <path d="M-38 -2Q-6 -18 34 -6" fill="none" stroke="#4A7230" stroke-width="7" stroke-linecap="round"/>
    <circle cx="-38" cy="-4" r="13" fill="#5E8A3A"/>
    <circle cx="-43" cy="-7" r="3.5" fill="#1D1F33"/>
    <path d="M-46 -14Q-70 -50 -40 -70M-42 -16Q-56 -56 -18 -66" fill="none" stroke="#3E5B2E" stroke-width="3" stroke-linecap="round"/>
  </g>`;

  return {
    gambar(k) {
      const c = k.chat;
      const orang = KARAKTER.dudukDiMeja('k3', { ekspresi: { mulut: 'datar', alis: 'datar' }, lenganBebas: true,
        kiri: { siku: [-170, 210], tangan: [-80, 268] }, kanan: { siku: [170, 210], tangan: [80, 268] } });
      return `
        <defs>
          <clipPath id="k3-layar"><rect x="252" y="602" width="576" height="1300" rx="44"/></clipPath>
        </defs>

        <!-- FASE 2: tampak lebar, mengerjakan sendiri -->
        <g id="k3-lebar">
          <rect width="1080" height="1920" fill="#F3DDD2"/>
          <rect y="1230" width="1080" height="690" fill="#C98F7A"/>
          <!-- papan pembagian tugas -->
          <g transform="translate(88 600)">
            <rect width="380" height="420" rx="18" fill="#FFFFFF"/>
            <rect width="380" height="64" rx="18" fill="${k.aksen}"/><rect y="40" width="380" height="24" fill="${k.aksen}"/>
            <rect x="26" y="22" width="150" height="20" rx="10" fill="#FFFFFF" opacity="0.9"/>
            ${WARNA_ANGGOTA.map((w, j) => `<g transform="translate(0 ${100 + j * 64})">
              <circle class="k3-anggota" data-warna="${w}" cx="48" cy="0" r="20" fill="${w}"/>
              <rect x="86" y="-9" width="${[200, 160, 220, 140, 180][j]}" height="18" rx="9" fill="#E7EBF3"/>
              <g class="k3-centang" opacity="0"><circle cx="334" cy="0" r="18" fill="${k.aksen}"/>
                <path d="M325 0L332 8L345 -8" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
            </g>`).join('')}
          </g>
          <!-- jam meja menunjukkan malam -->
          <g id="k3-orang" transform="translate(660 1000)">${orang.badan}</g>
          <g class="k3-keringat" opacity="0"><path d="M760 760Q748 786 760 796Q772 786 760 760Z" fill="#8FD0F0"/></g>
          <rect x="200" y="1270" width="880" height="34" rx="8" fill="#8A5A44"/>
          <rect x="200" y="1300" width="880" height="620" fill="#6E4535"/>
          <g transform="translate(660 1000)"><g class="k3-lengan-kiri"></g><g class="k3-lengan-kanan"></g></g>
          <!-- laptop gelap tampak belakang -->
          <g transform="translate(660 1276)">
            <rect x="-160" y="-210" width="320" height="204" rx="14" fill="#3B4253"/>
            <rect x="74" y="-182" width="50" height="50" rx="25" fill="${k.aksen}"/>
            <rect x="-120" y="-70" width="70" height="30" rx="8" fill="#F7D774" transform="rotate(-6 -85 -55)"/>
            <rect x="-186" y="-10" width="372" height="12" rx="6" fill="#262B38"/>
          </g>
          <!-- HP tertelungkup dan tumpukan kertas -->
          <rect x="300" y="1250" width="120" height="22" rx="8" fill="#20263A"/>
          <g transform="translate(960 1272)">
            ${[0, 1, 2, 3].map((j) => `<rect x="${-70 + (j % 2) * 6}" y="${-14 - j * 14}" width="140" height="14" rx="3" fill="${j % 2 ? '#F4F1EA' : '#FFFFFF'}"/>`).join('')}
          </g>
          <g class="k3-uap-kepala" opacity="0" fill="#FFFFFF">
            <circle cx="560" cy="700" r="16"/><circle cx="590" cy="676" r="22"/><circle cx="770" cy="690" r="18"/>
          </g>
        </g>

        <!-- FASE 1: HP dari dekat -->
        <g id="k3-dekat">
          <rect class="k3-latar-dekat" width="1080" height="1920" fill="#F3DDD2"/>
          <circle cx="160" cy="900" r="200" fill="#EBCDBF"/><circle cx="980" cy="760" r="140" fill="#EBCDBF"/>
          <g class="k3-hp">
            <rect x="228" y="578" width="624" height="1380" rx="66" fill="#1E2233"/>
            <g clip-path="url(#k3-layar)">
              <rect x="252" y="602" width="576" height="1300" fill="#EFE8DF"/>
              ${Array.from({ length: 30 }, (_, j) => `<circle cx="${270 + (j * 137) % 560}" cy="${760 + Math.floor(j / 5) * 110 + (j % 2) * 40}" r="5" fill="#E4DBCF"/>`).join('')}
              <!-- kepala grup -->
              <rect x="252" y="602" width="576" height="134" fill="#FFFFFF"/>
              <path d="M290 670L276 682L290 694" fill="none" stroke="${warna.biru}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="344" cy="682" r="32" fill="${k.aksen}"/>
              <g fill="#FFFFFF" opacity="0.6"><circle cx="356" cy="672" r="8"/><path d="M342 700Q342 684 356 684Q370 684 370 700Z"/></g>
              <g fill="#FFFFFF"><circle cx="338" cy="674" r="10"/><path d="M320 704Q320 686 338 686Q356 686 356 704Z"/></g>
              <text x="392" y="676" font-size="32" font-weight="800" fill="${warna.biru}">${aman(c.grup)}</text>
              <text x="392" y="710" font-size="24" font-weight="500" fill="#7A86A6">${aman(c.anggota)}</text>
              <!-- tanggal -->
              <rect x="476" y="768" width="128" height="40" rx="20" fill="#FFFFFF" opacity="0.85"/>
              <text x="540" y="796" text-anchor="middle" font-size="22" font-weight="600" fill="#7A86A6">Hari ini</text>
              <!-- pesan terkirim -->
              <g class="k3-pesan" opacity="0">
                <g class="k3-pesan-gerak">
                  <path d="M800 840V900Q800 912 812 916L800 916Z" fill="#FFD9D2"/>
                  <rect x="350" y="840" width="456" height="108" rx="26" fill="#FFD9D2"/>
                  <text x="376" y="892" font-size="33" font-weight="600" fill="${warna.biru}">${aman(c.pesan)}</text>
                  <text x="782" y="932" text-anchor="end" font-size="20" font-weight="500" fill="#9A6B62">21.04</text>
                </g>
              </g>
              <text class="k3-dibaca" x="806" y="984" text-anchor="end" font-size="24" font-weight="700" fill="#7A86A6" opacity="0">${aman(c.dibaca)}</text>
              <!-- seseorang mengetik, lalu berhenti -->
              <g class="k3-mengetik" opacity="0">
                <rect x="276" y="1010" width="120" height="66" rx="28" fill="#FFFFFF"/>
                ${[0, 1, 2].map((j) => `<circle class="k3-titik" cx="${310 + j * 26}" cy="1043" r="8" fill="#9AA4BE"/>`).join('')}
              </g>
              <g class="k3-jangkrik" transform="translate(-100 1200)">${jangkrik}</g>
              <!-- kolom ketik -->
              <rect x="252" y="1700" width="576" height="200" fill="#FFFFFF"/>
            </g>
            <rect x="470" y="596" width="140" height="26" rx="13" fill="#1E2233"/>
          </g>
          <!-- tangan memegang HP -->
          <g class="k3-tangan">
            <path d="M900 1960L870 1300" stroke="${d.bajuGelap}" stroke-width="150" stroke-linecap="round"/>
            <path d="M900 1960L870 1300" stroke="${d.baju}" stroke-width="136" stroke-linecap="round"/>
            <path d="M856 1380Q800 1290 780 1200Q776 1170 800 1166Q826 1166 836 1200L880 1300" fill="${d.kulit}"/>
            <path d="M800 1170Q820 1166 832 1186" fill="none" stroke="${d.kulitGelap}" stroke-width="4" stroke-linecap="round"/>
          </g>
        </g>`;
    },

    siapkan(g) {
      const q = (s) => g.querySelector(s);
      return {
        dekat: q('#k3-dekat'), hp: q('.k3-hp'), tangan: q('.k3-tangan'),
        pesan: q('.k3-pesan'), pesanGerak: q('.k3-pesan-gerak'), dibaca: q('.k3-dibaca'),
        mengetik: q('.k3-mengetik'), titik: [...g.querySelectorAll('.k3-titik')],
        jangkrik: q('.k3-jangkrik'), jangkrikGerak: q('.k3-jangkrik-gerak'),
        lebar: q('#k3-lebar'), kepala: q('#k3-orang .kepala'), orang: q('#k3-orang'),
        lenganKiri: q('.k3-lengan-kiri'), lenganKanan: q('.k3-lengan-kanan'),
        anggota: [...g.querySelectorAll('.k3-anggota')], centang: [...g.querySelectorAll('.k3-centang')],
        keringat: q('.k3-keringat'), uap: q('.k3-uap-kepala'),
      };
    },

    perbarui(r, u, p, w) {
      const [ciri1, ciri2] = w.ciri;
      // ── Fase 1 ──
      const kirim = ciri1 - 0.62; // pesan terkirim sedikit sebelum teks "Grup tugas sepi."
      const a = pantul(fase(u, kirim, 0.4));
      r.pesan.setAttribute('opacity', jepit(a * 3));
      r.pesanGerak.setAttribute('transform', `translate(800 950) scale(${0.7 + 0.3 * a}) translate(-800 -950)`);
      r.dibaca.setAttribute('opacity', fase(u, kirim + 0.55, 0.2));
      // Seseorang terlihat mengetik, lalu berhenti tanpa mengirim apa pun.
      const ketik = fase(u, w.sorot[0] + 0.15, 0.15) * (1 - fase(u, w.sorot[0] + 0.9, 0.12));
      r.mengetik.setAttribute('opacity', ketik);
      r.titik.forEach((e, j) => e.setAttribute('transform', `translate(0 ${-6 * Math.max(0, Math.sin(u * 9 - j * 0.9))})`));
      // Jangkrik melompat melintasi layar.
      const lj = fase(u, ciri1 + 0.15, 1.9);
      const xj = campur(-100, 1200, lj);
      const lompat = Math.abs(Math.sin(lj * Math.PI * 4)) * 70;
      r.jangkrik.setAttribute('transform', `translate(${xj.toFixed(1)} ${(1200 - lompat).toFixed(1)}) scale(-1 1)`);
      r.jangkrikGerak.setAttribute('transform', `rotate(${lompat > 8 ? -10 : 0})`);
      // HP bergoyang sedikit di tangan.
      const goyang = `translate(${Math.sin(u * 1.3) * 5} ${Math.sin(u * 1.7) * 6}) rotate(${Math.sin(u * 0.9) * 0.8} 540 1200)`;
      r.hp.setAttribute('transform', goyang);
      r.tangan.setAttribute('transform', goyang);
      // Pergantian: HP turun keluar layar, tampak lebar terlihat.
      const turun = masuk3(fase(u, ciri2 - 0.38, 0.36));
      r.dekat.setAttribute('transform', `translate(0 ${turun * 1500})`);
      r.dekat.setAttribute('visibility', turun >= 1 ? 'hidden' : 'visible');

      // ── Fase 2 ──
      const v = u - ciri2;
      const ngebut = v > 0 ? 1 : 0;
      r.kepala.setAttribute('transform', `translate(0 ${Math.sin(u * 7) * 2 * ngebut}) rotate(${Math.sin(u * 1.1) * 1.5} 0 -40)`);
      // Tangan mengetik cepat bergantian.
      const ketukKiri = Math.max(0, Math.sin(u * 23)) * ngebut;
      const ketukKanan = Math.max(0, Math.sin(u * 23 + 2)) * ngebut;
      gambarLengan(r.lenganKiri, 'k3', -1, { tangan: [-70, 262 - ketukKiri * 16], tekuk: 1 });
      gambarLengan(r.lenganKanan, 'k3', 1, { tangan: [70, 262 - ketukKanan * 16], tekuk: -1 });
      // Setiap bagian tugas berganti jadi warnanya sendiri, satu per satu.
      r.anggota.forEach((e, j) => {
        const q = fase(v, 0.35 + j * 0.42, 0.18);
        e.setAttribute('fill', q > 0.5 ? '#E8604F' : e.dataset.warna);
        e.setAttribute('transform', `translate(48 0) scale(${1 + 0.3 * Math.sin(q * Math.PI)}) translate(-48 0)`);
        r.centang[j].setAttribute('opacity', q);
      });
      r.keringat.setAttribute('opacity', fase(v, 0.8, 0.3));
      r.keringat.setAttribute('transform', `translate(0 ${(Math.max(0, v - 0.8) * 30) % 40})`);
      r.uap.setAttribute('opacity', 0.8 * fase(v, 1.8, 0.4));
      r.uap.setAttribute('transform', `translate(0 ${-((v * 40) % 30)})`);
    },
  };
})();
