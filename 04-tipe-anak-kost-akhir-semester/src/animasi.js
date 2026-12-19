// Menyusun semua lapisan dan menggerakkannya. Setiap frame dihitung langsung dari detik t,
// jadi hasil render selalu sama dan bisa dilompati ke detik mana pun.
(() => {
  const K = KONTEN;
  const { warna } = K;
  const J = hitungJadwal(new URLSearchParams(location.search).get('versi') || 'master');
  const panggung = document.getElementById('panggung');
  const NS = 'http://www.w3.org/2000/svg';
  const { jepit, campur, mulus, keluar3, masuk3, pegas, fase, aman } = KAMAR.bantu;
  const P = J.penutup;

  const lapisan = (id, induk = panggung) => { const g = document.createElementNS(NS, 'g'); g.id = id; induk.appendChild(g); return g; };
  const gAkar = lapisan('akar');
  const gLorong = lapisan('lorong', gAkar);
  const gRuang = lapisan('ruang', gAkar);
  const gKilat = lapisan('kilat', gAkar);
  const gTeks = lapisan('teks', gAkar);
  const gGlitch = lapisan('glitch');

  // ───────── LORONG ─────────
  const aksenKamar = [0, 1, 2, 3, 4, 5].map((i) => K.kamar[i]?.aksen ?? '#F0A23B');
  const lorong = buatLorong(gLorong, { warna, aksen: aksenKamar });
  // Penghuni yang melongok di penutup. Ekspresinya mengikuti tipe masing-masing.
  const GAYA_MELONGOK = [
    { ekspresi: { mulut: 'datar', alis: 'sedih' }, kantung: true },
    { ekspresi: { mulut: 'senyum' } },
    { ekspresi: { mulut: 'miring', alis: 'datar' } },
    { ekspresi: { mata: 'senang', mulut: 'lebar' } },
    { ekspresi: { mulut: 'sedih', alis: 'sedih' } },
    { ekspresi: { mata: 'senang', mulut: 'senyum' } },
  ];
  GAYA_MELONGOK.forEach((g, i) => {
    const s = lorong.PINTU[i].sisi;
    // Tangan yang dekat kusen memegang kusen, tangan satunya melambai.
    const pegang = { siku: [s * 180, -40], tangan: [s * 150, -170] };
    const lambai = { siku: [-s * 190, 60], tangan: [-s * 230, -90] };
    let svg = KARAKTER.berdiri(`k${i + 1}`, {
      ekspresi: g.ekspresi,
      [s > 0 ? 'kanan' : 'kiri']: pegang,
      [s > 0 ? 'kiri' : 'kanan']: lambai,
    });
    if (g.kantung) svg = svg.replace('class="kantung" opacity="0"', 'class="kantung" opacity="0.8"');
    lorong.pasangPenghuni(i, svg);
  });

  // ───────── RUANG KAMAR ─────────
  const ruang = J.kamar.map((jk, i) => {
    const def = KAMAR.ruang[i];
    if (!def || !def.gambar) return null;
    const g = document.createElementNS(NS, 'g');
    g.id = `ruang-${i}`;
    g.innerHTML = def.gambar(K.kamar[i]);
    gRuang.appendChild(g);
    // Waktu penting kamar ini, dihitung dari saat ruang tampil.
    const rel = (x) => x - jk.masukRuang;
    const w = {
      ciri: jk.ciri.map(rel), sorot: jk.sorot.map(rel), selesai: rel(jk.voSelesai), akhir: rel(jk.akhir),
      isi: rel(jk.statusIsi), glitch: rel(J.glitch), ting: jk.ting ? rel(jk.ting) : 0,
    };
    return { def, g, ref: def.siapkan(g), jk, w };
  });

  // ───────── KILAT DAN REDUP TRANSISI ─────────
  // Kilat: cahaya kamar memenuhi layar saat kamera masuk ke pintu.
  // Redup: layar menggelap sebentar saat kembali dari kamar ke lorong.
  gKilat.innerHTML = `<rect id="kilat" width="1080" height="1920" fill="#FFE6B0" opacity="0"/>
    <rect id="redup" width="1080" height="1920" fill="#030817" opacity="0"/>`;
  const kilat = gKilat.querySelector('#kilat');
  const redup = gKilat.querySelector('#redup');

  // ───────── TEKS ─────────
  const bayangan = `<filter id="bayang-teks" x="-20%" y="-40%" width="140%" height="180%"><feDropShadow dx="0" dy="6" stdDeviation="10" flood-color="#000820" flood-opacity="0.55"/></filter>`;
  const barisPutih = (isi, y, ukuran, jarak, kelas, aksen) => isi.map((b, j) => {
    const sorot = aksen && b.includes(aksen) ? b.replace(aksen, `<tspan fill="#FFC94A">${aman(aksen)}</tspan>`) : aman(b);
    return `<text class="${kelas}" x="540" y="${y + j * jarak}" text-anchor="middle" font-size="${ukuran}" font-weight="800" letter-spacing="-2" fill="#FFFFFF" filter="url(#bayang-teks)">${sorot}</text>`;
  }).join('');
  const logo = (atas, L) => {
    const dasarNusa = atas + L * (1.036 + 0.096 + 0.225);
    return `<g transform="translate(${540 - L / 2} ${atas}) scale(${L / 855})">${ASET['logo/logo-nusa-lambang-putih']}</g>
      <g font-family="Belleza" fill="#FFFFFF" text-anchor="middle">
        <text x="540" y="${dasarNusa}" font-size="${L * 0.326}" textLength="${L * 0.94}" lengthAdjust="spacing">NUSA</text>
        <text x="540" y="${dasarNusa + L * 0.125}" font-size="${L * 0.094}" textLength="${L * 0.89}" lengthAdjust="spacing">PROPERTY</text>
      </g>`;
  };
  const KP = K.penutup;
  gTeks.innerHTML = `<defs>${bayangan}
      <filter id="kabur-latar" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="60"/></filter></defs>
    <ellipse id="hook-latar" cx="540" cy="560" rx="560" ry="250" fill="#030817" opacity="0" filter="url(#kabur-latar)"/>
    <g id="hook-1" opacity="0">${barisPutih(K.hook.teks1, 470, 82, 98, 'h1')}</g>
    <g id="hook-2" opacity="0">${barisPutih(K.hook.teks2, 420, 82, 98, 'h2', K.hook.teks2Tebal)}
      <g id="hook-kecil" opacity="0">
        <rect x="200" y="${420 + 3 * 98 - 22}" width="680" height="72" rx="36" fill="#FFFFFF"/>
        <text x="540" y="${420 + 3 * 98 + 25}" text-anchor="middle" font-size="36" font-weight="700" fill="${warna.biru}">${aman(K.hook.teksKecil)}</text>
      </g>
    </g>
    ${J.kamar.map((_, i) => KAMAR.kartu(K.kamar[i], i)).join('')}
    ${J.kamar.map((_, i) => K.kamar[i].ciri.map((c, j) => KAMAR.teksBawah(`ciri-${i}-${j}`, c, K.kamar[i].warnaStabilo)).join('')).join('')}
    <ellipse id="penutup-latar" cx="540" cy="420" rx="600" ry="230" fill="#030817" opacity="0" filter="url(#kabur-latar)"/>
    <g id="penutup-tanya" opacity="0">${barisPutih(KP.tanya, 380, 92, 106, 'pt')}</g>
    ${KAMAR.teksBawah('penutup-ajakan', { baris: KP.ajakan, sorot: KP.sorot, ukuran: 50 }, '#FFC94A')}
    <g id="penutup-salam" opacity="0">${barisPutih([KP.salam], 1040, 84, 0, 'ps')}</g>
    <g id="penutup-logo" opacity="0">
      ${logo(1140, 170)}
      <text x="540" y="1440" text-anchor="middle" font-size="40" font-weight="600" fill="#C9D8F5">${aman(KP.akun)}</text>
    </g>`;
  const $ = (s) => panggung.querySelector(s);

  // ───────── GLITCH ─────────
  // Efek pecah warna (merah dan biru bergeser) serta potongan layar yang melompat.
  panggung.insertAdjacentHTML('afterbegin', `<defs>
    <filter id="pecah-warna" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB">
      <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="m"/>
      <feOffset id="geser-merah" in="m" dx="0" dy="0" result="m2"/>
      <feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" result="hb"/>
      <feOffset id="geser-biru" in="hb" dx="0" dy="0" result="hb2"/>
      <feBlend in="m2" in2="hb2" mode="screen"/>
    </filter></defs>`);
  const geserMerah = panggung.querySelector('#geser-merah');
  const geserBiru = panggung.querySelector('#geser-biru');
  // Pita-pita acak yang muncul saat glitch. Urutannya tetap (tidak benar-benar acak) supaya render selalu sama.
  let benih = 7;
  const acak = () => { benih = (benih * 16807) % 2147483647; return benih / 2147483647; };
  const PITA = Array.from({ length: 14 }, () => ({ y: acak() * 1920, h: 8 + acak() * 60, dx: (acak() - 0.5) * 160, w: acak(), mulai: acak() * 0.9 }));
  gGlitch.innerHTML = PITA.map((p, j) => `<rect class="pita" x="0" y="${p.y.toFixed(0)}" width="1080" height="${p.h.toFixed(0)}" fill="${['#A88BE8', '#E2574C', '#FFFFFF', '#27A69A'][j % 4]}" opacity="0"/>`).join('');
  const pita = [...gGlitch.querySelectorAll('.pita')];

  // Teks masuk dari bawah sedikit dan memudar, keluar dengan memudar ke atas.
  function munculKeluar(el, t, masuk, keluar, { geser = 26, dur = 0.35, durKeluar = 0.25 } = {}) {
    const a = keluar3(fase(t, masuk, dur));
    const b = masuk3(fase(t, keluar - durKeluar, durKeluar));
    el.setAttribute('opacity', a * (1 - b));
    el.setAttribute('transform', `translate(0 ${(1 - a) * geser - b * 14})`);
  }

  // ───────── KAMERA LORONG ─────────
  function keadaanLorong(t) {
    const st = { kamera: { x: 0, y: 1.58, z: 0, yaw: 0, pitch: 0, f: 760 }, pintu: [0, 0, 0, 0, 0, 0], nyala: [0, 0, 0, 0, 0, 0], kedip: [1, 1, 1, 1], melongok: [0, 0, 0, 0, 0, 0], gelap: 0 };
    // Goyangan kecil seperti kamera dipegang tangan.
    st.kamera.x = 0.025 * Math.sin(t * 0.9) + 0.012 * Math.sin(t * 2.3);
    st.kamera.y = 1.58 + 0.015 * Math.sin(t * 1.7);
    st.kamera.pitch = 0.012 * Math.sin(t * 0.7);
    // Lampu kedua berkedip di awal.
    const pola = [[0.25, 0.32], [0.4, 0.44], [0.9, 1.05], [2.6, 2.66], [5.2, 5.3]];
    st.kedip[1] = pola.some(([a, b]) => t > a && t < b) ? 0.15 : 1;

    const pertama = J.kamar[0];
    if (!pertama || t < pertama.mulai) {
      // Hook: kamera maju pelan.
      st.kamera.z += campur(-1.8, 0.15, mulus(t / (pertama?.mulai ?? 8)));
      return st;
    }
    if (t >= P.mulai) return keadaanPenutup(t, st);
    // Pintu yang sudah dikunjungi dibiarkan sedikit terbuka, lampunya tetap menyala.
    let aktif = 0;
    J.kamar.forEach((k, i) => { if (t >= k.mulai) aktif = i; });
    for (let i = 0; i < aktif; i += 1) { st.pintu[i] = 0.42; st.nyala[i] = 1; }
    const k = J.kamar[aktif];
    const p = lorong.PINTU[aktif];
    const u = t - k.mulai;
    const buka = keluar3(fase(u, 0.08, 0.6));
    st.pintu[aktif] = buka;
    st.nyala[aktif] = buka;
    // Kamera maju pelan, menoleh ke pintu, lalu masuk melewati pintu.
    const awalX = st.kamera.x; const awalZ = p.z - 2.75 + 0.45 * mulus(fase(u, 0, 0.6));
    const dorong = masuk3(fase(u, 0.42, 0.62));
    st.kamera.x = campur(awalX, p.sisi * 0.72, dorong);
    st.kamera.z = campur(awalZ, p.z - 0.05, dorong);
    st.kamera.y = campur(st.kamera.y, 1.35, dorong);
    st.kamera.yaw = p.sisi * campur(0.14 * mulus(fase(u, 0.0, 0.5)), 1.22, mulus(fase(u, 0.3, 0.72)));
    return st;
  }

  // Penutup: kamera mundur dari ujung lorong, keenam pintu terbuka, penghuni melongok,
  // lalu lorong menggelap dan hanya lampu terdekat yang tetap menyala.
  function keadaanPenutup(t, st) {
    const u = t - P.mulai;
    const mundur = mulus(fase(u, 0, 2.6));
    st.kamera.z = campur(7.6, -1.75, 1 - Math.pow(1 - mundur, 2.2)) - 0.08 * mulus(fase(u, 2.6, 8));
    st.kamera.y = campur(1.5, 1.68, mundur);
    st.kamera.pitch = -0.035 * mundur + st.kamera.pitch;
    lorong.PINTU.forEach((p, i) => {
      // Pintu terbuka berurutan dari yang terjauh, sejalan dengan kamera yang mundur.
      const mulai = 0.15 + (5 - i) * 0.16;
      // Di penutup pintu membuka ke dalam kamar supaya daunnya tidak menutupi pintu lain.
      // Saat lampu mulai padam, penghuni masuk lagi dan pintu ditutup (kembali belajar).
      const kembali = mulus(fase(t, P.gelap - 0.2 + (5 - i) * 0.05, 0.45));
      st.pintu[i] = -0.85 * keluar3(fase(u, mulai, 0.5)) * (1 - kembali);
      st.nyala[i] = 1;
      st.melongok[i] = pegas(fase(u, mulai + 0.55, 0.6)) * (1 - mulus(fase(t, P.gelap - 0.4 + (5 - i) * 0.05, 0.35)));
    });
    const gelap = mulus(fase(t, P.gelap, 0.6));
    st.gelap = gelap;
    // Lampu lain padam satu per satu dari yang terjauh.
    [3, 2, 1].forEach((i, j) => { if (t > P.gelap + 0.05 + j * 0.12) st.kedip[i] = 0; });
    if (gelap > 0) st.nyala = st.nyala.map((n) => n * (1 - gelap));
    return st;
  }

  // ───────── PER FRAME ─────────
  function keDetik(t) {
    // Bagian mana yang tampil: lorong atau salah satu ruang kamar.
    let ruangAktif = -1;
    J.kamar.forEach((k, i) => { if (t >= k.masukRuang && t < k.akhir && ruang[i]) ruangAktif = i; });
    const lorongTampil = ruangAktif < 0;
    gLorong.style.visibility = lorongTampil ? 'visible' : 'hidden';
    if (lorongTampil) lorong.perbarui(keadaanLorong(t));
    ruang.forEach((r, i) => {
      if (!r) return;
      const tampil = i === ruangAktif;
      r.g.style.visibility = tampil ? 'visible' : 'hidden';
      if (!tampil) return;
      const u = t - r.jk.masukRuang;
      const p = jepit(u / (r.jk.akhir - r.jk.masukRuang));
      // Kamera ruang mendekat pelan.
      const z = 1 + 0.045 * mulus(p);
      r.g.setAttribute('transform', `translate(540 1000) scale(${z}) translate(-540 -1000)`);
      r.def.perbarui(r.ref, u, p, r.w);
    });

    // Saat kamera masuk ke pintu, cahaya kamar memenuhi layar, lalu memudar memperlihatkan ruang.
    let kilatO = 0;
    J.kamar.forEach((k, i) => {
      const u = t - k.mulai;
      if (u < 0.6 || u > 1.5) return;
      kilat.setAttribute('fill', K.kamar[i].aksen);
      kilatO = keluar3(fase(u, 0.68, 0.3)) * (1 - mulus(fase(u, 1.02, 0.45)));
    });
    kilat.setAttribute('opacity', kilatO);
    // Redup singkat di setiap pergantian dari kamar ke lorong (kecuali kamar terakhir, yang ditutup glitch).
    let redupO = 0;
    J.kamar.forEach((k, i) => {
      if (i === J.kamar.length - 1) return;
      redupO = Math.max(redupO, masuk3(fase(t, k.akhir - 0.22, 0.22)) * (t < k.akhir ? 1 : 0), (1 - mulus(fase(t, k.akhir, 0.35))) * (t >= k.akhir ? 1 : 0));
    });
    // Kamar terakhir ke penutup: layar putih sesaat setelah glitch.
    const keluarGlitch = t >= P.mulai ? (1 - mulus(fase(t, P.mulai, 0.45))) : 0;
    redup.setAttribute('fill', keluarGlitch > 0 ? '#030817' : '#030817');
    redup.setAttribute('opacity', Math.max(redupO, keluarGlitch));

    // Teks hook.
    munculKeluar($('#hook-1'), t, J.hook.vo1 - 0.1, J.hook.vo2 - 0.15);
    const akhirHook = J.kamar[0]?.mulai ?? J.durasi;
    munculKeluar($('#hook-2'), t, J.hook.vo2 - 0.05, akhirHook + 0.2);
    munculKeluar($('#hook-kecil'), t, J.hook.vo2 + 1.45, 1e9, { geser: 16 });
    $('#hook-latar').setAttribute('opacity', 0.55 * keluar3(fase(t, 0, 0.6)) * (1 - mulus(fase(t, akhirHook, 0.4))));

    // Kartu dan teks bawah setiap kamar.
    J.kamar.forEach((k, i) => {
      const kartu = $(`#kartu-${i}`);
      const a = fase(t, k.nama - 0.1, 0.55);
      const b = masuk3(fase(t, k.akhir - 0.3, 0.3));
      const tampil = jepit(a * 4) * (1 - b);
      kartu.setAttribute('opacity', tampil);
      if (tampil <= 0) {
        K.kamar[i].ciri.forEach((_, j) => $(`#ciri-${i}-${j}`).setAttribute('opacity', 0));
        return;
      }
      KAMAR.aturKartu(kartu);
      // Glitch di kamar terakhir: kartu bergetar, bar panik meluap keluar kartu.
      const g = i === J.kamar.length - 1 ? fase(t, J.glitch, 0.05) : 0;
      const getar = g > 0 ? [Math.sin(t * 97) * 14, Math.cos(t * 83) * 8, Math.sin(t * 61) * 1.5] : [0, 0, 0];
      kartu.firstElementChild.setAttribute('transform', `translate(${getar[0]} ${(1 - pegas(a)) * -70 - b * 20 + getar[1]}) rotate(${campur(-4, -1, pegas(a)) + getar[2]} 540 400)`);
      kartu.querySelectorAll('.status').forEach((s, j) => {
        const isi = s.querySelector('.isi-bar');
        const lebarBar = Number(s.dataset.lebarBar || 470);
        const q = keluar3(fase(t, k.statusIsi + j * 0.35, 0.7));
        let lebar = Math.max(q > 0 ? 30 : 0, lebarBar * (Number(s.dataset.nilai) / 100) * q);
        const nilai = s.querySelector('.nilai-bar');
        const akhir = s.querySelector('.nilai-akhir');
        nilai.setAttribute('opacity', fase(t, k.statusIsi + 0.3 + j * 0.35, 0.3));
        if (akhir && g > 0) {
          const lonjak = keluar3(fase(t, J.glitch + 0.12, 0.45));
          lebar = 30 + (lebarBar + 420) * lonjak;
          isi.setAttribute('fill', KAMAR.MERAH);
          const kedip = Math.floor((t - J.glitch) * 18) % 2 === 0;
          nilai.setAttribute('opacity', lonjak < 1 && kedip ? 1 : 0);
          akhir.setAttribute('opacity', lonjak > 0.2 && (lonjak >= 1 || !kedip) ? 1 : 0);
          akhir.setAttribute('fill', '#FFFFFF');
          akhir.setAttribute('transform', `translate(${Math.sin(t * 120) * 6} 0)`);
        }
        isi.setAttribute('width', lebar);
      });
      // Teks bawah: setiap fase menggantikan fase sebelumnya.
      K.kamar[i].ciri.forEach((_, j) => {
        const bawah = $(`#ciri-${i}-${j}`);
        const masuk = k.ciri[j] - 0.1;
        const keluar = j + 1 < k.ciri.length ? k.ciri[j + 1] - 0.12 : k.akhir;
        if (t < masuk - 0.05 || t > keluar + 0.05) { bawah.setAttribute('opacity', 0); return; }
        KAMAR.siapkanStabilo(bawah);
        munculKeluar(bawah, t, masuk, keluar, { geser: 40, durKeluar: j + 1 < k.ciri.length ? 0.16 : 0.25 });
        const st = bawah.querySelector('.stabilo');
        if (st.dataset.lebar) st.setAttribute('width', Number(st.dataset.lebar) * keluar3(fase(t, k.sorot[j] - 0.05, 0.4)));
      });
    });

    // Glitch kamar terakhir: warna pecah, pita acak, lalu putus ke penutup.
    const ug = t - J.glitch;
    const aktifGlitch = ug >= 0 && t < P.mulai;
    if (aktifGlitch) {
      const kuat = (ug < 0.5 ? 1 : 0.55) * (0.6 + 0.4 * Math.abs(Math.sin(ug * 40)));
      gAkar.setAttribute('filter', 'url(#pecah-warna)');
      geserMerah.setAttribute('dx', (14 * kuat).toFixed(1));
      geserBiru.setAttribute('dx', (-14 * kuat).toFixed(1));
      geserMerah.setAttribute('dy', (Math.sin(ug * 31) * 4).toFixed(1));
    } else gAkar.removeAttribute('filter');
    pita.forEach((e, j) => {
      const p = PITA[j];
      const nyala = aktifGlitch && ((ug * 7 + p.mulai * 5) % 1) < 0.35 && ug < 1.1;
      e.setAttribute('opacity', nyala ? 0.55 : 0);
      e.setAttribute('x', nyala ? p.dx : 0);
      e.setAttribute('width', 1080 * (0.3 + p.w * 0.7));
    });

    // Penutup.
    const ajakan = $('#penutup-ajakan');
    if (t >= P.mulai) {
      munculKeluar($('#penutup-tanya'), t, P.tanya, P.gelap + 0.2, { geser: 30 });
      KAMAR.siapkanStabilo(ajakan);
      munculKeluar(ajakan, t, P.ajakan, P.gelap + 0.2, { geser: 40 });
      const st = ajakan.querySelector('.stabilo');
      if (st.dataset.lebar) st.setAttribute('width', Number(st.dataset.lebar) * keluar3(fase(t, P.sorot - 0.05, 0.4)));
      $('#penutup-latar').setAttribute('opacity', 0.5 * keluar3(fase(t, P.tanya - 0.2, 0.5)) * (1 - mulus(fase(t, P.gelap, 0.4))));
      munculKeluar($('#penutup-salam'), t, P.salam - 0.05, 1e9, { geser: 30 });
      munculKeluar($('#penutup-logo'), t, P.logo, 1e9, { geser: 20, dur: 0.5 });
    } else {
      ['#penutup-tanya', '#penutup-salam', '#penutup-logo', '#penutup-latar'].forEach((s) => $(s).setAttribute('opacity', 0));
      ajakan.setAttribute('opacity', 0);
    }
  }

  globalThis.ANIMASI = { versi: J.nama, durasi: J.durasi, keDetik };
  keDetik(0);
})();
