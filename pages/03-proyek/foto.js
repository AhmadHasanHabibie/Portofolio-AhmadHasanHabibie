// Foto proyek + galeri + pengaturan tampilan + tautan.
// Key = id proyek di array PROJECTS (script.js).
// - image      : nama file di folder ini, mis. "altera.jpg" (boleh URL penuh).
// - gallery    : daftar nama file tambahan untuk modal detail.
// - fit        : "cover" (memenuhi bingkai) atau "contain" (foto utuh + padding).
// - githubUrl  : isi untuk menimpa tautan GitHub bawaan.
// - liveUrl    : isi untuk menampilkan tombol DEMO.
window.PORTFOLIO_MEDIA = window.PORTFOLIO_MEDIA || {};

window.PORTFOLIO_MEDIA.proyek = {
  altera: { image: "Altera.jpeg", gallery: [], fit: "", githubUrl: "", liveUrl: "" },
  "iotr-smartbell": { image: "Iotr.jpeg", gallery: [], fit: "", githubUrl: "", liveUrl: "" },
  tokobi: { image: "Tokobii.jpeg", gallery: [], fit: "", githubUrl: "", liveUrl: "" },
  "backend-pkl": { image: "Backend.jpeg", gallery: [], fit: "", githubUrl: "", liveUrl: "" }
};
