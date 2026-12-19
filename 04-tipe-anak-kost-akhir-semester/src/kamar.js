// Bagian tampilan yang sama untuk semua kamar: kartu karakter, teks bawah, dan alat bantu gerak.
// Isi setiap kamar ada di src/ruang/kamar-01.js sampai kamar-06.js dan mendaftar ke KAMAR.ruang.
globalThis.KAMAR = (() => {
  const { warna } = KONTEN;
  const aman = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const MERAH = '#E2574C';

  // ───────── ALAT BANTU GERAK ─────────
  const jepit = (x) => Math.min(1, Math.max(0, x));
  const campur = (a, b, p) => a + (b - a) * p;
  const mulus = (x) => { const t = jepit(x); return t * t * (3 - 2 * t); };
  const keluar3 = (x) => 1 - Math.pow(1 - jepit(x), 3);
  const masuk3 = (x) => Math.pow(jepit(x), 3);
  const pegas = (x) => { const t = jepit(x); return 1 - Math.exp(-6 * t) * Math.cos(t * 9.5); };
  const fase = (t, a, d) => jepit((t - a) / d);
  // Muncul dengan sedikit memantul (0 sampai 1, sempat melewati 1).
  const pantul = (x) => { const t = jepit(x); return t >= 1 ? 1 : 1 - Math.exp(-7 * t) * Math.cos(t * 11); };
  // Siku dari bahu dan tangan (dua ruas sama panjang). tekuk 1 atau -1 menentukan arah siku.
  function siku(bahu, tangan, panjang = 150, tekuk = 1) {
    const dx = tangan[0] - bahu[0]; const dy = tangan[1] - bahu[1];
    const L = Math.hypot(dx, dy) || 1e-6;
    const [ux, uy] = [dx / L, dy / L];
    const d = Math.min(L, panjang * 2 - 0.5);
    const tinggi = Math.sqrt(Math.max(0, panjang * panjang - (d / 2) * (d / 2)));
    return [bahu[0] + ux * d / 2 - uy * tinggi * tekuk, bahu[1] + uy * d / 2 + ux * tinggi * tekuk];
  }
  // Tangan tidak boleh lebih jauh dari jangkauan lengan.
  function jangkau(bahu, tangan, panjang = 150) {
    const dx = tangan[0] - bahu[0]; const dy = tangan[1] - bahu[1];
    const d = Math.hypot(dx, dy); const maks = panjang * 2 - 2;
    return d <= maks ? tangan : [bahu[0] + (dx / d) * maks, bahu[1] + (dy / d) * maks];
  }
  // Menggambar ulang lengan setiap frame. wadah: elemen <g>, opsi: { siku?, tangan, pegang, tekuk }.
  function gambarLengan(wadah, kode, sisi, opsi) {
    const d = KARAKTER.DATA[kode];
    const bahu = [sisi * 108, 52];
    const tangan = jangkau(bahu, opsi.tangan);
    const s = opsi.siku || siku(bahu, tangan, 150, opsi.tekuk ?? sisi);
    wadah.innerHTML = KARAKTER.lengan(d, sisi, { siku: s, tangan, pegang: opsi.pegang || '', pendek: d.atasan === 'kaos' });
  }
  const bantu = { jepit, campur, mulus, keluar3, masuk3, pegas, fase, pantul, siku, jangkau, gambarLengan, aman };

  // ───────── KARTU KARAKTER ─────────
  // Kartu putih di atas: nomor kamar, nama tipe, subjudul, dan status bar.
  // Lebar nama dan tata letak bar dihitung dari ukuran teks sebenarnya (lihat aturKartu).
  const KARTU = { x: 70, y: 236, lebar: 940, tepi: 44 };
  function kartu(k, i) {
    const { lebar, tepi } = KARTU;
    let y = 198;
    const isi = [];
    isi.push(`<rect x="${tepi}" y="44" width="236" height="62" rx="31" fill="${k.aksen}"/>
      <text x="${tepi + 118}" y="87" text-anchor="middle" font-size="31" font-weight="800" letter-spacing="3" fill="${warna.biru}">KAMAR ${aman(k.nomor)}</text>`);
    isi.push(`<text class="nama-kartu" x="${tepi}" y="${y}" font-size="78" font-weight="800" letter-spacing="-2" fill="${warna.biru}">${aman(k.nama)}</text>`);
    if (k.subjudul) {
      y += 56;
      isi.push(`<text x="${tepi + 2}" y="${y}" font-size="37" font-weight="600" fill="#5B6890">${aman(k.subjudul)}</text>`);
    }
    y += 34;
    k.status.forEach((s, j) => {
      const yy = y + 30 + j * 66;
      const rendah = s.nilai < 25;
      const warnaNilai = rendah ? MERAH : warna.biru;
      isi.push(`<g class="status" data-nilai="${s.nilai}" data-y="${yy}">
        <text class="label-status" x="${tepi}" y="${yy + 12}" font-size="34" font-weight="700" fill="${warna.biru}">${aman(s.nama)}</text>
        <rect class="jalur-bar" x="300" y="${yy - 16}" width="470" height="30" rx="15" fill="#E7EBF3"/>
        <rect class="isi-bar" x="300" y="${yy - 16}" width="0" height="30" rx="15" fill="${rendah ? MERAH : k.aksen}"/>
        <text class="nilai-bar" x="${lebar - tepi}" y="${yy + 12}" text-anchor="end" font-size="36" font-weight="800" fill="${warnaNilai}">${aman(s.label)}</text>
        ${s.labelAkhir ? `<text class="nilai-akhir" x="${lebar - tepi}" y="${yy + 12}" text-anchor="end" font-size="36" font-weight="800" fill="${MERAH}" opacity="0">${aman(s.labelAkhir)}</text>` : ''}
      </g>`);
    });
    const tinggi = y + 30 + (k.status.length - 1) * 66 + 52;
    return `<g id="kartu-${i}" class="kartu" opacity="0">
      <g class="kartu-gerak">
        <rect x="${KARTU.x + 6}" y="${KARTU.y + 12}" width="${lebar}" height="${tinggi}" rx="40" fill="#000B2A" opacity="0.28"/>
        <rect x="${KARTU.x}" y="${KARTU.y}" width="${lebar}" height="${tinggi}" rx="40" fill="#FFFFFF"/>
        <g class="isi-kartu" transform="translate(${KARTU.x} ${KARTU.y})">${isi.join('')}</g>
      </g>
    </g>`;
  }

  // Dihitung setiap frame karena ukuran teks baru tepat setelah font Montserrat dipakai.
  // Nama yang terlalu panjang diperkecil. Bar dimulai setelah label terpanjang dan berakhir
  // sebelum angka terpanjang, jadi semua bar dalam satu kartu sama panjang dan rata.
  function aturKartu(g) {
    if (!document.fonts.check('800 78px Montserrat')) return;
    const { lebar, tepi } = KARTU;
    const ruangTeks = lebar - tepi * 2;
    const nama = g.querySelector('.nama-kartu');
    nama.setAttribute('font-size', 78);
    const panjang = nama.getComputedTextLength();
    if (panjang > ruangTeks) nama.setAttribute('font-size', (78 * ruangTeks / panjang).toFixed(2));
    const st = [...g.querySelectorAll('.status')];
    if (!st.length) return;
    const lebarLabel = Math.max(...st.map((s) => s.querySelector('.label-status').getComputedTextLength()));
    const lebarNilai = Math.max(...st.flatMap((s) => [...s.querySelectorAll('.nilai-bar, .nilai-akhir')].map((e) => e.getComputedTextLength())));
    const x0 = tepi + lebarLabel + 32;
    const x1 = lebar - tepi - lebarNilai - 28;
    st.forEach((s) => {
      // Kalau angka terpanjang membuat semua bar terlalu pendek, setiap bar memakai ruang di barisnya sendiri.
      const nilaiIni = Math.max(...[...s.querySelectorAll('.nilai-bar, .nilai-akhir')].map((e) => e.getComputedTextLength()));
      const ujung = x1 - x0 < 320 ? lebar - tepi - nilaiIni - 28 : x1;
      s.querySelector('.jalur-bar').setAttribute('x', x0);
      s.querySelector('.jalur-bar').setAttribute('width', ujung - x0);
      s.querySelector('.isi-bar').setAttribute('x', x0);
      s.dataset.x0 = x0; s.dataset.lebarBar = ujung - x0;
    });
  }

  // ───────── TEKS BAWAH ─────────
  // Panel putih di bawah dengan blok stabilo di belakang frasa yang disorot.
  const TEKS = { y: 1334, ruang: 860 };
  function teksBawah(id, ciri, aksen) {
    const ukuran = ciri.ukuran || 54;
    const jarak = ukuran * 1.24;
    const y = TEKS.y;
    const tinggi = 64 + ciri.baris.length * jarak;
    const t = ciri.baris.map((b, j) => `<text x="540" y="${(y + 44 + ukuran * 0.82 + j * jarak).toFixed(1)}" text-anchor="middle" font-size="${ukuran}" data-ukuran="${ukuran}" font-weight="700" letter-spacing="-1" fill="${warna.biru}">${aman(b)}</text>`).join('');
    return `<g id="${id}" class="teks-bawah" opacity="0" data-sorot="${aman(ciri.sorot || '')}">
      <g class="teks-gerak">
        <rect x="70" y="${y}" width="940" height="${tinggi.toFixed(1)}" rx="40" fill="#FFFFFF"/>
        <rect class="stabilo" x="0" y="0" width="0" height="0" rx="10" fill="${aksen}"/>
        ${t}
      </g>
    </g>`;
  }

  // Baris yang terlalu panjang membuat semua baris di panel itu diperkecil bersama.
  function pasTeks(g) {
    if (!document.fonts.check('700 54px Montserrat')) return false;
    const baris = [...g.querySelectorAll('text')];
    baris.forEach((e) => e.setAttribute('font-size', e.dataset.ukuran));
    const maks = Math.max(...baris.map((e) => e.getComputedTextLength()));
    if (maks > TEKS.ruang) baris.forEach((e) => e.setAttribute('font-size', (Number(e.dataset.ukuran) * TEKS.ruang / maks).toFixed(2)));
    return true;
  }

  // Menghitung letak blok stabilo dari posisi huruf.
  function siapkanStabilo(g) {
    const sorot = g.dataset.sorot;
    const st = g.querySelector('.stabilo');
    if (!sorot || !pasTeks(g)) return;
    for (const el of g.querySelectorAll('text')) {
      const isi = el.textContent;
      const awal = isi.indexOf(sorot);
      if (awal < 0) continue;
      const ukuran = Number(el.getAttribute('font-size'));
      const x0 = el.getStartPositionOfChar(awal).x;
      const x1 = el.getEndPositionOfChar(awal + sorot.length - 1).x;
      const garisDasar = Number(el.getAttribute('y'));
      // Blok penuh berwarna solid di belakang frasa (gaya D yang dipilih pengguna).
      // Sisi kanan lebih sempit supaya tidak menutupi tanda baca setelah frasa.
      const [kiri, kanan] = [10, 6];
      st.setAttribute('x', x0 - kiri); st.setAttribute('y', garisDasar - ukuran * 0.78);
      st.setAttribute('width', x1 - x0 + kiri + kanan); st.setAttribute('height', ukuran * 0.98);
      st.dataset.lebar = x1 - x0 + kiri + kanan;
    }
  }

  return { kartu, aturKartu, teksBawah, pasTeks, siapkanStabilo, ruang: [], MERAH, bantu };
})();
