// Bagian chat grup (layar kunci, lalu ruang chat). Semua keadaan dihitung dari detik t.
(() => {
  const K = globalThis.KONTEN;
  const E = globalThis.EMOJI;
  const I = globalThis.IKON;
  const panggung = document.getElementById('panggung');

  const batas = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const kemajuan = (t, mulai, lama) => batas((t - mulai) / lama);
  const keluar3 = (x) => 1 - (1 - x) ** 3;
  const masukKeluar = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
  const pantul = (x) => { const c = 1.5; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2; };
  const campur = (a, b, x) => a + (b - a) * x;
  const emo = (nama) => (nama ? `<span class="emo">${E[nama]}</span>` : '');
  // Kata terakhir dan emoji tidak boleh terpisah baris.
  const denganEmoji = (teks, nama) => {
    if (!nama) return teks;
    const i = teks.lastIndexOf(' ');
    return `${teks.slice(0, i + 1)}<span style="white-space:nowrap">${teks.slice(i + 1)}&nbsp;${emo(nama)}</span>`;
  };
  const buat = (html) => { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstChild; };

  // ── Layar kunci ──────────────────────────────────────────────
  const kunci = buat('<div id="kunci" class="lapis"></div>');
  // Lampu bokeh hangat, posisinya tetap supaya setiap render sama.
  const bokeh = [[120, 1330, 70, '255,196,120', .55], [930, 1200, 95, '255,170,90', .45], [760, 1560, 52, '255,226,160', .6], [250, 1690, 85, '255,150,100', .4],
    [990, 1640, 60, '255,205,130', .5], [520, 1440, 44, '255,240,200', .55], [70, 990, 50, '150,190,255', .35], [1015, 800, 46, '150,190,255', .3],
    [430, 1810, 66, '255,205,130', .45], [640, 1290, 34, '255,230,170', .5], [860, 1760, 40, '255,180,120', .45], [180, 1500, 30, '255,235,190', .55]];
  kunci.innerHTML = bokeh.map(([x, y, r, w, o]) => `<div class="bokeh" style="left:${x - r}px;top:${y - r}px;width:${2 * r}px;height:${2 * r}px;background:radial-gradient(circle, rgba(${w},${o}) 0%, rgba(${w},${o * 0.75}) 55%, rgba(${w},0) 72%)"></div>`).join('')
    + `<div id="tanggal">${K.layarKunci.tanggal}</div><div id="jam">${K.layarKunci.jam}</div>`
    + `<div class="tombol-kunci" style="left:86px">${I.senter}</div><div class="tombol-kunci" style="right:86px">${I.kamera}</div><div class="indikator"></div>`;
  panggung.append(kunci);

  const teman = K.pesan.filter((p) => p.dari !== 'Kamu' && p.muncul < K.bukaChat);
  const notif = teman.map((p) => {
    const n = buat(`<div class="notif"><div class="ikon-app">${I.pesan}</div><div class="isi">
      <div class="atas">${K.grup.nama} ${emo(K.grup.emoji)}<span class="kapan">sekarang</span></div>
      <div class="badan">${p.dari}: ${denganEmoji(p.teks, p.emoji)}</div></div></div>`);
    kunci.append(n);
    return { el: n, p };
  });

  // ── Ruang chat ───────────────────────────────────────────────
  const chat = buat('<div id="chat" class="lapis"></div>');
  chat.innerHTML = `
    <div id="status"><span>${K.layarKunci.jam}</span><span class="kanan"><span style="width:40px;height:26px">${I.sinyal}</span><span style="width:40px;height:30px">${I.wifi}</span><span style="width:60px;height:28px">${I.baterai}</span></span></div>
    <div id="kepala"><span class="kembali">${I.kembali}</span><div class="avatar-grup"><span class="emo">${E[K.grup.emoji]}</span></div>
      <div class="judul"><div class="nama">${K.grup.nama} ${emo(K.grup.emoji)}</div><div class="sub">${K.grup.anggota}</div></div>
      <div class="aksi"><span>${I.telepon}</span><span>${I.titik}</span></div></div>
    <div id="bawah"><span class="tambah">${I.tambah}</span><div id="kolom"><span class="isian"></span><span class="kamera">${I.kamera}</span></div><div id="tombol"><span></span></div><div class="indikator gelap"></div></div>`;
  panggung.append(chat);
  const sub = chat.querySelector('#kepala .sub');
  const isian = chat.querySelector('#kolom .isian');
  const kamera = chat.querySelector('#kolom .kamera');
  const tombol = chat.querySelector('#tombol span');

  // Item yang ditumpuk dari bawah: chip tanggal, gelembung, dan tanda "sedang mengetik".
  const item = [];
  const tambahItem = (html, mulai, selesai = Infinity, jenis = 'pesan') => {
    const el = buat(`<div class="item">${html}</div>`);
    chat.insertBefore(el, chat.querySelector('#bawah'));
    item.push({ el, mulai, selesai, jenis, isi: el.firstElementChild });
  };
  const inisial = (nama) => `<div class="avatar" style="background:${K.orang[nama]}">${nama[0]}</div>`;
  tambahItem('<div class="chip">Hari ini</div>', -1);
  for (const p of K.pesan) {
    if (p.dari !== 'Kamu' && p.mulaiKetik !== undefined) {
      tambahItem(`<div class="baris">${inisial(p.dari)}<div class="gelembung"><div class="titik-ketik"><i></i><i></i><i></i></div></div></div>`, p.mulaiKetik, p.muncul, 'ketik');
    }
    const kaki = `<div class="kaki">${p.jam}${p.dari === 'Kamu' ? `<span class="centang">${I.centang}</span>` : ''}</div>`;
    const foto = p.foto ? `<div class="foto"><img src="${p.foto}" alt=""></div>` : '';
    const teks = `<div class="teks">${denganEmoji(p.teks, p.emoji)}${p.teks2 ? `<br>${p.teks2}` : ''}</div>`;
    const nama = p.dari === 'Kamu' ? '' : `<div class="pengirim" style="color:${K.orang[p.dari]}">${p.dari}</div>`;
    tambahItem(p.dari === 'Kamu'
      ? `<div class="baris kamu"><div class="gelembung">${teks}${kaki}</div></div>`
      : `<div class="baris">${inisial(p.dari)}<div class="gelembung">${nama}${foto}${teks}${kaki}</div></div>`, p.muncul);
  }

  const riak = buat('<div class="riak"></div>');
  chat.append(riak);
  const pesanFoto = K.pesan.find((p) => p.foto);
  const fotoPenuh = buat(`<div id="fotoPenuh"><img src="${pesanFoto.foto}" alt=""><img class="lanjut" src="${K.fotoLanjut}" alt=""></div>`);
  const fotoLanjut = fotoPenuh.querySelector('.lanjut');
  panggung.append(fotoPenuh);

  const hook = buat(`<div id="hook">${K.hook.replace(K.kataSorot, `<mark>${K.kataSorot}</mark>`)}</div>`);
  panggung.append(hook);

  const DASAR = 1700; // tepi bawah tumpukan gelembung
  const JARAK = 22;
  const titikKetik = (el, t) => el.querySelectorAll('.titik-ketik i').forEach((d, i) => {
    const f = (t * 2.4 - i * 0.18) % 1;
    d.style.transform = `translateY(${-10 * Math.max(0, Math.sin(f * Math.PI * 2))}px)`;
  });

  function keDetik(t) {
    // Layar kunci dan perpindahan ke chat.
    const buka = masukKeluar(kemajuan(t, K.bukaChat, 0.5));
    const tekan = kemajuan(t, K.bukaChat - 0.3, 0.15) * (1 - kemajuan(t, K.bukaChat - 0.1, 0.15));
    kunci.style.opacity = 1 - buka;
    kunci.style.transform = `scale(${1 + 0.06 * buka})`;
    chat.style.opacity = buka;
    chat.style.transform = `translateY(${70 * (1 - buka)}px) scale(${0.94 + 0.06 * buka})`;
    kunci.style.visibility = buka >= 1 ? 'hidden' : 'visible';
    chat.style.visibility = buka <= 0 ? 'hidden' : 'visible';

    // Notifikasi terbaru di paling atas dan mendorong yang lama ke bawah.
    // Yang diketuk adalah notifikasi terbaru.
    let y = 830;
    [...notif].reverse().forEach(({ el, p }, k) => {
      const m = kemajuan(t, p.muncul, 0.45);
      el.style.display = m <= 0 ? 'none' : 'flex';
      if (m <= 0) return;
      const turun = keluar3(m);
      el.style.top = `${y - 40 * (1 - turun)}px`;
      el.style.opacity = turun;
      el.style.transform = `scale(${(0.92 + 0.08 * pantul(m)) * (1 - 0.03 * (k === 0 ? tekan : 0))})`;
      y += (el.offsetHeight + 18) * turun;
    });

    // Gelembung chat ditumpuk dari bawah.
    let geser = 0;
    for (let i = item.length - 1; i >= 0; i -= 1) {
      const it = item[i];
      const masuk = it.mulai < 0 ? 1 : keluar3(kemajuan(t, it.mulai, 0.3));
      const pergi = it.jenis === 'ketik' ? kemajuan(t, it.selesai, 0.15) : 0;
      const ada = masuk * (1 - pergi);
      it.el.style.display = ada <= 0 ? 'none' : 'block';
      if (ada <= 0) continue;
      const h = it.el.offsetHeight;
      // Gelembung baru naik dari balik kolom ketik, sambil mendorong yang lama ke atas.
      it.el.style.top = `${DASAR - h - geser + (h + JARAK) * (1 - ada)}px`;
      const g = it.el.querySelector('.gelembung') || it.isi;
      g.style.opacity = ada;
      g.style.transform = `scale(${0.82 + 0.18 * (it.jenis === 'ketik' ? ada : pantul(kemajuan(t, it.mulai, 0.3)))})`;
      if (it.jenis === 'ketik') titikKetik(it.el, t);
      geser += (h + JARAK) * ada;
    }

    // Kepala: "sedang mengetik" saat teman mengetik.
    const ngetik = K.pesan.find((p) => p.dari !== 'Kamu' && p.mulaiKetik !== undefined && t >= p.mulaiKetik && t < p.muncul);
    sub.textContent = ngetik ? `${ngetik.dari} sedang mengetik…` : K.grup.anggota;
    sub.classList.toggle('ketik', !!ngetik);

    // Kolom ketik untuk pesan "Kamu".
    const milik = K.pesan.find((p) => p.dari === 'Kamu' && t >= p.mulaiKetik && t < p.muncul);
    if (milik) {
      const lama = Math.max(0.3, milik.muncul - 0.45 - milik.mulaiKetik);
      const n = Math.round(milik.teks.length * kemajuan(t, milik.mulaiKetik + 0.15, lama));
      const kedip = Math.floor(t * 2.2) % 2 === 0 || n < milik.teks.length;
      isian.innerHTML = `${milik.teks.slice(0, n)}<span class="kursor" style="opacity:${kedip ? 1 : 0}"></span>`;
      isian.classList.remove('kosong');
      kamera.style.display = 'none';
      tombol.innerHTML = I.kirim;
      const tekanKirim = kemajuan(t, milik.muncul - 0.22, 0.12) * (1 - kemajuan(t, milik.muncul - 0.1, 0.1));
      tombol.parentElement.style.transform = `scale(${1 - 0.12 * tekanKirim})`;
    } else {
      isian.textContent = 'Ketik pesan';
      isian.classList.add('kosong');
      kamera.style.display = 'block';
      tombol.innerHTML = I.mikrofon;
      tombol.parentElement.style.transform = '';
    }

    // Foto villa diketuk, lalu membesar memenuhi layar.
    const kotak = item.find((it) => it.el.querySelector('.foto'));
    const fotoEl = kotak.el.querySelector('.foto');
    const r = fotoEl.getBoundingClientRect();
    const rp = panggung.getBoundingClientRect();
    const skala = rp.width / 1080;
    const asal = { x: (r.left - rp.left) / skala, y: (r.top - rp.top) / skala, w: r.width / skala, h: r.height / skala };
    const rk = kemajuan(t, K.ketukFoto - 0.4, 0.45);
    riak.style.display = rk > 0 && rk < 1 ? 'block' : 'none';
    riak.style.left = `${asal.x + asal.w * 0.55}px`;
    riak.style.top = `${asal.y + asal.h * 0.5}px`;
    riak.style.transform = `scale(${0.3 + 1.2 * keluar3(rk)})`;
    riak.style.opacity = 0.9 * (1 - rk);
    const besar = masukKeluar(kemajuan(t, K.ketukFoto, 0.7));
    fotoPenuh.style.display = besar > 0 ? 'block' : 'none';
    fotoPenuh.style.left = `${campur(asal.x, 0, besar)}px`;
    fotoPenuh.style.top = `${campur(asal.y, 0, besar)}px`;
    fotoPenuh.style.width = `${campur(asal.w, 1080, besar)}px`;
    fotoPenuh.style.height = `${campur(asal.h, 1920, besar)}px`;
    fotoPenuh.style.borderRadius = `${26 * (1 - besar)}px`;

    // Teks hook: muncul di awal di layar kunci, lalu hilang saat chat terbuka.
    const muncul = kemajuan(t, 0.15, 0.5);
    const hilang = kemajuan(t, K.bukaChat - 0.1, 0.35);
    hook.style.display = muncul <= 0 || hilang >= 1 ? 'none' : 'block';
    hook.style.top = '470px';
    hook.style.opacity = keluar3(muncul) * (1 - hilang);
    hook.style.transform = `translateY(${-40 * keluar3(hilang)}px) scale(${0.7 + 0.3 * pantul(muncul)})`;

    // Foto sudah penuh layar: chat disembunyikan dan foto memudar ke footage di bawahnya.
    const footage = t >= K.mulaiFootage;
    panggung.style.background = footage ? 'transparent' : '#000';
    if (footage) { kunci.style.visibility = 'hidden'; chat.style.visibility = 'hidden'; }
    // Sambil membesar, foto berubah menjadi frame pertama footage.
    fotoLanjut.style.opacity = masukKeluar(kemajuan(t, K.ketukFoto + 0.2, 0.45));
    fotoPenuh.style.opacity = 1 - kemajuan(t, K.mulaiFootage + 0.1, 0.2);
  }

  globalThis.ANIMASI = { keDetik, durasi: K.akhirChat };
})();
