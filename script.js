(() => {
  'use strict';

  document.documentElement.classList.add('js');

  const IMAGE_DIMENSIONS = {
    'saya.webp': [732, 1204],
    'saya_2.webp': [720, 960],
    'Lks.webp': [960, 1280],
    'divya.webp': [1080, 734],
    'iyac.webp': [1127, 811],
    'robotik.webp': [1168, 825],
    'Altera.webp': [1280, 800],
    'Backend.webp': [1280, 800],
    'Iotr.webp': [1280, 800],
    'Tokobii.webp': [1280, 800],
    'AbsenQR.webp': [1280, 800],
    'ai.webp': [1080, 742],
    'cysec.webp': [1080, 760],
    'fullstack.webp': [1080, 827],
    'idn.webp': [1200, 900],
    'microsoft.webp': [1080, 750],
    'samsung.webp': [1080, 606]
  };

  function getImageDimensions(path) {
    const file = String(path || '').split('/').pop();
    return IMAGE_DIMENSIONS[file] || null;
  }

  function imageSizeAttrs(path) {
    const dimensions = getImageDimensions(path);
    return dimensions ? ` width="${dimensions[0]}" height="${dimensions[1]}"` : '';
  }

  // ============================================================
  // KONFIGURASI KONTAK
  // ------------------------------------------------------------
  // - Email kosong atau masih mengandung "example.com" memicu badge PLACEHOLDER.
  // - URL sosial dipakai oleh kartu kontak DAN pill footer.
  // ============================================================
  const CONTACT_CONFIG = {
    email: 'habibieosis7@gmail.com', // Ganti dengan alamat email asli Anda sebelum rilis
    socials: [
      {
        id: 'github',
        label: 'GitHub',
        handle: '@AhmadHasanHabibie',
        note: 'Kode & proyek',
        url: 'https://github.com/AhmadHasanHabibie',
        accent: '#FFD447',
        iconColor: '#181818'
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'in/AhmadHasanHabibie',
        note: 'Profil & kredensial',
        url: 'https://www.linkedin.com/in/AhmadHasanHabibie', // Cek ulang slug asli profil LinkedIn bila berbeda huruf/angka
        accent: '#2B59FF',
        iconColor: '#FFFBF2'
      },
      {
        id: 'instagram',
        label: 'Instagram',
        handle: '@biie_25',
        note: 'Aktivitas & keseharian',
        url: 'https://www.instagram.com/biie_25/',
        accent: '#D23D1A',
        iconColor: '#FFFBF2'
      }
    ]
  };

  // ============================================================
  // DATA PRESTASI
  // ------------------------------------------------------------
  // - Biarkan image: "" agar tampil placeholder retro-editorial.
  // - Untuk menampilkan foto sertifikat asli, simpan file di folder
  //   assets/sertifikat/ lalu isi path-nya pada properti image, misalnya:
  //   image: "assets/sertifikat/lks-2026.jpg"
  // - Path yang salah otomatis kembali ke placeholder (tanpa ikon rusak).
  // ============================================================
  const ACHIEVEMENTS = [
    {
      id: 'lks-2026',
      title: 'LKS Jakarta Barat II 2026',
      category: 'IT Software Solution for Business (ITSSB)',
      result: 'Juara 3 Utama',
      qualifier: '',
      organizer: 'Dinas Pendidikan Provinsi DKI Jakarta (Kurasi Puspresnas)',
      date: 'April 2026',
      year: 2026,
      mode: 'Luring (Offline)',
      tags: ['offline'],
      credentialId: '',
      description: 'Meraih Juara 3 Utama pada bidang IT Software Solution for Business (ITSSB) dalam ajang Lomba Kompetensi Siswa (LKS) tingkat Kota Jakarta Barat II yang dilaksanakan secara luring.',
      featured: true,
      accent: '#2B59FF',
      // image: "assets/sertifikat/lks-2026.jpg"
      image: ''
    },
    {
      id: 'iotr-smartbell-2026',
      title: 'Olimpiade TIK & Robotik — IOTR Smartbell',
      category: 'Pemrograman Terbaik · Robotika & IoT',
      result: 'Juara 2 Pemrograman Terbaik',
      qualifier: 'Best Programming',
      organizer: 'PGRI & IGTIK PGRI',
      date: 'November 2026',
      year: 2026,
      mode: 'Nasional · Luring (Offline)',
      tags: ['nasional', 'offline'],
      credentialId: '',
      description: 'Bersama tim merakit dan menguji langsung secara luring perangkat bel pintar berbasis komunikasi lokal ESP32, panel surya adaptif cahaya, layar sentuh, serta sensor gas, api, dan suhu ruangan.',
      featured: true,
      accent: '#D23D1A',
      // image: "assets/sertifikat/iotr-smartbell-2026.jpg"
      image: ''
    },
    {
      id: 'divya-informatika-2025',
      title: 'Divya Competition — Informatika',
      category: 'Informatika (Smart Science & Social Challenge)',
      result: 'Medali Emas / Juara 1',
      qualifier: 'Tingkat SMA/SMK Nasional',
      organizer: 'Divya Cahaya Prestasi',
      // Catatan verifikasi: cek bulan pelaksanaan di piagam (Maret atau Mei 2025).
      date: 'Maret 2025',
      year: 2025,
      mode: 'Nasional · Daring',
      tags: ['nasional', 'online'],
      credentialId: '1169/01/SSSC/2025',
      description: 'Meraih medali emas (Juara 1) bidang Informatika pada kompetisi nasional Smart Science & Social Challenge (SSSC) 2025 yang diselenggarakan Divya Cahaya Prestasi.',
      featured: false,
      accent: '#FFD447',
      // image: "assets/sertifikat/divya-informatika-2025.jpg"
      image: ''
    },
    {
      id: 'iyac-2026',
      title: 'Indonesian Youth Academic Competition',
      category: 'Informatika (Tingkat Nasional)',
      // Catatan verifikasi: sesuaikan hasil akhir (Juara 2 atau Juara 3) dengan piagam asli.
      result: 'Juara 3 Nasional',
      qualifier: 'Kompetisi daring (online)',
      organizer: 'Focus Learning Institute',
      date: 'Juli 2026',
      year: 2026,
      mode: 'Nasional · Daring (Online)',
      tags: ['nasional', 'online'],
      credentialId: 'NO.00350026-JN.IYAC.FLI.XXXV.2026',
      description: 'Meraih penghargaan bidang Informatika pada Indonesian Youth Academic Competition (IYAC) tingkat nasional yang dilaksanakan secara daring.',
      featured: false,
      accent: '#0D7C55',
      // image: "assets/sertifikat/iyac-2026.jpg"
      image: ''
    }
  ];

  const PROJECTS = [
    {
      id: 'altera',
      tags: ['android'],
      chip: '#D23D1A',
      nomor: '01',
      slugTopBar: 'altera-edu.app',
      accent: '#2B59FF',
      kategori: 'Teknologi Pendidikan / Aplikasi Android',
      judul: 'Altera',
      tagline: 'Aplikasi belajar UTBK gratis bagi pelajar dengan keterbatasan biaya.',
      deskripsi: 'Dirancang sebagai pendamping belajar harian dalam satu aplikasi Android native — menggabungkan to-do list, habit tracker, rangkuman materi, serta pembuatan tryout berbasis AI. Proyek aktif dengan dokumentasi kode terbuka di GitHub.',
      stack: ['Kotlin', 'Jetpack Compose', 'Room Database', 'Integrasi AI'],
      meta: {
        jenis: 'Proyek pribadi · Android native',
        fokus: 'UTBK · Habits · Rangkuman · Tryout AI'
      },
      status: 'Pengembangan aktif',
      githubUrl: 'https://github.com/AhmadHasanHabibie/Altera-edu',
      liveUrl: 'https://github.com/AhmadHasanHabibie/Altera-edu/releases',
      liveLabel: 'Download APK (Releases)',
      image: '',
      imageFit: 'contain',
      gallery: [],
      highlights: ['To-do list harian & target belajar', 'Habit tracker untuk konsistensi rutin', 'Rangkuman materi belajar', 'Pembuatan latihan tryout berbantuan AI']
    },
    {
      id: 'iotr-smartbell',
      tags: ['iot'],
      chip: '#2B7A5D',
      nomor: '02',
      slugTopBar: 'iotr-smartbell.ino',
      accent: '#2B7A5D',
      kategori: 'IoT & Robotika / Sistem Embedded',
      judul: 'IOTR Smartbell',
      tagline: 'Bel pintar terjangkau dengan komunikasi lokal dan suplai daya panel surya.',
      deskripsi: 'Dikembangkan bersama tim untuk kompetisi robotik nasional luring (offline) PGRI & IGTIK PGRI (November 2026). Memanfaatkan komunikasi antarperangkat ESP32 tanpa bergantung penuh pada kuota internet, panel surya adaptif arah cahaya, serta layar sentuh dan sensor keamanan rumah.',
      stack: ['ESP32', 'IoT', 'Embedded Programming', 'Panel Surya', 'Sensor Gas & Api'],
      meta: {
        jenis: 'Proyek tim · Kompetisi nasional',
        capaian: 'Juara 2 Pemrograman Terbaik (Kategori)'
      },
      status: 'Prototipe luring · Teruji',
      githubUrl: 'https://github.com/AhmadHasanHabibie/SmartBellNew',
      liveUrl: '',
      image: '',
      imageFit: 'cover',
      gallery: [],
      highlights: ['Komunikasi lokal antarperangkat berbasis ESP32', 'Suplai energi panel surya dengan penyesuaian arah cahaya matahari', 'Unit dalam rumah dilengkapi layar sentuh interaktif', 'Sensor gas, pendeteksi api, dan pemantau suhu ruangan', 'Dirakit dan diuji langsung secara offline di kompetisi nasional']
    },
    {
      id: 'tokobi',
      tags: ['ecommerce'],
      chip: '#FFD447',
      nomor: '03',
      slugTopBar: 'tokobii.store',
      accent: '#FFD447',
      kategori: 'E-Commerce / Solusi Usaha Keluarga',
      judul: 'TOKOBII',
      tagline: 'Aplikasi toko daring yang dirancang untuk membantu usaha ibu saya.',
      deskripsi: 'Dibangun saat kelas XI sebagai langkah menerapkan ilmu pemrograman untuk kebutuhan nyata di lingkungan sekitar. Proyek ini mengajarkan bagaimana merancang alur transaksi dan tampilan aplikasi yang sederhana agar mudah digunakan oleh pemilik usaha maupun pembeli.',
      stack: ['E-Commerce', 'Pengembangan Aplikasi', 'UI/UX Sederhana'],
      meta: {
        jenis: 'Proyek pribadi · Kebutuhan nyata',
        konteks: 'Digitalisasi usaha keluarga (Kelas XI)'
      },
      status: 'Proyek nyata',
      githubUrl: 'https://github.com/AhmadHasanHabibie/Tokobii-Atk',
      liveUrl: 'https://tokobiie.my.id/shop',
      image: '',
      imageFit: 'cover',
      gallery: [],
      highlights: ['Dibangun dari masalah nyata untuk membantu usaha ibu', 'Fokus pada kemudahan penggunaan bagi pembeli dan pengelola toko', 'Menjadi fondasi pengalaman membangun produk digital dari nol']
    },
    {
      id: 'backend-pkl',
      tags: ['backend'],
      chip: '#181818',
      nomor: '04',
      slugTopBar: 'backend-pkl.go',
      accent: '#2B59FF',
      kategori: 'Backend Engineering / Praktik Kerja Lapangan',
      judul: 'Backend Development',
      tagline: 'Pengembangan sistem backend menggunakan Golang selama program PKL.',
      deskripsi: 'Kontribusi teknis pada pengembangan layanan backend dengan bahasa Golang dalam lingkungan kerja industri. Demi menjaga kerahasiaan perusahaan, hanya cakupan umum yang terverifikasi yang dibagikan tanpa mempublikasikan detail arsitektur, metrik, maupun tautan internal.',
      stack: ['Golang', 'Backend Engineering', 'PKL / Internship'],
      meta: {
        jenis: 'Proyek industri · PKL',
        peran: 'Backend Developer (Golang)'
      },
      status: 'Cakupan terverifikasi',
      githubUrl: '',
      liveUrl: '',
      image: '',
      imageFit: 'contain',
      gallery: [],
      highlights: ['Pengembangan backend menggunakan bahasa Golang', 'Menyesuaikan alur kerja dan standar kode di lingkungan PKL', 'Detail teknis internal, nama repo, dan metrik sengaja dirahasiakan']
    },
    {
      id: 'absen-qr',
      tags: ['web'],
      chip: '#D23D1A',
      nomor: '05',
      slugTopBar: 'absensi-qr.web',
      accent: '#2B59FF',
      kategori: 'Web Full-Stack / Sistem Absensi Sekolah',
      judul: 'Absen QR',
      tagline: 'Sistem absensi siswa berbasis QR Code untuk SMKN 17 Jakarta.',
      deskripsi: 'Platform presensi digital sekolah berbasis Laravel dan Bootstrap yang dirancang untuk SMKN 17 Jakarta. Mendukung scan QR Code, absensi darurat, validasi berjenjang oleh Guru Wali Kelas, monitoring Guru Piket, hingga audit trail admin. Sistem telah dipresentasikan kepada pihak Kesiswaan dan dipersiapkan untuk implementasi di sekolah.',
      stack: ['Laravel', 'PHP', 'Bootstrap', 'MySQL', 'QR Code'],
      meta: {
        jenis: 'Proyek sekolah · Web full-stack',
        konteks: 'Presentasi ke Kesiswaan · SMKN 17 Jakarta'
      },
      status: 'Dipersiapkan untuk implementasi',
      githubUrl: 'https://github.com/AhmadHasanHabibie/AbsensiQR',
      liveUrl: '',
      image: '',
      imageFit: 'cover',
      gallery: [],
      highlights: ['Scan QR Code siswa melalui kamera smartphone atau web', 'Rekap status Hadir, Terlambat, Izin, Sakit, dan Alpa', 'Absensi darurat dengan validasi Guru Wali Kelas', 'Monitoring Guru Piket dan kotak surat internal', 'Audit trail admin, keamanan berlapis, serta ekspor PDF, Excel, dan CSV']
    }
  ];

  // ============================================================
  // DATA SERTIFIKASI & PELATIHAN
  // ------------------------------------------------------------
  // - Biarkan image: "" agar tampil placeholder kartu sertifikat.
  // - Untuk menampilkan foto sertifikat asli, simpan file di folder
  //   assets/sertifikasi/ lalu isi path-nya, misalnya:
  //   image: "assets/sertifikasi/dicoding-fabric.jpg"
  // - credentialUrl opsional: tautan verifikasi resmi (jika ada).
  // - type: "sertifikasi" atau "program" (dipakai filter pill).
  // ============================================================
  const CERTIFICATIONS = [
    {
      id: 'dicoding-fabric',
      title: 'Belajar Penerapan Data Science dengan Microsoft Fabric',
      issuer: 'Dicoding Indonesia',
      type: 'sertifikasi',
      typeLabel: 'Sertifikasi',
      issued: 'Mei 2026',
      validity: 'Berlaku s/d Mei 2029',
      credentialId: 'MEPJOW554Z3V',
      credentialUrl: '',
      // image: "assets/sertifikasi/dicoding-fabric.jpg"
      image: '',
      accent: '#2B59FF',
      note: 'Pelatihan dan sertifikasi penerapan Data Science menggunakan ekosistem Microsoft Fabric.'
    },
    {
      id: 'dicoding-2025',
      // Ganti judul dengan nama kelas spesifik sesuai piagam asli.
      title: 'Sertifikasi Kelas Dicoding',
      issuer: 'Dicoding Indonesia',
      type: 'sertifikasi',
      typeLabel: 'Sertifikasi',
      issued: 'Nov 2025',
      validity: 'Berlaku s/d Nov 2028',
      credentialId: 'MEPJ2W5ELP3V',
      credentialUrl: '',
      // image: "assets/sertifikasi/dicoding-nov2025.jpg"
      image: '',
      accent: '#2B7A5D',
      note: 'Sertifikasi kompetensi teknis terbitan Dicoding Indonesia. Lengkapi nama kelas spesifik sesuai sertifikat.'
    },
    {
      id: 'idnetworkers-se',
      title: 'Beasiswa Software Engineering',
      issuer: 'IDNetworkers',
      type: 'program',
      typeLabel: 'Beasiswa',
      issued: '2026',
      validity: 'Program 2 bulan',
      credentialId: '',
      credentialUrl: '',
      // image: "assets/sertifikasi/idnetworkers-se.jpg"
      image: '',
      accent: '#D23D1A',
      note: 'Program beasiswa pembelajaran Software Engineering selama dua bulan untuk memperkuat fondasi rekayasa perangkat lunak.'
    },
    {
      id: 'samsung-innovation',
      title: 'Samsung Innovation Campus',
      issuer: 'Samsung (Rekomendasi Sekolah)',
      type: 'program',
      typeLabel: 'Program',
      // Sesuaikan tahun pada sertifikat asli.
      issued: '2024 / 2025',
      validity: 'Peserta terpilih',
      credentialId: '',
      credentialUrl: '',
      // image: "assets/sertifikasi/sic.jpg"
      image: '',
      accent: '#FFD447',
      note: 'Kesempatan mengikuti program teknologi Samsung Innovation Campus melalui rekomendasi resmi SMK Negeri 17 Jakarta.'
    },
    {
      id: 'itbox-fullstack',
      title: 'Full Stack Engineering',
      issuer: 'ITBOX',
      type: 'sertifikasi',
      typeLabel: 'Sertifikasi',
      issued: 'Des 2024',
      validity: 'Terbit Des 2024',
      credentialId: '13950F788-13ECCC810-12CF97E20',
      credentialUrl: '',
      // image: "assets/sertifikasi/itbox-fullstack.jpg"
      image: '',
      accent: '#FFB89E',
      note: 'Pelatihan pengembangan aplikasi web menyeluruh (frontend hingga backend) melalui platform ITBOX.'
    },
    {
      id: 'programming-hub-cyber',
      title: 'Cyber Security',
      issuer: 'Programming Hub',
      type: 'sertifikasi',
      typeLabel: 'Sertifikasi',
      issued: 'Des 2023',
      validity: 'Terbit Des 2023',
      credentialId: '1703065408352',
      credentialUrl: '',
      // image: "assets/sertifikasi/programming-hub-cyber.jpg"
      image: '',
      accent: '#2B59FF',
      note: 'Sertifikasi pengenalan dasar keamanan siber dan perlindungan sistem dari Programming Hub.'
    }
  ];

  // Ingin menukar salah satu kartu dengan SoloLearn SQL / Web Dev / Angular
  // (Des 2023, ID CC-ESVDZGRW)? Cukup ganti salah satu objek di atas.

  // ============================================================
  // DATA PERJALANAN (LINIMASA)
  // ------------------------------------------------------------
  // - Urutan array = urutan langkah pada linimasa.
  // - groups: ["kompetisi"], ["belajar"], ["karya"] dipakai filter pill
  //   (satu langkah boleh punya lebih dari satu grup).
  // - Tambah langkah baru cukup dengan menyalin satu objek dan mengubah
  //   step (nomor), dateLabel, phase, title, desc, tags, dan link.
  // - isAward: true menampilkan bintang kuning, isCurrent: true
  //   menampilkan dot hijau berdenyut.
  // ============================================================
  const JOURNEY = [
    {
      id: 'awal-ponsel',
      step: '01',
      dateLabel: '2022',
      phase: 'AWAL MULA',
      groups: ['belajar'],
      title: 'Langkah Pertama dari Ponsel',
      shortLabel: 'Awal ngoding via Acode',
      highlight: '',
      desc: 'Mulai mengenal dunia pemrograman secara mandiri tanpa laptop. Mempelajari HTML, CSS, JavaScript, dan Python langsung dari ponsel memakai aplikasi Acode — titik awal kesadaran bahwa kode adalah alat untuk memecahkan masalah nyata.',
      tags: ['HTML', 'CSS', 'JavaScript', 'Python', 'Acode'],
      link: null
    },
    {
      id: 'masuk-smkn17',
      step: '02',
      // Silakan isi tahun masuk SMKN 17 & tukar posisi dengan langkah 03
      // bila sertifikat Des 2023 diraih sebelum masuk SMK.
      dateLabel: 'AWAL SMK',
      phase: 'PENDIDIKAN',
      groups: ['belajar'],
      title: 'SMK Negeri 17 Jakarta — Jurusan RPL',
      shortLabel: 'SMKN 17 Jakarta — RPL',
      highlight: 'PERINGKAT 4 SELEKSI RAPOR',
      desc: 'Memilih SMK Negeri 17 Jakarta sebagai pilihan pertama melalui jalur seleksi rapor, menempati peringkat ke-4, dan diterima pada kompetensi keahlian Rekayasa Perangkat Lunak (RPL).',
      tags: ['SMKN 17 Jakarta', 'RPL'],
      link: { label: 'Tentang Saya', href: '#tentang' }
    },
    {
      id: 'fondasi-cyber-web',
      step: '03',
      dateLabel: 'DES 2023',
      phase: 'PELATIHAN',
      groups: ['belajar'],
      title: 'Keamanan Siber, SQL, & Web Development',
      shortLabel: 'Programming Hub & SoloLearn',
      highlight: '',
      desc: 'Memperluas dasar teknis melalui pelatihan Cyber Security di Programming Hub (ID: 1703065408352) serta pembelajaran SQL, Web Development, dan Angular di SoloLearn (salah satu ID: CC-ESVDZGRW).',
      tags: ['Cyber Security', 'SQL', 'Web Dev', 'Angular'],
      link: { label: 'Lihat Sertifikasi', href: '#sertifikasi' }
    },
    {
      id: 'fullstack-osis',
      step: '04',
      dateLabel: '2024',
      phase: 'ORGANISASI & SKILL',
      groups: ['belajar', 'karya'],
      title: 'Full Stack, Samsung Innovation Campus & IT OSIS',
      shortLabel: 'ITBOX, SIC & Ketua Divisi IT OSIS',
      highlight: '',
      desc: 'Menyelesaikan pelatihan Full Stack Engineering dari ITBOX (Des 2024 · ID: 13950F788-13ECCC810-12CF97E20) dan terpilih mengikuti Samsung Innovation Campus atas rekomendasi sekolah. Di luar kelas, dipercaya sebagai Ketua Divisi IT OSIS yang menangani media publikasi, pemeliharaan proyektor sekolah, hingga konsep tempat sampah elektrik.',
      tags: ['ITBOX', 'Samsung IC', 'Ketua Divisi IT OSIS'],
      link: { label: 'Lihat Sertifikasi', href: '#sertifikasi' }
    },
    {
      id: 'menempa-mental',
      step: '05',
      dateLabel: '2024–2025',
      phase: 'PROSES BELAJAR',
      groups: ['kompetisi'],
      title: 'Berani Mencoba Berbagai Kompetisi',
      shortLabel: 'Minecraft, CTF UGM & FLS3N',
      highlight: '',
      desc: 'Tidak semua percobaan langsung berbuah piala — ikut mencoba Schools Reinventing Cities (Minecraft), Capture The Flag (CTF) INACOMP UGM, hingga FLS3N bidang Puisi. Pengalaman tersebut menempa keberanian untuk terus mencoba dan berkembang.',
      tags: ['Minecraft', 'CTF INACOMP UGM', 'FLS3N Puisi'],
      link: null
    },
    {
      id: 'divya-2025',
      step: '06',
      // Cocokkan dengan piagam asli apakah Maret atau Mei 2025.
      dateLabel: 'MAR 2025',
      phase: 'KOMPETISI',
      groups: ['kompetisi'],
      isAward: true,
      title: 'Divya Competition — Smart Science & Social Challenge',
      shortLabel: 'Divya Competition 2025',
      highlight: 'MEDALI EMAS / JUARA 1 INFORMATIKA',
      desc: 'Meraih medali emas (Juara 1) bidang Informatika tingkat SMA/SMK nasional dalam ajang Smart Science & Social Challenge (SSSC) 2025 oleh Divya Cahaya Prestasi (ID: 1169/01/SSSC/2025).',
      tags: ['Informatika', 'Nasional'],
      link: { label: 'Lihat Prestasi', href: '#prestasi' }
    },
    {
      id: 'dicoding-nov2025',
      step: '07',
      dateLabel: 'NOV 2025',
      phase: 'SERTIFIKASI',
      groups: ['belajar'],
      title: 'Sertifikasi Dicoding Indonesia',
      shortLabel: 'Dicoding Indonesia (Nov 2025)',
      highlight: '',
      desc: 'Menyelesaikan sertifikasi kompetensi di platform Dicoding Indonesia (ID: MEPJ2W5ELP3V, berlaku s/d Nov 2028) sebagai langkah mempelajari standar industri.',
      tags: ['Dicoding', 'MEPJ2W5ELP3V'],
      link: { label: 'Lihat Sertifikasi', href: '#sertifikasi' }
    },
    {
      id: 'karya-komunitas',
      step: '08',
      dateLabel: 'KELAS XI',
      phase: 'KARYA & KOMUNITAS',
      groups: ['karya', 'belajar'],
      title: 'Membangun Produk Nyata & Ikut Komunitas',
      shortLabel: 'TOKOBII, Altera, ITSEC & GDG',
      highlight: '',
      desc: 'Mengembangkan TOKOBII (aplikasi toko daring untuk usaha ibu), merancang Altera (Altera-edu) untuk belajar UTBK gratis berbantuan AI, serta mengeksplorasi konsep Retrace. Juga aktif mengikuti seminar teknologi di kantor ITSEC dan Google Developer Groups (GDG) Universitas Pakuan.',
      tags: ['TOKOBII', 'Altera-edu', 'ITSEC', 'GDG Unpak'],
      link: { label: 'Lihat Proyek', href: '#proyek' }
    },
    {
      id: 'lks-2026',
      step: '09',
      dateLabel: 'APR 2026',
      phase: 'KOMPETISI',
      groups: ['kompetisi'],
      isAward: true,
      title: 'LKS Kota Jakarta Barat II 2026',
      shortLabel: 'Juara 3 LKS ITSSB',
      highlight: 'JUARA 3 UTAMA — ITSSB',
      desc: 'Meraih Juara 3 Utama bidang IT Software Solution for Business (ITSSB) tingkat Jakarta Barat II pada kompetisi resmi LKS yang diselenggarakan Dinas Pendidikan Provinsi DKI Jakarta (Kurasi Puspresnas).',
      tags: ['LKS', 'ITSSB', 'Disdik DKI'],
      link: { label: 'Lihat Prestasi', href: '#prestasi' }
    },
    {
      id: 'fabric-idnet-2026',
      step: '10',
      dateLabel: 'MEI 2026',
      phase: 'SERTIFIKASI & BEASISWA',
      groups: ['belajar'],
      title: 'Data Science Microsoft Fabric & Beasiswa IDNetworkers',
      shortLabel: 'Dicoding Fabric & IDNetworkers',
      highlight: '',
      desc: 'Meraih sertifikasi Dicoding Belajar Penerapan Data Science dengan Microsoft Fabric (ID: MEPJOW554Z3V, berlaku Mei 2026 – Mei 2029) sekaligus mengikuti program beasiswa pembelajaran Software Engineering selama 2 bulan dari IDNetworkers.',
      tags: ['Microsoft Fabric', 'Dicoding', 'IDNetworkers'],
      link: { label: 'Lihat Sertifikasi', href: '#sertifikasi' }
    },
    {
      id: 'iyac-2026',
      step: '11',
      // Cocokkan dengan piagam asli apakah Juara 2 atau Juara 3.
      dateLabel: 'JUL 2026',
      phase: 'KOMPETISI',
      groups: ['kompetisi'],
      isAward: true,
      title: 'Indonesian Youth Academic Competition (IYAC)',
      shortLabel: 'IYAC 2026 — Informatika',
      highlight: 'JUARA 3 NASIONAL (DARING)',
      desc: 'Meraih penghargaan bidang Informatika tingkat nasional pada kompetisi daring IYAC yang diselenggarakan Focus Learning Institute (ID: NO.00350026-JN.IYAC.FLI.XXXV.2026).',
      tags: ['IYAC', 'Informatika', 'Daring'],
      link: { label: 'Lihat Prestasi', href: '#prestasi' }
    },
    {
      id: 'iotr-smartbell-2026',
      step: '12',
      dateLabel: 'NOV 2026',
      phase: 'ROBOTIKA & IOT',
      groups: ['kompetisi', 'karya'],
      isAward: true,
      title: 'IOTR Smartbell — Kompetisi Robotik Nasional',
      shortLabel: 'Juara 2 Pemrograman Terbaik',
      highlight: 'JUARA 2 PEMROGRAMAN TERBAIK (KATEGORI)',
      desc: 'Bersama tim merakit dan menguji langsung secara luring perangkat bel pintar berbasis komunikasi lokal ESP32, panel surya adaptif arah cahaya, layar sentuh, serta sensor gas, api, dan suhu dalam ajang nasional PGRI & IGTIK PGRI.',
      tags: ['ESP32', 'IoT', 'PGRI & IGTIK', 'Luring'],
      link: { label: 'Lihat Proyek', href: '#proyek' }
    },
    {
      id: 'pkl-golang',
      step: '13',
      dateLabel: 'DES 2026 – MEI 2027',
      phase: 'PKL / INDUSTRI',
      groups: ['karya'],
      isCurrent: true,
      title: 'PKL Backend Developer (Golang)',
      shortLabel: 'PKL Backend Developer',
      highlight: 'SEDANG BERJALAN',
      desc: 'Menjalani Praktik Kerja Lapangan sebagai Backend Developer menggunakan bahasa Golang di lingkungan kerja industri. Detail internal proyek dirahasiakan, sehingga hanya ruang lingkup umum yang terverifikasi yang dibagikan.',
      tags: ['Golang', 'Backend', 'PKL'],
      link: { label: 'Lihat Proyek', href: '#proyek' }
    }
  ];

  const ACHIEVEMENT_COPY = {
    'lks-2026': {
      indexTitle: 'LKS Jakarta Barat II 2026',
      indexCategory: 'ITSSB',
      indexResult: 'Juara 3 Utama'
    },
    'iotr-smartbell-2026': {
      indexTitle: 'IOTR Smartbell',
      indexCategory: 'Pemrograman · IoT',
      indexResult: 'Juara 2 Pemrograman'
    },
    'divya-informatika-2025': {
      indexTitle: 'Divya — Informatika',
      indexCategory: 'Informatika',
      indexResult: 'Medali Emas'
    },
    'iyac-2026': {
      indexTitle: 'IYAC 2026',
      indexCategory: 'Informatika',
      indexResult: 'Juara 3 Nasional'
    }
  };

  const HTML_ESCAPES = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };

  const escapeHTML = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
  const padNumber = (value) => String(value).padStart(2, '0');
  const findAchievement = (id) => ACHIEVEMENTS.find((item) => item.id === id) || null;

  const NAV_ITEMS = [
    {
      label: 'Beranda',
      href: '#beranda',
      description: 'Kembali ke sapaan utama dan kartu identitas.'
    },
    {
      label: 'Tentang',
      href: '#tentang',
      description: 'Cerita singkat, latar belakang, dan cara saya bekerja.'
    },
    {
      label: '02 / Prestasi',
      href: '#prestasi',
      description: 'Pencapaian dan momen yang membanggakan.'
    },
    {
      label: 'Proyek',
      href: '#proyek',
      description: 'Karya nyata yang pernah saya bangun.'
    },
    {
      label: 'Sertifikasi',
      href: '#sertifikasi',
      description: 'Bukti belajar dan kompetensi yang terverifikasi.'
    },
    {
      label: 'Perjalanan',
      href: '#perjalanan',
      description: 'Tonggak penting dalam proses belajar saya.'
    },
    {
      label: 'Dokumentasi',
      href: '#dokumentasi',
      description: 'Jejak visual kegiatan dan karya yang terdokumentasi.'
    },
    {
      label: 'Kontak',
      href: '#kontak',
      description: 'Mari terhubung dan berkolaborasi.'
    }
  ];

  const DOKUMENTASI_CATEGORIES = [
    'Lomba',
    'Presentasi & Proyek',
    'Seminar & Event',
    'Organisasi',
    'PKL',
    'Lainnya'
  ];

  const DOKUMENTASI_ITEMS = (() => {
    const raw = Array.isArray(window.PORTFOLIO_DOKUMENTASI) ? window.PORTFOLIO_DOKUMENTASI : [];

    return raw.reduce((list, item, index) => {
      if (!item || typeof item !== 'object') {
        return list;
      }

      const rawSrc = String(item.src || '').trim();
      const src = rawSrc
        ? (/^(https?:\/\/|data:|\/|\.\/|\.\.\/|pages\/|assets\/)/i.test(rawSrc)
          ? rawSrc
          : `pages/06-dokumentasi/${rawSrc}`)
        : '';
      if (!src) {
        return list;
      }

      const category = String(item.kategori || '').trim();
      const matchedCategory = DOKUMENTASI_CATEGORIES.find((entry) => (
        entry.toLowerCase() === category.toLowerCase()
      ));
      const width = Number(item.width);
      const height = Number(item.height);
      const judul = String(item.judul || '').trim() || `Dokumentasi ${index + 1}`;

      list.push({
        id: String(item.id || `dokumentasi-${index + 1}`),
        src,
        width: Number.isFinite(width) && width > 0 ? width : null,
        height: Number.isFinite(height) && height > 0 ? height : null,
        judul,
        kategori: matchedCategory || 'Lainnya',
        tanggal: String(item.tanggal || '').trim(),
        lokasi: String(item.lokasi || '').trim(),
        deskripsi: String(item.deskripsi || '').trim(),
        alt: String(item.alt || '').trim() || judul
      });

      return list;
    }, []);
  })();

  const PALETTE_ITEMS = [
    ...NAV_ITEMS,
    ...ACHIEVEMENTS.map((item) => ({
      label: item.title,
      href: '#prestasi',
      description: `${item.result} · ${item.organizer} · ${item.year}`,
      achievementId: item.id
    })),
    {
      label: '03 / Proyek',
      href: '#proyek',
      description: 'Lima proyek pilihan: Android, IoT, E-Commerce, Web/Full-Stack, Backend.'
    },
    {
      label: '04 / Keahlian & Sertifikasi',
      href: '#sertifikasi',
      description: 'Kotak perkakas, keahlian, dan 6 kredensial belajar.'
    },
    {
      label: '05 / Perjalanan',
      href: '#perjalanan',
      description: '13 langkah kronologis: belajar, kompetisi, karya, dan PKL.'
    },
    {
      label: '06 / Dokumentasi',
      href: '#dokumentasi',
      description: DOKUMENTASI_ITEMS.length
        ? `${DOKUMENTASI_ITEMS.length} foto dokumentasi kegiatan.`
        : 'Arsip visual kegiatan: lomba, presentasi, seminar, organisasi, dan PKL.'
    },
    ...PROJECTS.map((item) => ({
      label: `Proyek ${item.nomor} / ${item.judul}`,
      href: '#proyek',
      description: `${item.kategori} · ${item.status}`,
      projectId: item.id
    }))
  ];

  const body = document.body;
  const drawer = document.getElementById('mobileDrawer');
  const menuTrigger = document.getElementById('menuTrigger');
  const palette = document.getElementById('commandPalette');
  const searchTrigger = document.getElementById('searchTrigger');
  const shortcutLabel = document.getElementById('searchShortcut');
  const paletteInput = document.getElementById('paletteInput');
  const paletteResults = document.getElementById('paletteResults');
  const idScene = document.getElementById('idScene');
  const idCard = document.getElementById('idCard');
  const aboutPhoto = document.getElementById('aboutPhoto');
  const prestasiSection = document.getElementById('prestasi');
  const prestasiShowcase = document.getElementById('prestasiShowcase');
  const prestasiGallery = document.getElementById('prestasiGallery');
  const prestasiStatus = document.getElementById('prestasiStatus');
  const prestasiFilters = Array.from(document.querySelectorAll('[data-prestasi-filter]'));
  const proyekSection = document.getElementById('proyek');
  const proyekGrid = document.getElementById('proyekGrid');
  const proyekFilters = Array.from(document.querySelectorAll('[data-proyek-filter]'));
  const proyekModal = document.getElementById('proyekModal');
  const proyekModalPanel = proyekModal ? proyekModal.querySelector('.proyek-modal__panel') : null;
  const proyekModalBody = document.getElementById('proyekModalBody');
  const proyekModalLabel = document.getElementById('proyekModalLabel');
  const sertifikasiSection = document.getElementById('sertifikasi');
  const certGrid = document.getElementById('certGrid');
  const certFilters = Array.from(document.querySelectorAll('[data-cert-filter]'));
  const copyToast = document.getElementById('copyToast');
  const journeySection = document.getElementById('perjalanan');
  const journeyList = document.getElementById('journeyList');
  const journeyFilters = Array.from(document.querySelectorAll('[data-journey-filter]'));
  const journeyRailFill = document.getElementById('journeyRailFill');
  const journeyCounterCurrent = document.getElementById('journeyCounterCurrent');
  const journeyCounterTotal = document.getElementById('journeyCounterTotal');
  const journeyCounterPhase = document.getElementById('journeyCounterPhase');
  const journeyCounterDate = document.getElementById('journeyCounterDate');
  const journeyCounterTitle = document.getElementById('journeyCounterTitle');
  const journeyCounterFill = document.getElementById('journeyCounterFill');
  const journeyPrevButton = document.querySelector('[data-journey-prev]');
  const journeyNextButton = document.querySelector('[data-journey-next]');
  const dokumentasiSection = document.getElementById('dokumentasi');
  const dokumentasiToolbar = document.getElementById('dokumentasiToolbar');
  const dokumentasiFilters = document.getElementById('dokumentasiFilters');
  const dokumentasiStatus = document.getElementById('dokumentasiStatus');
  const dokumentasiGrid = document.getElementById('dokumentasiGrid');
  const dokumentasiEmpty = document.getElementById('dokumentasiEmpty');
  const dokumentasiNoteBadge = document.getElementById('dokumentasiNoteBadge');
  const dokumentasiNoteCopy = document.getElementById('dokumentasiNoteCopy');
  const dokumentasiLightbox = document.getElementById('dokumentasiLightbox');
  const dokumentasiLightboxPanel = dokumentasiLightbox
    ? dokumentasiLightbox.querySelector('.lightbox__panel')
    : null;
  const docsLightboxCounter = document.getElementById('docsLightboxCounter');
  const docsLightboxBadge = document.getElementById('docsLightboxBadge');
  const docsLightboxTitle = document.getElementById('docsLightboxTitle');
  const docsLightboxImage = document.getElementById('docsLightboxImage');
  const docsLightboxFallback = document.getElementById('docsLightboxFallback');
  const docsLightboxCategory = document.getElementById('docsLightboxCategory');
  const docsLightboxDateWrap = document.getElementById('docsLightboxDateWrap');
  const docsLightboxDate = document.getElementById('docsLightboxDate');
  const docsLightboxLocationWrap = document.getElementById('docsLightboxLocationWrap');
  const docsLightboxLocation = document.getElementById('docsLightboxLocation');
  const docsLightboxDesc = document.getElementById('docsLightboxDesc');
  const docsLightboxPrev = dokumentasiLightbox
    ? dokumentasiLightbox.querySelector('[data-docs-prev]')
    : null;
  const docsLightboxNext = dokumentasiLightbox
    ? dokumentasiLightbox.querySelector('[data-docs-next]')
    : null;
  const contactEmailText = document.getElementById('contactEmailText');
  const contactEmailBadge = document.getElementById('contactEmailBadge');
  const contactEmailNote = document.getElementById('contactEmailNote');
  const emailMailto = document.getElementById('email-mailto');
  const contactSocialList = document.getElementById('contactSocialList');
  const footerSocials = document.getElementById('footerSocials');
  const footerYear = document.getElementById('footerYear');
  const footerBrand = document.getElementById('footerBrand');
  const footerEasterEgg = document.getElementById('footerEasterEgg');
  const statEntries = document.querySelector('[data-stat="entries"]');
  const statEvents = document.querySelector('[data-stat="events"]');
  const statOffline = document.querySelector('[data-stat="offline"]');
  const lightbox = document.getElementById('achievementLightbox');
  const lightboxPanel = lightbox ? lightbox.querySelector('.lightbox__panel') : null;
  const lightboxViewport = document.getElementById('lightboxViewport');
  const lightboxCanvas = document.getElementById('lightboxCanvas');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxBadge = document.getElementById('lightboxBadge');
  const lightboxOrganizer = document.getElementById('lightboxOrganizer');
  const lightboxResult = document.getElementById('lightboxResult');
  const lightboxCredentialWrap = document.getElementById('lightboxCredentialWrap');
  const lightboxCredential = document.getElementById('lightboxCredential');
  const lightboxDate = document.getElementById('lightboxDate');
  const lightboxResultLabel = document.getElementById('lightboxResultLabel');
  const lightboxDateLabel = document.getElementById('lightboxDateLabel');
  const lightboxZoomValue = document.getElementById('lightboxZoom');
  const lightboxZoomOut = lightbox ? lightbox.querySelector('[data-lightbox-zoom-out]') : null;
  const lightboxZoomIn = lightbox ? lightbox.querySelector('[data-lightbox-zoom-in]') : null;
  const desktopQuery = window.matchMedia('(min-width: 1100px)');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const navLinks = Array.from(document.querySelectorAll('[data-nav-link]'));
  const revealItems = Array.from(document.querySelectorAll('.reveal-up'));
  const spyTargets = [
    { href: '#beranda', element: document.getElementById('hero') },
    { href: '#tentang', element: document.getElementById('tentang') },
    { href: '#prestasi', element: document.getElementById('prestasi') },
    { href: '#proyek', element: document.getElementById('proyek') },
    { href: '#sertifikasi', element: document.getElementById('sertifikasi') },
    { href: '#perjalanan', element: document.getElementById('perjalanan') },
    { href: '#dokumentasi', element: document.getElementById('dokumentasi') },
    { href: '#kontak', element: document.getElementById('kontak') }
  ].filter((item) => item.element);

  const getScrollBehavior = () => (reduceMotion.matches ? 'auto' : 'smooth');

  const setActiveNav = (href) => {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === href;
      link.classList.toggle('is-active', isActive);

      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const getTarget = (href) => {
    if (!href || !href.startsWith('#')) {
      return null;
    }

    return document.getElementById(href.slice(1));
  };

  const navigateTo = (href, options = {}) => {
    const target = getTarget(href);
    if (!target) {
      return false;
    }

    setActiveNav(href);
    target.scrollIntoView({
      behavior: options.instant ? 'instant' : getScrollBehavior(),
      block: 'start'
    });

    if (window.location.hash !== href) {
      try {
        window.history.replaceState(null, '', href);
      } catch (error) {
        return true;
      }
    }

    return true;
  };

  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) {
        return;
      }

      event.preventDefault();

      const isInsideDrawer = drawer.contains(link);
      navigateTo(href);

      if (isInsideDrawer) {
        closeDrawer();
      }
    });
  });

  const contentAnchors = Array.from(
    document.querySelectorAll('a[href^="#"]:not([data-nav-link]):not(.skip-link)')
  );

  contentAnchors.forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') {
        return;
      }

      event.preventDefault();
      navigateTo(href);
    });
  });

  function revealAll() {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  function initReveal() {
    if (!revealItems.length) {
      return;
    }

    if (!('IntersectionObserver' in window)) {
      revealAll();
      return;
    }

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -7% 0px'
    });

    revealItems.forEach((item) => revealObserver.observe(item));

    if (reduceMotion.matches) {
      revealAll();
    }
  }

  function initScrollSpy() {
    if (!('IntersectionObserver' in window) || !spyTargets.length) {
      return;
    }

    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const match = spyTargets.find((item) => item.element === entry.target);
        if (match) {
          setActiveNav(match.href);
        }
      });
    }, {
      rootMargin: '-38% 0px -56% 0px',
      threshold: 0
    });

    spyTargets.forEach((item) => spyObserver.observe(item.element));
  }

  let drawerOpen = false;
  let paletteOpen = false;
  let lightboxOpen = false;
  let dokumentasiLightboxOpen = false;
  let proyekModalOpen = false;
  let proyekModalId = null;
  let proyekModalReturnFocus = null;
  let drawerReturnFocus = null;
  let paletteReturnFocus = null;
  let lightboxReturnFocus = null;
  let dokumentasiLightboxReturnFocus = null;
  let dokumentasiLightboxId = null;
  let lightboxId = null;
  let lightboxZoom = 1;
  let dokumentasiFilter = 'all';
  let visibleDokumentasi = DOKUMENTASI_ITEMS.slice();
  let filteredItems = [];
  let selectedIndex = 0;
  let activeFilter = 'all';
  let selectedAchievementId = (ACHIEVEMENTS.find((item) => item.featured) || ACHIEVEMENTS[0]).id;
  let filteredAchievements = ACHIEVEMENTS.slice();
  let lightboxMode = 'achievements';
  let certFilter = 'all';
  let visibleCertifications = CERTIFICATIONS.slice();
  let journeyFilter = 'all';
  let visibleJourney = JOURNEY.slice();
  let activeJourneyId = JOURNEY.length ? JOURNEY[0].id : null;
  let journeyFrame = null;
  let journeyScrollLockUntil = 0;

  const LIGHTBOX_MIN_ZOOM = 1;
  const LIGHTBOX_MAX_ZOOM = 2.5;
  const LIGHTBOX_ZOOM_STEP = 0.25;

  const syncScrollLock = () => {
    body.classList.toggle('no-scroll', drawerOpen || paletteOpen || lightboxOpen || dokumentasiLightboxOpen || proyekModalOpen);
  };

  const isUsableFocusTarget = (element) => (
    element instanceof HTMLElement
    && element !== body
    && element !== document.documentElement
    && document.contains(element)
    && element.getClientRects().length > 0
  );

  function openDrawer() {
    if (drawerOpen) {
      return;
    }

    if (paletteOpen) {
      closePalette();
    }

    drawerReturnFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : menuTrigger;
    drawerOpen = true;

    drawer.classList.add('is-open');
    drawer.removeAttribute('inert');
    drawer.setAttribute('aria-hidden', 'false');
    menuTrigger.setAttribute('aria-expanded', 'true');
    menuTrigger.setAttribute('aria-label', 'Tutup menu navigasi');
    syncScrollLock();

    window.setTimeout(() => {
      if (!drawerOpen) {
        return;
      }

      const closeButton = drawer.querySelector('.drawer__close');
      if (closeButton) {
        closeButton.focus({ preventScroll: true });
      }
    }, 80);
  }

  function closeDrawer(restoreFocus = true) {
    if (!drawerOpen) {
      return;
    }

    drawerOpen = false;
    drawer.classList.remove('is-open');
    drawer.setAttribute('inert', '');
    drawer.setAttribute('aria-hidden', 'true');
    menuTrigger.setAttribute('aria-expanded', 'false');
    menuTrigger.setAttribute('aria-label', 'Buka menu navigasi');
    syncScrollLock();

    if (restoreFocus) {
      const destination = isUsableFocusTarget(drawerReturnFocus) ? drawerReturnFocus : menuTrigger;
      destination.focus({ preventScroll: true });
    }
  }

  function updatePaletteSelection(shouldScroll = false) {
    const options = paletteResults.querySelectorAll('.palette__item');

    if (!options.length) {
      paletteInput.removeAttribute('aria-activedescendant');
      return;
    }

    options.forEach((option, index) => {
      const isSelected = index === selectedIndex;
      option.classList.toggle('is-selected', isSelected);
      option.setAttribute('aria-selected', String(isSelected));

      if (isSelected) {
        paletteInput.setAttribute('aria-activedescendant', option.id);
        if (shouldScroll) {
          option.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        }
      }
    });
  }

  function renderPalette(query) {
    const term = query.trim().toLowerCase();

    filteredItems = PALETTE_ITEMS.filter((item) => (
      `${item.label} ${item.description}`.toLowerCase().includes(term)
    ));
    selectedIndex = 0;

    if (!filteredItems.length) {
      paletteResults.innerHTML = '<p class="palette__empty">Tidak ada bagian yang cocok. Coba kata lain.</p>';
      paletteInput.removeAttribute('aria-activedescendant');
      return;
    }

    paletteResults.innerHTML = filteredItems.map((item, index) => {
      const isSelected = index === 0;

      return `
        <button class="palette__item${isSelected ? ' is-selected' : ''}" id="palette-option-${index}" type="button" role="option" aria-selected="${isSelected}" data-index="${index}" tabindex="-1">
          <span class="palette__index" aria-hidden="true">${padNumber(index + 1)}</span>
          <span class="palette__copy">
            <span class="palette__label">${escapeHTML(item.label)}</span>
            <span class="palette__desc">${escapeHTML(item.description)}</span>
          </span>
          <svg class="palette__arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
            <path d="M5 12h14M13 6l6 6-6 6"></path>
          </svg>
        </button>
      `;
    }).join('');

    paletteInput.setAttribute('aria-activedescendant', 'palette-option-0');
  }

  function movePaletteSelection(direction) {
    if (!filteredItems.length) {
      return;
    }

    selectedIndex = (selectedIndex + direction + filteredItems.length) % filteredItems.length;
    updatePaletteSelection(true);
  }

  function choosePaletteItem(index) {
    const item = filteredItems[index];
    if (!item) {
      return;
    }

    closePalette();

    if (item.projectId) {
      navigateTo(item.href, { instant: true });
      openProyekModal(item.projectId);
      return;
    }

    if (item.achievementId) {
      const achievement = findAchievement(item.achievementId);
      if (achievement) {
        navigateTo(item.href, { instant: true });
        selectAchievement(achievement.id);
        openLightbox(achievement.id);
        return;
      }
    }

    navigateTo(item.href);
  }

  function openPalette() {
    if (paletteOpen) {
      paletteInput.focus({ preventScroll: true });
      paletteInput.select();
      return;
    }

    if (drawerOpen) {
      closeDrawer();
    }

    if (lightboxOpen) {
      closeLightbox(false);
    }

    if (dokumentasiLightboxOpen) {
      closeDokumentasiLightbox(false);
    }

    paletteReturnFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : searchTrigger;
    paletteOpen = true;

    palette.classList.add('is-open');
    palette.removeAttribute('inert');
    palette.setAttribute('aria-hidden', 'false');
    paletteInput.setAttribute('aria-expanded', 'true');
    paletteInput.value = '';
    renderPalette('');
    syncScrollLock();

    window.setTimeout(() => {
      if (paletteOpen) {
        paletteInput.focus({ preventScroll: true });
      }
    }, 60);
  }

  function closePalette(restoreFocus = true) {
    if (!paletteOpen) {
      return;
    }

    paletteOpen = false;
    palette.classList.remove('is-open');
    palette.setAttribute('inert', '');
    palette.setAttribute('aria-hidden', 'true');
    paletteInput.setAttribute('aria-expanded', 'false');
    syncScrollLock();

    if (restoreFocus) {
      const destination = isUsableFocusTarget(paletteReturnFocus) ? paletteReturnFocus : searchTrigger;
      destination.focus({ preventScroll: true });
    }
  }

  menuTrigger.addEventListener('click', () => {
    if (drawerOpen) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  drawer.querySelectorAll('[data-drawer-close]').forEach((button) => {
    button.addEventListener('click', () => closeDrawer());
  });

  searchTrigger.addEventListener('click', () => openPalette());

  palette.querySelectorAll('[data-palette-close]').forEach((button) => {
    button.addEventListener('click', () => {
      closePalette();
    });
  });

  paletteInput.addEventListener('input', () => {
    renderPalette(paletteInput.value);
  });

  paletteInput.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      movePaletteSelection(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      movePaletteSelection(-1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      choosePaletteItem(selectedIndex);
    }
  });

  paletteResults.addEventListener('pointermove', (event) => {
    const option = event.target instanceof Element
      ? event.target.closest('.palette__item')
      : null;

    if (!option || !paletteResults.contains(option)) {
      return;
    }

    const index = Number(option.dataset.index);
    if (Number.isInteger(index) && index !== selectedIndex) {
      selectedIndex = index;
      updatePaletteSelection(false);
    }
  });

  paletteResults.addEventListener('click', (event) => {
    const option = event.target instanceof Element
      ? event.target.closest('.palette__item')
      : null;

    if (!option) {
      return;
    }

    const index = Number(option.dataset.index);
    if (Number.isInteger(index)) {
      choosePaletteItem(index);
    }
  });

  const getFocusable = (container) => Array.from(
    container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')
  ).filter((element) => element.getClientRects().length > 0);

  const trapFocus = (event, container) => {
    const focusable = getFocusable(container);
    if (!focusable.length) {
      event.preventDefault();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (!container.contains(document.activeElement)) {
      event.preventDefault();
      first.focus();
      return;
    }

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const matchesFilter = (item, filter) => (
    filter === 'all' || (Array.isArray(item.tags) && item.tags.includes(filter))
  );

  function getAchievementCopy(item) {
    const copy = ACHIEVEMENT_COPY[item.id] || {};

    return {
      indexTitle: copy.indexTitle || item.title,
      indexCategory: copy.indexCategory || item.category,
      indexResult: copy.indexResult || item.result
    };
  }

  function getModeShort(item) {
    return Array.isArray(item.tags) && item.tags.includes('offline') ? 'Luring' : 'Daring';
  }

  function renderPlaceholder(item, context) {
    const copy = getAchievementCopy(item);
    const accent = escapeHTML(item.accent || '#D23D1A');
    const credential = item.credentialId
      ? escapeHTML(item.credentialId)
      : 'Belum dicantumkan';

    if (context === 'mini') {
      return `
        <span class="cert-ph cert-ph--mini" style="--ach-accent: ${accent};">
          <span class="cert-ph__shape"></span>
          <span class="cert-ph__mini-top">
            <span>SERTIFIKAT</span>
            <span>${escapeHTML(item.year)}</span>
          </span>
          <span class="cert-ph__mini-core">
            <span class="cert-ph__mini-star">✳&#xFE0E;</span>
            <span class="cert-ph__mini-title">${escapeHTML(copy.indexTitle)}</span>
            <span class="cert-ph__mini-lines"><i></i><i></i><i></i></span>
          </span>
          <span class="cert-ph__mini-foot">
            <span>${escapeHTML(copy.indexResult)}</span>
            <span>${escapeHTML(item.year)}</span>
          </span>
        </span>
      `;
    }

    return `
      <span class="cert-ph cert-ph--full cert-ph--${escapeHTML(context)}" style="--ach-accent: ${accent};">
        <span class="cert-ph__shape"></span>
        <span class="cert-ph__shape cert-ph__shape--two"></span>
        <span class="cert-ph__top">
          <span class="cert-ph__tag">SERTIFIKAT / ${escapeHTML(item.year)}</span>
          <span class="cert-ph__tag cert-ph__tag--mode">${escapeHTML(getModeShort(item))}</span>
        </span>
        <span class="cert-ph__center">
          <span class="cert-ph__organizer">${escapeHTML(item.organizer)}</span>
          <span class="cert-ph__title">${escapeHTML(item.title)}</span>
          <span class="cert-ph__result">${escapeHTML(item.result)}</span>
        </span>
        <span class="cert-ph__bottom">
          <span class="cert-ph__credentials">
            <span class="cert-ph__cred-label">ID KREDENSIAL</span>
            <span class="cert-ph__cred-value">${credential}</span>
          </span>
          <span class="cert-ph__stamp">
            <svg viewBox="0 0 100 100" fill="none" focusable="false">
              <polygon points="50,3 60,13 74,7 78,22 93,27 87,41 99,52 87,62 92,78 77,80 72,95 58,85 48,98 39,85 24,91 22,76 6,72 14,58 2,46 14,36 10,20 25,21 34,7" fill="#FFD447" stroke="#181818" stroke-width="3" stroke-linejoin="round"></polygon>
              <circle cx="50" cy="50" r="35" fill="#FFFBF2" stroke="#181818" stroke-width="2"></circle>
            </svg>
            <span class="cert-ph__stamp-text">SIMPAN<br>FOTO ASLI</span>
          </span>
        </span>
      </span>
    `;
  }

  function renderCertificate(item, context) {
    const imagePath = String(item.image || '').trim();

    if (!imagePath) {
      return renderPlaceholder(item, context);
    }

    const isLightbox = context === 'lightbox';
    const alt = `Sertifikat ${item.title} — ${item.result}`;

    return `
      ${renderPlaceholder(item, context)}
      <img class="cert-photo" src="${escapeHTML(imagePath)}" alt="${escapeHTML(alt)}"${imageSizeAttrs(imagePath)} loading="${isLightbox ? 'eager' : 'lazy'}" decoding="async" draggable="false">
    `;
  }

  function bindImageFallbacks(container, onMissing) {
    if (!container) {
      return;
    }

    const frames = Array.from(container.querySelectorAll('[data-cert-frame]'));
    if (container.matches('[data-cert-frame]')) {
      frames.unshift(container);
    }

    frames.forEach((frame) => {
      const image = frame.querySelector('.cert-photo');
      if (!image) {
        return;
      }

      const markLoaded = () => {
        frame.classList.remove('is-image-missing');
        frame.classList.add('has-photo');
      };

      const markMissing = () => {
        if (frame.classList.contains('is-image-missing')) {
          return;
        }

        frame.classList.remove('has-photo');
        frame.classList.add('is-image-missing');

        const preview = frame.closest('.ach-preview');
        if (preview) {
          const hint = preview.querySelector('[data-cert-hint]');
          if (hint) {
            hint.textContent = 'Berkas gambar belum tersedia.';
          }
        }

        if (typeof onMissing === 'function') {
          onMissing(frame);
        }
      };

      image.addEventListener('error', markMissing, { once: true });
      image.addEventListener('load', markLoaded, { once: true });

      if (image.complete && image.naturalWidth > 0) {
        markLoaded();
      } else if (image.complete && image.naturalWidth === 0) {
        markMissing();
      }
    });
  }

  function renderPreviewMarkup(item) {
    const hasImage = Boolean(String(item.image || '').trim());
    const accent = escapeHTML(item.accent || '#D23D1A');
    const hint = hasImage
      ? 'Foto sertifikat asli — klik untuk perbesar'
      : 'Pratinjau sertifikat belum tersedia';
    const star = item.featured ? 'UNGGULAN' : 'PENGHARGAAN';
    const label = `${star} ${item.mode} ${item.year} ${hint} Perbesar — Sertifikat ${item.title} — ${item.result}`;

    return `
      <div class="ach-col ach-col--preview">
        <button class="ach-preview" type="button" data-lightbox-open="${escapeHTML(item.id)}" aria-label="${escapeHTML(label)}">
          <span class="ach-preview__top">
            <span class="ach-pill ach-pill--star">${star}</span>
            <span class="ach-pill ach-pill--mode">${escapeHTML(item.mode)}</span>
            <span class="ach-pill ach-pill--year">${escapeHTML(item.year)}</span>
          </span>
          <span class="ach-frame-wrap">
            <span class="ach-frame${hasImage ? ' has-photo' : ''}" data-cert-frame style="--ach-accent: ${accent};">
              ${renderCertificate(item, 'preview')}
            </span>
            <span class="ach-preview__zoom">Perbesar ↗</span>
          </span>
          <span class="ach-preview__hint">
            <span class="ach-preview__hint-dot" aria-hidden="true"></span>
            <span data-cert-hint>${hint}</span>
          </span>
        </button>
      </div>
    `;
  }

  function renderDetailMarkup(item, position, total) {
    const credential = String(item.credentialId || '').trim();
    const qualifier = String(item.qualifier || '').trim();

    return `
      <div class="ach-col ach-col--detail">
        <div class="ach-detail__top">
          <span class="ach-detail__counter">${padNumber(position)} / ${padNumber(total)}</span>
          <span class="ach-detail__mode">${escapeHTML(item.mode)}</span>
        </div>

        <p class="ach-detail__category">${escapeHTML(item.category)}</p>
        <h3 class="ach-detail__title">${escapeHTML(item.title)}</h3>

        <div class="ach-detail__result">
          <span class="ach-result-badge">${escapeHTML(item.result)}</span>
          ${qualifier ? `<span class="ach-detail__qualifier">${escapeHTML(qualifier)}</span>` : ''}
        </div>

        <p class="ach-detail__desc">${escapeHTML(item.description)}</p>

        <dl class="ach-meta">
          <div>
            <dt>Penyelenggara</dt>
            <dd>${escapeHTML(item.organizer)}</dd>
          </div>
          <div>
            <dt>Tanggal</dt>
            <dd>${escapeHTML(item.date)}</dd>
          </div>
          ${credential ? `
            <div class="ach-meta__wide">
              <dt>ID Kredensial</dt>
              <dd>${escapeHTML(credential)}</dd>
            </div>
          ` : ''}
        </dl>

        <div class="ach-detail__actions">
          <button class="ach-cta" type="button" data-lightbox-open="${escapeHTML(item.id)}">
            <span>LIHAT SERTIFIKAT</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
              <path d="M7 17 17 7M8 7h9v9"></path>
            </svg>
          </button>

          <div class="ach-detail__nav">
            <button class="ach-round" type="button" data-feature-prev aria-label="Prestasi sebelumnya">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                <path d="M15 5l-7 7 7 7"></path>
              </svg>
            </button>
            <button class="ach-round" type="button" data-feature-next aria-label="Prestasi berikutnya">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
                <path d="M9 5l7 7-7 7"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderIndexMarkup(currentItem, list) {
    const entries = list.map((item) => {
      const copy = getAchievementCopy(item);
      const isActive = item.id === currentItem.id;
      const ordinal = ACHIEVEMENTS.findIndex((entry) => entry.id === item.id) + 1;

      return `
        <button class="ach-index__item${isActive ? ' is-active' : ''}" type="button" data-feature-select="${escapeHTML(item.id)}" aria-pressed="${isActive}">
          <span class="ach-index__num" aria-hidden="true">${padNumber(ordinal)}</span>
          <span class="ach-index__copy">
            <span class="ach-index__title">${escapeHTML(copy.indexTitle)}</span>
            <span class="ach-index__meta">${escapeHTML(copy.indexCategory)} · ${escapeHTML(copy.indexResult)} · ${escapeHTML(item.year)}</span>
          </span>
          <span class="ach-index__arrow" aria-hidden="true">↗</span>
        </button>
      `;
    }).join('');

    return `
      <aside class="ach-col ach-col--index" aria-label="Indeks penghargaan">
        <div class="ach-index__head">
          <span>INDEKS PENGHARGAAN</span>
          <span class="ach-index__count">${padNumber(list.length)} ENTRI</span>
        </div>

        <div class="ach-index__list">
          ${entries}
        </div>

        <p class="ach-index__note">Piagam ditampilkan apa adanya sesuai dokumen asli. Tidak ada hasil atau gelar yang dilebih-lebihkan.</p>
      </aside>
    `;
  }

  function renderShowcase() {
    if (!prestasiShowcase) {
      return;
    }

    const list = filteredAchievements.length ? filteredAchievements : ACHIEVEMENTS;
    let current = list.find((item) => item.id === selectedAchievementId);

    if (!current) {
      current = list[0];
      selectedAchievementId = current.id;
    }

    const position = list.indexOf(current) + 1;

    prestasiShowcase.innerHTML = `
      <article class="ach-showcase" aria-label="Prestasi terpilih">
        ${renderPreviewMarkup(current)}
        ${renderDetailMarkup(current, position, list.length)}
        ${renderIndexMarkup(current, list)}
      </article>
    `;

    bindImageFallbacks(prestasiShowcase);
  }

  function renderGallery() {
    if (!prestasiGallery) {
      return;
    }

    prestasiGallery.innerHTML = ACHIEVEMENTS.map((item) => {
      const copy = getAchievementCopy(item);
      const isActive = item.id === selectedAchievementId;
      const isMuted = activeFilter !== 'all' && !matchesFilter(item, activeFilter);
      const hasImage = Boolean(String(item.image || '').trim());
      const label = `${copy.indexTitle} — ${copy.indexResult} — ${item.year}${isMuted ? ' (di luar filter aktif)' : ''}. Tampilkan prestasi ini`;

      return `
        <button class="ach-mini${isActive ? ' is-active' : ''}${isMuted ? ' is-muted' : ''}" type="button" data-feature-select="${escapeHTML(item.id)}" aria-pressed="${isActive}" aria-label="${escapeHTML(label)}">
          <span class="ach-mini__thumb${hasImage ? ' has-photo' : ''}" data-cert-frame>
            ${renderCertificate(item, 'mini')}
          </span>
          <span class="ach-mini__body">
            <span class="ach-mini__title">${escapeHTML(copy.indexTitle)}</span>
            <span class="ach-mini__meta">
              <span class="ach-mini__result">${escapeHTML(copy.indexResult)}</span>
              <span class="ach-mini__year">${escapeHTML(item.year)}</span>
            </span>
          </span>
        </button>
      `;
    }).join('');

    bindImageFallbacks(prestasiGallery);
  }

  function findProject(id) {
    return PROJECTS.find((item) => item.id === id);
  }

  function renderProjectPlaceholder(item) {
    if (item.id === 'altera') {
      return `
        <div class="pj-visual pj-visual--altera">
          <span class="pj-orb"></span>
          <div class="pj-phones">
            <div class="pj-phone pj-phone--a">
              <span class="pj-phone__notch"></span>
              <span class="pj-phone__brand">ALTERA</span>
              <span class="pj-phone__lines"><i></i><i></i><i></i></span>
            </div>
            <div class="pj-phone pj-phone--b">
              <span class="pj-phone__notch"></span>
              <span class="pj-phone__label">Tryout AI</span>
              <span class="pj-phone__ring"></span>
            </div>
            <div class="pj-phone pj-phone--c">
              <span class="pj-phone__notch"></span>
              <span class="pj-phone__label">Habits</span>
              <span class="pj-phone__bars"><i></i><i></i><i></i><i></i></span>
            </div>
          </div>
        </div>
      `;
    }

    if (item.id === 'iotr-smartbell') {
      return `
        <div class="pj-visual pj-visual--iotr">
          <span class="pj-orb"></span>
          <div class="pj-iot">
            <div class="pj-esp">
              <span class="pj-esp__chip">ESP32</span>
            </div>
            <div class="pj-solar">
              <svg viewBox="0 0 48 48" fill="none" focusable="false">
                <circle cx="24" cy="17" r="7" stroke="#FFD447" stroke-width="2.5"></circle>
                <path d="M24 4v4M24 26v4M10 17h4M34 17h4M14 7l3 3M31 24l3 3M34 7l-3 3M17 24l-3 3" stroke="#FFD447" stroke-width="2.5" stroke-linecap="round"></path>
                <rect x="10" y="34" width="28" height="8" rx="2" fill="#FFFBF2" stroke="#181818" stroke-width="2"></rect>
                <path d="M17 34v8M24 34v8M31 34v8" stroke="#181818" stroke-width="1.4"></path>
              </svg>
              <span>PANEL SURYA</span>
            </div>
          </div>
          <div class="pj-sensors"><span>GAS</span><i>·</i><span>API</span><i>·</i><span>SUHU</span></div>
        </div>
      `;
    }

    if (item.id === 'tokobi') {
      return `
        <div class="pj-visual pj-visual--tokobi">
          <div class="pj-shop">
            <div class="pj-shop__bar">
              <span>TOKOBII</span>
              <span class="pj-shop__cart">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false"><circle cx="9" cy="20" r="1.6"></circle><circle cx="18" cy="20" r="1.6"></circle><path d="M3 4h2l2.5 11h11L21 8H6"></path></svg>
                2
              </span>
            </div>
            <div class="pj-shop__body">
              <div class="pj-product">
                <span class="pj-product__img"></span>
                <span class="pj-product__name"></span>
                <span class="pj-product__price"></span>
              </div>
              <div class="pj-product">
                <span class="pj-product__img"></span>
                <span class="pj-product__name"></span>
                <span class="pj-product__price"></span>
              </div>
              <div class="pj-shop__cta">PESAN</div>
            </div>
          </div>
        </div>
      `;
    }

    if (item.id === 'absen-qr') {
      return `
        <div class="pj-visual pj-visual--absenqr">
          <span class="pj-orb"></span>
          <div class="pj-qr">
            <div class="pj-qr__bar"><span>ABSEN QR</span><span>SMKN 17 JAKARTA</span></div>
            <div class="pj-qr__body">
              <div class="pj-qr__code" aria-hidden="true">
                <i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i></i>
                <i class="is-on"></i><i></i><i class="is-on"></i><i></i>
                <i class="is-on"></i><i class="is-on"></i><i></i><i class="is-on"></i>
                <i></i><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i>
              </div>
              <div class="pj-qr__info">
                <span>PRESENSI SISWA</span>
                <strong>Scan QR</strong>
                <em>Validasi Guru Wali Kelas</em>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="pj-visual pj-visual--backend">
        <div class="pj-term">
          <div class="pj-term__bar"><i></i><i></i><i></i><span>backend-pkl.go</span></div>
          <div class="pj-term__body">
            <p><span class="pj-term__prompt">$</span> go run ./cmd/api</p>
            <p class="pj-term__ok">200 OK <span>· listen :8080</span></p>
            <p class="pj-term__dim">GET /health 12ms</p>
            <p class="pj-term__dim">POST /v1/items 24ms</p>
            <p class="pj-term__cursor">▌</p>
          </div>
          <span class="pj-term__stamp">SCOPE TERVERIFIKASI</span>
        </div>
      </div>
    `;
  }

  function renderProjectMedia(item, context) {
    const imagePath = String(item.image || '').trim();
    const fit = item.imageFit === 'contain' ? 'contain' : 'cover';
    const placeholder = renderProjectPlaceholder(item);

    if (!imagePath) {
      return placeholder;
    }

    return `
      <span class="proyek__img-wrap${fit === 'contain' ? ' proyek__img-wrap--contain' : ''}">
        <img class="proyek__img" src="${escapeHTML(imagePath)}" alt="Tampilan proyek ${escapeHTML(item.judul)}"${imageSizeAttrs(imagePath)} loading="${context === 'modal' ? 'eager' : 'lazy'}" decoding="async" draggable="false" style="object-fit: ${fit};">
      </span>
      ${placeholder}
    `;
  }

  function bindProjectImageFallbacks(container) {
    if (!container) {
      return;
    }

    container.querySelectorAll('.proyek__img').forEach((image) => {
      const markLoaded = () => {
        const wrap = image.closest('.proyek__img-wrap');
        if (wrap) {
          wrap.classList.add('is-loaded');
        }
      };

      const markMissing = () => {
        const wrap = image.closest('.proyek__img-wrap');
        if (!wrap || wrap.classList.contains('is-missing')) {
          return;
        }

        wrap.classList.add('is-missing');

        const scope = wrap.closest('.proyek__frame') || wrap.closest('.proyek-modal__media');
        const caption = scope ? scope.querySelector('.proyek__caption-bar') : null;

        if (caption) {
          caption.classList.remove('proyek__caption-bar--image');
          caption.classList.add('proyek__caption-bar--placeholder');
          caption.innerHTML = '<span class="proyek__cap-main"><i class="proyek__cap-dot"></i>Visual proyek belum tersedia</span><span class="proyek__cap-side">LIHAT DETAIL</span>';
        }
      };

      image.addEventListener('error', markMissing, { once: true });
      image.addEventListener('load', markLoaded, { once: true });

      if (image.complete && image.naturalWidth > 0) {
        markLoaded();
      } else if (image.complete && image.naturalWidth === 0) {
        markMissing();
      }
    });
  }

  function renderProjects() {
    if (!proyekGrid || !proyekSection) {
      return;
    }

    const activeProyekFilter = proyekGrid.dataset.activeFilter || 'all';
    const list = PROJECTS.filter((item) => (
      activeProyekFilter === 'all'
      || (Array.isArray(item.tags) && item.tags.includes(activeProyekFilter))
    ));

    proyekGrid.innerHTML = list.map((item) => {
      const hasImage = Boolean(String(item.image || '').trim());
      const chipInk = item.chip === '#FFD447' ? '#181818' : '#FFFBF2';
      const metaKey = item.meta.fokus ? 'Fokus'
        : item.meta.konteks ? 'Konteks'
          : item.meta.capaian ? 'Capaian'
            : 'Peran';
      const metaValue = item.meta.fokus || item.meta.konteks || item.meta.capaian || item.meta.peran || '';
      const label = `Buka detail proyek ${item.judul}`;

      return `
        <article class="proyek__card" data-proyek-id="${escapeHTML(item.id)}">
          <div class="proyek__card-image">
            <span class="proyek__badge" aria-hidden="true">${escapeHTML(item.nomor)}</span>

            <div class="proyek__frame">
              <div class="proyek__window-bar">
                <span class="proyek__win-left">
                  <span class="proyek__dots" aria-hidden="true">
                    <i class="proyek__dot proyek__dot--orange"></i>
                    <i class="proyek__dot proyek__dot--yellow"></i>
                    <i class="proyek__dot proyek__dot--green"></i>
                  </span>
                  <span class="proyek__slug">${escapeHTML(item.slugTopBar)}</span>
                </span>
                <button class="proyek__win-detail" type="button" data-proyek-open="${escapeHTML(item.id)}">DETAIL ↗</button>
              </div>

              <div class="proyek__viewport" role="button" tabindex="0" data-proyek-open="${escapeHTML(item.id)}" aria-label="${escapeHTML(label)}">
                <div class="proyek__media-stack">
                  ${renderProjectMedia(item, 'card')}
                </div>
              </div>

              <div class="proyek__caption-bar ${hasImage ? 'proyek__caption-bar--image' : 'proyek__caption-bar--placeholder'}">
                <span class="proyek__cap-main"><i class="proyek__cap-dot"></i>${hasImage ? 'Dokumentasi / tampilan proyek' : 'Visual proyek belum tersedia'}</span>
                <span class="proyek__cap-side">${hasImage ? 'KLIK UNTUK DETAIL' : 'LIHAT DETAIL'}</span>
              </div>
            </div>
          </div>

          <div class="proyek__text-column">
            <div class="proyek__kicker-row">
              <span class="proyek__kicker-pill" style="--chip: ${escapeHTML(item.chip)}; --chip-ink: ${chipInk};">PROYEK ${escapeHTML(item.nomor)}</span>
              <span class="proyek__category">${escapeHTML(item.kategori)}</span>
            </div>

            <h3 class="proyek__title-text">${escapeHTML(item.judul)}<span class="proyek__accent" style="--accent: ${escapeHTML(item.accent)};">.</span></h3>

            <p class="proyek__tagline">${escapeHTML(item.tagline)}</p>
            <p class="proyek__desc-text">${escapeHTML(item.deskripsi)}</p>

            <ul class="proyek__stack">
              ${item.stack.map((skill) => `<li class="proyek__stack-chip">${escapeHTML(skill)}</li>`).join('')}
            </ul>

            <dl class="proyek__meta">
              <div>
                <dt>Jenis</dt>
                <dd>${escapeHTML(item.meta.jenis)}</dd>
              </div>
              <div>
                <dt>${metaKey}</dt>
                <dd>${escapeHTML(metaValue)}</dd>
              </div>
            </dl>

            <div class="proyek__actions">
              <button class="proyek__btn-primary" type="button" data-proyek-open="${escapeHTML(item.id)}">
                <span>LIHAT DETAIL</span>
                <span class="proyek__btn-arrow" aria-hidden="true">↗</span>
              </button>
              ${item.githubUrl ? `
                <a class="proyek__btn-secondary" href="${escapeHTML(item.githubUrl)}" target="_blank" rel="noopener noreferrer">GITHUB ↗</a>
              ` : ''}
              ${item.liveUrl ? `
                <a class="proyek__btn-secondary" href="${escapeHTML(item.liveUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.liveLabel || 'DEMO')} ↗</a>
              ` : ''}
              <span class="proyek__status-pill">${escapeHTML(item.status)}</span>
            </div>
          </div>
        </article>
      `;
    }).join('');

    bindProjectImageFallbacks(proyekGrid);
  }

  function syncProyekFilterButtons() {
    const activeProyekFilter = proyekGrid ? (proyekGrid.dataset.activeFilter || 'all') : 'all';

    proyekFilters.forEach((button) => {
      const isActive = button.dataset.proyekFilter === activeProyekFilter;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });
  }

  function initProyekFilterButtons() {
    if (!proyekGrid || !proyekFilters.length) {
      return;
    }

    proyekGrid.dataset.activeFilter = 'all';

    proyekFilters.forEach((button) => {
      button.addEventListener('click', () => {
        proyekGrid.dataset.activeFilter = button.dataset.proyekFilter;
        renderProjects();
        syncProyekFilterButtons();
      });
    });
  }

  function renderProyekModal() {
    const item = findProject(proyekModalId);
    if (!item || !proyekModalBody) {
      return;
    }

    const position = PROJECTS.findIndex((entry) => entry.id === item.id) + 1;
    const metaEntries = Object.entries(item.meta);
    const needsHonesty = /verifikasi|rahasia/i.test(item.status) || /kerahasiaan/i.test(item.deskripsi);

    if (proyekModalLabel) {
      proyekModalLabel.textContent = `FILE PROYEK / ${padNumber(position)}`;
    }

    proyekModalBody.innerHTML = `
      <div class="proyek-modal__media" data-proyek-id="${escapeHTML(item.id)}">
        <div class="proyek__media-stack">
          ${renderProjectMedia(item, 'modal')}
        </div>
      </div>

      ${item.gallery && item.gallery.length ? `
        <div class="proyek-modal__gallery">
          ${item.gallery.map((src) => `<img src="${escapeHTML(src)}" alt="Tangkapan layar tambahan ${escapeHTML(item.judul)}"${imageSizeAttrs(src)} loading="lazy" decoding="async">`).join('')}
        </div>
      ` : ''}

      <p class="proyek-modal__category">${escapeHTML(item.kategori)}</p>
      <h3 class="proyek-modal__title" id="proyekModalTitle">${escapeHTML(item.judul)}<span class="proyek__accent" style="--accent: ${escapeHTML(item.accent)};">.</span></h3>
      <p class="proyek-modal__tagline">${escapeHTML(item.tagline)}</p>
      <p class="proyek-modal__desc">${escapeHTML(item.deskripsi)}</p>

      <p class="proyek-modal__block-title">Sorotan Utama</p>
      <ul class="proyek-modal__highlights">
        ${item.highlights.map((point) => `<li class="proyek-modal__highlight">${escapeHTML(point)}</li>`).join('')}
      </ul>

      <div class="proyek-modal__stack">
        ${item.stack.map((skill) => `<span class="proyek-modal__stack-chip">${escapeHTML(skill)}</span>`).join('')}
      </div>

      <dl class="proyek-modal__meta">
        ${metaEntries.map(([key, value]) => `<div><dt>${escapeHTML(key)}</dt><dd>${escapeHTML(value)}</dd></div>`).join('')}
      </dl>

      <div class="proyek-modal__foot">
        <span class="proyek__status-pill">${escapeHTML(item.status)}</span>
        ${item.githubUrl ? `<a class="proyek-modal__github" href="${escapeHTML(item.githubUrl)}" target="_blank" rel="noopener noreferrer">Lihat di GitHub ↗</a>` : ''}
        ${item.liveUrl ? `<a class="proyek-modal__github" href="${escapeHTML(item.liveUrl)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.liveLabel || 'Lihat Demo')} ↗</a>` : ''}
      </div>

      ${needsHonesty ? '<p class="proyek-modal__honesty">Catatan kejujuran: cakupan yang dibagikan telah diverifikasi. Detail arsitektur internal, nama repositori, dan metrik perusahaan tidak dipublikasikan.</p>' : ''}
    `;

    bindProjectImageFallbacks(proyekModalBody);
  }

  function openProyekModal(id, trigger) {
    const item = findProject(id);
    if (!item || !proyekModal) {
      return;
    }

    if (!proyekModalOpen) {
      if (dokumentasiLightboxOpen) {
        closeDokumentasiLightbox(false);
      }

      proyekModalReturnFocus = trigger instanceof HTMLElement
        ? trigger
        : (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      proyekModalOpen = true;
      proyekModalId = id;

      proyekModal.classList.add('is-open');
      proyekModal.removeAttribute('inert');
      proyekModal.setAttribute('aria-hidden', 'false');
      syncScrollLock();
      renderProyekModal();

      window.setTimeout(() => {
        if (!proyekModalOpen) {
          return;
        }

        const closeButton = proyekModal.querySelector('.proyek-modal__close');
        if (closeButton) {
          closeButton.focus({ preventScroll: true });
        }
      }, 60);

      return;
    }

    proyekModalId = id;
    renderProyekModal();
  }

  function closeProyekModal(restoreFocus = true) {
    if (!proyekModalOpen || !proyekModal) {
      return;
    }

    proyekModalOpen = false;
    proyekModal.classList.remove('is-open');
    proyekModal.setAttribute('inert', '');
    proyekModal.setAttribute('aria-hidden', 'true');
    syncScrollLock();

    if (restoreFocus) {
      const fallback = proyekGrid ? proyekGrid.querySelector('[data-proyek-open]') : null;
      const destination = isUsableFocusTarget(proyekModalReturnFocus)
        ? proyekModalReturnFocus
        : (isUsableFocusTarget(fallback) ? fallback : null);

      if (destination) {
        destination.focus({ preventScroll: true });
      }
    }

    proyekModalReturnFocus = null;
  }

  function navigateProyekModal(direction) {
    if (!PROJECTS.length) {
      return;
    }

    const currentIndex = PROJECTS.findIndex((item) => item.id === proyekModalId);
    const baseIndex = currentIndex === -1 ? 0 : currentIndex;
    const nextItem = PROJECTS[(baseIndex + direction + PROJECTS.length) % PROJECTS.length];

    if (!nextItem) {
      return;
    }

    proyekModalId = nextItem.id;
    renderProyekModal();
  }

  function initProyek() {
    if (!proyekSection) {
      return;
    }

    renderProjects();
    initProyekFilterButtons();

    proyekSection.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) {
        return;
      }

      const trigger = event.target.closest('[data-proyek-open]');
      if (!trigger || !proyekSection.contains(trigger)) {
        return;
      }

      openProyekModal(trigger.dataset.proyekOpen, trigger);
    });

    proyekSection.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') {
        return;
      }

      const target = event.target instanceof Element
        ? event.target.closest('[data-proyek-open][role="button"]')
        : null;

      if (!target) {
        return;
      }

      event.preventDefault();
      openProyekModal(target.dataset.proyekOpen, target);
    });

    if (proyekModal) {
      proyekModal.querySelectorAll('[data-proyek-close]').forEach((button) => {
        button.addEventListener('click', () => closeProyekModal());
      });

      const prevButton = proyekModal.querySelector('[data-proyek-prev]');
      const nextButton = proyekModal.querySelector('[data-proyek-next]');

      if (prevButton) {
        prevButton.addEventListener('click', () => navigateProyekModal(-1));
      }

      if (nextButton) {
        nextButton.addEventListener('click', () => navigateProyekModal(1));
      }
    }
  }

  function getFilteredDokumentasi(filter = dokumentasiFilter) {
    return filter === 'all'
      ? DOKUMENTASI_ITEMS.slice()
      : DOKUMENTASI_ITEMS.filter((item) => item.kategori === filter);
  }

  function dokumentasiSizeAttrs(item) {
    return item.width && item.height
      ? ` width="${item.width}" height="${item.height}"`
      : '';
  }

  function bindDokumentasiFallbacks(container) {
    if (!container) {
      return;
    }

    container.querySelectorAll('.dokumentasi__card').forEach((card) => {
      const image = card.querySelector('img');
      if (!image) {
        return;
      }

      const markMissing = () => card.classList.add('is-missing');
      image.addEventListener('error', markMissing, { once: true });
      image.addEventListener('load', () => card.classList.remove('is-missing'), { once: true });

      if (image.complete && image.naturalWidth === 0) {
        markMissing();
      }
    });
  }

  function renderDokumentasiFilters() {
    if (!dokumentasiFilters) {
      return;
    }

    const categories = DOKUMENTASI_CATEGORIES.filter((category) => (
      DOKUMENTASI_ITEMS.some((item) => item.kategori === category)
    ));

    if (dokumentasiFilter !== 'all' && !categories.includes(dokumentasiFilter)) {
      dokumentasiFilter = 'all';
    }

    const buttons = [
      { value: 'all', label: `Semua (${DOKUMENTASI_ITEMS.length})` },
      ...categories.map((category) => ({
        value: category,
        label: `${category} (${DOKUMENTASI_ITEMS.filter((item) => item.kategori === category).length})`
      }))
    ];

    dokumentasiFilters.innerHTML = buttons.map((item) => {
      const isActive = item.value === dokumentasiFilter;

      return `
        <button class="dokumentasi__filter${isActive ? ' is-active' : ''}" type="button" data-dokumentasi-filter="${escapeHTML(item.value)}" aria-pressed="${isActive}">
          ${escapeHTML(item.label)}
        </button>
      `;
    }).join('');
  }

  function renderDokumentasi() {
    if (!dokumentasiGrid || !dokumentasiSection) {
      return;
    }

    const hasItems = DOKUMENTASI_ITEMS.length > 0;

    if (dokumentasiToolbar) {
      dokumentasiToolbar.hidden = !hasItems;
    }

    if (dokumentasiEmpty) {
      dokumentasiEmpty.hidden = hasItems;
    }

    dokumentasiGrid.hidden = !hasItems;

    if (dokumentasiNoteBadge) {
      dokumentasiNoteBadge.textContent = hasItems
        ? `${DOKUMENTASI_ITEMS.length} FOTO`
        : 'BELUM ADA FOTO';
    }

    if (dokumentasiNoteCopy) {
      dokumentasiNoteCopy.textContent = hasItems
        ? `${DOKUMENTASI_ITEMS.length} foto dokumentasi tercatat di arsip ini. Gunakan filter kategori atau klik foto untuk melihat detail.`
        : 'Slot dokumentasi sudah disiapkan. Foto akan muncul setelah data asli ditambahkan.';
    }

    if (!hasItems) {
      dokumentasiGrid.innerHTML = '';
      visibleDokumentasi = [];
      if (dokumentasiStatus) {
        dokumentasiStatus.textContent = '';
      }
      return;
    }

    renderDokumentasiFilters();
    visibleDokumentasi = getFilteredDokumentasi();

    if (dokumentasiStatus) {
      dokumentasiStatus.textContent = dokumentasiFilter === 'all'
        ? `${DOKUMENTASI_ITEMS.length} foto`
        : `${visibleDokumentasi.length} dari ${DOKUMENTASI_ITEMS.length} foto`;
    }

    dokumentasiGrid.innerHTML = visibleDokumentasi.map((item) => {
      const meta = [item.tanggal, item.lokasi].filter(Boolean);

      return `
        <button class="dokumentasi__card" type="button" data-docs-open="${escapeHTML(item.id)}">
          <span class="dokumentasi__photo">
            <img src="${escapeHTML(item.src)}" alt="${escapeHTML(item.alt)}"${dokumentasiSizeAttrs(item)} loading="lazy" decoding="async" draggable="false">
            <span class="dokumentasi__photo-fallback" aria-hidden="true"><span>FOTO BELUM TERSEDIA</span></span>
            <span class="dokumentasi__tag">${escapeHTML(item.kategori)}</span>
          </span>
          <span class="dokumentasi__card-body">
            <span class="dokumentasi__card-title">${escapeHTML(item.judul)}</span>
            ${item.deskripsi ? `<span class="dokumentasi__card-desc">${escapeHTML(item.deskripsi)}</span>` : ''}
            ${meta.length ? `<span class="dokumentasi__card-meta">${meta.map((value) => `<span>${escapeHTML(value)}</span>`).join('')}</span>` : ''}
            <span class="dokumentasi__card-cta"><span>LIHAT DOKUMENTASI</span><span aria-hidden="true">↗</span></span>
          </span>
        </button>
      `;
    }).join('');

    bindDokumentasiFallbacks(dokumentasiGrid);
  }

  function findDokumentasi(id) {
    return visibleDokumentasi.find((item) => item.id === id)
      || DOKUMENTASI_ITEMS.find((item) => item.id === id)
      || null;
  }

  function renderDokumentasiLightbox() {
    const item = findDokumentasi(dokumentasiLightboxId);
    if (!item) {
      return;
    }

    const list = visibleDokumentasi.length ? visibleDokumentasi : DOKUMENTASI_ITEMS;
    const index = list.findIndex((entry) => entry.id === item.id);
    const safeIndex = index === -1 ? 0 : index;

    if (docsLightboxCounter) {
      docsLightboxCounter.textContent = `${padNumber(safeIndex + 1)} / ${padNumber(list.length)}`;
    }

    if (docsLightboxBadge) {
      docsLightboxBadge.textContent = item.kategori;
    }

    if (docsLightboxTitle) {
      docsLightboxTitle.textContent = item.judul;
    }

    if (docsLightboxCategory) {
      docsLightboxCategory.textContent = item.kategori;
    }

    if (docsLightboxDateWrap) {
      docsLightboxDateWrap.hidden = !item.tanggal;
    }

    if (docsLightboxDate) {
      docsLightboxDate.textContent = item.tanggal;
    }

    if (docsLightboxLocationWrap) {
      docsLightboxLocationWrap.hidden = !item.lokasi;
    }

    if (docsLightboxLocation) {
      docsLightboxLocation.textContent = item.lokasi;
    }

    if (docsLightboxDesc) {
      docsLightboxDesc.textContent = item.deskripsi;
      docsLightboxDesc.hidden = !item.deskripsi;
    }

    if (docsLightboxPrev) {
      docsLightboxPrev.hidden = list.length < 2;
    }

    if (docsLightboxNext) {
      docsLightboxNext.hidden = list.length < 2;
    }

    if (docsLightboxImage) {
      const showImage = () => {
        docsLightboxImage.hidden = false;
        if (docsLightboxFallback) {
          docsLightboxFallback.hidden = true;
        }
      };
      const showFallback = () => {
        docsLightboxImage.hidden = true;
        if (docsLightboxFallback) {
          docsLightboxFallback.hidden = false;
        }
      };

      docsLightboxImage.onload = showImage;
      docsLightboxImage.onerror = showFallback;

      if (item.width && item.height) {
        docsLightboxImage.width = item.width;
        docsLightboxImage.height = item.height;
      } else {
        docsLightboxImage.removeAttribute('width');
        docsLightboxImage.removeAttribute('height');
      }

      docsLightboxImage.alt = item.alt;
      docsLightboxImage.hidden = true;
      if (docsLightboxFallback) {
        docsLightboxFallback.hidden = true;
      }

      docsLightboxImage.src = item.src;

      if (docsLightboxImage.complete) {
        if (docsLightboxImage.naturalWidth > 0) {
          showImage();
        } else {
          showFallback();
        }
      }
    }
  }

  function openDokumentasiLightbox(id, trigger) {
    const item = findDokumentasi(id);
    if (!item || !dokumentasiLightbox) {
      return;
    }

    if (!dokumentasiLightboxOpen) {
      if (drawerOpen) {
        closeDrawer(false);
      }

      if (paletteOpen) {
        closePalette(false);
      }

      if (lightboxOpen) {
        closeLightbox(false);
      }

      if (proyekModalOpen) {
        closeProyekModal(false);
      }

      dokumentasiLightboxReturnFocus = trigger instanceof HTMLElement
        ? trigger
        : (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      dokumentasiLightboxOpen = true;
      dokumentasiLightboxId = id;

      dokumentasiLightbox.classList.add('is-open');
      dokumentasiLightbox.removeAttribute('inert');
      dokumentasiLightbox.setAttribute('aria-hidden', 'false');
      syncScrollLock();
      renderDokumentasiLightbox();

      window.setTimeout(() => {
        if (!dokumentasiLightboxOpen) {
          return;
        }

        const closeButton = dokumentasiLightbox.querySelector('.lightbox__close');
        if (closeButton) {
          closeButton.focus({ preventScroll: true });
        }
      }, 70);

      return;
    }

    dokumentasiLightboxId = id;
    renderDokumentasiLightbox();
  }

  function closeDokumentasiLightbox(restoreFocus = true) {
    if (!dokumentasiLightboxOpen || !dokumentasiLightbox) {
      return;
    }

    dokumentasiLightboxOpen = false;
    dokumentasiLightbox.classList.remove('is-open');
    dokumentasiLightbox.setAttribute('inert', '');
    dokumentasiLightbox.setAttribute('aria-hidden', 'true');
    syncScrollLock();

    if (restoreFocus) {
      const fallback = dokumentasiGrid
        ? dokumentasiGrid.querySelector('[data-docs-open]')
        : null;
      const destination = isUsableFocusTarget(dokumentasiLightboxReturnFocus)
        ? dokumentasiLightboxReturnFocus
        : (isUsableFocusTarget(fallback) ? fallback : null);

      if (destination) {
        destination.focus({ preventScroll: true });
      }
    }

    dokumentasiLightboxReturnFocus = null;

    if (docsLightboxImage) {
      docsLightboxImage.onload = null;
      docsLightboxImage.onerror = null;
      docsLightboxImage.hidden = true;
      docsLightboxImage.removeAttribute('src');
    }

    if (docsLightboxFallback) {
      docsLightboxFallback.hidden = true;
    }
  }

  function navigateDokumentasiLightbox(direction) {
    const list = visibleDokumentasi.length ? visibleDokumentasi : DOKUMENTASI_ITEMS;
    if (!list.length) {
      return;
    }

    const currentIndex = list.findIndex((item) => item.id === dokumentasiLightboxId);
    const baseIndex = currentIndex === -1 ? 0 : currentIndex;
    const nextItem = list[(baseIndex + direction + list.length) % list.length];

    if (!nextItem) {
      return;
    }

    dokumentasiLightboxId = nextItem.id;
    renderDokumentasiLightbox();
  }

  function initDokumentasi() {
    if (!dokumentasiSection) {
      return;
    }

    renderDokumentasi();

    if (dokumentasiFilters) {
      dokumentasiFilters.addEventListener('click', (event) => {
        if (!(event.target instanceof Element)) {
          return;
        }

        const button = event.target.closest('[data-dokumentasi-filter]');
        if (!button || !dokumentasiFilters.contains(button)) {
          return;
        }

        dokumentasiFilter = button.dataset.dokumentasiFilter || 'all';
        renderDokumentasi();

        const activeButton = Array.from(
          dokumentasiFilters.querySelectorAll('[data-dokumentasi-filter]')
        ).find((entry) => entry.dataset.dokumentasiFilter === dokumentasiFilter);

        if (activeButton) {
          activeButton.focus({ preventScroll: true });
        }
      });
    }

    if (dokumentasiGrid) {
      dokumentasiGrid.addEventListener('click', (event) => {
        if (!(event.target instanceof Element)) {
          return;
        }

        const trigger = event.target.closest('[data-docs-open]');
        if (!trigger || !dokumentasiGrid.contains(trigger)) {
          return;
        }

        openDokumentasiLightbox(trigger.dataset.docsOpen, trigger);
      });
    }

    if (dokumentasiLightbox) {
      dokumentasiLightbox.querySelectorAll('[data-docs-close]').forEach((button) => {
        button.addEventListener('click', () => closeDokumentasiLightbox());
      });

      if (docsLightboxPrev) {
        docsLightboxPrev.addEventListener('click', () => navigateDokumentasiLightbox(-1));
      }

      if (docsLightboxNext) {
        docsLightboxNext.addEventListener('click', () => navigateDokumentasiLightbox(1));
      }
    }
  }

  function findCertification(id) {
    return CERTIFICATIONS.find((item) => item.id === id);
  }

  function renderCertificationThumb(cert) {
    return `
      <span class="cert-thumb" style="--ach-accent: ${escapeHTML(cert.accent || '#2B59FF')};">
        <span class="cert-thumb__inner">
          <span class="cert-thumb__bar"></span>
          <span class="cert-thumb__ribbon">SIAP DIISI</span>
          <span class="cert-thumb__org">${escapeHTML(cert.issuer)}</span>
          <span class="cert-thumb__title">${escapeHTML(cert.title)}</span>
          <span class="cert-thumb__rule"></span>
          <span class="cert-thumb__stamp">SLOT<br>FOTO</span>
        </span>
      </span>
    `;
  }

  function renderCertificationCertificate(cert, context) {
    const accent = escapeHTML(cert.accent || '#2B59FF');
    const credential = cert.credentialId ? escapeHTML(cert.credentialId) : 'Belum dicantumkan';

    const placeholder = `
      <span class="cert-ph cert-ph--full cert-ph--${escapeHTML(context)}" style="--ach-accent: ${accent};">
        <span class="cert-ph__shape"></span>
        <span class="cert-ph__shape cert-ph__shape--two"></span>
        <span class="cert-ph__top">
          <span class="cert-ph__tag">SERTIFIKAT / ${escapeHTML(cert.issued)}</span>
          <span class="cert-ph__tag cert-ph__tag--mode">${escapeHTML(cert.typeLabel)}</span>
        </span>
        <span class="cert-ph__center">
          <span class="cert-ph__organizer">${escapeHTML(cert.issuer)}</span>
          <span class="cert-ph__title">${escapeHTML(cert.title)}</span>
          <span class="cert-ph__result">${escapeHTML(cert.validity)}</span>
        </span>
        <span class="cert-ph__bottom">
          <span class="cert-ph__credentials">
            <span class="cert-ph__cred-label">ID KREDENSIAL</span>
            <span class="cert-ph__cred-value">${credential}</span>
          </span>
          <span class="cert-ph__stamp">
            <svg viewBox="0 0 100 100" fill="none" focusable="false">
              <polygon points="50,3 60,13 74,7 78,22 93,27 87,41 99,52 87,62 92,78 77,80 72,95 58,85 48,98 39,85 24,91 22,76 6,72 14,58 2,46 14,36 10,20 25,21 34,7" fill="#FFD447" stroke="#181818" stroke-width="3" stroke-linejoin="round"></polygon>
              <circle cx="50" cy="50" r="35" fill="#FFFBF2" stroke="#181818" stroke-width="2"></circle>
            </svg>
            <span class="cert-ph__stamp-text">SIMPAN<br>FOTO ASLI</span>
          </span>
        </span>
      </span>
    `;

    const imagePath = String(cert.image || '').trim();
    if (!imagePath) {
      return placeholder;
    }

    return `
      ${placeholder}
      <img class="cert-photo" src="${escapeHTML(imagePath)}" alt="Sertifikat ${escapeHTML(cert.title)}"${imageSizeAttrs(imagePath)} loading="${context === 'lightbox' ? 'eager' : 'lazy'}" decoding="async" draggable="false">
    `;
  }

  function renderCertifications() {
    if (!certGrid) {
      return;
    }

    const list = CERTIFICATIONS.filter((cert) => certFilter === 'all' || cert.type === certFilter);
    visibleCertifications = list;

    certGrid.innerHTML = list.map((cert) => {
      const hasImage = Boolean(String(cert.image || '').trim());
      const typeBg = cert.type === 'program' ? '#FFD447' : '#D23D1A';
      const typeInk = cert.type === 'program' ? '#181818' : '#FFFBF2';
      const issuerColor = cert.type === 'program' ? 'var(--orange)' : 'var(--blue)';
      const label = `Perbesar sertifikat ${cert.title}`;

      return `
        <article class="cert-card" data-cert-id="${escapeHTML(cert.id)}">
          <button class="cert-card__media${hasImage ? ' has-photo' : ''}" type="button" data-cert-open="${escapeHTML(cert.id)}" aria-label="${escapeHTML(label)}" data-cert-frame>
            ${renderCertificationThumb(cert)}
            ${hasImage ? `<img class="cert-photo" src="${escapeHTML(cert.image)}" alt="Sertifikat ${escapeHTML(cert.title)}"${imageSizeAttrs(cert.image)} loading="lazy" decoding="async" draggable="false">` : ''}
            <span class="cert-card__zoom">Perbesar ↗</span>
          </button>

          <div class="cert-card__body">
            <div class="cert-card__meta">
              <span class="cert-card__type" style="--type-bg: ${typeBg}; --type-ink: ${typeInk};">${escapeHTML(cert.typeLabel)}</span>
              <span class="cert-card__issued">${escapeHTML(cert.issued)}</span>
            </div>

            <h4 class="cert-card__title">${escapeHTML(cert.title)}</h4>
            <p class="cert-card__issuer" style="--issuer-color: ${issuerColor};">${escapeHTML(cert.issuer)}</p>

            ${cert.credentialId ? `
              <div class="cert-card__credential">
                <code>${escapeHTML(cert.credentialId)}</code>
                <button class="cert-card__copy" type="button" data-copy-credential="${escapeHTML(cert.credentialId)}">Salin</button>
              </div>
            ` : ''}

            <div class="cert-card__bottom">
              <span class="cert-card__validity">${escapeHTML(cert.validity)}</span>
              <span class="cert-card__actions">
                <button class="cert-card__open" type="button" data-cert-open="${escapeHTML(cert.id)}">Lihat ↗</button>
                ${cert.credentialUrl ? `<a class="cert-card__cred-link" href="${escapeHTML(cert.credentialUrl)}" target="_blank" rel="noopener noreferrer">Kredensial ↗</a>` : ''}
              </span>
            </div>
          </div>
        </article>
      `;
    }).join('');

    bindImageFallbacks(certGrid);
  }

  function getCertificationList() {
    const visible = visibleCertifications.length ? visibleCertifications : CERTIFICATIONS;

    if (visible.some((item) => item.id === lightboxId)) {
      return visible.slice();
    }

    return CERTIFICATIONS.slice();
  }

  function renderCertificationLightbox() {
    const cert = findCertification(lightboxId);
    if (!cert || !lightboxCanvas) {
      return;
    }

    const list = getCertificationList();
    const position = Math.max(0, list.findIndex((entry) => entry.id === cert.id));
    const hasImage = Boolean(String(cert.image || '').trim());
    const hasCredential = Boolean(String(cert.credentialId || '').trim());

    if (lightboxTitle) {
      lightboxTitle.textContent = cert.title;
    }

    if (lightboxCounter) {
      lightboxCounter.textContent = `${padNumber(position + 1)} / ${padNumber(list.length)}`;
    }

    if (lightboxBadge) {
      lightboxBadge.textContent = hasImage ? 'FOTO ASLI' : 'PRATINJAU SERTIFIKAT';
      lightboxBadge.classList.toggle('is-photo', hasImage);
    }

    if (lightboxOrganizer) {
      lightboxOrganizer.textContent = cert.issuer;
    }

    if (lightboxResult) {
      lightboxResult.textContent = cert.validity;
    }

    if (lightboxDate) {
      lightboxDate.textContent = cert.issued;
    }

    if (lightboxResultLabel) {
      lightboxResultLabel.textContent = 'Masa Berlaku';
    }

    if (lightboxDateLabel) {
      lightboxDateLabel.textContent = 'Terbit';
    }

    if (lightboxCredentialWrap) {
      lightboxCredentialWrap.hidden = !hasCredential;
    }

    if (lightboxCredential) {
      lightboxCredential.textContent = hasCredential ? cert.credentialId : '';
    }

    lightboxCanvas.innerHTML = renderCertificationCertificate(cert, 'lightbox');

    bindImageFallbacks(lightboxCanvas, () => {
      if (lightboxBadge) {
        lightboxBadge.textContent = 'FILE FOTO TIDAK DITEMUKAN';
        lightboxBadge.classList.remove('is-photo');
      }
    });

    setLightboxZoom(1, { resetScroll: true });
  }

  let toastTimer = null;

  function showToast(message) {
    if (!copyToast) {
      return;
    }

    copyToast.textContent = message;
    copyToast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => copyToast.classList.remove('is-visible'), 2200);
  }

  function copyText(value, successMessage, fallbackLabel) {
    const text = String(value || '');

    const fallbackCopy = () => {
      try {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        area.remove();
        showToast(successMessage);
      } catch (error) {
        showToast(`${fallbackLabel}: ${text}`);
      }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(successMessage))
        .catch(fallbackCopy);
    } else {
      fallbackCopy();
    }
  }

  function copyCredential(value) {
    copyText(value, 'ID kredensial disalin!', 'ID kredensial');
  }

  function copyEmail(value) {
    copyText(value, 'Alamat email disalin!', 'Email');
  }

  function initSertifikasi() {
    if (!sertifikasiSection) {
      return;
    }

    renderCertifications();

    certFilters.forEach((button) => {
      button.addEventListener('click', () => {
        certFilter = button.dataset.certFilter;

        certFilters.forEach((btn) => {
          const isActive = btn === button;
          btn.classList.toggle('is-active', isActive);
          btn.setAttribute('aria-pressed', String(isActive));
        });

        renderCertifications();
      });
    });

    sertifikasiSection.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) {
        return;
      }

      const copyButton = event.target.closest('[data-copy-credential]');
      if (copyButton) {
        copyCredential(copyButton.dataset.copyCredential);
        return;
      }

      const openButton = event.target.closest('[data-cert-open]');
      if (openButton) {
        openLightbox(openButton.dataset.certOpen, openButton, 'certifications');
      }
    });
  }

  function updateGalleryState() {
    if (!prestasiGallery) {
      return;
    }

    prestasiGallery.querySelectorAll('[data-feature-select]').forEach((button) => {
      const id = button.dataset.featureSelect;
      const item = findAchievement(id);
      const isActive = id === selectedAchievementId;
      const isMuted = Boolean(item)
        && activeFilter !== 'all'
        && !matchesFilter(item, activeFilter);
      const label = item
        ? `Tampilkan ${item.title} — ${item.result}${isMuted ? ' (di luar filter aktif)' : ''}`
        : '';

      button.classList.toggle('is-active', isActive);
      button.classList.toggle('is-muted', isMuted);
      button.setAttribute('aria-pressed', String(isActive));

      if (label) {
        button.setAttribute('aria-label', label);
      }
    });
  }

  function renderStats() {
    if (statEntries) {
      statEntries.textContent = padNumber(ACHIEVEMENTS.length);
    }

    if (statEvents) {
      const events = new Set(
        ACHIEVEMENTS.map((item) => `${item.organizer.trim().toLowerCase()}__${item.year}`)
      ).size;
      statEvents.textContent = padNumber(events);
    }

    if (statOffline) {
      statOffline.textContent = padNumber(ACHIEVEMENTS.filter((item) => item.tags.includes('offline')).length);
    }

    prestasiFilters.forEach((button) => {
      const filter = button.dataset.prestasiFilter;
      const count = ACHIEVEMENTS.filter((item) => matchesFilter(item, filter)).length;
      const countLabel = button.querySelector('[data-filter-count]');

      if (countLabel) {
        countLabel.textContent = `(${count})`;
      }
    });
  }

  function syncFilterButtons() {
    prestasiFilters.forEach((button) => {
      const isActive = button.dataset.prestasiFilter === activeFilter;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });
  }

  function announcePrestasi(message) {
    if (prestasiStatus) {
      prestasiStatus.textContent = message;
    }
  }

  function applyFilter(filter) {
    activeFilter = filter;
    filteredAchievements = ACHIEVEMENTS.filter((item) => matchesFilter(item, filter));

    if (!filteredAchievements.some((item) => item.id === selectedAchievementId)) {
      selectedAchievementId = filteredAchievements.length
        ? filteredAchievements[0].id
        : ACHIEVEMENTS[0].id;
    }

    syncFilterButtons();
    renderShowcase();
    renderGallery();

    const current = findAchievement(selectedAchievementId);
    const filterNames = {
      all: 'semua',
      offline: 'luring',
      nasional: 'nasional',
      online: 'daring'
    };

    if (current) {
      announcePrestasi(`Filter ${filterNames[filter] || filter}: ${filteredAchievements.length} entri. Menampilkan ${current.title}.`);
    }
  }

  function selectAchievement(id, options = {}) {
    const item = findAchievement(id);
    if (!item) {
      return;
    }

    const resetsFilter = activeFilter !== 'all' && !matchesFilter(item, activeFilter);

    if (resetsFilter) {
      activeFilter = 'all';
      filteredAchievements = ACHIEVEMENTS.slice();
      syncFilterButtons();
    }

    selectedAchievementId = id;
    renderShowcase();

    if (resetsFilter) {
      renderGallery();
    } else {
      updateGalleryState();
    }

    announcePrestasi(`Menampilkan ${item.title} — ${item.result}.`);

    if (options.focusSelector) {
      window.requestAnimationFrame(() => {
        const target = document.querySelector(options.focusSelector);
        if (target instanceof HTMLElement && isUsableFocusTarget(target)) {
          target.focus({ preventScroll: true });
        }
      });
    }
  }

  function cycleAchievement(direction, focusSelector) {
    if (!filteredAchievements.length) {
      return;
    }

    const currentIndex = filteredAchievements.findIndex((item) => item.id === selectedAchievementId);
    const baseIndex = currentIndex === -1 ? 0 : currentIndex;
    const nextIndex = (baseIndex + direction + filteredAchievements.length) % filteredAchievements.length;
    const nextItem = filteredAchievements[nextIndex];

    selectAchievement(nextItem.id, { focusSelector });
  }

  function getLightboxList() {
    if (lightboxMode === 'certifications') {
      return getCertificationList();
    }

    const current = findAchievement(lightboxId);

    if (current && filteredAchievements.some((item) => item.id === current.id)) {
      return filteredAchievements.slice();
    }

    return ACHIEVEMENTS.slice();
  }

  function setLightboxZoom(value, options = {}) {
    if (!lightboxCanvas) {
      return;
    }

    const next = Math.min(
      LIGHTBOX_MAX_ZOOM,
      Math.max(LIGHTBOX_MIN_ZOOM, Math.round(value * 100) / 100)
    );

    lightboxZoom = next;
    lightboxCanvas.style.setProperty('--zoom', String(next));

    if (lightboxZoomValue) {
      lightboxZoomValue.textContent = `${Math.round(next * 100)}%`;
    }

    if (lightboxZoomOut) {
      lightboxZoomOut.disabled = next <= LIGHTBOX_MIN_ZOOM;
    }

    if (lightboxZoomIn) {
      lightboxZoomIn.disabled = next >= LIGHTBOX_MAX_ZOOM;
    }

    if (!lightboxViewport) {
      return;
    }

    if (options.resetScroll) {
      lightboxViewport.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    } else if (options.center) {
      window.setTimeout(() => {
        if (!lightboxOpen) {
          return;
        }

        lightboxViewport.scrollLeft = Math.max(
          0,
          (lightboxViewport.scrollWidth - lightboxViewport.clientWidth) / 2
        );
        lightboxViewport.scrollTop = Math.max(
          0,
          (lightboxViewport.scrollHeight - lightboxViewport.clientHeight) / 2
        );
      }, 240);
    }
  }

  function renderLightbox() {
    if (!lightbox || !lightboxCanvas || !lightboxTitle || !lightboxId) {
      return;
    }

    if (lightboxMode === 'certifications') {
      renderCertificationLightbox();
      return;
    }

    if (lightboxResultLabel) {
      lightboxResultLabel.textContent = 'Hasil';
    }

    if (lightboxDateLabel) {
      lightboxDateLabel.textContent = 'Tanggal';
    }

    const item = findAchievement(lightboxId);
    if (!item) {
      return;
    }

    const list = getLightboxList();
    const position = Math.max(0, list.findIndex((entry) => entry.id === item.id));
    const hasImage = Boolean(String(item.image || '').trim());
    const hasCredential = Boolean(String(item.credentialId || '').trim());

    lightboxTitle.textContent = item.title;

    if (lightboxCounter) {
      lightboxCounter.textContent = `${padNumber(position + 1)} / ${padNumber(list.length)}`;
    }

    if (lightboxBadge) {
      lightboxBadge.textContent = hasImage ? 'FOTO ASLI' : 'PRATINJAU SERTIFIKAT';
      lightboxBadge.classList.toggle('is-photo', hasImage);
    }

    if (lightboxOrganizer) {
      lightboxOrganizer.textContent = item.organizer;
    }

    if (lightboxResult) {
      lightboxResult.textContent = item.result;
    }

    if (lightboxDate) {
      lightboxDate.textContent = item.date;
    }

    if (lightboxCredentialWrap) {
      lightboxCredentialWrap.hidden = !hasCredential;
    }

    if (lightboxCredential) {
      lightboxCredential.textContent = hasCredential ? item.credentialId : '';
    }

    lightboxCanvas.innerHTML = renderCertificate(item, 'lightbox');

    bindImageFallbacks(lightboxCanvas, () => {
      if (lightboxBadge) {
        lightboxBadge.textContent = 'FILE FOTO TIDAK DITEMUKAN';
        lightboxBadge.classList.remove('is-photo');
      }
    });

    setLightboxZoom(1, { resetScroll: true });
  }

  function openLightbox(id, trigger, mode = 'achievements') {
    const item = mode === 'certifications' ? findCertification(id) : findAchievement(id);
    if (!item || !lightbox) {
      return;
    }

    if (!lightboxOpen) {
      if (drawerOpen) {
        closeDrawer(false);
      }

      if (paletteOpen) {
        closePalette(false);
      }

      if (proyekModalOpen) {
        closeProyekModal(false);
      }

      if (dokumentasiLightboxOpen) {
        closeDokumentasiLightbox(false);
      }

      lightboxReturnFocus = trigger instanceof HTMLElement
        ? trigger
        : (document.activeElement instanceof HTMLElement ? document.activeElement : null);
      lightboxMode = mode;
      lightboxOpen = true;
      lightboxId = id;

      lightbox.classList.add('is-open');
      lightbox.removeAttribute('inert');
      lightbox.setAttribute('aria-hidden', 'false');
      syncScrollLock();
      renderLightbox();

      window.setTimeout(() => {
        if (!lightboxOpen) {
          return;
        }

        const closeButton = lightbox.querySelector('.lightbox__close');
        if (closeButton) {
          closeButton.focus({ preventScroll: true });
        }
      }, 70);

      return;
    }

    lightboxMode = mode;
    lightboxId = id;
    renderLightbox();
  }

  function closeLightbox(restoreFocus = true) {
    if (!lightboxOpen || !lightbox) {
      return;
    }

    lightboxOpen = false;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('inert', '');
    lightbox.setAttribute('aria-hidden', 'true');
    setLightboxZoom(1, { resetScroll: true });
    syncScrollLock();

    if (restoreFocus) {
      const fallback = prestasiShowcase
        ? prestasiShowcase.querySelector('[data-lightbox-open]')
        : null;
      const destination = isUsableFocusTarget(lightboxReturnFocus)
        ? lightboxReturnFocus
        : (isUsableFocusTarget(fallback) ? fallback : null);

      if (destination) {
        destination.focus({ preventScroll: true });
      }
    }

    lightboxReturnFocus = null;
    lightboxMode = 'achievements';
  }

  function navigateLightbox(direction) {
    const list = getLightboxList();
    if (!list.length) {
      return;
    }

    const currentIndex = list.findIndex((item) => item.id === lightboxId);
    const baseIndex = currentIndex === -1 ? 0 : currentIndex;
    const nextIndex = (baseIndex + direction + list.length) % list.length;
    const nextItem = list[nextIndex];

    if (!nextItem) {
      return;
    }

    lightboxId = nextItem.id;
    renderLightbox();
  }

  const JOURNEY_PHASE_COLORS = {
    'AWAL MULA': '#D23D1A',
    'PENDIDIKAN': '#2B59FF',
    'PELATIHAN': '#FFD447',
    'ORGANISASI & SKILL': '#2B7A5D',
    'PROSES BELAJAR': '#FFB89E',
    'KOMPETISI': '#2B59FF',
    'SERTIFIKASI': '#2B7A5D',
    'KARYA & KOMUNITAS': '#FFB89E',
    'SERTIFIKASI & BEASISWA': '#FFD447',
    'ROBOTIKA & IOT': '#2B7A5D',
    'PKL / INDUSTRI': '#181818'
  };

  const getJourneyPhaseInk = (background) => (
    background === '#FFD447' || background === '#FFB89E' ? '#181818' : '#FFFBF2'
  );

  function findJourney(id) {
    return JOURNEY.find((item) => item.id === id);
  }

  function renderJourney() {
    if (!journeyList) {
      return;
    }

    visibleJourney = JOURNEY.filter((item) => (
      journeyFilter === 'all'
      || (Array.isArray(item.groups) && item.groups.includes(journeyFilter))
    ));

    if (!visibleJourney.some((item) => item.id === activeJourneyId)) {
      activeJourneyId = visibleJourney.length ? visibleJourney[0].id : null;
    }

    journeyList.innerHTML = visibleJourney.map((item) => {
      const phaseBg = JOURNEY_PHASE_COLORS[item.phase] || '#FFD447';
      const phaseInk = getJourneyPhaseInk(phaseBg);
      const isActive = item.id === activeJourneyId;
      const highlightClass = item.highlight === 'SEDANG BERJALAN'
        ? 'journey-step__highlight--live'
        : 'journey-step__highlight--award';

      return `
        <article class="journey-step${isActive ? ' is-active' : ''}" data-journey-id="${escapeHTML(item.id)}" data-step="${escapeHTML(item.step)}">
          <button class="journey-step__marker" type="button" data-journey-activate="${escapeHTML(item.id)}" aria-label="Aktifkan langkah ${escapeHTML(item.step)}: ${escapeHTML(item.title)}"${isActive ? ' aria-current="step"' : ''}>
            ${escapeHTML(item.step)}
            ${item.isAward ? '<i class="journey-step__star" aria-hidden="true">★</i>' : ''}
            ${item.isCurrent ? '<i class="journey-step__live" aria-hidden="true"></i>' : ''}
          </button>

          <div class="journey-step__card">
            ${item.image ? `
              <span class="journey-step__photo">
                <img src="${escapeHTML(item.image)}" alt="Dokumentasi langkah ${escapeHTML(item.step)}"${imageSizeAttrs(item.image)} loading="lazy" decoding="async">
              </span>
            ` : ''}

            <div class="journey-step__head">
              <span class="journey-step__index">LANGKAH ${escapeHTML(item.step)}</span>
              <span class="journey-step__badges">
                <span class="journey-step__phase" style="--phase-bg: ${phaseBg}; --phase-ink: ${phaseInk};">${escapeHTML(item.phase)}</span>
                <span class="journey-step__date">${escapeHTML(item.dateLabel)}</span>
              </span>
            </div>

            <h3 class="journey-step__title">${escapeHTML(item.title)}</h3>

            ${item.highlight ? `<span class="journey-step__highlight ${highlightClass}">${escapeHTML(item.highlight)}</span>` : ''}

            <p class="journey-step__desc">${escapeHTML(item.desc)}</p>

            <div class="journey-step__foot">
              <ul class="journey-step__tags">
                ${item.tags.map((tag) => `<li>${escapeHTML(tag)}</li>`).join('')}
              </ul>
              ${item.link ? `<a class="journey-step__link" href="${escapeHTML(item.link.href)}">${escapeHTML(item.link.label)} ↗</a>` : ''}
            </div>
          </div>
        </article>
      `;
    }).join('');

    journeyList.querySelectorAll('.journey-step__photo img').forEach((image) => {
      bindOptionalImage(image, () => image.closest('.journey-step__photo')?.remove());
    });

    updateJourneyCounter();
    updateJourneyRail();
  }

  function updateJourneyCounter() {
    const total = visibleJourney.length;
    const index = visibleJourney.findIndex((item) => item.id === activeJourneyId);
    const position = index === -1 ? 0 : index;
    const item = visibleJourney[position];

    if (!item) {
      return;
    }

    if (journeyCounterCurrent) {
      journeyCounterCurrent.textContent = padNumber(position + 1);
    }

    if (journeyCounterTotal) {
      journeyCounterTotal.textContent = padNumber(total);
    }

    if (journeyCounterPhase) {
      journeyCounterPhase.textContent = item.phase;
    }

    if (journeyCounterDate) {
      journeyCounterDate.textContent = item.dateLabel;
    }

    if (journeyCounterTitle) {
      journeyCounterTitle.textContent = item.shortLabel || item.title;
    }

    if (journeyCounterFill) {
      journeyCounterFill.style.width = `${((position + 1) / total) * 100}%`;

      const progress = journeyCounterFill.closest('[role="progressbar"]');
      if (progress) {
        progress.setAttribute('aria-valuemax', String(total));
        progress.setAttribute('aria-valuenow', String(position + 1));
      }
    }

    if (journeyPrevButton) {
      journeyPrevButton.disabled = position <= 0;
    }

    if (journeyNextButton) {
      journeyNextButton.disabled = position >= total - 1;
    }
  }

  function updateJourneyRail() {
    if (!journeyRailFill || !journeyList) {
      return;
    }

    const rail = journeyRailFill.parentElement;
    const marker = journeyList.querySelector('.journey-step.is-active .journey-step__marker');

    if (!rail || !marker) {
      journeyRailFill.style.height = '0px';
      return;
    }

    const railRect = rail.getBoundingClientRect();
    const markerRect = marker.getBoundingClientRect();
    const height = (markerRect.top + markerRect.height / 2) - railRect.top;

    journeyRailFill.style.height = `${Math.max(0, Math.min(railRect.height, height))}px`;
  }

  function activateJourney(id, options = {}) {
    if (!findJourney(id)) {
      return;
    }

    if (id === activeJourneyId && !options.scroll) {
      return;
    }

    activeJourneyId = id;

    if (journeyList) {
      journeyList.querySelectorAll('.journey-step').forEach((step) => {
        const isActive = step.dataset.journeyId === id;
        step.classList.toggle('is-active', isActive);

        const marker = step.querySelector('.journey-step__marker');
        if (marker) {
          if (isActive) {
            marker.setAttribute('aria-current', 'step');
          } else {
            marker.removeAttribute('aria-current');
          }
        }
      });
    }

    updateJourneyCounter();
    updateJourneyRail();

    if (options.scroll) {
      journeyScrollLockUntil = Date.now() + 900;
      const step = journeyList ? journeyList.querySelector(`.journey-step[data-journey-id="${id}"]`) : null;
      if (step) {
        step.scrollIntoView({ behavior: getScrollBehavior(), block: 'center' });
      }
    }
  }

  function moveJourney(direction) {
    const index = visibleJourney.findIndex((item) => item.id === activeJourneyId);
    const nextItem = visibleJourney[index + direction];

    if (nextItem) {
      activateJourney(nextItem.id, { scroll: true });
    }
  }

  function handleJourneyScroll() {
    if (journeyFrame !== null || !journeySection || !journeyList) {
      return;
    }

    journeyFrame = window.requestAnimationFrame(() => {
      journeyFrame = null;
      const sectionRect = journeySection.getBoundingClientRect();

      if (sectionRect.bottom < 0 || sectionRect.top > window.innerHeight) {
        return;
      }

      if (Date.now() < journeyScrollLockUntil) {
        updateJourneyRail();
        return;
      }

      const center = window.innerHeight / 2;
      const steps = Array.from(journeyList.querySelectorAll('.journey-step'));
      let best = steps[0] || null;

      steps.forEach((step) => {
        if (step.getBoundingClientRect().top <= center) {
          best = step;
        }
      });

      if (best && best.dataset.journeyId !== activeJourneyId) {
        activateJourney(best.dataset.journeyId);
      } else {
        updateJourneyRail();
      }
    });
  }

  function initJourney() {
    if (!journeySection) {
      return;
    }

    renderJourney();

    journeyFilters.forEach((button) => {
      button.addEventListener('click', () => {
        journeyFilter = button.dataset.journeyFilter;

        journeyFilters.forEach((btn) => {
          const isActive = btn === button;
          btn.classList.toggle('is-active', isActive);
          btn.setAttribute('aria-pressed', String(isActive));
        });

        activeJourneyId = null;
        renderJourney();
      });
    });

    if (journeyList) {
      journeyList.addEventListener('click', (event) => {
        if (!(event.target instanceof Element)) {
          return;
        }

        if (event.target.closest('a')) {
          return;
        }

        const activateTarget = event.target.closest('[data-journey-activate]');
        if (activateTarget) {
          activateJourney(activateTarget.dataset.journeyActivate, { scroll: true });
          return;
        }

        const card = event.target.closest('.journey-step__card');
        const step = card ? card.closest('.journey-step') : null;
        if (step) {
          activateJourney(step.dataset.journeyId, { scroll: true });
        }
      });

      journeyList.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') {
          return;
        }

        const target = event.target instanceof Element
          ? event.target.closest('[data-journey-activate]')
          : null;

        if (!target) {
          return;
        }

        event.preventDefault();
        activateJourney(target.dataset.journeyActivate, { scroll: true });
      });
    }

    journeySection.addEventListener('click', (event) => {
      const link = event.target instanceof Element
        ? event.target.closest('a[href^="#"]')
        : null;

      if (!link) {
        return;
      }

      event.preventDefault();
      navigateTo(link.getAttribute('href'));
    });

    if (journeyPrevButton) {
      journeyPrevButton.addEventListener('click', () => moveJourney(-1));
    }

    if (journeyNextButton) {
      journeyNextButton.addEventListener('click', () => moveJourney(1));
    }

    window.addEventListener('scroll', handleJourneyScroll, { passive: true });
    window.addEventListener('resize', updateJourneyRail);
    handleJourneyScroll();
  }

  const isPlaceholderEmail = (email) => {
    const value = String(email || '').trim();
    return !value || /example\.com/i.test(value);
  };
  
  function socialIcon(id) {
    const icons = {
      github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 3.8 5.4 4.1 5.4 4.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 10.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V22"></path></svg>',
      linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V8h4v2a5 5 0 0 1 2-2Z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>',
      instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="2" y="2" width="20" height="20" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1"></circle></svg>'
    };

    return icons[id] || '';
  }

  function renderContactSocials() {
    if (contactSocialList) {
      contactSocialList.innerHTML = CONTACT_CONFIG.socials.map((social) => `
        <a class="contact-social" href="${escapeHTML(social.url)}" target="_blank" rel="noopener noreferrer" style="--social-accent: ${escapeHTML(social.accent)}; --social-ink: ${escapeHTML(social.iconColor)};">
          <span class="contact-social__icon">${socialIcon(social.id)}</span>
          <span class="contact-social__copy">
            <span class="contact-social__label">${escapeHTML(social.label)}</span>
            <span class="contact-social__handle">${escapeHTML(social.handle)} · ${escapeHTML(social.note)}</span>
          </span>
          <span class="contact-social__arrow" aria-hidden="true">↗</span>
        </a>
      `).join('');
    }

    if (footerSocials) {
      footerSocials.innerHTML = CONTACT_CONFIG.socials.map((social) => (
        `<a class="footer-social-pill" href="${escapeHTML(social.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(social.label)}</a>`
      )).join('');
    }
  }

  function initContact() {
    const email = String(CONTACT_CONFIG.email || '');
    const placeholder = isPlaceholderEmail(email);

    if (contactEmailText) {
      contactEmailText.textContent = email;
    }

    if (contactEmailBadge) {
      contactEmailBadge.textContent = placeholder ? 'PLACEHOLDER' : 'EMAIL AKTIF';
      contactEmailBadge.classList.toggle('is-active', !placeholder);
    }

    if (contactEmailNote) {
      contactEmailNote.textContent = placeholder
        ? 'Alamat email belum diisi. Silakan hubungi melalui tautan sosial di samping.'
        : '';
      contactEmailNote.hidden = !placeholder;
    }

    if (emailMailto) {
      emailMailto.href = `mailto:${email}`;
    }

    document.querySelectorAll('[data-copy-email]').forEach((button) => {
      button.addEventListener('click', () => copyEmail(email));
    });

    renderContactSocials();

    if (footerYear) {
      footerYear.textContent = String(new Date().getFullYear() || 2026);
    }

    if (footerBrand) {
      let clicks = 0;
      let timer = null;

      footerBrand.addEventListener('click', () => {
        clicks += 1;
        window.clearTimeout(timer);
        timer = window.setTimeout(() => { clicks = 0; }, 1000);

        if (clicks >= 3) {
          clicks = 0;
          if (footerEasterEgg) {
            footerEasterEgg.hidden = false;
          }
        }
      });
    }
  }

  // ============================================================
  // MEDIA HALAMAN (pages/*/foto.js)
  // ------------------------------------------------------------
  // File config di pages/ mengisi window.PORTFOLIO_MEDIA sebelum
  // script.js berjalan. Nilai kosong diabaikan sehingga placeholder
  // bawaan tetap tampil.
  // ============================================================
  const getMediaConfig = () => (
    window.PORTFOLIO_MEDIA && typeof window.PORTFOLIO_MEDIA === 'object' ? window.PORTFOLIO_MEDIA : {}
  );

  const MEDIA_ABSOLUTE_PATTERN = /^(https?:\/\/|data:|\/|\.\/|\.\.\/|pages\/|assets\/)/i;

  function resolveMediaPath(folder, value) {
    const raw = String(value || '').trim();

    if (!raw) {
      return '';
    }

    if (MEDIA_ABSOLUTE_PATTERN.test(raw)) {
      return raw;
    }

    return `${folder}/${raw}`;
  }

  function getMediaEntryImage(entry) {
    if (typeof entry === 'string') {
      return entry;
    }

    return entry && typeof entry === 'object' ? entry.image : '';
  }

  function bindOptionalImage(image, onMissing) {
    if (!image) {
      return;
    }

    const markMissing = () => {
      image.style.display = 'none';
      image.removeAttribute('src');

      if (typeof onMissing === 'function') {
        onMissing();
      }
    };

    image.addEventListener('error', markMissing, { once: true });

    if (image.complete && image.naturalWidth === 0) {
      markMissing();
    }
  }

  function createOptionalImage(options) {
    const image = document.createElement('img');
    image.className = options.className;
    image.alt = options.alt || '';

    const dimensions = getImageDimensions(options.src);
    if (dimensions) {
      image.width = dimensions[0];
      image.height = dimensions[1];
    }

    image.loading = options.loading || 'lazy';
    image.decoding = 'async';
    if (options.fetchPriority) {
      image.setAttribute('fetchpriority', options.fetchPriority);
    }
    image.src = options.src;
    return image;
  }

  function applyMediaOverrides() {
    const media = getMediaConfig();

    if (media.prestasi) {
      ACHIEVEMENTS.forEach((item) => {
        const path = resolveMediaPath('pages/02-prestasi', getMediaEntryImage(media.prestasi[item.id]));
        if (path) {
          item.image = path;
        }
      });
    }

    if (media.proyek) {
      PROJECTS.forEach((item) => {
        const entry = media.proyek[item.id];
        if (!entry || typeof entry !== 'object') {
          return;
        }

        const path = resolveMediaPath('pages/03-proyek', entry.image);
        if (path) {
          item.image = path;
        }

        if (Array.isArray(entry.gallery) && entry.gallery.length) {
          item.gallery = entry.gallery
            .map((value) => resolveMediaPath('pages/03-proyek', value))
            .filter(Boolean);
        }

        if (entry.fit === 'contain' || entry.fit === 'cover') {
          item.imageFit = entry.fit;
        }

        if (entry.githubUrl) {
          item.githubUrl = entry.githubUrl;
        }

        if (entry.liveUrl) {
          item.liveUrl = entry.liveUrl;
        }
      });
    }

    if (media.sertifikasi) {
      CERTIFICATIONS.forEach((item) => {
        const entry = media.sertifikasi[item.id];
        const path = resolveMediaPath('pages/04-sertifikasi', getMediaEntryImage(entry));
        if (path) {
          item.image = path;
        }
        if (entry && typeof entry === 'object' && entry.credentialUrl) {
          item.credentialUrl = entry.credentialUrl;
        }
      });
    }

    if (media.perjalanan) {
      JOURNEY.forEach((item) => {
        const path = resolveMediaPath('pages/05-perjalanan', getMediaEntryImage(media.perjalanan[item.id]));
        if (path) {
          item.image = path;
        }
      });
    }

    if (media.kontak) {
      if (media.kontak.email) {
        CONTACT_CONFIG.email = String(media.kontak.email);
      }

      if (media.kontak.socials) {
        CONTACT_CONFIG.socials.forEach((social) => {
          const url = media.kontak.socials[social.id];
          if (url) {
            social.url = String(url);
          }
        });
      }
    }

    const heroPath = resolveMediaPath('pages/00-beranda', media.beranda && media.beranda.heroImage);
    const heroCard = document.querySelector('.id-card--front');

    if (heroPath && heroCard) {
      let image = heroCard.querySelector('.id-card__photo');

      if (image) {
        if (image.getAttribute('src') !== heroPath) {
          image.setAttribute('src', heroPath);
        }
      } else {
        image = createOptionalImage({ className: 'id-card__photo', alt: 'Foto Ahmad Hasan Habibie', src: heroPath, loading: 'eager', fetchPriority: 'high' });
        const monogram = heroCard.querySelector('.id-card__monogram');

        if (monogram) {
          monogram.after(image);
        } else {
          heroCard.appendChild(image);
        }
      }

      heroCard.classList.add('has-photo');
      bindOptionalImage(image, () => heroCard.classList.remove('has-photo'));
    }

    const profilePath = resolveMediaPath('pages/01-tentang', media.tentang && media.tentang.profileImage);
    const photoFrame = document.querySelector('.about-photo .photo-frame');

    if (profilePath && photoFrame && !photoFrame.querySelector('.photo-frame__img')) {
      const image = createOptionalImage({ className: 'photo-frame__img', alt: 'Potret Ahmad Hasan Habibie', src: profilePath, loading: 'lazy' });
      photoFrame.appendChild(image);
      photoFrame.classList.add('has-photo');
      bindOptionalImage(image, () => photoFrame.classList.remove('has-photo'));
    }
  }

  function initPrestasi() {
    if (!prestasiSection) {
      return;
    }

    renderStats();
    filteredAchievements = ACHIEVEMENTS.slice();
    syncFilterButtons();
    renderShowcase();
    renderGallery();

    prestasiFilters.forEach((button) => {
      button.addEventListener('click', () => {
        applyFilter(button.dataset.prestasiFilter);
      });
    });

    prestasiSection.addEventListener('click', (event) => {
      if (!(event.target instanceof Element)) {
        return;
      }

      const lightboxTrigger = event.target.closest('[data-lightbox-open]');
      if (lightboxTrigger && prestasiSection.contains(lightboxTrigger)) {
        openLightbox(lightboxTrigger.dataset.lightboxOpen, lightboxTrigger);
        return;
      }

      const prevButton = event.target.closest('[data-feature-prev]');
      if (prevButton && prestasiSection.contains(prevButton)) {
        cycleAchievement(-1, '[data-feature-prev]');
        return;
      }

      const nextButton = event.target.closest('[data-feature-next]');
      if (nextButton && prestasiSection.contains(nextButton)) {
        cycleAchievement(1, '[data-feature-next]');
        return;
      }

      const selectTrigger = event.target.closest('[data-feature-select]');
      if (!selectTrigger || !prestasiSection.contains(selectTrigger)) {
        return;
      }

      const id = selectTrigger.dataset.featureSelect;
      const item = findAchievement(id);
      if (!item) {
        return;
      }

      const inGallery = Boolean(selectTrigger.closest('#prestasiGallery'));
      const inIndex = Boolean(selectTrigger.closest('.ach-col--index'));
      const resetsFilter = activeFilter !== 'all' && !matchesFilter(item, activeFilter);
      let focusSelector = null;

      if (inGallery && resetsFilter) {
        focusSelector = `#prestasiGallery [data-feature-select="${id}"]`;
      } else if (inIndex) {
        focusSelector = `.ach-col--index [data-feature-select="${id}"]`;
      }

      selectAchievement(id, { focusSelector });
    });
  }

  if (lightbox) {
    lightbox.querySelectorAll('[data-lightbox-close]').forEach((button) => {
      button.addEventListener('click', () => closeLightbox());
    });

    const lightboxPrev = lightbox.querySelector('[data-lightbox-prev]');
    const lightboxNext = lightbox.querySelector('[data-lightbox-next]');
    const lightboxZoomReset = lightbox.querySelector('[data-lightbox-zoom-reset]');

    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    }

    if (lightboxNext) {
      lightboxNext.addEventListener('click', () => navigateLightbox(1));
    }

    if (lightboxZoomOut) {
      lightboxZoomOut.addEventListener('click', () => {
        const nextZoom = lightboxZoom - LIGHTBOX_ZOOM_STEP;
        setLightboxZoom(
          nextZoom,
          nextZoom <= LIGHTBOX_MIN_ZOOM ? { resetScroll: true } : { center: true }
        );
      });
    }

    if (lightboxZoomIn) {
      lightboxZoomIn.addEventListener('click', () => {
        setLightboxZoom(lightboxZoom + LIGHTBOX_ZOOM_STEP, { center: true });
      });
    }

    if (lightboxZoomReset) {
      lightboxZoomReset.addEventListener('click', () => {
        setLightboxZoom(1, { resetScroll: true });
      });
    }

    if (lightboxViewport) {
      lightboxViewport.addEventListener('dblclick', (event) => {
        event.preventDefault();

        if (lightboxZoom <= LIGHTBOX_MIN_ZOOM + 0.01) {
          setLightboxZoom(2, { center: true });
        } else {
          setLightboxZoom(1, { resetScroll: true });
        }
      });
    }
  }

  document.addEventListener('keydown', (event) => {
    const key = (event.key || '').toLowerCase();

    if ((event.ctrlKey || event.metaKey) && !event.altKey && key === 'k') {
      event.preventDefault();

      if (lightboxOpen) {
        closeLightbox(false);
      }

      if (proyekModalOpen) {
        closeProyekModal(false);
      }

      if (dokumentasiLightboxOpen) {
        closeDokumentasiLightbox(false);
      }

      openPalette();
      return;
    }

    if (event.key === 'Escape') {
      if (dokumentasiLightboxOpen) {
        event.preventDefault();
        closeDokumentasiLightbox();
      } else if (lightboxOpen) {
        event.preventDefault();
        closeLightbox();
      } else if (proyekModalOpen) {
        event.preventDefault();
        closeProyekModal();
      } else if (paletteOpen) {
        event.preventDefault();
        closePalette();
      } else if (drawerOpen) {
        event.preventDefault();
        closeDrawer();
      }
      return;
    }

    if (proyekModalOpen && !event.ctrlKey && !event.metaKey && !event.altKey) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        navigateProyekModal(-1);
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        navigateProyekModal(1);
        return;
      }
    }

    if (dokumentasiLightboxOpen && !event.ctrlKey && !event.metaKey && !event.altKey) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        navigateDokumentasiLightbox(-1);
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        navigateDokumentasiLightbox(1);
        return;
      }
    }

    if (lightboxOpen && !event.ctrlKey && !event.metaKey && !event.altKey) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        navigateLightbox(-1);
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        navigateLightbox(1);
        return;
      }

      if (event.key === '+' || event.key === '=') {
        event.preventDefault();
        setLightboxZoom(lightboxZoom + LIGHTBOX_ZOOM_STEP, { center: true });
        return;
      }

      if (event.key === '-' || event.key === '_') {
        event.preventDefault();
        const nextZoom = lightboxZoom - LIGHTBOX_ZOOM_STEP;
        setLightboxZoom(
          nextZoom,
          nextZoom <= LIGHTBOX_MIN_ZOOM ? { resetScroll: true } : { center: true }
        );
        return;
      }
    }

    if (event.key === 'Tab') {
      if (dokumentasiLightboxOpen) {
        trapFocus(event, dokumentasiLightboxPanel || dokumentasiLightbox);
      } else if (lightboxOpen) {
        trapFocus(event, lightboxPanel || lightbox);
      } else if (proyekModalOpen) {
        trapFocus(event, proyekModalPanel || proyekModal);
      } else if (paletteOpen) {
        trapFocus(event, palette);
      } else if (drawerOpen) {
        trapFocus(event, drawer);
      }
    }
  });

  const shortcutText = /Mac|iPhone|iPad|iPod/i.test(`${navigator.platform} ${navigator.userAgent}`) ? '⌘ K' : 'Ctrl K';

  if (shortcutLabel) {
    shortcutLabel.textContent = shortcutText;
  }

  if (searchTrigger) {
    searchTrigger.setAttribute('aria-label', `Cari ${shortcutText}`);
  }

  const handleDesktopChange = (event) => {
    if (event.matches && drawerOpen) {
      closeDrawer(false);
    }
  };

  if (typeof desktopQuery.addEventListener === 'function') {
    desktopQuery.addEventListener('change', handleDesktopChange);
  } else if (typeof desktopQuery.addListener === 'function') {
    desktopQuery.addListener(handleDesktopChange);
  }

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  let tiltFrame = null;
  let pointerPosition = null;

  function resetTilt() {
    if (tiltFrame !== null) {
      window.cancelAnimationFrame(tiltFrame);
      tiltFrame = null;
    }

    pointerPosition = null;
    idCard.classList.remove('is-tilting');
    idCard.style.setProperty('--tilt-x', '0deg');
    idCard.style.setProperty('--tilt-y', '0deg');
  }

  function applyTilt() {
    tiltFrame = null;

    if (!pointerPosition || !finePointer.matches || reduceMotion.matches) {
      return;
    }

    const rect = idScene.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      return;
    }

    const relativeX = clamp((pointerPosition.x - rect.left) / rect.width, 0, 1);
    const relativeY = clamp((pointerPosition.y - rect.top) / rect.height, 0, 1);
    const tiltY = clamp((relativeX - 0.5) * 10, -5, 5);
    const tiltX = clamp((0.5 - relativeY) * 10, -5, 5);

    idCard.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
    idCard.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
  }

  idScene.addEventListener('pointerenter', (event) => {
    if (event.pointerType && event.pointerType !== 'mouse') {
      return;
    }

    if (finePointer.matches && !reduceMotion.matches) {
      idCard.classList.add('is-tilting');
    }
  });

  idScene.addEventListener('pointermove', (event) => {
    if (event.pointerType && event.pointerType !== 'mouse') {
      return;
    }

    if (!finePointer.matches || reduceMotion.matches) {
      return;
    }

    pointerPosition = { x: event.clientX, y: event.clientY };

    if (tiltFrame === null) {
      tiltFrame = window.requestAnimationFrame(applyTilt);
    }
  });

  idScene.addEventListener('pointerleave', resetTilt);
  idScene.addEventListener('pointercancel', resetTilt);

  let aboutTiltFrame = null;
  let aboutPointerPosition = null;

  function resetAboutTilt() {
    if (!aboutPhoto) {
      return;
    }

    if (aboutTiltFrame !== null) {
      window.cancelAnimationFrame(aboutTiltFrame);
      aboutTiltFrame = null;
    }

    aboutPointerPosition = null;
    aboutPhoto.classList.remove('is-tilting');
    aboutPhoto.style.setProperty('--photo-tilt-x', '0deg');
    aboutPhoto.style.setProperty('--photo-tilt-y', '0deg');
  }

  function applyAboutTilt() {
    aboutTiltFrame = null;

    if (!aboutPhoto || !aboutPointerPosition || !finePointer.matches || reduceMotion.matches) {
      return;
    }

    const rect = aboutPhoto.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      return;
    }

    const relativeX = clamp((aboutPointerPosition.x - rect.left) / rect.width, 0, 1);
    const relativeY = clamp((aboutPointerPosition.y - rect.top) / rect.height, 0, 1);
    const tiltY = clamp((relativeX - 0.5) * 8, -3, 3);
    const tiltX = clamp((0.5 - relativeY) * 8, -3, 3);

    aboutPhoto.style.setProperty('--photo-tilt-x', `${tiltX.toFixed(2)}deg`);
    aboutPhoto.style.setProperty('--photo-tilt-y', `${tiltY.toFixed(2)}deg`);
  }

  if (aboutPhoto) {
    aboutPhoto.addEventListener('pointerenter', (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') {
        return;
      }

      if (finePointer.matches && !reduceMotion.matches) {
        aboutPhoto.classList.add('is-tilting');
      }
    });

    aboutPhoto.addEventListener('pointermove', (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') {
        return;
      }

      if (!finePointer.matches || reduceMotion.matches) {
        return;
      }

      aboutPointerPosition = { x: event.clientX, y: event.clientY };

      if (aboutTiltFrame === null) {
        aboutTiltFrame = window.requestAnimationFrame(applyAboutTilt);
      }
    });

    aboutPhoto.addEventListener('pointerleave', resetAboutTilt);
    aboutPhoto.addEventListener('pointercancel', resetAboutTilt);
  }

  const handleMotionPreferenceChange = () => {
    if (reduceMotion.matches) {
      resetTilt();
      resetAboutTilt();
      revealAll();
    }
  };

  const handlePointerPreferenceChange = () => {
    resetTilt();
    resetAboutTilt();
  };

  if (typeof reduceMotion.addEventListener === 'function') {
    reduceMotion.addEventListener('change', handleMotionPreferenceChange);
  } else if (typeof reduceMotion.addListener === 'function') {
    reduceMotion.addListener(handleMotionPreferenceChange);
  }

  if (typeof finePointer.addEventListener === 'function') {
    finePointer.addEventListener('change', handlePointerPreferenceChange);
  } else if (typeof finePointer.addListener === 'function') {
    finePointer.addListener(handlePointerPreferenceChange);
  }

  applyMediaOverrides();
  initPrestasi();
  initProyek();
  initSertifikasi();
  initJourney();
  initDokumentasi();
  initContact();
  initReveal();
  initScrollSpy();
})();
