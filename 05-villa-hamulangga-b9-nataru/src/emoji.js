// Emoji dan ikon kecil buatan sendiri, supaya tidak memakai emoji Apple atau ikon aplikasi lain.
// Semua viewBox 0 0 64 64, kecuali yang disebut lain.
globalThis.EMOJI = {
  mata: `<svg viewBox="0 0 64 64"><g stroke="#2B2B2B" stroke-width="3"><ellipse cx="20" cy="32" rx="12.5" ry="18" fill="#fff"/><ellipse cx="44" cy="32" rx="12.5" ry="18" fill="#fff"/></g><ellipse cx="25.5" cy="35" rx="6" ry="8.5" fill="#2B2B2B"/><ellipse cx="49.5" cy="35" rx="6" ry="8.5" fill="#2B2B2B"/><circle cx="27.5" cy="31.5" r="2" fill="#fff"/><circle cx="51.5" cy="31.5" r="2" fill="#fff"/></svg>`,
  api: `<svg viewBox="0 0 64 64"><path d="M32 4C36 16 50 22 50 38C50 50 42 60 32 60C22 60 14 50 14 38C14 28 20 22 24 15C25 23 28 27 31 28C30 20 30 12 32 4Z" fill="#F76707"/><path d="M32 30C35 37 42 40 42 48C42 55 37 59 32 59C27 59 22 55 22 48C22 43 25 40 28 37C29 41 31 42 32 42C31 38 31 34 32 30Z" fill="#FFD43B"/></svg>`,
  rumah: `<svg viewBox="0 0 64 64"><ellipse cx="32" cy="56" rx="27" ry="5" fill="#69DB7C"/><rect x="15" y="29" width="34" height="27" fill="#FFF3DC"/><path d="M9 32L32 11L55 32" fill="#E03131" stroke="#C92A2A" stroke-width="3" stroke-linejoin="round"/><rect x="27" y="39" width="10" height="17" rx="1.5" fill="#9C5B2E"/><rect x="40" y="36" width="7" height="7" fill="#74C0FC"/><circle cx="12" cy="51" r="7" fill="#40C057"/><circle cx="19" cy="54" r="5" fill="#37B24D"/></svg>`,
  pohon: `<svg viewBox="0 0 64 64"><rect x="28" y="50" width="8" height="10" rx="1" fill="#9C5B2E"/><path d="M32 8L46 28H18Z" fill="#2F9E44"/><path d="M32 17L51 40H13Z" fill="#2F9E44"/><path d="M32 28L56 53H8Z" fill="#2B8A3E"/><path d="M32 2L34 7.5H39.5L35 10.5L36.8 16L32 12.6L27.2 16L29 10.5L24.5 7.5H30Z" fill="#FCC419"/><circle cx="25" cy="34" r="2.6" fill="#E03131"/><circle cx="38" cy="43" r="2.6" fill="#FCC419"/><circle cx="22" cy="47" r="2.6" fill="#FCC419"/><circle cx="43" cy="31" r="2.6" fill="#E03131"/></svg>`,
};

globalThis.IKON = {
  sinyal: `<svg viewBox="0 0 34 22"><rect x="0" y="15" width="6" height="7" rx="1.5"/><rect x="9" y="10" width="6" height="12" rx="1.5"/><rect x="18" y="5" width="6" height="17" rx="1.5"/><rect x="27" y="0" width="6" height="22" rx="1.5"/></svg>`,
  wifi: `<svg viewBox="0 0 32 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"><path d="M2.5 8.5C10 1.5 22 1.5 29.5 8.5"/><path d="M8 14C12.8 9.8 19.2 9.8 24 14"/><circle cx="16" cy="20" r="2.4" fill="currentColor" stroke="none"/></svg>`,
  baterai: `<svg viewBox="0 0 50 24"><rect x="1.5" y="1.5" width="42" height="21" rx="6" fill="none" stroke="currentColor" stroke-width="2.5" opacity=".45"/><rect x="5" y="5" width="30" height="14" rx="3.5"/><path d="M46.5 8.5V15.5C48.3 14.9 49.3 13.6 49.3 12S48.3 9.1 46.5 8.5Z" opacity=".45"/></svg>`,
  kembali: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4L7 12L15 20"/></svg>`,
  telepon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 3.5H9L11 8.5L8.5 10C9.6 12.4 11.6 14.4 14 15.5L15.5 13L20.5 15V19C20.5 20 19.7 20.6 18.7 20.5C10.6 19.8 4.2 13.4 3.5 5.3C3.4 4.3 4 3.5 5 3.5Z"/></svg>`,
  titik: `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>`,
  tambah: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5V19M5 12H19"/></svg>`,
  kamera: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 7.5H7.5L9 5H15L16.5 7.5H20V18.5H4Z"/><circle cx="12" cy="12.8" r="3.3"/></svg>`,
  kirim: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 11.2L19.5 4.5L14.2 20L11.4 13.1Z"/></svg>`,
  mikrofon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5C5.5 15.1 8.4 18 12 18S18.5 15.1 18.5 11.5M12 18V21"/></svg>`,
  centang: `<svg viewBox="0 0 24 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8.5L6.5 13L15 3.5"/></svg>`,
  senter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M8 3H16V7L14 10V21H10V10L8 7Z"/><path d="M8 7H16M12 13V15"/></svg>`,
  pesan: `<svg viewBox="0 0 24 24" fill="#fff"><path d="M12 3.5C7 3.5 3 7 3 11.3C3 13.6 4.1 15.6 5.9 17L5.2 20.5L9.1 18.6C10 18.9 11 19 12 19C17 19 21 15.6 21 11.3S17 3.5 12 3.5Z"/></svg>`,
};
