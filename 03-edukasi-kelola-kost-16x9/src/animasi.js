// Gambar dan gerakan video 16:9. Teks diambil dari konten.js, waktunya dari jadwal.js.
(() => {
  const K = KONTEN;
  const { video, warna } = K;
  const J = hitungJadwal(new URLSearchParams(location.search).get('versi') || 'master');
  const { babak: B, g: G } = J;
  const panggung = document.getElementById('panggung');
  const $ = (s) => panggung.querySelector(s);
  const $$ = (s) => [...panggung.querySelectorAll(s)];
  const aman = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const jepit = (x) => Math.min(1, Math.max(0, x));
  const campur = (a, b, p) => a + (b - a) * p;

  // ───────── BAGIAN GAMBAR ─────────

  // Setiap salinan aset mendapat id gradasi dan clipPath sendiri supaya tidak saling bentrok.
  let salinan = 0;
  function aset(nama) {
    let svg = ASET[nama];
    if (!svg) throw new Error(`Aset "${nama}" tidak ditemukan`);
    salinan += 1;
    for (const id of new Set([...svg.matchAll(/url\(#([\w-]+)\)/g)].map((m) => m[1]))) {
      svg = svg.replaceAll(`url(#${id})`, `url(#${id}-s${salinan})`).replaceAll(`id="${id}"`, `id="${id}-s${salinan}"`);
    }
    return svg;
  }

  function teks(isi, x, y, ukuran, { tebal = 800, w = warna.biru, rata = 'start', spasi = -1, kelas = '', font = 'Montserrat' } = {}) {
    return `<text class="teks-penting ${kelas}" x="${x}" y="${y}" text-anchor="${rata}" font-family="${font}" font-size="${ukuran}" font-weight="${tebal}" letter-spacing="${spasi}" fill="${w}">${aman(isi)}</text>`;
  }
  const baris = (kelas, isi, x, y, ukuran, opsi = {}) =>
    isi.map((t, i) => teks(t, x, y + i * ukuran * 1.17, ukuran, { kelas, spasi: -2, ...opsi })).join('');

  const kartu = (x, y, l, t, r = 48) => `<rect class="kartu" x="${x}" y="${y}" width="${l}" height="${t}" rx="${r}" fill="#FFFFFF" filter="url(#bayangan)"/>`;
  // Garis putus-putus di tempat kartu yang belum muncul, supaya layar tidak terlihat timpang.
  const tempat = (x, y, l, t, r = 48) => `<rect x="${x}" y="${y}" width="${l}" height="${t}" rx="${r}" fill="none" stroke="#BCCBE6" stroke-width="4" stroke-dasharray="18 16"/>`;
  const ikon = (nama, x, y, sisi) => `<rect x="${x}" y="${y}" width="${sisi}" height="${sisi}" rx="${sisi * 0.28}" fill="url(#biru-lembut)"/>
    <g transform="translate(${x + sisi * 0.18} ${y + sisi * 0.18}) scale(${(sisi * 0.64) / 24})" color="#FFFFFF">${aset(`ikon/${nama}`)}</g>`;
  const centang = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#biru-lembut)"/>
    <path d="M${x - r * 0.42} ${y + r * 0.04}L${x - r * 0.1} ${y + r * 0.36}L${x + r * 0.46} ${y - r * 0.32}" fill="none" stroke="#FFFFFF" stroke-width="${r * 0.22}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const lingkaranKosong = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r - 3}" fill="#F3F7FE" stroke="#B4C5E4" stroke-width="5"/>`;
  const kepala = (no, judul, kelas) => `<g class="${kelas}"><circle cx="172" cy="188" r="52" fill="${warna.biru}"/>${teks(String(no), 172, 208, 57, { w: '#FFFFFF', rata: 'middle' })}</g>
    ${judul}`;

  function hp(isiDalam, jam, idJam) {
    return `${aset('benda/hp-depan')}${aset('latar/wallpaper-kost')}${isiDalam}
      <text id="${idJam}" class="teks-penting" x="238" y="200" text-anchor="middle" font-size="112" font-weight="600" letter-spacing="-2" fill="${warna.biru}">${aman(jam)}</text>`;
  }

  // Lambang N dan tulisan, dengan perbandingan mengikuti logo lama. x adalah sisi kiri lambang.
  function logoLengkap(x, y, L) {
    const dasar = y + L * 1.357;
    return `<g transform="translate(${x} ${y}) scale(${L / 855})">${aset('logo/logo-nusa-lambang-putih')}</g>
      <g font-family="Belleza" fill="#FFFFFF" text-anchor="middle">
        <text class="teks-penting" x="${x + L / 2}" y="${dasar}" font-size="${L * 0.326}" textLength="${L * 0.94}" lengthAdjust="spacing">NUSA</text>
        <text class="teks-penting" x="${x + L / 2}" y="${dasar + L * 0.125}" font-size="${L * 0.094}" textLength="${L * 0.89}" lengthAdjust="spacing">PROPERTY</text>
      </g>`;
  }

  const posisiKamar = (n) => ({ x: n % 2 ? 18 : 468, y: 18 + 122 * Math.floor((n - 1) / 2) });

  // ───────── ISI ADEGAN ─────────

  const HP = { x: 1244, y: 50 }; // HP di adegan hook, ukuran asli 480x980
  const NOTIF = { x: 1162, y: 336, l: 640, jarak: 112 };

  const adegan = {
    hook: () => `<circle id="cahaya" cx="1482" cy="540" r="405" fill="${warna.latarTerang}"/>
      ${baris('j-hook', K.hook.teks, 120, 506, 86)}
      <g id="pertanyaan">${teks(K.hook.pertanyaan, 120, 602, 172, { spasi: -5 })}</g>
      <g id="hp-hook"><g transform="translate(${HP.x} ${HP.y})">
        ${hp(`${J.koin.map((_, i) => `<g id="koin-${i}">${aset('benda/koin')}</g>`).join('')}<rect id="gelap" x="16" y="16" width="444" height="948" rx="52" fill="#0A1C4A"/>`, K.hook.jam, 'jam-hook')}
      </g></g>
      ${K.hook.notifikasi.map((n, i) => `<g id="notif-${i}"><rect width="${NOTIF.l}" height="98" rx="30" fill="#FFFFFF" filter="url(#bayangan)"/>${ikon(n.ikon, 18, 18, 62)}${teks(n.teks, 102, 61, 34, { tebal: 600, spasi: 0 })}</g>`).join('')}`,

    urusan: () => `<g class="j-urusan">${teks(K.urusan.judul, 960, 178, 80, { rata: 'middle', spasi: -2 })}</g>
      ${K.urusan.kartu.map((k, i) => {
    const x = 120 + i * 575;
    return `<g class="tempat-urusan" id="tempat-urusan-${i}">${tempat(x, 264, 530, 650, 52)}</g>
        <g id="urusan-${i}">${kartu(x, 264, 530, 650, 52)}${ikon(k.ikon, x + 48, 312, 128)}${teks(k.judul, x + 48, 526, 52)}
        ${k.isi.map((t, n) => `<g id="urusan-${i}-${n}">${centang(x + 74, 622 + n * 98, 27)}${teks(t, x + 124, 638 + n * 98, 46, { tebal: 600 })}</g>`).join('')}</g>`;
  }).join('')}`,

    kosong: () => `<g id="denah"><g transform="translate(110 190) scale(1.1)">${aset('bangunan/denah-kost-10-kamar')}
        ${Array.from({ length: 10 }, (_, i) => i + 1).map((n) => {
    const { x, y } = posisiKamar(n);
    return `<text x="${n % 2 ? x + 296 : x + 54}" y="${y + 70}" text-anchor="middle" font-size="38" font-weight="700" fill="${warna.biru}">${n}</text>`;
  }).join('')}
        ${K.kosong.kamar.map((n) => {
    const { x, y } = posisiKamar(n);
    return `<g id="kamar-kosong-${n}"><rect class="halo" x="${x - 5}" y="${y - 5}" width="360" height="122" rx="18" fill="none" stroke="${warna.merahKosong}" stroke-width="10"/>
          <rect x="${x}" y="${y}" width="350" height="112" rx="14" fill="${warna.merahKosong}"/><rect class="kedip" x="${x}" y="${y}" width="350" height="112" rx="14" fill="#EE5561"/>
          ${teks(K.kosong.label, x + 175, y + 72, 46, { w: '#FFFFFF', rata: 'middle', spasi: 1 })}</g>`;
  }).join('')}</g></g>
      ${baris('j-kosong', K.kosong.teks, 1120, 466, 88)}
      <g id="rumus">
        ${K.kosong.rumus.map((t, i) => `<g id="rumus-${i}">${i ? teks('×', 1136, 296 + i * 136, 84, { rata: 'middle', tebal: 700 }) : ''}${kartu(1180, 212 + i * 136, 620, 112, 34)}${teks(t, 1490, 284 + i * 136, 45, { tebal: 700, rata: 'middle' })}</g>`).join('')}
        <g id="rumus-hasil"><rect x="1110" y="638" width="690" height="178" rx="42" fill="${warna.biru}"/>${K.kosong.hasil.map((t, i) => teks(t, 1455, 712 + i * 62, 49, { w: '#FFFFFF', rata: 'middle' })).join('')}</g>
        <g id="rumus-keterangan">${K.kosong.keterangan.map((t, i) => teks(t, 1455, 862 + i * 40, 31, { tebal: 600, rata: 'middle', w: '#3F5588', spasi: 0 })).join('')}</g>
      </g>
      ${baris('j-biaya', K.kosong.biaya, 1120, 316, 80)}
      ${K.kosong.contohBiaya.map((c, i) => `<g id="biaya-${i}">${kartu(1120, 492 + i * 138, 680, 114, 34)}${ikon(c.ikon, 1140, 511 + i * 138, 76)}${teks(c.teks, 1250, 566 + i * 138, 48, { tebal: 700 })}</g>`).join('')}`,

    pembuka: () => `${baris('j-pembuka', K.pembuka.teks, 120, 468, 92)}
      ${[0, 1, 2].map((i) => `<g id="angka-${i}"><circle cx="${1256 + i * 222}" cy="540" r="92" fill="url(#biru-lembut)"/>${teks(String(i + 1), 1256 + i * 222, 576, 102, { w: '#FFFFFF', rata: 'middle' })}</g>`).join('')}`,

    info: () => `<g id="info-1">${kepala(1, baris('j-info', K.info.judul, 258, 182, 70), 'j-info')}
        ${K.info.daftar.map((t, i) => `<g id="info-baris-${i}">${lingkaranKosong(160, 430 + i * 112, 35)}${teks(t, 226, 448 + i * 112, 52, { tebal: 700 })}</g><g id="info-centang-${i}">${centang(160, 430 + i * 112, 36)}</g>`).join('')}
        <g id="info-foto">${kartu(960, 264, 840, 640, 52)}<g transform="translate(1001 305) scale(1.43)">${aset('bangunan/kamar-interior')}</g></g>
        <g id="info-keterangan">${teks(K.info.keterangan, 1380, 832, 44, { tebal: 700, rata: 'middle' })}</g></g>
      <g id="info-2">${kepala(1, `${teks(K.info.langkah, 258, 166, 42, { w: warna.biruAksen })}${teks(K.info.judulLangkah, 258, 238, 66, { spasi: -2 })}`, '')}
        <g id="tempat-tanya">${tempat(120, 356, 780, 130, 40)}</g><g id="tempat-balas">${tempat(840, 548, 960, 356, 46)}</g>
        <g id="chat-tanya"><path d="M160 356H860Q900 356 900 396V446Q900 486 860 486H120V396Q120 356 160 356Z" fill="#FFFFFF" filter="url(#bayangan)"/>${teks(K.info.tanya, 168, 437, 46, { tebal: 600 })}</g>
        <g id="chat-balas"><path d="M886 548H1754Q1800 548 1800 594V904H886Q840 904 840 858V594Q840 548 886 548Z" fill="url(#biru-lembut)" filter="url(#bayangan)"/>${teks(K.info.balas, 896, 638, 48, { w: '#FFFFFF', tebal: 700 })}
          ${K.info.isiBalas.map((t, i) => `<circle cx="912" cy="${726 + i * 88}" r="11" fill="#FFD166"/>${teks(t, 948, 742 + i * 88, 46, { w: '#FFFFFF', tebal: 600 })}`).join('')}</g></g>`,

    catat: () => {
      const X = [180, 590, 1040, 1450];
      return `${kepala(2, teks(K.catat.judul, 258, 212, 70, { spasi: -2, kelas: 'j-catat' }), 'j-catat')}
      <g id="catat-1"><g id="tabel">
          <rect x="1610" y="150" width="190" height="76" rx="38" fill="#DCE7FA"/>${teks(K.catat.tanda, 1705, 201, 38, { w: warna.biruAksen, rata: 'middle', tebal: 700 })}
          ${kartu(120, 304, 1680, 606, 46)}<path d="M120 350A46 46 0 0 1 166 304H1754A46 46 0 0 1 1800 350V446H120Z" fill="${warna.biru}"/>
          <path d="M160 600H1760M160 754H1760" stroke="#DCE5F5" stroke-width="4"/></g>
        ${K.catat.kolom.map((t, i) => `<g id="kolom-${i}">${teks(t, X[i], 392, 46, { w: '#FFFFFF' })}</g>`).join('')}
        ${K.catat.baris.map((r, n) => `<g id="baris-${n}">${r.map((t, i) => teks(t, X[i], 540 + n * 154, 46, { tebal: i ? 600 : 800 })).join('')}</g>`).join('')}</g>
      <g id="catat-2">${K.catat.pengingat.map((p, i) => {
    const x = 120 + i * 860;
    return `<g id="tempat-pengingat-${i}">${tempat(x, 320, 820, 584, 56)}</g><g id="pengingat-${i}">${kartu(x, 320, 820, 584, 56)}${ikon(p.ikon, x + 64, 386, 172)}${baris('', p.teks, x + 64, 704, 72)}</g>`;
  }).join('')}</g>`;
    },

    cek: () => {
      const gambar = ['benda/keran', 'benda/lampu', 'benda/router-wifi', 'benda/sapu'];
      const letak = [[120, 440], [680, 520], [1320, 480]];
      return `${kepala(3, '', 'j-cek')}
      <g id="cek-1">${teks(K.cek.judul, 258, 212, 70, { spasi: -2, kelas: 'j-cek' })}
        ${K.cek.daftar.map((t, i) => {
    const x = 120 + i * 428;
    return `<g id="alat-${i}">${kartu(x, 320, 396, 590, 50)}<g transform="translate(${x + 88} 374) scale(1.1)">${aset(gambar[i])}</g>${teks(t, x + 198, 702, 46, { tebal: 700, rata: 'middle' })}${lingkaranKosong(x + 198, 808, 48)}</g>
          <g id="cek-tanda-${i}">${centang(x + 198, 808, 49)}</g>`;
  }).join('')}</g>
      <g id="cek-2">${teks(K.cek.judulRusak, 258, 212, 70, { spasi: -2 })}
        ${K.cek.langkah.map((l, i) => {
    const [x, lebar] = letak[i];
    return `<g id="tempat-langkah-${i}">${tempat(x, 356, lebar, 500, 50)}</g><g id="langkah-${i}">${kartu(x, 356, lebar, 500, 50)}${ikon(l.ikon, x + lebar / 2 - 74, 416, 148)}${l.teks.map((t, n) => teks(t, x + lebar / 2, 676 + n * 64, 45, { rata: 'middle', tebal: 700 })).join('')}</g>
          ${i ? `<path id="panah-${i}" d="M${x - 92} 606H${x - 32}M${x - 56} 580L${x - 30} 606L${x - 56} 632" fill="none" stroke="${warna.biru}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>` : ''}`;
  }).join('')}</g>`;
    },

    daftar: () => K.daftar.kartu.map((k, i) => {
      const x = 120 + i * 880;
      return `<g class="tempat-daftar" id="tempat-daftar-${i}">${tempat(x, 160, 800, 750, 56)}</g>
        <g id="daftar-${i}">${kartu(x, 160, 800, 750, 56)}${ikon(k.ikon, x + 56, 216, 128)}${k.judul.map((t, n) => teks(t, x + 218, 264 + n * 64, 56, { spasi: -2 })).join('')}
        <path d="M${x + 56} 396H${x + 744}" stroke="#DCE5F5" stroke-width="4"/>
        ${k.isi.map((t, n) => `<g id="daftar-${i}-${n}">${centang(x + 96, 494 + n * 144, 40)}${teks(t, x + 166, 512 + n * 144, 50, { tebal: 700 })}</g>`).join('')}</g>`;
    }).join(''),

    kesimpulan: () => {
      const orang = aset('orang/ibu-kost-tenang');
      const jari = [...orang.matchAll(/<g id="jari-(?:kanan|kiri)"[\s\S]*?<\/g>/g)].map((m) => m[0]);
      const tubuh = jari.reduce((h, j) => h.replace(j, ''), orang);
      return `<circle cx="1466" cy="540" r="405" fill="${warna.latarTerang}"/>
      ${baris('j-kesimpulan', K.kesimpulan.teks, 120, 470, 80)}
      ${baris('j-aksen', [K.kesimpulan.aksen], 120, 696, 60, { w: warna.biruAksen })}
      <g id="ibu" transform="translate(952 -395) scale(.95)"><g transform="translate(40 480)">${tubuh}</g>
        <g transform="translate(302 1030)">${aset('benda/hp-depan')}<text class="teks-penting" x="238" y="155" text-anchor="middle" font-size="104" font-weight="600" letter-spacing="-2" fill="${warna.biru}">${aman(K.kesimpulan.jam)}</text></g>
        <g transform="translate(40 480)">${jari.join('')}</g></g>`;
    },
  };

  const SEMUA_TERANG = Object.keys(adegan);

  panggung.innerHTML = `
    <defs>
      <filter id="bayangan" x="-10%" y="-20%" width="120%" height="150%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="${warna.biru}" flood-opacity=".14"/></filter>
      <linearGradient id="biru-lembut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4F7CD0"/><stop offset="1" stop-color="#1B4092"/></linearGradient>
    </defs>
    <rect id="latar" width="${video.lebar}" height="${video.tinggi}" fill="${warna.latar}"/>
    ${SEMUA_TERANG.map((n) => `<g id="adegan-${n}"><g id="geser-${n}">${adegan[n]()}</g></g>`).join('')}
    <circle id="biru" cx="960" cy="540" r="0" fill="${warna.biru}"/>
    <g id="adegan-nusa">
      <g id="nusa-samar" opacity="0"><g transform="translate(1180 218) scale(.74)">${aset('logo/logo-nusa-lambang-putih')}</g></g>
      ${baris('j-penghubung', K.nusa.penghubung, 960, 506, 134, { w: '#FFFFFF', tebal: 400, rata: 'middle', font: 'Belleza', spasi: 0 })}
      <g id="nusa-logo">${logoLengkap(140, 118, 232)}</g>
      ${baris('j-nusa', K.nusa.teks, 140, 596, 72, { w: '#FFFFFF' })}
      <g id="nusa-ajakan">${teks(K.nusa.ajakan, 140, 784, 44, { w: '#C9D8F5', tebal: 600 })}</g>
      <g id="nusa-kontak"><rect x="140" y="822" width="840" height="124" rx="62" fill="#FFFFFF"/>${teks(K.nusa.kontak, 560, 903, 54, { rata: 'middle' })}</g>
    </g>`;

  // ───────── GERAKAN ─────────

  const tl = gsap.timeline({ paused: true });
  const st = { biru: 0 };
  const masukBaris = (kelas, t, { lama = 0.45, selang = 0.1, y = 40 } = {}) =>
    tl.fromTo(`.${kelas}`, { y, opacity: 0 }, { y: 0, opacity: 1, duration: lama, ease: 'power3.out', stagger: selang }, t);
  const keluarBaris = (kelas, t, lama = 0.25) => tl.to(`.${kelas}`, { y: -30, opacity: 0, duration: lama, ease: 'power2.in' }, t);
  const pudar = (sel, t, lama = 0.35) => tl.fromTo(sel, { opacity: 0 }, { opacity: 1, duration: lama, ease: 'power1.out' }, t);
  // Titik tumpu harus ditetapkan saat skala masih 1. Kalau tidak, GSAP menggeser posisinya.
  const tumpu = (sel, pusat) => gsap.set(sel, { svgOrigin: pusat });
  const muncul = (sel, t, pusat, { skala = 0.88, lama = 0.4 } = {}) => {
    tumpu(sel, pusat);
    tl.fromTo(sel, { scale: skala, opacity: 0 }, { scale: 1, opacity: 1, duration: lama, ease: 'back.out(1.4)' }, t);
  };
  // Garis putus-putus hilang saat isinya muncul.
  const hilang = (sel, t) => tl.to(sel, { opacity: 0, duration: 0.2, ease: 'none' }, t + 0.05);
  // Mengganti bagian pertama dengan bagian kedua dalam adegan yang sama.
  const ganti = (dari, ke, t) => {
    tl.to(dari, { x: -90, opacity: 0, duration: 0.22, ease: 'power2.in' }, t - 0.22)
      .fromTo(ke, { x: 90, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, ease: 'power3.out' }, t);
  };

  function buatHook() {
    const w = G.hook;
    tumpu('#cahaya', '1482 540');
    tl.fromTo('#latar', { attr: { fill: '#CBD5E8' } }, { attr: { fill: warna.latar }, duration: 0.5, ease: 'power2.out' }, w.layarMenyala)
      .fromTo('#cahaya', { scale: 0.72, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: 'power3.out' }, w.layarMenyala)
      .fromTo('#gelap', { opacity: 0.93 }, { opacity: 0, duration: 0.4, ease: 'power2.out' }, w.layarMenyala);
    pudar('#jam-hook', w.layarMenyala + 0.15);
    masukBaris('j-hook', w.teks, { selang: 0.15 });
    keluarBaris('j-hook', w.teksKeluar, 0.22);
    muncul('#pertanyaan', w.pertanyaan, '620 540', { skala: 0.7, lama: 0.35 });
  }

  function buatUrusan() {
    const w = G.urusan;
    masukBaris('j-urusan', w.judul);
    pudar('.tempat-urusan', w.bayangan);
    w.kartu.forEach((t, i) => {
      muncul(`#urusan-${i}`, t, `${385 + i * 575} 589`);
      hilang(`#tempat-urusan-${i}`, t);
      w.isi[i].forEach((ti, n) => tl.fromTo(`#urusan-${i}-${n}`, { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.3, ease: 'power3.out' }, ti));
    });
  }

  function buatKosong() {
    const w = G.kosong;
    // Denah mulai di tengah, lalu bergeser ke kiri supaya teks punya ruang.
    tl.fromTo('#denah', { x: 390 }, { x: 0, duration: 0.7, ease: 'power3.inOut' }, w.geser);
    K.kosong.kamar.forEach((n, i) => {
      const { x, y } = posisiKamar(n);
      muncul(`#kamar-kosong-${n}`, w.kamar[i], `${x + 175} ${y + 56}`, { skala: 0.8 });
    });
    masukBaris('j-kosong', w.judul);
    keluarBaris('j-kosong', w.judulKeluar);
    w.rumus.forEach((t, i) => muncul(`#rumus-${i}`, t, `1490 ${268 + i * 136}`));
    muncul('#rumus-hasil', w.hasil, '1455 727');
    pudar('#rumus-keterangan', w.keterangan);
    tl.to('#rumus', { y: 30, opacity: 0, duration: 0.25, ease: 'power2.in' }, w.rumusKeluar);
    masukBaris('j-biaya', w.biaya);
    w.contoh.forEach((t, i) => muncul(`#biaya-${i}`, t, `1460 ${549 + i * 138}`));
  }

  function buatPembuka() {
    masukBaris('j-pembuka', G.pembuka.teks, { lama: 0.4, selang: 0.08 });
    G.pembuka.angka.forEach((t, i) => muncul(`#angka-${i}`, t, `${1256 + i * 222} 540`, { skala: 0.4 }));
  }

  function buatInfo() {
    const w = G.info;
    masukBaris('j-info', w.judul);
    muncul('#info-foto', w.foto, '1380 584', { skala: 0.94 });
    w.baris.forEach((t, i) => tl.fromTo(`#info-baris-${i}`, { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, ease: 'power3.out' }, t));
    w.centang.forEach((t, i) => muncul(`#info-centang-${i}`, t, `160 ${430 + i * 112}`, { skala: 0.3, lama: 0.3 }));
    pudar('#info-keterangan', w.keterangan);
    ganti('#info-1', '#info-2', w.tahap2);
    muncul('#chat-tanya', w.tanya, '120 486');
    hilang('#tempat-tanya', w.tanya);
    muncul('#chat-balas', w.balas, '1800 904');
    hilang('#tempat-balas', w.balas);
  }

  function buatCatat() {
    const w = G.catat;
    masukBaris('j-catat', w.judul);
    muncul('#tabel', w.tabel, '960 607', { skala: 0.96 });
    w.kolom.forEach((t, i) => tl.fromTo(`#kolom-${i}`, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.3, ease: 'power3.out' }, t));
    w.baris.forEach((t, i) => tl.fromTo(`#baris-${i}`, { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, ease: 'power3.out' }, t));
    ganti('#catat-1', '#catat-2', w.tahap2);
    w.pengingat.forEach((t, i) => {
      muncul(`#pengingat-${i}`, t, `${530 + i * 860} 612`);
      hilang(`#tempat-pengingat-${i}`, t);
    });
  }

  function buatCek() {
    const w = G.cek;
    masukBaris('j-cek', w.judul);
    w.alat.forEach((t, i) => muncul(`#alat-${i}`, t, `${318 + i * 428} 615`, { skala: 0.92 }));
    w.centang.forEach((t, i) => muncul(`#cek-tanda-${i}`, t, `${318 + i * 428} 808`, { skala: 0.3, lama: 0.3 }));
    ganti('#cek-1', '#cek-2', w.tahap2);
    ['340 606', '940 606', '1560 606'].forEach((pusat, i) => {
      muncul(`#langkah-${i}`, w.langkah[i], pusat);
      hilang(`#tempat-langkah-${i}`, w.langkah[i]);
      if (i) tl.fromTo(`#panah-${i}`, { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.25, ease: 'power2.out' }, w.langkah[i] - 0.15);
    });
  }

  function buatDaftar() {
    const w = G.daftar;
    pudar('.tempat-daftar', w.bayangan);
    w.kartu.forEach((t, i) => {
      muncul(`#daftar-${i}`, t, `${520 + i * 880} 535`, { skala: 0.94 });
      hilang(`#tempat-daftar-${i}`, t);
      w.isi[i].forEach((ti, n) => tl.fromTo(`#daftar-${i}-${n}`, { x: -24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.3, ease: 'power3.out' }, ti));
    });
  }

  function buatKesimpulan() {
    masukBaris('j-kesimpulan', G.kesimpulan.teks);
    masukBaris('j-aksen', G.kesimpulan.aksen);
  }

  function buatNusa() {
    const w = G.nusa;
    masukBaris('j-penghubung', w.penghubung, { lama: 0.35, selang: 0.08 });
    keluarBaris('j-penghubung', w.penghubungKeluar);
    muncul('#nusa-logo', w.logo, '256 290', { skala: 0.85, lama: 0.5 });
    tl.fromTo('#nusa-samar', { opacity: 0 }, { opacity: 0.06, duration: 1.2, ease: 'power1.out' }, w.logo);
    masukBaris('j-nusa', w.teks, { selang: 0.12 });
    tl.fromTo('#nusa-ajakan', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }, w.ajakan);
    muncul('#nusa-kontak', w.kontak, '560 884');
    // Tombol kontak membesar pelan untuk menarik perhatian.
    tl.to('#nusa-kontak', { scale: 1.02, duration: 0.6, yoyo: true, repeat: 5, ease: 'sine.inOut' }, w.kontak + 1.2);
  }

  function buatTransisi() {
    for (const { jenis, dari, ke, waktu: t } of J.transisi) {
      if (jenis === 'tutup') {
        tl.to(st, { biru: 1120, duration: 0.6, ease: 'power2.inOut' }, t - 0.35);
      } else {
        tl.fromTo(`#geser-${ke}`, { x: 1960 }, { x: 0, duration: 0.6, ease: 'power3.inOut' }, t - 0.3)
          .to(`#geser-${dari}`, { x: -1960, duration: 0.6, ease: 'power3.inOut' }, t - 0.3);
      }
    }
  }

  buatHook();
  buatUrusan();
  buatKosong();
  buatPembuka();
  buatInfo();
  buatCatat();
  buatCek();
  buatDaftar();
  buatKesimpulan();
  buatNusa();
  buatTransisi();

  // ───────── DIHITUNG PER FRAME ─────────

  const kurva = gsap.parseEase('power2.out');
  const pantul = gsap.parseEase('back.out(1.4)');
  const jatuh = gsap.parseEase('bounce.out');
  const elKoin = J.koin.map((_, i) => $(`#koin-${i}`));
  const elNotif = G.hook.notifikasi.map((_, i) => $(`#notif-${i}`));
  const elKedip = $$('.kedip');
  const elHalo = $$('.halo');
  const kepalaIbu = $('#ibu #kepala');
  const alat = {
    tetes: $('#alat-0 #tetes'),
    nyala: $('#alat-1 #kaca-nyala'),
    sinar: $('#alat-1 #sinar'),
    sinyal: [1, 2, 3].map((i) => $(`#alat-2 #sinyal-${i}`)),
    debu: $('#alat-3 #debu'),
    kilau: $('#alat-3 #kilau'),
  };
  // Adegan hanya terlihat di rentang waktunya, termasuk saat transisi.
  const jendela = Object.entries(B).map(([nama, b], i, semua) => [
    $(`#adegan-${nama}`), i === 0 || nama === 'nusa' ? b.mulai : b.mulai - 0.35, i === semua.length - 1 ? Infinity : b.mulai + b.durasi + 0.35,
  ]);

  function perbaruiHook(t) {
    const hilang = G.hook.pertanyaan - 0.15;
    J.koin.forEach((k, i) => {
      const umur = t - k.waktu;
      const y = campur(290, k.y, jatuh(jepit(umur / 0.7)));
      const pergi = jepit((t - hilang - i * 0.015) / 0.2);
      elKoin[i].setAttribute('opacity', umur > 0 && pergi < 1 ? jepit(umur / 0.1) : 0);
      elKoin[i].setAttribute('transform', `translate(${k.x} ${y}) scale(${Math.max(0.92 * (1 - pergi), 0.001)}) translate(-50 -50)`);
    });

    // Setiap notifikasi membuat HP bergetar sebentar dan mendorong kartu lama ke bawah.
    const waktu = G.hook.notifikasi;
    let putaran = 0;
    waktu.forEach((w) => {
      const d = t - w - 0.06;
      if (d > 0 && d < 0.7) putaran += 0.8 * Math.sin(2 * Math.PI * 9 * d) * Math.exp(-7 * d);
    });
    const apung = -4 * (1 - Math.cos((2 * Math.PI * t) / B.hook.durasi));
    $('#hp-hook').setAttribute('transform', `translate(0 ${apung}) rotate(${putaran} 1482 540)`);
    elNotif.forEach((el, k) => {
      const umur = t - waktu[k];
      if (umur <= 0) { el.setAttribute('opacity', 0); return; }
      let dorong = 0;
      for (let j = k + 1; j < waktu.length; j += 1) dorong += kurva(jepit((t - waktu[j]) / 0.3));
      const masuk = pantul(jepit(umur / 0.4));
      const y = NOTIF.y + dorong * NOTIF.jarak - (1 - masuk) * 70;
      el.setAttribute('opacity', jepit(umur / 0.15));
      el.setAttribute('transform', `translate(${NOTIF.x + NOTIF.l / 2} ${y + 49}) scale(${0.9 + 0.1 * masuk}) translate(${-NOTIF.l / 2} -49)`);
    });
  }

  function perbaruiLain(t) {
    const kedip = 0.5 + 0.5 * Math.sin(2 * Math.PI * 1.1 * t); // sekitar 1 kedipan per detik
    elKedip.forEach((e) => e.setAttribute('opacity', kedip));
    elHalo.forEach((e) => e.setAttribute('opacity', 0.15 + 0.5 * kedip));

    // Keran berhenti menetes, lampu menyala, sinyal muncul, dan area bersama menjadi bersih saat dicek.
    const [cekAir, cekListrik, cekWifi, cekArea] = G.cek.centang;
    const tetes = (t * 1.5) % 1;
    alat.tetes.setAttribute('transform', `translate(0 ${tetes * 22 - 4})`);
    alat.tetes.setAttribute('opacity', (1 - jepit((t - cekAir) / 0.2)) * Math.min(1, 4 * (1 - tetes)));
    const terang = jepit((t - cekListrik) / 0.25);
    alat.nyala.setAttribute('opacity', terang);
    alat.sinar.setAttribute('opacity', terang);
    alat.sinyal.forEach((e, i) => e.setAttribute('opacity', 0.15 + 0.85 * jepit((t - cekWifi - i * 0.12) / 0.2)));
    const bersih = jepit((t - cekArea) / 0.3);
    alat.debu.setAttribute('opacity', 1 - bersih);
    alat.kilau.setAttribute('opacity', bersih);

    kepalaIbu.setAttribute('transform', `rotate(${2 + 1.2 * Math.sin(2 * Math.PI * 0.35 * t)} 500 370)`);
  }

  globalThis.ANIMASI = {
    versi: J.nama,
    durasi: J.durasi,
    keDetik(t) {
      // GSAP tidak menerapkan posisi awal tepat di detik 0, jadi mulai dari 0,001.
      tl.time(Math.max(t, 0.001));
      for (const [el, dari, sampai] of jendela) el.style.visibility = t >= dari && t < sampai ? 'visible' : 'hidden';
      $('#biru').setAttribute('r', Math.max(0, st.biru));
      perbaruiHook(t);
      perbaruiLain(t);
    },
  };
  ANIMASI.keDetik(0);
})();
