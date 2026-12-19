// KAMAR 04: SI NGITUNG HARI PULANG
// Dari dekat: kalender dinding dicoret spidol hari demi hari menuju tanggal pulang (dilingkari, ada ikon rumah).
// Lalu kamera mundur: kalender di dinding, koper di pojok sudah setengah terisi, penghuninya bersorak.
KAMAR.ruang[3] = (() => {
  const { warna } = KONTEN;
  const { jepit, campur, mulus, keluar3, masuk3, fase, pantul, gambarLengan } = KAMAR.bantu;
  const d = KARAKTER.DATA.k4;
  const CORET = [0.5, 1.12, 1.74, 2.36, 2.98, 3.6]; // sama dengan waktu efek suara spidol
  const MULAI_KOLOM = 2; // tanggal 1 jatuh di kolom ketiga
  const SUDAH = 8; // tanggal 1-8 sudah dicoret sebelumnya
  const PULANG = 27;
  const KAL = { x: 110, y: 650, w: 860, h: 670, kepala: 104 };
  const kolom = KAL.w / 7; const baris = (KAL.h - KAL.kepala) / 5;
  const sel = (tgl) => {
    const i = tgl - 1 + MULAI_KOLOM;
    return { x: KAL.x + (i % 7) * kolom, y: KAL.y + KAL.kepala + Math.floor(i / 7) * baris };
  };
  // Titik-titik coretan X di satu sel (dua garis).
  const garisX = (tgl) => {
    const s = sel(tgl); const m = 22;
    return [[s.x + m, s.y + m, s.x + kolom - m, s.y + baris - m], [s.x + kolom - m, s.y + m, s.x + m, s.y + baris - m]];
  };
  const ZOOM = { x: 800, y: 800, s: 0.4 }; // letak kalender di dinding saat kamera mundur
  const pusat = [KAL.x + KAL.w / 2, KAL.y + KAL.h / 2];
  const ORANG = { x: 330, y: 1000, s: 1.05 };

  const spidol = `<g transform="rotate(-35)"><rect x="-13" y="-96" width="26" height="110" rx="9" fill="#1F4F9A"/>
    <rect x="-13" y="-30" width="26" height="40" rx="6" fill="#FFFFFF" opacity="0.9"/><path d="M-8 14H8L4 30H-4Z" fill="#1D1F33"/></g>`;

  return {
    gambar(k) {
      const angka = Array.from({ length: 31 }, (_, j) => {
        const s = sel(j + 1);
        return `<text x="${s.x + 16}" y="${s.y + 42}" font-size="32" font-weight="700" fill="${j + 1 === PULANG ? '#E2574C' : warna.biru}">${j + 1}</text>`;
      }).join('');
      const garisSel = [1, 2, 3, 4, 5, 6].map((c) => `<path d="M${KAL.x + c * kolom} ${KAL.y + KAL.kepala}V${KAL.y + KAL.h}" stroke="#E7EBF3" stroke-width="3"/>`).join('')
        + [1, 2, 3, 4].map((r) => `<path d="M${KAL.x} ${KAL.y + KAL.kepala + r * baris}H${KAL.x + KAL.w}" stroke="#E7EBF3" stroke-width="3"/>`).join('');
      const coretLama = Array.from({ length: SUDAH }, (_, j) => garisX(j + 1).map(([a, b, c, e]) => `<path d="M${a} ${b}L${c} ${e}" stroke="#E2574C" stroke-width="9" stroke-linecap="round" opacity="0.75"/>`).join('')).join('');
      const coretBaru = CORET.map((_, j) => garisX(SUDAH + 1 + j).map(([a, b, c, e], g) => {
        const panjang = Math.hypot(c - a, e - b);
        return `<path class="k4-coret" data-urut="${j * 2 + g}" data-panjang="${panjang}" d="M${a} ${b}L${c} ${e}" stroke="#E2574C" stroke-width="11" stroke-linecap="round" stroke-dasharray="${panjang}" stroke-dashoffset="${panjang}"/>`;
      }).join('')).join('');
      const p = sel(PULANG);
      const orang = KARAKTER.berdiri('k4', { ekspresi: { mata: 'senang', mulut: 'lebar' }, tanpaLengan: true });
      return `
        <!-- tampak lebar (terlihat setelah kamera mundur) -->
        <rect width="1080" height="1920" fill="#DCE8F5"/>
        <g class="k4-lebar" opacity="0">
          <rect y="1240" width="1080" height="680" fill="#9FB4CF"/>
          <path d="M0 1240H1080" stroke="#8AA0BD" stroke-width="8"/>
          <!-- koper setengah terisi -->
          <g transform="translate(860 1262)">
            <path d="M-170 -150L-192 -300H192L170 -150Z" fill="#22498A"/>
            <path d="M-150 -300L-160 -170H160L150 -300Z" fill="#3A6FC0" opacity="0.5"/>
            <rect x="-170" y="-150" width="340" height="150" rx="20" fill="#2C5DA8"/>
            <path d="M-156 -150Q-110 -206 -40 -178Q14 -220 80 -184Q130 -210 156 -150Z" fill="#F2A3B3"/>
            <path d="M-100 -166Q-40 -236 40 -172" fill="none" stroke="#F7D774" stroke-width="28" stroke-linecap="round"/>
            <path d="M70 -180Q110 -226 150 -196" fill="none" stroke="#7BC08F" stroke-width="22" stroke-linecap="round"/>
            <rect x="-170" y="-82" width="340" height="12" fill="#22498A"/>
            <rect x="-34" y="-150" width="68" height="16" rx="6" fill="#B9C0CC"/>
          </g>
        </g>
        <!-- kalender -->
        <g class="k4-kalender">
          <rect x="${KAL.x + 10}" y="${KAL.y + 16}" width="${KAL.w}" height="${KAL.h}" rx="18" fill="#000B2A" opacity="0.12"/>
          <rect x="${KAL.x}" y="${KAL.y}" width="${KAL.w}" height="${KAL.h}" rx="18" fill="#FFFFFF"/>
          <rect x="${KAL.x}" y="${KAL.y}" width="${KAL.w}" height="${KAL.kepala}" rx="18" fill="${k.aksen}"/>
          <rect x="${KAL.x}" y="${KAL.y + 60}" width="${KAL.w}" height="${KAL.kepala - 60}" fill="${k.aksen}"/>
          ${Array.from({ length: 7 }, (_, c) => `<circle cx="${KAL.x + c * kolom + kolom / 2}" cy="${KAL.y + 66}" r="9" fill="#FFFFFF" opacity="${c > 4 ? 0.55 : 0.9}"/>`).join('')}
          ${[0.2, 0.5, 0.8].map((f) => `<rect x="${KAL.x + KAL.w * f - 10}" y="${KAL.y - 22}" width="20" height="48" rx="10" fill="#B9C0CC"/>`).join('')}
          ${garisSel}${angka}${coretLama}
          <circle cx="${p.x + kolom / 2}" cy="${p.y + baris / 2 + 4}" r="${baris / 2 - 4}" fill="none" stroke="#E2574C" stroke-width="8"/>
          <g transform="translate(${p.x + kolom / 2 + 18} ${p.y + baris / 2 + 18})" fill="${k.aksen}">
            <path d="M-22 -4L0 -22L22 -4V18H-22Z"/><rect x="-6" y="4" width="12" height="14" fill="#FFFFFF"/>
          </g>
          ${coretBaru}
        </g>
        <!-- penghuni (tampak lebar) -->
        <g class="k4-orang-luar" opacity="0">
          <g id="k4-orang" transform="translate(${ORANG.x} ${ORANG.y}) scale(${ORANG.s})">
            ${orang}<g class="k4-lengan-kiri"></g><g class="k4-lengan-kanan"></g>
          </g>
        </g>
        <!-- tangan dengan spidol (tampak dekat) -->
        <g class="k4-tangan-dekat">
          <path class="k4-lengan-bawah" d="" fill="none" stroke="${d.kulitGelap}" stroke-width="96" stroke-linecap="round"/>
          <path class="k4-lengan-bawah2" d="" fill="none" stroke="${d.kulit}" stroke-width="86" stroke-linecap="round"/>
          <g class="k4-genggam">
            <g transform="translate(-6 -14) scale(1.5)">${spidol}</g>
            <ellipse cx="22" cy="18" rx="52" ry="44" fill="${d.kulit}"/>
            <path d="M-6 0Q14 -10 34 0M-4 22Q16 12 36 22" fill="none" stroke="${d.kulitGelap}" stroke-width="5" stroke-linecap="round"/>
          </g>
        </g>`;
    },

    siapkan(g) {
      const q = (s) => g.querySelector(s);
      return {
        kalender: q('.k4-kalender'), lebar: q('.k4-lebar'), orangLuar: q('.k4-orang-luar'),
        coret: [...g.querySelectorAll('.k4-coret')].sort((a, b) => a.dataset.urut - b.dataset.urut),
        tangan: q('.k4-tangan-dekat'), genggam: q('.k4-genggam'),
        lb1: q('.k4-lengan-bawah'), lb2: q('.k4-lengan-bawah2'),
        orang: q('#k4-orang'), kepala: q('#k4-orang .kepala'),
        lenganKiri: q('.k4-lengan-kiri'), lenganKanan: q('.k4-lengan-kanan'),
      };
    },

    perbarui(r, u, p, w) {
      // Setiap coretan: garis pertama 0,14 detik, jeda singkat, garis kedua 0,14 detik.
      let ujung = null;
      r.coret.forEach((e, i) => {
        const j = Math.floor(i / 2); const g = i % 2;
        const mulai = CORET[j] + g * 0.2;
        const q = jepit((u - mulai) / 0.14);
        const panjang = Number(e.dataset.panjang);
        e.setAttribute('stroke-dashoffset', panjang * (1 - q));
        if (u >= mulai - 0.2 && u < mulai + 0.2) {
          const t = e.getPointAtLength(Math.max(0.01, panjang * q));
          ujung = [t.x, t.y];
        }
      });
      // Tangan mengikuti ujung coretan; di antara coretan tangan pindah ke sel berikutnya.
      const sekarang = CORET.findIndex((c) => u < c + 0.5);
      if (!ujung) {
        const tgl = SUDAH + 1 + Math.max(0, sekarang < 0 ? CORET.length - 1 : sekarang);
        const s = sel(tgl);
        ujung = [s.x + 30, s.y + 26];
      }
      // Hapus kedutan: haluskan posisi tangan dengan sedikit mengangkatnya saat berpindah.
      const angkat = (u % 0.62) > 0.4 ? 14 : 0;
      const zoom = mulus(fase(u, w.sorot[0] - 1.0, 0.55));
      const keluar = masuk3(fase(u, w.sorot[0] - 1.05, 0.3));
      const [hx, hy] = [ujung[0] + 30, ujung[1] + 34 - angkat];
      const masuk = keluar3(fase(u, 0.05, 0.4));
      const tx = campur(1300, hx, masuk) + keluar * 500; const ty = campur(1700, hy, masuk) + keluar * 500;
      r.genggam.setAttribute('transform', `translate(${tx} ${ty})`);
      const siku = `M${tx + 470} ${ty + 640}L${tx + 40} ${ty + 30}`;
      r.lb1.setAttribute('d', siku); r.lb2.setAttribute('d', siku);
      r.tangan.setAttribute('opacity', keluar >= 1 ? 0 : 1);

      // Kamera mundur: kalender mengecil ke dinding, ruangan dan penghuni terlihat.
      const s = campur(1, ZOOM.s, zoom);
      const cx = campur(pusat[0], ZOOM.x, zoom); const cy = campur(pusat[1], ZOOM.y, zoom);
      r.kalender.setAttribute('transform', `translate(${cx} ${cy}) scale(${s}) translate(${-pusat[0]} ${-pusat[1]})`);
      r.lebar.setAttribute('opacity', zoom);
      const datang = keluar3(fase(u, w.sorot[0] - 0.65, 0.45));
      r.orangLuar.setAttribute('opacity', jepit(datang * 2));
      const sorak = pantul(fase(u, w.sorot[0] - 0.1, 0.5));
      const loncat = Math.max(0, Math.sin((u - w.sorot[0]) * 8)) * 12 * sorak;
      r.orang.setAttribute('transform', `translate(${ORANG.x - 260 * (1 - datang)} ${ORANG.y - loncat}) scale(${ORANG.s})`);
      r.kepala.setAttribute('transform', `rotate(${Math.sin(u * 2.4) * 3 + 4} 0 -40)`);
      // Tangan kanan mengacungkan spidol, tangan kiri ikut bersorak.
      gambarLengan(r.lenganKanan, 'k4', 1, {
        tangan: [campur(170, 200, sorak), campur(160, -150, sorak)], siku: [campur(190, 240, sorak), campur(200, 30, sorak)],
        pegang: `<g transform="translate(${campur(170, 200, sorak)} ${campur(160, -150, sorak) - 20})">${spidol}</g>`,
      });
      gambarLengan(r.lenganKiri, 'k4', -1, { tangan: [campur(-160, -200, sorak), campur(300, -140, sorak)], siku: [campur(-180, -230, sorak), campur(180, 40, sorak)] });
    },
  };
})();
