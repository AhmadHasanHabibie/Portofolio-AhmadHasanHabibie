// Foto proyek + galeri + pengaturan tampilan + tautan.
// Key = id proyek di array PROJECTS (script.js).
// - image      : nama file di folder ini, mis. "altera.jpg" (boleh URL penuh).
// - gallery    : daftar nama file tambahan untuk modal detail.
// - fit        : "cover" (memenuhi bingkai) atau "contain" (foto utuh + padding).
// - githubUrl  : isi untuk menimpa tautan GitHub bawaan.
// - liveUrl    : isi untuk menampilkan tombol DEMO.
window.PORTFOLIO_MEDIA = window.PORTFOLIO_MEDIA || {};

window.PORTFOLIO_MEDIA.proyek = {
  altera: { image: "Altera.webp", gallery: [], fit: "", githubUrl: "https://github.com/AhmadHasanHabibie/Altera-edu", liveUrl: "https://github.com/AhmadHasanHabibie/Altera-edu/releases" },
  "iotr-smartbell": { image: "Iotr.webp", gallery: [], fit: "", githubUrl: "https://github.com/AhmadHasanHabibie/SmartBellNew", liveUrl: "" },
  tokobi: { image: "Tokobii.webp", gallery: [], fit: "", githubUrl: "https://github.com/AhmadHasanHabibie/Tokobii-Atk", liveUrl: "https://tokobiie.my.id/shop" },
  "backend-pkl": { image: "Backend.webp", gallery: [], fit: "", githubUrl: "", liveUrl: "" },
  "absen-qr": { image: "AbsenQr1.jpeg", gallery: [], fit: "", githubUrl: "https://github.com/AhmadHasanHabibie/AbsensiQR", liveUrl: "" }
};
