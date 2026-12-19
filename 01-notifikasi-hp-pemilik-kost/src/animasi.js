// Gambar dan gerakan video. Teks dan waktu diambil dari konten.js, jadwalnya dari jadwal.js.
(() => {
  const { video, warna, babak1, babak2, babak3, babak4, babak5, babak6 } = KONTEN;
  const J = hitungJadwal(new URLSearchParams(location.search).get('versi') || 'master');
  const B = J.babak;
  const panggung = document.getElementById('panggung');
  const $ = (s) => panggung.querySelector(s);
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

  // Memisahkan jari dari tubuh supaya jari bisa digambar di depan HP.
  function pisahJari(nama) {
    const jari = [];
    const tubuh = aset(nama).replace(/<g id="jari-(?:kanan|kiri)"[\s\S]*?<\/g>/g, (g) => { jari.push(g); return ''; });
    return { tubuh, jari: jari.join('') };
  }

  function baris(kelas, isi, { y, jarak, ukuran, isiWarna = warna.biru, font = 'Montserrat', tebal = 800, spasi = -2 }) {
    return isi.map((t, i) => `<text class="teks-penting ${kelas}" x="540" y="${y + i * jarak}" text-anchor="middle" font-family="${font}" font-size="${ukuran}" font-weight="${tebal}" letter-spacing="${spasi}" fill="${isiWarna}">${aman(t)}</text>`).join('');
  }

  function isiKartu({ ikon, teks }, lebar) {
    return `<rect class="alas" width="${lebar}" height="98" rx="30" fill="${warna.putih}" filter="url(#bayangan)"/>
      <rect x="18" y="18" width="62" height="62" rx="18" fill="url(#latar-ikon)"/>
      <g transform="translate(29 29) scale(1.67)" color="#FFFFFF">${aset(`ikon/${ikon}`)}</g>
      <text class="teks-penting" x="100" y="61" font-size="33" font-weight="600" fill="${warna.biru}">${aman(teks)}</text>`;
  }

  function lambang(x, y, lebar) {
    return `<g transform="translate(${x} ${y}) scale(${lebar / 855})">${aset('logo/logo-nusa-lambang-putih')}</g>`;
  }

  // Lambang N dan tulisan, dengan perbandingan mengikuti logo lama.
  function logoLengkap(atas, L) {
    const dasarNusa = atas + L * (1.036 + 0.096 + 0.225);
    return `${lambang(540 - L / 2, atas, L)}
      <g font-family="Belleza" fill="#FFFFFF" text-anchor="middle">
        <text class="teks-penting" x="540" y="${dasarNusa}" font-size="${L * 0.326}" textLength="${L * 0.94}" lengthAdjust="spacing">NUSA</text>
        <text class="teks-penting" x="540" y="${dasarNusa + L * 0.125}" font-size="${L * 0.094}" textLength="${L * 0.89}" lengthAdjust="spacing">PROPERTY</text>
      </g>`;
  }

  function hp(isiDalam, jam, idJam) {
    return `${aset('benda/hp-depan')}${aset('latar/wallpaper-kost')}${isiDalam}
      <text id="${idJam}" class="teks-penting" x="238" y="155" text-anchor="middle" font-size="104" font-weight="600" letter-spacing="-2" fill="${warna.biru}">${aman(jam)}</text>`;
  }

  const posisiKamar = (n) => ({ x: n % 2 ? 18 : 468, y: 18 + 122 * Math.floor((n - 1) / 2) });
  // Tanda proses dan selesai hanya dipakai di babak 4.
  function denah(awalan, denganTanda) {
    let s = aset('bangunan/denah-kost-10-kamar');
    for (let n = 1; n <= 10; n += 1) {
      const { x, y } = posisiKamar(n);
      s += `<text x="${n % 2 ? x + 296 : x + 54}" y="${y + 70}" text-anchor="middle" font-size="38" font-weight="700" fill="${warna.biru}">${n}</text>`;
    }
    for (const n of babak3.kamarKosong) {
      const { x, y } = posisiKamar(n);
      const kotak = (isi, lain = '') => `<rect x="${x}" y="${y}" width="350" height="112" rx="14" fill="${isi}" ${lain}/>`;
      s += `<g id="${awalan}-kosong-${n}">
          <rect class="${awalan}-halo" x="${x - 5}" y="${y - 5}" width="360" height="122" rx="18" fill="none" stroke="${warna.merahKosong}" stroke-width="10"/>
          ${kotak(warna.merahKosong)}${kotak('#EE5561', `class="${awalan}-kedip"`)}
          <text class="teks-penting" x="${x + 175}" y="${y + 72}" text-anchor="middle" font-size="46" font-weight="800" letter-spacing="1" fill="#FFFFFF">${aman(babak3.labelKosong)}</text>
        </g>`;
      if (denganTanda) s += `<g id="${awalan}-proses-${n}">
          ${kotak('#DCE7FA', 'stroke="#4F7CD0" stroke-width="5" stroke-dasharray="16 12"')}
          <g fill="#4F7CD0">${[0, 1, 2].map((i) => `<circle class="${awalan}-titik" data-i="${i}" cx="${x + 135 + i * 40}" cy="${y + 56}" r="11"/>`).join('')}</g>
        </g>
        <g id="${awalan}-kelola-${n}">
          ${kotak('url(#latar-ikon)')}
          <circle cx="${x + 175}" cy="${y + 56}" r="36" fill="#FFFFFF"/>
          <path d="M${x + 159} ${y + 57}L${x + 171} ${y + 69}L${x + 192} ${y + 45}" fill="none" stroke="#1B4092" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
        </g>`;
    }
    return s;
  }

  function kotakRumus(i, x, y, lebar, tanda, xTanda) {
    return `<g id="rumus-${i}">${tanda ? `<text class="teks-penting" x="${xTanda}" y="${y + 70}" text-anchor="middle" font-size="84" font-weight="700" fill="${warna.biru}">${tanda}</text>` : ''}
      <rect x="${x}" y="${y}" width="${lebar}" height="88" rx="28" fill="#FFFFFF" filter="url(#bayangan)"/>
      <text class="teks-penting" x="${x + lebar / 2}" y="${y + 60}" text-anchor="middle" font-size="46" font-weight="700" fill="${warna.biru}">${aman(babak3.rumus[i])}</text></g>`;
  }

  function kartuLayanan(l, i) {
    return `<g id="layanan-${i}">
      <rect x="140" y="1010" width="800" height="420" rx="44" fill="#FFFFFF"/>
      <rect x="184" y="1054" width="132" height="132" rx="36" fill="url(#latar-ikon)"/>
      <g transform="translate(207 1077) scale(3.58)" color="#FFFFFF">${aset(`ikon/${l.ikon}`)}</g>
      <text class="teks-penting" x="348" y="1139" font-size="56" font-weight="800" letter-spacing="-1" fill="${warna.biru}">${aman(l.nama)}</text>
      ${l.teks.map((t, k) => `<text class="teks-penting" x="184" y="${(l.teks.length === 1 ? 1325 : 1288) + k * 68}" font-size="50" font-weight="600" letter-spacing="-1" fill="#23396F">${aman(t)}</text>`).join('')}
    </g>`;
  }

  // ───────── PANGGUNG ─────────

  const orang1 = pisahJari('orang/ibu-kost-kewalahan');
  const orang2 = pisahJari('orang/ibu-kost-tenang');
  const LEBAR_KARTU = 724;

  panggung.innerHTML = `
    <defs>
      <filter id="bayangan" x="-10%" y="-30%" width="120%" height="180%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="${warna.biru}" flood-opacity=".2"/></filter>
      <linearGradient id="latar-ikon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4F7CD0"/><stop offset="1" stop-color="#1B4092"/></linearGradient>
    </defs>
    <rect id="latar" width="${video.lebar}" height="${video.tinggi}" fill="${warna.latar}"/>
    <circle id="cahaya" cx="540" cy="1040" r="500" fill="${warna.latarTerang}"/>

    <g id="adegan-resolusi">
      <g>${baris('j-resolusi', babak5.teks, { y: 350, jarak: 96, ukuran: 80 })}</g>
      <g id="orang-2"><g transform="translate(40 480)">${orang2.tubuh}</g></g>
      <g transform="translate(302 1030)">${hp('', babak5.jam, 'jam-2')}</g>
      <g transform="translate(40 480)">${orang2.jari}</g>
      <g id="kartu-laporan"><g transform="translate(140 1262)">${isiKartu(babak5.notifikasi, 800)}</g></g>
    </g>

    ${B.biaya ? `<g id="adegan-biaya">
      <g>${baris('j-biaya', babak3.teks, { y: 340, jarak: 100, ukuran: 88 })}</g>
      <g id="denah-biaya"><g transform="translate(122 512)">${denah('b3', false)}</g></g>
      ${kotakRumus(0, 180, 1178, 270)}
      ${kotakRumus(1, 530, 1178, 370, '×', 490)}
      ${kotakRumus(2, 370, 1284, 400, '×', 328)}
      <g id="rumus-3"><rect x="140" y="1396" width="800" height="112" rx="36" fill="${warna.biru}"/>
        <text class="teks-penting" x="540" y="1470" text-anchor="middle" font-size="52" font-weight="800" letter-spacing="-1" fill="#FFFFFF">= ${aman(babak3.rumus[3])}</text></g>
    </g>` : ''}

    <g id="adegan-hp">
      <g>${baris('j-hook', babak1.teks, { y: 350, jarak: 96, ukuran: 80 })}</g>
      <g>${baris('j-masalah', babak2.teksPenutup, { y: 350, jarak: 104, ukuran: 96 })}</g>
      <g id="hp-keluar">
        <g id="orang-1"><rect x="216" y="1915" width="648" height="1200" fill="#1B4092"/><g transform="translate(40 480)">${orang1.tubuh}</g></g>
        <g id="hp-getar"><g id="hp-posisi">${hp('<rect id="gelap" x="16" y="16" width="444" height="948" rx="52" fill="#0A1C4A"/>', babak2.jamAwal, 'jam-1')}</g></g>
        <g id="jari-1"><g transform="translate(40 480)">${orang1.jari}</g></g>
        <path id="garis-getar" d="M276 1080Q256 1112 276 1144M246 1064Q216 1112 246 1160" fill="none" stroke="${warna.biru}" stroke-width="8" stroke-linecap="round"/>
        ${J.kartu.map((k, i) => `<g id="kartu-${i}">${isiKartu(k, LEBAR_KARTU)}</g>`).join('')}
      </g>
    </g>

    <circle id="biru" cx="540" cy="960" r="0" fill="${warna.biru}"/>

    <g id="adegan-solusi">
      <g id="solusi-logo">${logoLengkap(390, 420)}</g>
      <g>${baris('j-solusi', babak4.teks, { y: 1190, jarak: 108, ukuran: 96, isiWarna: '#FFFFFF', font: 'Belleza', tebal: 400, spasi: 0 })}</g>
      ${J.layanan.length ? `<g id="solusi-layanan">
        ${lambang(485, 262, 110)}
        <g transform="translate(180 412) scale(.86)">${denah('b4', true)}</g>
        ${J.layanan.map(kartuLayanan).join('')}
        <g fill="#FFFFFF">${J.layanan.map((_, i) => `<circle class="penanda" data-i="${i}" cx="${430 + i * 44}" cy="1490" r="9"/>`).join('')}</g>
      </g>` : ''}
    </g>

    <g id="adegan-cta">
      <g id="cta-logo">${logoLengkap(290, 310)}</g>
      <g>${baris('j-cta', babak6.teks, { y: 900, jarak: 90, ukuran: 74, isiWarna: '#FFFFFF' })}</g>
      <g id="cta-ajakan"><text class="teks-penting" x="540" y="1150" text-anchor="middle" font-size="50" font-weight="600" fill="#C9D8F5">${aman(babak6.ajakan)}</text></g>
      <g id="cta-kontak"><rect x="140" y="1196" width="800" height="140" rx="70" fill="#FFFFFF"/>
        <text class="teks-penting" x="540" y="1285" text-anchor="middle" font-size="54" font-weight="800" letter-spacing="-1" fill="${warna.biru}">${aman(babak6.kontak)}</text></g>
    </g>`;

  // ───────── GERAKAN ─────────

  const tl = gsap.timeline({ paused: true });
  // Nilai yang berubah seiring waktu. Dipakai oleh perbarui() untuk menghitung posisi.
  const HP_HOOK = { x: 242, y: 560, s: 1.25 };
  const HP_DEKAT = { x: 207, y: 262, s: 1.4 };
  const HP_JAUH = { x: 302, y: 1030, s: 1 };
  const menit = (jam) => { const [a, b] = jam.split('.').map(Number); return a * 60 + b; };
  const st = {
    ...HP_HOOK, jamY: 61, jamS: 120 / 104, tumpukY: 930, rapi: 1, miring: 0,
    menit: menit(babak2.jamAwal), getar: 0, garis: 0, biru: 0,
  };

  const masukBaris = (kelas, t, { lama = 0.4, selang = 0.06, y = 44 } = {}) =>
    tl.fromTo(`.${kelas}`, { y, opacity: 0 }, { y: 0, opacity: 1, duration: lama, ease: 'power3.out', stagger: selang }, t);
  const keluarBaris = (kelas, t, lama) =>
    tl.to(`.${kelas}`, { y: -30, opacity: 0, duration: lama, ease: 'power2.in' }, t);
  // Titik tumpu harus ditetapkan saat skala masih 1. Kalau tidak, GSAP menggeser posisinya.
  const tumpu = (sel, pusat) => gsap.set(sel, { svgOrigin: pusat });
  const muncul = (sel, t, pusat, { skala = 0.8, lama = 0.45 } = {}) => {
    tumpu(sel, pusat);
    tl.fromTo(sel, { scale: skala, opacity: 0 }, { scale: 1, opacity: 1, duration: lama, ease: 'back.out(1.5)' }, t);
  };

  function buatHook() {
    const w = B.hook;
    const t = w.mulai;
    tumpu('#cahaya', '540 1040');
    tl.fromTo('#latar', { attr: { fill: '#CBD5E8' } }, { attr: { fill: warna.latar }, duration: 0.5, ease: 'power2.out' }, t + w.layarMenyala)
      .fromTo('#cahaya', { scale: 0.72, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.9, ease: 'power3.out' }, t + w.layarMenyala)
      .fromTo('#gelap', { opacity: 0.93 }, { opacity: 0, duration: 0.4, ease: 'power2.out' }, t + w.layarMenyala)
      .fromTo('#jam-1', { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' }, t + w.layarMenyala + 0.15);
    masukBaris('j-hook', t + w.teksMasuk, { lama: 0.5, selang: 0.18 });
    keluarBaris('j-hook', t + w.teksKeluar, w.durasi - w.teksKeluar);
  }

  function buatMasalah() {
    const w = B.masalah;
    const t = w.mulai;
    const jauh = t + w.menjauh;
    tl.to(st, { ...HP_DEKAT, tumpukY: 650, rapi: 0, duration: Math.min(0.7, w.menjauh / 3), ease: 'power3.inOut' }, t)
      .to(st, { menit: menit(babak2.jamAkhir), duration: w.notifikasiSelesai - 0.1, ease: 'power1.in' }, t + 0.1)
      .to(st, { getar: 1, duration: 0.5, ease: 'power2.in' }, jauh - 0.6)
      .to(st, { getar: 0.3, duration: 0.6, ease: 'power2.out' }, jauh + 0.2);

    // Tampilan menjauh. Posisi karakter dihitung dari posisi HP di perbaruiHp().
    const geser = { duration: 0.7, ease: 'power3.inOut' };
    tl.to(st, { ...HP_JAUH, jamY: 0, jamS: 1, tumpukY: 1232, miring: -1.5, ...geser }, jauh)
      .fromTo('#orang-1, #jari-1', { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'none' }, jauh + 0.1)
      .to(st, { garis: 1, duration: 0.25 }, jauh + 0.6);
    masukBaris('j-masalah', t + w.teksMasuk, { lama: 0.37 });
    keluarBaris('j-masalah', t + w.teksKeluar, Math.max(0.05, w.durasi - w.teksKeluar));
  }

  function buatBiaya() {
    const w = B.biaya;
    const t = w.mulai;
    masukBaris('j-biaya', t + w.teksMasuk, { lama: 0.5, selang: 0.12 });
    babak3.kamarKosong.forEach((n, i) => {
      const { x, y } = posisiKamar(n);
      const pusat = `${x + 175} ${y + 56}`;
      muncul(`#b3-kosong-${n}`, t + w.kosongMuncul + i * 0.22, pusat);
      // Kamar kosong membesar sebentar saat "3 kamar" disebut.
      tl.to(`#b3-kosong-${n}`, { scale: 1.06, duration: 0.2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, t + w.rumusMasuk[0] + 0.1);
    });
    ['315 1222', '690 1222', '540 1328', '540 1452'].forEach((pusat, i) => muncul(`#rumus-${i}`, t + w.rumusMasuk[i], pusat, { lama: 0.4 }));
  }

  function buatSolusi() {
    const w = B.solusi;
    const t = w.mulai;
    const keluar = Math.min(0.3, w.durasi - w.teksKeluar);
    muncul('#solusi-logo', t + w.logoMasuk, '540 700', { skala: 0.85, lama: 0.6 });
    masukBaris('j-solusi', t + w.teksMasuk);
    keluarBaris('j-solusi', t + w.teksKeluar, keluar);
    tl.to('#solusi-logo', { opacity: 0, scale: 0.9, duration: keluar, ease: 'power2.in' }, t + w.teksKeluar);
    if (!J.layanan.length) return;

    tl.fromTo('#solusi-layanan', { opacity: 0 }, { opacity: 1, duration: 0.25, ease: 'power2.out' }, t + w.layananMulai - 0.1)
      .to('#solusi-layanan', { opacity: 0, duration: 0.15, ease: 'power2.in' }, t + w.durasi - 0.17);
    J.layanan.forEach((l, i) => {
      tl.fromTo(`#layanan-${i}`, { x: 120, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, ease: 'power3.out' }, l.waktu);
      if (i < J.layanan.length - 1) tl.to(`#layanan-${i}`, { x: -120, opacity: 0, duration: 0.2, ease: 'power2.in' }, l.waktu + w.durasiLayanan - 0.2);

      // Layanan ganjil: kamar mulai diproses. Layanan genap: kamar selesai dikelola.
      const n = babak3.kamarKosong[Math.floor(i / 2)];
      const { x, y } = posisiKamar(n);
      const pusat = `${x + 175} ${y + 56}`;
      const ubah = l.waktu + w.kamarBerubah;
      const [dari, ke] = i % 2 === 0 ? ['kosong', 'proses'] : ['proses', 'kelola'];
      muncul(`#b4-${ke}-${n}`, ubah, pusat);
      tl.to(`#b4-${dari}-${n}`, { opacity: 0, duration: 0.2, ease: 'none' }, ubah + 0.1);
    });
  }

  function buatResolusi() {
    const w = B.resolusi;
    const t = w.mulai;
    tumpu('#kartu-laporan', '540 1311');
    tl.fromTo('#kartu-laporan', { y: -120, scale: 0.86 }, { y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.4)' }, t + w.notifikasiMasuk)
      .fromTo('#kartu-laporan', { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'none' }, t + w.notifikasiMasuk);
    masukBaris('j-resolusi', t + w.teksMasuk);
  }

  function buatCta() {
    const w = B.cta;
    const t = w.mulai;
    muncul('#cta-logo', t + w.logoMasuk, '540 520', { skala: 0.85, lama: 0.55 });
    masukBaris('j-cta', t + w.teksMasuk, { lama: 0.5, selang: 0.12 });
    tl.fromTo('#cta-ajakan', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }, t + w.kontakMasuk - 0.15);
    muncul('#cta-kontak', t + w.kontakMasuk, '540 1266');
    // Tombol kontak membesar pelan untuk menarik perhatian.
    tl.to('#cta-kontak', { scale: 1.025, duration: 0.5, yoyo: true, repeat: 3, ease: 'sine.inOut' }, t + w.kontakMasuk + 1.3);
  }

  function buatTransisi() {
    const PENUH = 1120; // cukup untuk menutup sudut layar
    for (const { jenis, waktu: t } of J.transisi) {
      if (jenis === 'tutup') tl.to(st, { biru: PENUH, duration: 0.6, ease: 'power2.inOut' }, t - 0.35);
      if (jenis === 'buka') tl.to(st, { biru: 0, duration: 0.55, ease: 'power2.inOut' }, t - 0.05);
      if (jenis === 'zoom') {
        tumpu('#hp-keluar', '540 830');
        tumpu('#denah-biaya', '540 830');
        tl.to('#hp-keluar', { scale: 0.16, duration: 0.6, ease: 'power3.in' }, t - 0.1)
          .to('#hp-keluar', { opacity: 0, duration: 0.2, ease: 'none' }, t + 0.3)
          .fromTo('#denah-biaya', { scale: 2.6 }, { scale: 1, duration: 0.85, ease: 'power3.out' }, t + 0.1)
          .fromTo('#denah-biaya', { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'none' }, t + 0.1);
      }
    }
  }

  buatHook();
  buatMasalah();
  if (B.biaya) buatBiaya();
  buatSolusi();
  buatResolusi();
  buatCta();
  buatTransisi();

  // ───────── DIHITUNG PER FRAME ─────────

  const kurva = gsap.parseEase('power2.out');
  const pantul = gsap.parseEase('back.out(1.5)');
  const geserKartu = [0, -26, 22, -14, 28, -20];
  const putarKartu = [-1, 1.4, -1.6, 1.1, -1.2, 1.5];
  const elKartu = J.kartu.map((_, i) => $(`#kartu-${i}`));
  const kepala1 = $('#orang-1 #kepala');
  const kepala2 = $('#orang-2 #kepala');
  const akhir = (nama) => B[nama].mulai + B[nama].durasi;

  // Adegan hanya terlihat di rentang waktunya.
  const jendela = [
    ['#adegan-hp', 0, akhir('masalah') + 0.55],
    ['#adegan-biaya', B.biaya?.mulai, B.biaya && akhir('biaya') + 0.3],
    ['#adegan-solusi', B.solusi.mulai - 0.1, akhir('solusi')],
    ['#adegan-resolusi', B.resolusi.mulai - 0.1, akhir('resolusi') + 0.3],
    ['#adegan-cta', B.cta.mulai, Infinity],
  ].filter(([sel]) => $(sel)).map(([sel, dari, sampai]) => [$(sel), dari, sampai]);

  function perbaruiHp(t) {
    const lamaHook = B.hook.durasi;
    const apung = t < lamaHook ? -5 * (1 - Math.cos((2 * Math.PI * t) / lamaHook)) : 0;

    // Setiap notifikasi membuat HP bergetar sebentar.
    let putaran = st.getar * 1.1 * Math.sin(2 * Math.PI * 9 * t);
    for (const k of J.kartu) {
      const d = t - k.waktu - 0.06;
      if (d > 0 && d < 0.6) putaran += 0.9 * Math.sin(2 * Math.PI * 9 * d) * Math.exp(-7 * d);
    }
    putaran = Math.max(-1.6, Math.min(1.6, putaran));
    const nyala = jepit((t - B.hook.layarMenyala) / 0.6);
    const denyut = 1 + 0.025 * Math.sin(Math.PI * nyala);
    $('#hp-getar').setAttribute('transform', `translate(0 ${apung}) rotate(${putaran} 540 1170) translate(540 1170) scale(${denyut}) translate(-540 -1170)`);
    $('#hp-posisi').setAttribute('transform', `rotate(${st.miring} 540 1500) translate(${st.x} ${st.y}) scale(${st.s})`);

    // Karakter mengikuti HP supaya tangannya tetap menempel.
    const skalaOrang = st.s / HP_JAUH.s;
    const ikutHp = `translate(${st.x - skalaOrang * HP_JAUH.x} ${st.y - skalaOrang * HP_JAUH.y}) scale(${skalaOrang})`;
    $('#orang-1').setAttribute('transform', ikutHp);
    $('#jari-1').setAttribute('transform', ikutHp);

    const jam = $('#jam-1');
    const m = Math.round(st.menit / 5) * 5;
    jam.textContent = `${String(Math.floor(m / 60)).padStart(2, '0')}.${String(m % 60).padStart(2, '0')}`;
    jam.setAttribute('y', 155 + st.jamY);
    jam.setAttribute('font-size', 104 * st.jamS);

    elKartu.forEach((el, k) => {
      const umur = t - J.kartu[k].waktu;
      if (umur <= 0) { el.setAttribute('opacity', 0); return; }
      let dorong = 0;
      for (let j = k + 1; j < J.kartu.length; j += 1) dorong += kurva(jepit((t - J.kartu[j].waktu) / 0.28));
      const masuk = pantul(jepit(umur / (k === 0 ? 0.5 : 0.35)));
      const urut = (J.kartu.length - 1 - k) % 6;
      const acak = 1 - st.rapi;
      // Kartu pertama melebar dari ukuran babak 1 ke ukuran babak 2.
      const lebar = k === 0 ? campur(640, LEBAR_KARTU, acak) : LEBAR_KARTU;
      const x = k === 0 ? campur(220, 178 + geserKartu[urut], acak) : 178 + geserKartu[urut];
      const y = st.tumpukY + apung + dorong * 110 - (1 - masuk) * (k === 0 ? 120 : 80);
      if (k === 0) el.querySelector('.alas').setAttribute('width', lebar);
      el.setAttribute('opacity', jepit(umur / 0.15));
      el.setAttribute('transform', `translate(${x + lebar / 2} ${y + 49}) rotate(${putarKartu[urut] * acak}) scale(${0.86 + 0.14 * masuk}) translate(${-lebar / 2} -49)`);
    });
    $('#garis-getar').setAttribute('opacity', st.garis * (0.65 + 0.35 * Math.sin(2 * Math.PI * 4 * t)));
    kepala1.setAttribute('transform', `rotate(${-4 + 1.6 * Math.sin(2 * Math.PI * 0.9 * t)} 500 370)`);
  }

  function perbaruiDenah(t) {
    const kedip = 0.5 + 0.5 * Math.sin(2 * Math.PI * 1.1 * t); // sekitar 1 kedipan per detik
    panggung.querySelectorAll('.b3-kedip, .b4-kedip').forEach((e) => e.setAttribute('opacity', kedip));
    panggung.querySelectorAll('.b3-halo, .b4-halo').forEach((e) => e.setAttribute('opacity', 0.15 + 0.5 * kedip));
    panggung.querySelectorAll('.b4-titik').forEach((e) => e.setAttribute('opacity', 0.35 + 0.65 * Math.max(0, Math.sin(2 * Math.PI * (t * 1.2 - e.dataset.i * 0.16)))));
    const aktif = J.layanan.filter((l) => t >= l.waktu).length - 1;
    panggung.querySelectorAll('.penanda').forEach((e) => e.setAttribute('opacity', Number(e.dataset.i) === Math.max(aktif, 0) ? 1 : 0.35));
  }

  function perbarui(t) {
    for (const [el, dari, sampai] of jendela) el.style.visibility = t >= dari && t < sampai ? 'visible' : 'hidden';
    $('#biru').setAttribute('r', Math.max(0, st.biru));
    perbaruiHp(t);
    perbaruiDenah(t);
    kepala2.setAttribute('transform', `rotate(${2 + 1.2 * Math.sin(2 * Math.PI * 0.35 * t)} 500 370)`);
  }

  globalThis.ANIMASI = {
    versi: J.nama,
    durasi: J.durasi,
    keDetik(t) {
      // GSAP tidak menerapkan posisi awal tepat di detik 0, jadi mulai dari 0,001.
      tl.time(Math.max(t, 0.001));
      perbarui(t);
    },
  };
  ANIMASI.keDetik(0);
})();
