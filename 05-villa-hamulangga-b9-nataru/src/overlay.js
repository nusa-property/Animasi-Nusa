// Teks dan kartu di atas footage villa: label fasilitas, subtitle VO, kartu nama villa, dan CTA.
// Footage sendiri tidak digambar di sini. Saat render, halaman ini transparan dan
// ditumpuk di atas aset/footage/jalur-footage.mp4 oleh src/render.mjs.
(() => {
  const K = globalThis.KONTEN;
  const panggung = document.getElementById('panggung');
  const batas = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const kemajuan = (t, mulai, lama) => batas((t - mulai) / lama);
  const keluar3 = (x) => 1 - (1 - x) ** 3;
  const pantul = (x) => { const c = 1.5; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };
  const buat = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; };
  const garis = (isi) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${isi}</svg>`;
  const IKON = {
    sofa: garis('<path d="M5 11V8.5A2.5 2.5 0 0 1 7.5 6h9A2.5 2.5 0 0 1 19 8.5V11"/><path d="M3 12.5a1.5 1.5 0 0 1 3 0V14h12v-1.5a1.5 1.5 0 0 1 3 0V17H3Z"/><path d="M5 17v2M19 17v2"/>'),
    dapur: garis('<path d="M4 10h16v6a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z"/><path d="M2 10h2M20 10h2"/><path d="M9.5 7c0-1.2 1.2-1.2 1.2-2.4M13.5 7c0-1.2 1.2-1.2 1.2-2.4"/>'),
    kasur: garis('<path d="M3 19V6"/><path d="M3 14h18v5"/><path d="M21 14v-1.5A2.5 2.5 0 0 0 18.5 10H11v4"/><circle cx="7" cy="11.2" r="1.8"/>'),
    air: garis('<path d="M12 3S5.5 10.5 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10.5 12 3 12 3Z"/>'),
  };
  const PIN = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5C8.1 2.5 5 5.6 5 9.5C5 14.6 12 21.5 12 21.5S19 14.6 19 9.5C19 5.6 15.9 2.5 12 2.5ZM12 12.2A2.7 2.7 0 1 1 12 6.8A2.7 2.7 0 0 1 12 12.2Z"/></svg>';
  const PESAN = '<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 3.5C7 3.5 3 7 3 11.3C3 13.6 4.1 15.6 5.9 17L5.2 20.5L9.1 18.6C10 18.9 11 19 12 19C17 19 21 15.6 21 11.3S17 3.5 12 3.5Z"/></svg>';

  const ov = buat('<div class="ov" id="overlay"></div>');
  panggung.append(ov);

  // Label fasilitas: satu per potongan yang punya label.
  const label = K.potongan.map((p, i) => ({ p, akhir: K.potongan[i + 1]?.mulai ?? K.durasi })).filter(({ p }) => p.label)
    .map(({ p, akhir }) => {
      const el = buat(`<div class="fasilitas"><span class="bulat">${IKON[p.ikon]}</span>${p.label}</div>`);
      ov.append(el);
      return { el, mulai: p.mulai + 0.12, akhir: akhir - 0.1 };
    });

  // Subtitle VO.
  const sub = buat('<div class="subtitle"></div>');
  ov.append(sub);
  const teksSub = K.subtitle.map((s) => ({ ...s, html: s.teks
    // Kata bertanda hubung (orang-orang) tidak boleh terpotong di akhir baris.
    .replace(/[^\s[\]]+-[^\s[\]]+/g, '<span style="white-space:nowrap">$&</span>')
    .replace(/\[(.+?)\]/g, '<span class="sorot">$1</span>') }));

  // Kartu nama villa.
  const N = K.namaVilla;
  const gradasi = buat('<div class="gradasi-bawah"></div>');
  const kartu = buat(`<div class="nama-villa"><div class="label">${N.label}</div><div class="bingkai-judul"><div class="judul">${N.nama}</div></div><div class="lokasi">${PIN}${N.lokasi}</div></div>`);
  ov.append(gradasi, kartu);
  const [kLabel, kBingkai, kLokasi] = kartu.children;
  const kJudul = kBingkai.firstChild;

  // Penutup dan CTA.
  const C = K.cta;
  const gelap = buat('<div class="gelap"></div>');
  const cta = buat(`<div class="cta"><div class="ajakan">${C.ajakan}</div>
    <div class="wa"><span class="bulat">${PESAN}</span><div><div class="kecil">${C.wa.label}</div><div class="nomor">${C.wa.nomor}</div></div></div>
    <div class="merek"><img src="aset/logo/logo-nusa-lambang-putih.svg" alt=""><span>${C.merek.teks}</span></div></div>`);
  ov.append(gelap, cta);
  const [cAjakan, cWa, cMerek] = cta.children;

  const tampil = (el, x) => { el.style.display = x > 0 ? '' : 'none'; return x > 0; };

  function keDetik(t) {
    for (const { el, mulai, akhir } of label) {
      const m = kemajuan(t, mulai, 0.35);
      const h = kemajuan(t, akhir - 0.12, 0.12);
      if (!tampil(el, m * (1 - h))) continue;
      el.style.opacity = keluar3(Math.min(1, m * 2)) * (1 - h);
      el.style.transform = `translateX(${-60 * (1 - keluar3(m))}px) scale(${0.85 + 0.15 * pantul(m)})`;
    }

    const s = teksSub.find((x) => t >= x.mulai && t < x.selesai);
    if (tampil(sub, s ? 1 : 0)) {
      if (sub.dataset.mulai !== String(s.mulai)) { sub.innerHTML = s.html; sub.dataset.mulai = s.mulai; }
      const m = kemajuan(t, s.mulai, 0.2);
      const h = kemajuan(t, s.selesai - 0.1, 0.1);
      sub.style.opacity = m * (1 - h);
      sub.style.transform = `translateY(${18 * (1 - keluar3(m))}px)`;
    }

    // Kartu nama: label meletup, judul naik dari balik garis, lokasi menyusul.
    const kn = kemajuan(t, N.muncul - 0.2, 0.4) * (1 - kemajuan(t, N.hilang, 0.25));
    tampil(gradasi, kn);
    gradasi.style.opacity = kn;
    if (tampil(kartu, kn)) {
      const pergi = kemajuan(t, N.hilang, 0.25);
      kartu.style.opacity = 1 - pergi;
      kartu.style.transform = `translateY(${30 * keluar3(pergi)}px)`;
      const a = kemajuan(t, N.muncul, 0.35);
      kLabel.style.opacity = Math.min(1, a * 2);
      kLabel.style.transform = `scale(${0.6 + 0.4 * pantul(a)})`;
      const b = keluar3(kemajuan(t, N.muncul + 0.12, 0.45));
      kJudul.style.transform = `translateY(${110 * (1 - b)}%)`;
      const c = keluar3(kemajuan(t, N.muncul + 0.38, 0.4));
      kLokasi.style.opacity = c;
      kLokasi.style.transform = `translateX(${-30 * (1 - c)}px)`;
    }

    // CTA: layar meredup, ajakan meletup, tombol WhatsApp naik, lalu logo.
    const g = keluar3(kemajuan(t, C.gelap, 0.5));
    tampil(gelap, g);
    gelap.style.opacity = g;
    if (tampil(cta, kemajuan(t, C.muncul, 0.01))) {
      const a = kemajuan(t, C.muncul, 0.45);
      cAjakan.style.opacity = Math.min(1, a * 2.5);
      cAjakan.style.transform = `scale(${0.8 + 0.2 * pantul(a)})`;
      const w = kemajuan(t, C.wa.muncul, 0.45);
      // Setelah muncul, tombol berdenyut pelan supaya mata tertuju ke nomor.
      const denyut = t > C.wa.muncul + 0.6 ? 1 + 0.025 * Math.sin((t - C.wa.muncul - 0.6) * Math.PI * 2 / 1.0) ** 2 : 1;
      cWa.style.opacity = Math.min(1, w * 2.5);
      cWa.style.transform = `translateY(${80 * (1 - keluar3(w))}px) scale(${(0.9 + 0.1 * pantul(w)) * denyut})`;
      const m = keluar3(kemajuan(t, C.merek.muncul, 0.6));
      cMerek.style.opacity = m;
      cMerek.style.transform = `translateY(${30 * (1 - m)}px)`;
    }
  }

  // Digabung dengan bagian chat: satu fungsi keDetik untuk seluruh video.
  const keDetikChat = globalThis.ANIMASI.keDetik;
  globalThis.ANIMASI = { keDetik: (t) => { keDetikChat(t); keDetik(t); }, durasi: K.durasi };
})();
