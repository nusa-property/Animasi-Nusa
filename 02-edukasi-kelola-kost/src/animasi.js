// Gambar dan gerakan video. Teks dan waktu diambil dari konten.js, jadwalnya dari jadwal.js.
(() => {
  const K = KONTEN;
  const { video, warna } = K;
  const J = hitungJadwal(new URLSearchParams(location.search).get('versi') || 'master');
  const B = J.babak;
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

  // Memisahkan jari dari tubuh supaya jari bisa digambar di depan HP.
  function pisahJari(nama) {
    const jari = [];
    const tubuh = aset(nama).replace(/<g id="jari-(?:kanan|kiri)"[\s\S]*?<\/g>/g, (g) => { jari.push(g); return ''; });
    return { tubuh, jari: jari.join('') };
  }

  function teks(isi, { x = 540, y, ukuran, tebal = 800, isiWarna = warna.biru, rata = 'middle', spasi = 0, kelas = '', font = 'Montserrat' }) {
    return `<text class="teks-penting ${kelas}" x="${x}" y="${y}" text-anchor="${rata}" font-family="${font}" font-size="${ukuran}" font-weight="${tebal}" letter-spacing="${spasi}" fill="${isiWarna}">${aman(isi)}</text>`;
  }
  const baris = (kelas, isi, { y, jarak, ...lain }) =>
    isi.map((t, i) => teks(t, { y: y + i * jarak, kelas, spasi: -2, ...lain })).join('');

  const kotakIkon = (ikon, x, y, sisi) => `<rect x="${x}" y="${y}" width="${sisi}" height="${sisi}" rx="${sisi * 0.28}" fill="url(#biru-lembut)"/>
    <g transform="translate(${x + sisi * 0.18} ${y + sisi * 0.18}) scale(${(sisi * 0.64) / 24})" color="#FFFFFF">${aset(`ikon/${ikon}`)}</g>`;

  function isiKartu({ ikon, teks: isi }, lebar) {
    return `<rect class="alas" width="${lebar}" height="98" rx="30" fill="${warna.putih}" filter="url(#bayangan)"/>
      ${kotakIkon(ikon, 18, 18, 62)}
      ${teks(isi, { x: 100, y: 61, ukuran: 33, tebal: 600, rata: 'start' })}`;
  }

  // Tanda centang di dalam lingkaran, berpusat di (x, y).
  const centang = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#biru-lembut)"/>
    <path d="M${x - r * 0.42} ${y + r * 0.04}L${x - r * 0.1} ${y + r * 0.36}L${x + r * 0.46} ${y - r * 0.32}" fill="none" stroke="#FFFFFF" stroke-width="${r * 0.22}" stroke-linecap="round" stroke-linejoin="round"/>`;

  // Lambang N dan tulisan, dengan perbandingan mengikuti logo lama.
  function logoLengkap(atas, L) {
    const dasarNusa = atas + L * (1.036 + 0.096 + 0.225);
    return `<g transform="translate(${540 - L / 2} ${atas}) scale(${L / 855})">${aset('logo/logo-nusa-lambang-putih')}</g>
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
  function denah() {
    let s = aset('bangunan/denah-kost-10-kamar');
    for (let n = 1; n <= 10; n += 1) {
      const { x, y } = posisiKamar(n);
      s += `<text x="${n % 2 ? x + 296 : x + 54}" y="${y + 70}" text-anchor="middle" font-size="38" font-weight="700" fill="${warna.biru}">${n}</text>`;
    }
    for (const n of K.biaya.kamarKosong) {
      const { x, y } = posisiKamar(n);
      s += `<g id="kosong-${n}">
        <rect class="halo" x="${x - 5}" y="${y - 5}" width="360" height="122" rx="18" fill="none" stroke="${warna.merahKosong}" stroke-width="10"/>
        <rect x="${x}" y="${y}" width="350" height="112" rx="14" fill="${warna.merahKosong}"/>
        <rect class="kedip" x="${x}" y="${y}" width="350" height="112" rx="14" fill="#EE5561"/>
        ${teks(K.biaya.labelKosong, { x: x + 175, y: y + 72, ukuran: 46, isiWarna: '#FFFFFF', spasi: 1 })}
      </g>`;
    }
    return s;
  }

  function kotakRumus(i, x, y, lebar, tanda, xTanda) {
    return `<g id="rumus-${i}">${tanda ? teks(tanda, { x: xTanda, y: y + 70, ukuran: 84, tebal: 700 }) : ''}
      <rect x="${x}" y="${y}" width="${lebar}" height="88" rx="28" fill="#FFFFFF" filter="url(#bayangan)"/>
      ${teks(K.biaya.rumus[i], { x: x + lebar / 2, y: y + 60, ukuran: 46, tebal: 700 })}</g>`;
  }

  const kepalaTips = (no, judul) => `<circle cx="540" cy="308" r="48" fill="${warna.biru}"/>
    ${teks(String(no), { y: 327, ukuran: 54, isiWarna: '#FFFFFF' })}
    ${judul.map((t, i) => teks(t, { y: 446 + i * 86, ukuran: 72, spasi: -2 })).join('')}`;

  function tipsSatu() {
    const d = K.kebiasaan.satu;
    return `${kepalaTips(1, d.judul)}
      <g transform="translate(228 596) scale(1.3)">${aset('benda/hp-depan')}</g>
      <g id="foto-kamar"><g transform="translate(273 680)">${aset('bangunan/kamar-interior')}</g></g>
      ${d.info.map((t, i) => `<g id="info-${i}">${centang(312, 1040 + i * 76, 26)}${teks(t, { x: 360, y: 1055 + i * 76, ukuran: 44, tebal: 700, rata: 'start', spasi: -1 })}</g>`).join('')}
      <g id="chat-tanya"><path d="M188 1268H700Q732 1268 732 1300V1338Q732 1370 700 1370H156V1300Q156 1268 188 1268Z" fill="#FFFFFF" filter="url(#bayangan)"/>
        ${teks(d.pertanyaan, { x: 192, y: 1332, ukuran: 38, tebal: 600, rata: 'start', spasi: -0.5 })}</g>
      <g id="chat-balas"><path d="M392 1394H892Q924 1394 924 1426V1496H392Q360 1496 360 1464V1426Q360 1394 392 1394Z" fill="url(#biru-lembut)" filter="url(#bayangan)"/>
        ${teks(d.balasan, { x: 396, y: 1458, ukuran: 38, tebal: 700, isiWarna: '#FFFFFF', rata: 'start', spasi: -0.5 })}</g>`;
  }

  function tipsDua() {
    const d = K.kebiasaan.dua;
    return `${kepalaTips(2, d.judul)}
      <g transform="translate(160 640)">${aset('benda/buku-catatan')}
        ${d.daftar.map((t, i) => {
    const y = 232 + i * 206;
    return `<rect x="84" y="${y - 42}" width="84" height="84" rx="24" fill="#FFFFFF" stroke="#9DB5E2" stroke-width="7"/>
          ${teks(t, { x: 206, y: y + 21, ukuran: 60, tebal: 700, rata: 'start', spasi: -1 })}
          <g id="catat-${i}"><rect x="80" y="${y - 46}" width="92" height="92" rx="28" fill="url(#biru-lembut)"/>
            <path d="M106 ${y + 2}L121 ${y + 17}L147 ${y - 15}" fill="none" stroke="#FFFFFF" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  }).join('')}
      </g>`;
  }

  function tipsTiga() {
    const d = K.kebiasaan.tiga;
    const gambar = ['benda/keran', 'benda/lampu', 'benda/router-wifi'];
    return `${kepalaTips(3, d.judul)}
      ${d.daftar.map((t, i) => {
    const y = 606 + i * 294;
    return `<g id="alat-${i}"><rect x="140" y="${y}" width="800" height="268" rx="48" fill="#FFFFFF" filter="url(#bayangan)"/>
          <g transform="translate(184 ${y + 34})">${aset(gambar[i])}</g>
          ${teks(t, { x: 440, y: y + 155, ukuran: 62, tebal: 700, rata: 'start', spasi: -1 })}
          <circle cx="842" cy="${y + 134}" r="50" fill="#EEF3FC" stroke="#C3D2EE" stroke-width="6"/></g>
          <g id="cek-${i}">${centang(842, y + 134, 54)}</g>`;
  }).join('')}`;
  }

  // ───────── PANGGUNG ─────────

  const orang1 = pisahJari('orang/ibu-kost-kewalahan');
  const orang2 = pisahJari('orang/ibu-kost-tenang');
  const LEBAR_KARTU = 724;

  panggung.innerHTML = `
    <defs>
      <filter id="bayangan" x="-10%" y="-30%" width="120%" height="180%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="${warna.biru}" flood-opacity=".18"/></filter>
      <linearGradient id="biru-lembut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4F7CD0"/><stop offset="1" stop-color="#1B4092"/></linearGradient>
    </defs>
    <rect id="latar" width="${video.lebar}" height="${video.tinggi}" fill="${warna.latar}"/>
    <circle id="cahaya" cx="540" cy="1040" r="500" fill="${warna.latarTerang}"/>

    <g id="adegan-biaya"><g id="geser-biaya">
      <g>${baris('j-biaya', K.biaya.teks, { y: 340, jarak: 100, ukuran: 88 })}</g>
      <g>${baris('j-berjalan', K.biaya.teksBerjalan, { y: 340, jarak: 94, ukuran: 74 })}</g>
      <g id="denah"><g transform="translate(122 512)">${denah()}</g></g>
      <g id="rumus">
        ${kotakRumus(0, 180, 1178, 270)}
        ${kotakRumus(1, 530, 1178, 370, '×', 490)}
        ${kotakRumus(2, 370, 1284, 400, '×', 328)}
        <g id="rumus-3"><rect x="140" y="1396" width="800" height="112" rx="36" fill="${warna.biru}"/>
          ${teks(`= ${K.biaya.rumus[3]}`, { y: 1470, ukuran: 52, isiWarna: '#FFFFFF', spasi: -1 })}</g>
      </g>
      ${K.biaya.contohBiaya.map((c, i) => {
    const x = 140 + i * 275;
    return `<g id="contoh-${i}"><rect x="${x}" y="1196" width="250" height="290" rx="40" fill="#FFFFFF" filter="url(#bayangan)"/>
        ${kotakIkon(c.ikon, x + 65, 1232, 120)}${teks(c.teks, { x: x + 125, y: 1430, ukuran: 40, tebal: 700, spasi: -1 })}</g>`;
  }).join('')}
    </g></g>

    <g id="adegan-kebiasaan"><g id="geser-kebiasaan">
      <g id="pembuka">${baris('j-pembuka', K.kebiasaan.pembuka, { y: 760, jarak: 104, ukuran: 84 })}
        ${[0, 1, 2].map((i) => `<g id="angka-${i}"><circle cx="${330 + i * 210}" cy="1070" r="82" fill="url(#biru-lembut)"/>${teks(String(i + 1), { x: 330 + i * 210, y: 1102, ukuran: 90, isiWarna: '#FFFFFF' })}</g>`).join('')}
      </g>
      <g id="tips-0">${tipsSatu()}</g>
      <g id="tips-1">${tipsDua()}</g>
      <g id="tips-2">${tipsTiga()}</g>
    </g></g>

    <g id="adegan-kesimpulan"><g id="geser-kesimpulan">
      <g>${baris('j-kesimpulan', K.kesimpulan.teks, { y: 312, jarak: 74, ukuran: 62 })}</g>
      <g>${baris('j-aksen', [K.kesimpulan.teksAksen], { y: 460, jarak: 0, ukuran: 58, isiWarna: warna.biruAksen })}</g>
      <g id="orang-2"><g transform="translate(40 480)">${orang2.tubuh}</g></g>
      <g transform="translate(302 1030)">${hp('', K.kesimpulan.jam, 'jam-2')}</g>
      <g transform="translate(40 480)">${orang2.jari}</g>
      ${K.kesimpulan.daftar.map((d, i) => `<g id="akhir-${i}"><g transform="translate(160 ${1234 + i * 112})">${isiKartu(d, 760)}${centang(704, 49, 29)}</g></g>`).join('')}
    </g></g>

    <g id="adegan-hp">
      <g>${baris('j-hook', K.hook.teks, { y: 350, jarak: 92, ukuran: 74 })}</g>
      <g id="pertanyaan">${teks(K.hook.pertanyaan, { y: 438, ukuran: 136, spasi: -4 })}</g>
      <g>${baris('j-kenyataan', K.kenyataan.teks, { y: 350, jarak: 96, ukuran: 80 })}</g>
      <g id="hp-keluar">
        <g id="orang-1"><rect x="216" y="1915" width="648" height="1200" fill="#1B4092"/><g transform="translate(40 480)">${orang1.tubuh}</g></g>
        <g id="hp-getar"><g id="hp-posisi">${hp(`${J.koin.map((_, i) => `<g id="koin-${i}">${aset('benda/koin')}</g>`).join('')}
          <rect id="gelap" x="16" y="16" width="444" height="948" rx="52" fill="#0A1C4A"/>`, K.kenyataan.jamAwal, 'jam-1')}</g></g>
        <g id="jari-1"><g transform="translate(40 480)">${orang1.jari}</g></g>
        <path id="garis-getar" d="M276 1080Q256 1112 276 1144M246 1064Q216 1112 246 1160" fill="none" stroke="${warna.biru}" stroke-width="8" stroke-linecap="round"/>
        ${J.kartu.map((k, i) => `<g id="kartu-${i}">${isiKartu(k, LEBAR_KARTU)}</g>`).join('')}
      </g>
    </g>

    <circle id="biru" cx="540" cy="960" r="0" fill="${warna.biru}"/>

    <g id="adegan-nusa">
      <g>${baris('j-penghubung', K.nusa.penghubung, { y: 880, jarak: 124, ukuran: 112, isiWarna: '#FFFFFF', font: 'Belleza', tebal: 400, spasi: 0 })}</g>
      <g id="nusa-logo">${logoLengkap(290, 310)}</g>
      <g>${baris('j-nusa', K.nusa.teks, { y: 900, jarak: 90, ukuran: 74, isiWarna: '#FFFFFF' })}</g>
      <g id="nusa-ajakan">${teks(K.nusa.ajakan, { y: 1150, ukuran: 50, tebal: 600, isiWarna: '#C9D8F5' })}</g>
      <g id="nusa-kontak"><rect x="140" y="1196" width="800" height="140" rx="70" fill="#FFFFFF"/>
        ${teks(K.nusa.kontak, { y: 1285, ukuran: 54, spasi: -1 })}</g>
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
    menit: menit(K.kenyataan.jamAwal), getar: 0, garis: 0, biru: 0,
  };

  const masukBaris = (kelas, t, { lama = 0.4, selang = 0.08, y = 44 } = {}) =>
    tl.fromTo(`.${kelas}`, { y, opacity: 0 }, { y: 0, opacity: 1, duration: lama, ease: 'power3.out', stagger: selang }, t);
  const keluarBaris = (kelas, t, lama = 0.25) =>
    tl.to(`.${kelas}`, { y: -30, opacity: 0, duration: lama, ease: 'power2.in' }, t);
  // Titik tumpu harus ditetapkan saat skala masih 1. Kalau tidak, GSAP menggeser posisinya.
  const tumpu = (sel, pusat) => gsap.set(sel, { svgOrigin: pusat });
  const muncul = (sel, t, pusat, { skala = 0.8, lama = 0.4 } = {}) => {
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
    masukBaris('j-hook', t + w.teksMasuk, { lama: 0.5, selang: 0.15 });
    keluarBaris('j-hook', t + w.teksKeluar, 0.22);
    muncul('#pertanyaan', t + w.pertanyaanMasuk, '540 400', { skala: 0.6, lama: 0.35 });
    tl.to('#pertanyaan', { y: -30, opacity: 0, duration: 0.2, ease: 'power2.in' }, t + w.pertanyaanKeluar);
  }

  function buatKenyataan() {
    const w = B.kenyataan;
    const t = w.mulai;
    const jauh = t + w.menjauh;
    const geser = { duration: 0.7, ease: 'power3.inOut' };
    tl.to(st, { rapi: 0, duration: 0.35, ease: 'power2.inOut' }, J.kartu[1].waktu - 0.35)
      .to(st, { ...HP_DEKAT, tumpukY: 650, duration: 0.7, ease: 'power3.inOut' }, t)
      .to(st, { menit: menit(K.kenyataan.jamAkhir), duration: w.notifikasiSelesai, ease: 'power1.in' }, t)
      .to(st, { getar: 1, duration: 0.5, ease: 'power2.in' }, jauh - 0.6)
      .to(st, { getar: 0.3, duration: 0.6, ease: 'power2.out' }, jauh + 0.2)
      // Tampilan menjauh. Posisi karakter dihitung dari posisi HP di perbaruiHp().
      .to(st, { ...HP_JAUH, jamY: 0, jamS: 1, tumpukY: 1232, miring: -1.5, ...geser }, jauh)
      .fromTo('#orang-1, #jari-1', { opacity: 0 }, { opacity: 1, duration: 0.2, ease: 'none' }, jauh + 0.1)
      .to(st, { garis: 1, duration: 0.25 }, jauh + 0.6);
    masukBaris('j-kenyataan', t + w.teksMasuk);
    keluarBaris('j-kenyataan', t + w.teksKeluar, w.durasi - w.teksKeluar);
  }

  function buatBiaya() {
    const w = B.biaya;
    const t = w.mulai;
    const ganti = t + w.berjalanMasuk;
    masukBaris('j-biaya', t + w.teksMasuk, { lama: 0.5, selang: 0.12 });
    K.biaya.kamarKosong.forEach((n, i) => {
      const { x, y } = posisiKamar(n);
      muncul(`#kosong-${n}`, t + w.kosongMuncul + i * 0.2, `${x + 175} ${y + 56}`);
      // Kamar kosong membesar sebentar saat "tiga kamar" disebut.
      tl.to(`#kosong-${n}`, { scale: 1.06, duration: 0.2, yoyo: true, repeat: 1, ease: 'sine.inOut' }, t + w.rumusMasuk[0] + 0.1);
    });
    ['315 1222', '690 1222', '540 1328', '540 1452'].forEach((pusat, i) => muncul(`#rumus-${i}`, t + w.rumusMasuk[i], pusat));

    // Rumus diganti dengan contoh biaya yang tetap berjalan.
    keluarBaris('j-biaya', ganti - 0.25);
    tl.to('#rumus', { y: 40, opacity: 0, duration: 0.25, ease: 'power2.in' }, ganti - 0.25);
    masukBaris('j-berjalan', ganti);
    K.biaya.contohBiaya.forEach((_, i) => muncul(`#contoh-${i}`, ganti + 0.3 + i * 0.2, `${265 + i * 275} 1341`));
  }

  function buatKebiasaan() {
    const w = B.kebiasaan;
    const t = w.mulai;
    const G = J.gerakTips;
    const tipsPertama = J.tips[0];
    masukBaris('j-pembuka', t + w.pembukaMasuk, { lama: 0.35 });
    [0, 1, 2].forEach((i) => muncul(`#angka-${i}`, t + w.pembukaMasuk + 0.25 + i * 0.1, `${330 + i * 210} 1070`, { skala: 0.4 }));
    tl.to('#pembuka', { x: -120, opacity: 0, duration: 0.2, ease: 'power2.in' }, tipsPertama - 0.2);
    J.tips.forEach((awal, i) => {
      tl.fromTo(`#tips-${i}`, { x: 120, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, ease: 'power3.out' }, awal);
      if (i < 2) tl.to(`#tips-${i}`, { x: -120, opacity: 0, duration: 0.2, ease: 'power2.in' }, J.tips[i + 1] - 0.2);
    });

    // 1. Info kamar muncul, lalu pertanyaan langsung dibalas.
    muncul('#foto-kamar', tipsPertama + 0.5, '538 830', { skala: 0.9 });
    G.info.forEach((waktu, i) => muncul(`#info-${i}`, waktu, `312 ${1040 + i * 76}`));
    muncul('#chat-tanya', G.pertanyaan, '156 1370');
    muncul('#chat-balas', G.balasan, '924 1496');
    // 2. Setiap catatan dicentang saat disebut.
    G.catatan.forEach((waktu, i) => muncul(`#catat-${i}`, waktu, `126 ${232 + i * 206}`, { skala: 0.3 }));
    // 3. Setiap fasilitas dicek.
    [0, 1, 2].forEach((i) => {
      const y = 740 + i * 294;
      muncul(`#alat-${i}`, J.tips[2] + 0.2 + i * 0.15, `540 ${y}`, { skala: 0.92 });
      muncul(`#cek-${i}`, G.cek[i], `842 ${y}`, { skala: 0.3 });
    });
  }

  function buatKesimpulan() {
    const w = B.kesimpulan;
    const t = w.mulai;
    masukBaris('j-kesimpulan', t + w.teksMasuk);
    masukBaris('j-aksen', t + w.aksenMasuk);
    J.daftarAkhir.forEach((waktu, i) => muncul(`#akhir-${i}`, waktu, `540 ${1283 + i * 112}`, { skala: 0.86, lama: 0.35 }));
  }

  function buatNusa() {
    const w = B.nusa;
    const t = w.mulai;
    masukBaris('j-penghubung', t + w.penghubungMasuk, { lama: 0.35 });
    keluarBaris('j-penghubung', t + w.penghubungKeluar, 0.22);
    muncul('#nusa-logo', t + w.logoMasuk, '540 520', { skala: 0.85, lama: 0.5 });
    masukBaris('j-nusa', t + w.teksMasuk, { lama: 0.5, selang: 0.12 });
    tl.fromTo('#nusa-ajakan', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }, t + w.kontakMasuk - 0.15);
    muncul('#nusa-kontak', t + w.kontakMasuk, '540 1266');
    // Tombol kontak membesar pelan untuk menarik perhatian.
    tl.to('#nusa-kontak', { scale: 1.025, duration: 0.5, yoyo: true, repeat: 3, ease: 'sine.inOut' }, t + w.kontakMasuk + 1.3);
  }

  function buatTransisi() {
    for (const { jenis, dari, ke, waktu: t } of J.transisi) {
      if (jenis === 'tutup') tl.to(st, { biru: 1120, duration: 0.6, ease: 'power2.inOut' }, t - 0.35);
      if (jenis === 'geser') {
        tl.fromTo(`#geser-${ke}`, { x: 1120 }, { x: 0, duration: 0.6, ease: 'power3.inOut' }, t - 0.3)
          .to(`#geser-${dari}`, { x: -1120, duration: 0.6, ease: 'power3.inOut' }, t - 0.3);
      }
      if (jenis === 'zoom') {
        tumpu('#hp-keluar', '540 830');
        tumpu('#denah', '540 830');
        tl.to('#hp-keluar', { scale: 0.16, duration: 0.6, ease: 'power3.in' }, t - 0.1)
          .to('#hp-keluar', { opacity: 0, duration: 0.2, ease: 'none' }, t + 0.3)
          .fromTo('#denah', { scale: 2.6 }, { scale: 1, duration: 0.85, ease: 'power3.out' }, t + 0.1)
          .fromTo('#denah', { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'none' }, t + 0.1);
      }
    }
  }

  buatHook();
  buatKenyataan();
  buatBiaya();
  buatKebiasaan();
  buatKesimpulan();
  buatNusa();
  buatTransisi();

  // ───────── DIHITUNG PER FRAME ─────────

  const kurva = gsap.parseEase('power2.out');
  const pantul = gsap.parseEase('back.out(1.5)');
  const jatuh = gsap.parseEase('bounce.out');
  const geserKartu = [0, -26, 22, -14, 28, -20];
  const putarKartu = [-1, 1.4, -1.6, 1.1, -1.2, 1.5];
  const elKartu = J.kartu.map((_, i) => $(`#kartu-${i}`));
  const elKoin = J.koin.map((_, i) => $(`#koin-${i}`));
  const kepala1 = $('#orang-1 #kepala');
  const kepala2 = $('#orang-2 #kepala');
  const akhir = (nama) => B[nama].mulai + B[nama].durasi;

  // Adegan hanya terlihat di rentang waktunya.
  const jendela = [
    ['hp', 0, akhir('kenyataan') + 0.55],
    ['biaya', B.biaya.mulai, akhir('biaya') + 0.35],
    ['kebiasaan', B.kebiasaan.mulai - 0.35, akhir('kebiasaan') + 0.35],
    ['kesimpulan', B.kesimpulan.mulai - 0.35, akhir('kesimpulan') + 0.3],
    ['nusa', B.nusa.mulai, Infinity],
  ].map(([nama, dari, sampai]) => [$(`#adegan-${nama}`), dari, sampai]);

  function perbaruiKoin(t) {
    const hilang = B.hook.mulai + B.hook.pertanyaanMasuk - 0.2;
    J.koin.forEach((k, i) => {
      const umur = t - k.waktu;
      const y = campur(240, k.y, jatuh(jepit(umur / 0.7)));
      const pergi = jepit((t - hilang - i * 0.015) / 0.2);
      const skala = 0.92 * (1 - pergi);
      elKoin[i].setAttribute('opacity', umur > 0 && pergi < 1 ? jepit(umur / 0.1) : 0);
      elKoin[i].setAttribute('transform', `translate(${k.x} ${y}) scale(${Math.max(skala, 0.001)}) translate(-50 -50)`);
    });
  }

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
    const denyut = 1 + 0.025 * Math.sin(Math.PI * jepit((t - B.hook.layarMenyala) / 0.6));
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
      // Kartu pertama melebar saat notifikasi berikutnya akan masuk.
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

  const elKedip = $$('.kedip');
  const elHalo = $$('.halo');
  const alat = { tetes: $('#tips-2 #tetes'), nyala: $('#tips-2 #kaca-nyala'), sinar: $('#tips-2 #sinar'), sinyal: [1, 2, 3].map((i) => $(`#tips-2 #sinyal-${i}`)) };

  function perbaruiLain(t) {
    const kedip = 0.5 + 0.5 * Math.sin(2 * Math.PI * 1.1 * t); // sekitar 1 kedipan per detik
    elKedip.forEach((e) => e.setAttribute('opacity', kedip));
    elHalo.forEach((e) => e.setAttribute('opacity', 0.15 + 0.5 * kedip));

    // Keran berhenti menetes, lampu menyala, dan sinyal WiFi muncul saat dicek.
    const [cekKeran, cekLampu, cekWifi] = J.gerakTips.cek;
    const putaranTetes = (t * 1.5) % 1;
    alat.tetes.setAttribute('transform', `translate(0 ${putaranTetes * 22 - 4})`);
    alat.tetes.setAttribute('opacity', (1 - jepit((t - cekKeran) / 0.2)) * Math.min(1, 4 * (1 - putaranTetes)));
    const terang = jepit((t - cekLampu) / 0.25);
    alat.nyala.setAttribute('opacity', terang);
    alat.sinar.setAttribute('opacity', terang);
    alat.sinyal.forEach((e, i) => e.setAttribute('opacity', 0.15 + 0.85 * jepit((t - cekWifi - i * 0.15) / 0.2)));

    kepala2.setAttribute('transform', `rotate(${2 + 1.2 * Math.sin(2 * Math.PI * 0.35 * t)} 500 370)`);
  }

  globalThis.ANIMASI = {
    versi: J.nama,
    durasi: J.durasi,
    keDetik(t) {
      // GSAP tidak menerapkan posisi awal tepat di detik 0, jadi mulai dari 0,001.
      tl.time(Math.max(t, 0.001));
      for (const [el, dari, sampai] of jendela) el.style.visibility = t >= dari && t < sampai ? 'visible' : 'hidden';
      $('#biru').setAttribute('r', Math.max(0, st.biru));
      perbaruiKoin(t);
      perbaruiHp(t);
      perbaruiLain(t);
    },
  };
  ANIMASI.keDetik(0);
})();
