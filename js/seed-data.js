/**
 * Data Awal (Seed Data) Bilik Tarbiyah Digital — Khusus PAI & Budi Pekerti
 * Mencakup pengaturan situs, slide banner beranda, materi Kelas X-XII beserta aset gambar/infografis,
 * kartu bedah tajwid, bank soal CBT, dan contoh galeri karya.
 */
(function () {
  function makeBannerSvg(accentHex, bgA, bgB) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bgA}"/>
          <stop offset="100%" stop-color="${bgB}"/>
        </linearGradient>
        <radialGradient id="glow" cx="78%" cy="28%" r="48%">
          <stop offset="0%" stop-color="${accentHex}" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="${accentHex}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="1200" height="675" fill="url(#g)"/>
      <rect width="1200" height="675" fill="url(#glow)"/>
      <circle cx="930" cy="195" r="220" fill="none" stroke="${accentHex}" stroke-width="2" opacity="0.28"/>
      <circle cx="930" cy="195" r="155" fill="none" stroke="#ffffff" stroke-width="1.5" opacity="0.18"/>
      <path d="M930 85 L958 148 L1026 156 L974 202 L988 268 L930 234 L872 268 L886 202 L834 156 L902 148 Z" fill="${accentHex}" fill-opacity="0.18" stroke="${accentHex}" stroke-width="2.5" opacity="0.72"/>
      <path d="M0 540 Q320 450 640 530 T1200 470 L1200 675 L0 675 Z" fill="#000000" opacity="0.16"/>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  function makeInfografisEtosSvg() {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 520">
      <rect width="960" height="520" rx="24" fill="#f8faf9"/>
      <rect width="960" height="96" rx="24" fill="#064e3b"/>
      <text x="480" y="48" font-family="sans-serif" font-size="26" font-weight="800" fill="#ffffff" text-anchor="middle">4 DNA BER-ETOS KERJA TINGGI (VERSI ISLAM)</text>
      <text x="480" y="76" font-family="sans-serif" font-size="15" font-weight="600" fill="#fde68a" text-anchor="middle">Rujukan Materi Kelas X Bab 1 • QS. Al-Maidah: 48 &amp; QS. At-Taubah: 105</text>
      <g transform="translate(40,126)">
        <rect width="205" height="340" rx="18" fill="#ffffff" stroke="#a7f3d0" stroke-width="2"/>
        <circle cx="102" cy="64" r="32" fill="#ecfdf5"/>
        <text x="102" y="73" font-family="sans-serif" font-size="26" font-weight="800" fill="#064e3b" text-anchor="middle">1</text>
        <text x="102" y="132" font-family="sans-serif" font-size="18" font-weight="800" fill="#0f172a" text-anchor="middle">Niat Karena Allah</text>
        <text x="102" y="168" font-family="sans-serif" font-size="14" fill="#475569" text-anchor="middle">Bekerja dan belajar</text>
        <text x="102" y="190" font-family="sans-serif" font-size="14" fill="#475569" text-anchor="middle">ikhlas lillahi ta'ala</text>
        <text x="102" y="212" font-family="sans-serif" font-size="14" fill="#475569" text-anchor="middle">sehingga bernilai ibadah.</text>
      </g>
      <g transform="translate(265,126)">
        <rect width="205" height="340" rx="18" fill="#ffffff" stroke="#fde68a" stroke-width="2"/>
        <circle cx="102" cy="64" r="32" fill="#fffbeb"/>
        <text x="102" y="73" font-family="sans-serif" font-size="26" font-weight="800" fill="#b45309" text-anchor="middle">2</text>
        <text x="102" y="132" font-family="sans-serif" font-size="18" font-weight="800" fill="#0f172a" text-anchor="middle">Disiplin Waktu</text>
        <text x="102" y="168" font-family="sans-serif" font-size="14" fill="#475569" text-anchor="middle">Menghindari tunda</text>
        <text x="102" y="190" font-family="sans-serif" font-size="14" fill="#475569" text-anchor="middle">(zero prokrastinasi)</text>
        <text x="102" y="212" font-family="sans-serif" font-size="14" fill="#475569" text-anchor="middle">dan memaksimalkan waktu.</text>
      </g>
      <g transform="translate(490,126)">
        <rect width="205" height="340" rx="18" fill="#ffffff" stroke="#a7f3d0" stroke-width="2"/>
        <circle cx="102" cy="64" r="32" fill="#ecfdf5"/>
        <text x="102" y="73" font-family="sans-serif" font-size="26" font-weight="800" fill="#064e3b" text-anchor="middle">3</text>
        <text x="102" y="132" font-family="sans-serif" font-size="18" font-weight="800" fill="#0f172a" text-anchor="middle">Pantang Menyerah</text>
        <text x="102" y="168" font-family="sans-serif" font-size="14" fill="#475569" text-anchor="middle">Berlomba dalam kebaikan</text>
        <text x="102" y="190" font-family="sans-serif" font-size="14" fill="#475569" text-anchor="middle">(fastabiqul khairat)</text>
        <text x="102" y="212" font-family="sans-serif" font-size="14" fill="#475569" text-anchor="middle">saat menghadapi kesulitan.</text>
      </g>
      <g transform="translate(715,126)">
        <rect width="205" height="340" rx="18" fill="#ffffff" stroke="#fde68a" stroke-width="2"/>
        <circle cx="102" cy="64" r="32" fill="#fffbeb"/>
        <text x="102" y="73" font-family="sans-serif" font-size="26" font-weight="800" fill="#b45309" text-anchor="middle">4</text>
        <text x="102" y="132" font-family="sans-serif" font-size="18" font-weight="800" fill="#0f172a" text-anchor="middle">Bertanggung Jawab</text>
        <text x="102" y="168" font-family="sans-serif" font-size="14" fill="#475569" text-anchor="middle">Amanah menuntaskan</text>
        <text x="102" y="190" font-family="sans-serif" font-size="14" fill="#475569" text-anchor="middle">tugas dengan kesadaran</text>
        <text x="102" y="212" font-family="sans-serif" font-size="14" fill="#475569" text-anchor="middle">muraqabah kepada Allah.</text>
      </g>
    </svg>`;
    return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
  }

  window.BTD_SEED_VERSION = '20261205h';

  window.BTD_SEED = {
    seedVersion: '20261205h',
    pengaturan: {
      siteName: 'Bilik Tarbiyah Digital',
      siteSubtitle: 'Portal Pembelajaran PAI & Budi Pekerti',
      teacherName: 'Lia Indriati, S.Pd.I., Gr.',
      teacherNip: '',
      teacherTitle: 'Guru Pendidikan Agama Islam & Budi Pekerti',
      teacherBio:
        "Pendidik PAI-BP yang berfokus pada pembelajaran mendalam (Deep Learning), literasi Al-Qur'an digital, dan pembentukan karakter berlandaskan Kurikulum Berbasis Cinta.",
      teacherPhotoUrl: '',
      namaInstansi: 'Pemerintah Provinsi Jambi',
      schoolName: 'SMAN 20 Tebo',
      schoolNpsn: '',
      schoolAddress: 'Kabupaten Tebo, Provinsi Jambi',
      schoolCity: 'Kabupaten Tebo, Jambi',
      schoolEmail: 'paibp@sman20tebo.sch.id',
      schoolPhone: '-',
      schoolWebsite: '',
      schoolMapsUrl: '',
      schoolCoords: '-1.396500, 102.371200',
      schoolHours: 'Senin–Sabtu, 07.15–14.30 WIB',
      academicYear: 'TA 2026/2027',
      siteLogoUrl: '',
      instansiLogoUrl: '',
      schoolLogoUrl: '',
      themeBgUrl: '',
      themeColor1: '#042f24',
      themeColor2: '#064e3b',
      themeColor3: '#0f766e',
      btnGradPreset: 'zamrud-toska',
      btnColor1: '#064e3b',
      btnColor2: '#0d9488',
      classes: ['X M1', 'X M2', 'XI M1', 'XI M2', 'XII M1', 'XII M2'],
      elemenList: [
        "Al-Qur'an & Hadis",
        'Akidah',
        'Akhlak',
        'Fikih',
        'Sejarah Peradaban Islam'
      ],
      smartPaiUrl: 'https://smartpai.kemenag.go.id',
      kemenagUrl: 'https://pendis.kemenag.go.id',
      kktp: 75,
      bobotCbt: 40,
      bobotTugas: 25,
      bobotKritis: 20,
      bobotAmaliyah: 15,
      cbtMaxAttempts: 2,
      cbtShuffle: true,
      adminUsername: 'admin',
      adminPassword: 'admin123'
    },

    kelas: [
      { id: 'KLS-X-M1', namaKelas: 'X M1', jenjang: 'X', waliKelas: 'Lia Indriati, S.Pd.I., Gr.', keterangan: 'Kelas X Merdeka 1' },
      { id: 'KLS-X-M2', namaKelas: 'X M2', jenjang: 'X', waliKelas: '-', keterangan: 'Kelas X Merdeka 2' },
      { id: 'KLS-XI-M1', namaKelas: 'XI M1', jenjang: 'XI', waliKelas: '-', keterangan: 'Kelas XI Merdeka 1' },
      { id: 'KLS-XI-M2', namaKelas: 'XI M2', jenjang: 'XI', waliKelas: '-', keterangan: 'Kelas XI Merdeka 2' },
      { id: 'KLS-XII-M1', namaKelas: 'XII M1', jenjang: 'XII', waliKelas: '-', keterangan: 'Kelas XII Merdeka 1' },
      { id: 'KLS-XII-M2', namaKelas: 'XII M2', jenjang: 'XII', waliKelas: '-', keterangan: 'Kelas XII Merdeka 2' }
    ],

    siswa: [
      { id: '0091000101', nisn: '0091000101', nama: 'Ahmad Fauzan', kelas: 'X M1', jenisKelamin: 'L', status: 'Aktif' },
      { id: '0091000102', nisn: '0091000102', nama: 'Siti Aisyah', kelas: 'X M1', jenisKelamin: 'P', status: 'Aktif' },
      { id: '0091000103', nisn: '0091000103', nama: 'Rafa Aditya', kelas: 'X M1', jenisKelamin: 'L', status: 'Aktif' },
      { id: '0091000104', nisn: '0091000104', nama: 'Aulia Putri', kelas: 'X M1', jenisKelamin: 'P', status: 'Aktif' },
      { id: '0091000201', nisn: '0091000201', nama: 'Nadia Putri', kelas: 'X M2', jenisKelamin: 'P', status: 'Aktif' },
      { id: '0091000202', nisn: '0091000202', nama: 'Farhan Hakim', kelas: 'X M2', jenisKelamin: 'L', status: 'Aktif' },
      { id: '0081100101', nisn: '0081100101', nama: 'Muhammad Rizky', kelas: 'XI M1', jenisKelamin: 'L', status: 'Aktif' },
      { id: '0081100102', nisn: '0081100102', nama: 'Zahra Humaira', kelas: 'XI M1', jenisKelamin: 'P', status: 'Aktif' },
      { id: '0081100201', nisn: '0081100201', nama: 'Bagas Pratama', kelas: 'XI M2', jenisKelamin: 'L', status: 'Aktif' },
      { id: '0071200101', nisn: '0071200101', nama: 'Aulia Rahma', kelas: 'XII M1', jenisKelamin: 'P', status: 'Aktif' },
      { id: '0071200201', nisn: '0071200201', nama: 'Ilham Saputra', kelas: 'XII M2', jenisKelamin: 'L', status: 'Aktif' }
    ],

    jadwal: [
      {
        id: 'JDW-001',
        tanggal: '2026-08-18',
        semester: '1',
        jamKe: 'Jam 1–2 (07.15–08.45)',
        kelas: 'X M1',
        materiId: 'MAT-X-01',
        materiJudul: 'Bab 1: Kompetisi dalam Kebaikan dan Etos Kerja (QS. Al-Maidah: 48)',
        jenis: 'Luring',
        status: 'Terlaksana',
        catatan: 'Pembelajaran tatap muka bedah ayat dan praktik tajwid berpasangan berjalan aktif.'
      },
      {
        id: 'JDW-002',
        tanggal: '2026-11-18',
        semester: '1',
        jamKe: 'Jam 3–4 (09.00–10.30)',
        kelas: 'XI M1',
        materiId: 'MAT-XI-01',
        materiJudul: 'Bab 1: Membiasakan Berpikir Kritis & Mencintai IPTEK',
        jenis: 'Daring',
        status: 'Terlaksana',
        catatan: 'Diskusi tabayyun berita digital dan pengerjaan studi kasus ulul albab.'
      },
      {
        id: 'JDW-003',
        tanggal: '2026-11-20',
        semester: '1',
        jamKe: 'Jam 1–2 (07.15–08.45)',
        kelas: 'X M1',
        materiId: 'MAT-X-02',
        materiJudul: "Bab 2: Mewujudkan Ketauhidan dengan Syu'abul Iman",
        jenis: 'Daring',
        status: 'Sedang Berlangsung',
        catatan: 'Siswa kelas X M1 silakan login Portal Siswa untuk mengisi presensi daring dan menyimak modul Bab 2.'
      },
      {
        id: 'JDW-004',
        tanggal: '2026-11-21',
        semester: '1',
        jamKe: 'Jam 5–6 (10.45–12.15)',
        kelas: 'X M1',
        materiId: 'MAT-X-03',
        materiJudul: "Bab 3: Menghindari Berfoya-foya, Riya', Sum'ah, Takabur, dan Hasad",
        jenis: 'Luring',
        status: 'Sedang Berlangsung',
        catatan: 'Pertemuan tatap muka di kelas (presensi dicatat langsung oleh guru).'
      },
      {
        id: 'JDW-005',
        tanggal: '2026-11-20',
        semester: '1',
        jamKe: 'Jam 3–4 (09.00–10.30)',
        kelas: 'XI M1',
        materiId: 'MAT-XI-02',
        materiJudul: 'Bab 2: Bukti Beriman — Menjaga Lisan & Menutup Aib',
        jenis: 'Daring',
        status: 'Sedang Berlangsung',
        catatan: 'Pembelajaran daring sinkron dan refleksi etika bermedia sosial.'
      }
    ],

    banners: [
      {
        id: 'BNR-01',
        urutan: 1,
        badge: 'Selamat Datang',
        judul: 'Bilik Tarbiyah Digital — PAI & Budi Pekerti',
        deskripsi: 'Portal pembelajaran interaktif berbasis Deep Learning dan Kurikulum Berbasis Cinta untuk Kelas X, XI, dan XII.',
        imageUrl: makeBannerSvg('#f59e0b', '#042f24', '#0f766e'),
        ctaLabel: 'Buka Ruang Materi',
        ctaLink: '#materi',
        aktif: true
      },
      {
        id: 'BNR-02',
        urutan: 2,
        badge: 'Materi Unggulan',
        judul: 'Bedah Ayat, Tajwid Interaktif, & Analisis HOTS',
        deskripsi: 'Eksplorasi QS. Al-Maidah: 48, QS. At-Taubah: 105, dan QS. Ali Imran: 190–191 secara interaktif.',
        imageUrl: makeBannerSvg('#34d399', '#064e3b', '#0369a1'),
        ctaLabel: 'Buka Modul & Evaluasi',
        ctaLink: '#materi',
        aktif: true
      },
      {
        id: 'BNR-03',
        urutan: 3,
        badge: 'Profil Pendidik & Kurikulum Merdeka',
        judul: 'Pembelajaran PAI Interaktif & Pembinaan Karakter',
        deskripsi: 'Menyatukan literasi Al-Qur\'an, praktikum ibadah bersuara, evaluasi CBT, serta portofolio rekam jejak guru pengampu.',
        imageUrl: makeBannerSvg('#fbbf24', '#1e293b', '#065f46'),
        ctaLabel: 'Lihat Portofolio Guru',
        ctaLink: '#tentang',
        aktif: true
      }
    ],

    materi: [
      {
        id: 'MAT-X-01',
        jenjang: 'X',
        semester: '1',
        bab: 1,
        judul: 'Meraih Kesuksesan dengan Kompetisi dalam Kebaikan dan Etos Kerja',
        elemen: "Al-Qur'an & Hadis",
        ringkasan:
          'Menganalisis QS. Al-Maidah/5: 48 dan QS. At-Taubah/9: 105 tentang berlomba dalam kebaikan (fastabiqul khairat) serta etos kerja Islami yang berintegritas.',
        apersepsi:
          'Waktu terus berjalan — di lintasan mana kamu sedang berlari? Bandingkan kebiasaan rebahan & menunda waktu (prokrastinasi digital) dengan etos kerja produktif yang bernilai ibadah di sisi Allah Swt.',
        pemantik:
          '1. Mengapa banyak pelajar mengetahui pentingnya disiplin waktu, tetapi tetap terjebak prokrastinasi di media sosial?\n2. Konten edukatif atau aksi kebaikan nyata apa yang bisa kamu mulai minggu ini sebagai wujud fastabiqul khairat?',
        dnaPoin: [
          'Niat Lurus Karena Allah (Lillahi Taala)',
          'Disiplin Waktu & Anti-Prokrastinasi',
          'Pantang Menyerah & Fokus Solusi',
          'Bertanggung Jawab & Amanah'
        ],
        coverImage: '',
        infografisUrl: makeInfografisEtosSvg(),
        galeriGambar: [
          {
            id: 'GM-X1-1',
            url: makeInfografisEtosSvg(),
            caption: 'Infografis 4 DNA Etos Kerja Tinggi Versi Islam (QS. Al-Maidah: 48 & At-Taubah: 105)'
          }
        ],
        youtubeId: '4IKWLB3pi9s',
        youtubeIdTambahan: 'CU3RyTRJcvU',
        slideUrl: '',
        pdfUrl: 'https://drive.google.com/file/d/1lfg2CrksiKgezplXwIAqghrqAdNVly6c/preview',
        bukuUrl: 'https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview',
        lkpdUrl: 'https://drive.google.com/file/d/1XZyrDERANb5lDWOsc3z3LoLXbxktf4If/preview',
        studiKasus:
          'Budi dan Andi sama-sama siswa kelas X yang mengikuti proyek bakti sosial sekolah. Budi bekerja keras merapikan logistik meski tidak diliput media, sedangkan Andi hanya aktif berfoto saat pembagian bantuan agar tampak baik di media sosial. Analisislah sikap keduanya berdasarkan QS. At-Taubah/9: 105 dan nilai keikhlasan dalam Kurikulum Berbasis Cinta!',
        nilaiKbc: 'Keikhlasan beramal, kasih sayang sosial, dan tanggung jawab terhadap amanah.',
        aktif: true
      },
      {
        id: 'MAT-X-02',
        jenjang: 'X',
        semester: '1',
        bab: 2,
        judul: "Memahami Hakikat dan Mewujudkan Ketauhidan dengan Syu'abul Iman",
        elemen: 'Akidah',
        ringkasan:
          "Memahami 77 cabang iman (Syu'abul Iman) yang terwujud melalui keyakinan hati, ucapan lisan, dan amal perbuatan sehari-hari.",
        apersepsi:
          'Iman bukan sekadar pengakuan lisan, melainkan pohon rindang dengan cabang-cabang akhlak yang buahnya dirasakan oleh sesama.',
        pemantik:
          'Cabang iman apa yang paling menantang untuk dijaga di lingkungan pergaulan remaja saat ini?',
        dnaPoin: [
          'Tashdiq bil Qalbi (Keyakinan Hati)',
          'Iqrar bil Lisan (Ucapan Jujur)',
          'Amal bil Arkan (Perbuatan Nyata)',
          'Rasa Malu Berbuat Maksiat'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        slideUrl: '',
        pdfUrl: 'https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview',
        bukuUrl: 'https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview',
        lkpdUrl: '',
        studiKasus:
          'Seorang siswa selalu rajin beribadah ritual, tetapi masih sering menyinggung perasaan temannya di grup kelas. Bagaimana konsep Syuabul Iman menilai kondisi tersebut?',
        nilaiKbc: 'Keseimbangan cinta kepada Allah (hablum minallah) dan kepedulian kepada sesama (hablum minannas).',
        aktif: true
      },
      {
        id: 'MAT-X-03',
        jenjang: 'X',
        semester: '1',
        bab: 3,
        judul: "Menghindari Berfoya-foya, Riya', Sum'ah, Takabur, dan Hasad",
        elemen: 'Akhlak',
        ringkasan:
          'Menjauhi penyakit hati dan gaya hidup konsumtif agar hidup lebih bermakna, rendah hati, dan penuh keberkahan.',
        apersepsi:
          'Di era pamer (flexing) media sosial, menjaga hati dari riya dan hasad menjadi benteng kesehatan mental sekaligus spiritual.',
        pemantik:
          'Bagaimana membedakan antara berbagi inspirasi kebaikan di media sosial dengan sikap riya atau sumah?',
        dnaPoin: [
          'Qanaah & Gaya Hidup Sederhana',
          'Ikhlas Tanpa Validasi Manusia',
          'Tawadhu (Rendah Hati)',
          'Turut Bahagia atas Nikmat Orang Lain'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        slideUrl: '',
        pdfUrl: '',
        bukuUrl: 'https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview',
        lkpdUrl: '',
        studiKasus:
          'Mengapa tren pamer barang mewah sering memicu perilaku hasad dan konsumtif di kalangan pelajar, serta bagaimana solusi pengendalian dirinya dalam Islam?',
        nilaiKbc: 'Empati terhadap sesama, pengendalian diri, dan rasa syukur penuh cinta.',
        aktif: true
      },
      {
        id: 'MAT-X-04',
        jenjang: 'X',
        semester: '1',
        bab: 4,
        judul: 'Asuransi, Bank, dan Koperasi Syariah untuk Perekonomian Umat',
        elemen: 'Fikih',
        ringkasan:
          'Memahami prinsip muamalah bebas riba, gharar, dan maysir melalui lembaga keuangan syariah yang berkeadilan.',
        apersepsi:
          'Ekonomi Islam hadir bukan sekadar mengganti istilah, tetapi menjamin keadilan dan tolong-menolong (taawun) antarsesama.',
        pemantik:
          'Apa perbedaan mendasar prinsip bagi hasil syariah dengan bunga pinjaman konvensional?',
        dnaPoin: [
          'Bebas Riba, Gharar, & Maysir',
          'Prinsip Taawun (Tolong-Menolong)',
          'Akad Jelas & Berkeadilan',
          'Keberkahan Harta'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        slideUrl: '',
        pdfUrl: '',
        bukuUrl: 'https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview',
        lkpdUrl: '',
        studiKasus:
          'Banyak remaja tergoda pinjaman online (pinjol) ilegal demi gaya hidup. Bagaimana literasi keuangan syariah melindungi generasi muda dari jeratan riba?',
        nilaiKbc: 'Kejujuran transaksi dan solidaritas ekonomi berbasis tolong-menolong.',
        aktif: true
      },
      {
        id: 'MAT-X-05',
        jenjang: 'X',
        semester: '1',
        bab: 5,
        judul: 'Meneladani Peran Ulama Penyebar Ajaran Islam di Indonesia',
        elemen: 'Sejarah Peradaban Islam',
        ringkasan:
          'Menelaah jalur dan teori masuknya Islam ke Nusantara (Makkah, Gujarat, Persia, Cina), saluran dakwah damai, serta peran kesultanan dan ulama perintis di Indonesia.',
        apersepsi:
          'Sebelum Indonesia berdiri sebagai bangsa merdeka, Islam telah hadir menyapa Nusantara lewat jalur perdagangan jujur, pernikahan, pendidikan pesantren, dan tasawuf yang menyejukkan.',
        pemantik:
          '1. Mengapa pendekatan dakwah melalui perdagangan jujur dan kesenian lokal membuat masyarakat Nusantara tertarik memeluk Islam secara sukarela?\n2. Pelajaran moderasi apa yang dapat ditiru dari peran ulama perintis awal Islam di Indonesia?',
        dnaPoin: [
          'Dakwah Damai Tanpa Paksaan',
          'Kejujuran dalam Muamalah & Dagang',
          'Menghargai Budaya & Kearifan Lokal',
          'Pendidikan Pesantren & Keteladanan'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        slideUrl: '',
        pdfUrl: '',
        bukuUrl: 'https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview',
        lkpdUrl: '',
        studiKasus:
          'Sebuah wilayah pesisir di Nusantara pada abad ke-13 M memiliki masyarakat yang heterogen. Bagaimana para mubalig dan pedagang Muslim waktu itu membangun kepercayaan sosial sehingga terbentuk komunitas Samudra Pasai yang rukun dan maju?',
        nilaiKbc: 'Islam Rahmatan lil Alamin: menyebarkan kasih sayang, keadilan, dan kesantunan.',
        aktif: true
      },
      {
        id: 'MAT-X-06',
        jenjang: 'X',
        semester: '2',
        bab: 6,
        judul: 'Menjauhi Pergaulan Bebas dan Perbuatan Zina',
        elemen: 'Akhlak',
        ringkasan:
          'Melindungi harkat dan martabat manusia dengan menjaga pergaulan sehat, adab interaksi, serta menjauhi hal-hal yang mendekati zina (QS. Al-Isra/17: 32).',
        apersepsi:
          'Islam memuliakan cinta dengan menempatkannya dalam ikatan yang suci, bertanggung jawab, dan menjaga kehormatan diri.',
        pemantik:
          'Bagaimana cara menetapkan batasan sehat (healthy boundaries) dalam pergaulan daring maupun luring di sekolah?',
        dnaPoin: [
          'Menjaga Pandangan & Kehormatan',
          'Pergaulan Sehat & Positif',
          'Menghindari Pintu-Pintu Fitnah',
          'Menyalurkan Energi pada Prestasi'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        slideUrl: '',
        pdfUrl: '',
        bukuUrl: 'https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview',
        lkpdUrl: '',
        studiKasus:
          'Bagaimana peran komunitas teman sebaya dan literasi digital Islami dalam mencegah pergaulan bebas di kalangan pelajar SMA?',
        nilaiKbc: 'Memuliakan martabat manusia dan menjaga kasih sayang dalam koridor akhlak mulia.',
        aktif: true
      },
      {
        id: 'MAT-X-07',
        jenjang: 'X',
        semester: '2',
        bab: 7,
        judul: 'Hakikat Mencintai Allah Swt., Khauf, Raja’, dan Tawakal Kepada-Nya',
        elemen: 'Akidah',
        ringkasan:
          'Memahami hubungan iman, Islam, dan ihsan serta menyeimbangkan cinta kepada Allah (mahabbah), rasa takut melanggar larangan-Nya (khauf), harapan penuh rahmat (raja’), dan tawakal setelah ikhtiar.',
        apersepsi:
          'Mengapa seorang mukmin ibarat burung yang terbang dengan dua sayap: sayap rasa takut (khauf) agar tidak tergelincir maksiat, dan sayap harapan (raja’) agar tidak pernah putus asa dari rahmat Allah?',
        pemantik:
          '1. Bagaimana tanda nyata seseorang benar-benar mencintai Allah Swt. (mahabbah) menurut QS. Ali Imran: 31?\n2. Mengapa tawakal baru sah apabila didahului oleh ikhtiar dan doa yang sungguh-sungguh?',
        dnaPoin: [
          'Mahabbah (Cinta Tulus kepada Allah)',
          'Khauf (Waspada dari Dosa & Maksiat)',
          'Raja’ (Optimis Mengharap Rahmat-Nya)',
          'Ikhtiar Maksimal Disertai Tawakal'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        slideUrl: '',
        pdfUrl: '',
        bukuUrl: 'https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview',
        lkpdUrl: '',
        studiKasus:
          'Seorang siswa merasa sangat pesimis menghadapi ujian akhir hingga malas belajar karena khawatir gagal, sementara siswa lain terlalu percaya diri tanpa belajar dengan alasan bertawakal. Analisislah kekeliruan keduanya ditinjau dari keseimbangan khauf, raja’, dan tawakal!',
        nilaiKbc: 'Membangun cinta kasih ilahiyah yang melahirkan ketenangan jiwa dan optimisme belajar.',
        aktif: true
      },
      {
        id: 'MAT-X-08',
        jenjang: 'X',
        semester: '2',
        bab: 8,
        judul: 'Menghindari Akhlak Madzmumah dan Membiasakan Akhlak Mahmudah Agar Hidup Nyaman dan Berkah',
        elemen: 'Akhlak',
        ringkasan:
          'Mengenali bahaya akhlak tercela terutama sifat temperamental/marah (ghadhab), serta melatih pengendalian diri (mujahadah an-nafs) dan keberanian membela kebenaran (syaja‘ah).',
        apersepsi:
          'Seseorang yang kuat bukanlah yang paling mahir bergulat, melainkan yang sanggup menahan amarahnya ketika hatinya sedang membara.',
        pemantik:
          '1. Apa langkah praktis tuntunan Rasulullah Saw. untuk meredakan emosi sesaat ketika dipancing kemarahan di sekolah atau media sosial?\n2. Bagaimana membedakan keberanian terpuji (syaja‘ah) dengan sikap nekat dan emosional?',
        dnaPoin: [
          'Mengelola Ghadhab dengan Ta‘awudz & Wudhu',
          'Mujahadah an-Nafs (Kontrol Diri)',
          'Syaja‘ah Membela Kebenaran Secara Santun',
          'Membangun Iklim Pergaulan Nyaman'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        slideUrl: '',
        pdfUrl: '',
        bukuUrl: 'https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview',
        lkpdUrl: '',
        studiKasus:
          'Dalam sebuah diskusi kelas terjadi perbedaan pendapat tajam sehingga seorang siswa memukul meja dan melontarkan kata kasar. Bagaimana penerapan kontrol diri (mujahadah an-nafs) dan syaja‘ah dapat menyelesaikan perbedaan pendapat tanpa melukai perasaan?',
        nilaiKbc: 'Kelembutan akhlak, pemaafan, dan keberanian moral yang dilandasi kasih sayang.',
        aktif: true
      },
      {
        id: 'MAT-X-09',
        jenjang: 'X',
        semester: '2',
        bab: 9,
        judul: 'Menerapkan Al-Kulliyatu Al-Khamsah dalam Kehidupan Sehari-hari',
        elemen: 'Fikih',
        ringkasan:
          'Menganalisis lima prinsip dasar tujuan syariat Islam (Maqashid Syariah / Al-Kulliyatu Al-Khamsah): menjaga agama (hifdzud-din), jiwa (hifdzun-nafs), akal (hifdzul-‘aql), keturunan (hifdzun-nasl), dan harta (hifdzul-mal).',
        apersepsi:
          'Setiap perintah dan larangan Allah Swt. bukanlah untuk menyulitkan manusia, melainkan benteng perlindungan atas lima hal paling berharga dalam hidup kita.',
        pemantik:
          'Dari kelima prinsip Al-Kulliyatu Al-Khamsah, bagaimana penerapan nyatanya terhadap penggunaan gawai, keselamatan lalu lintas pelajar, dan manajemen uang saku?',
        dnaPoin: [
          'Hifdzud-Din (Menjaga Kesucian Agama)',
          'Hifdzun-Nafs & Hifdzul-‘Aql (Jiwa & Akal)',
          'Hifdzun-Nasl (Menjaga Kehormatan Diri)',
          'Hifdzul-Mal (Amanah & Anti-Korupsi)'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        slideUrl: '',
        pdfUrl: '',
        bukuUrl: 'https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview',
        lkpdUrl: '',
        studiKasus:
          'Seorang pelajar diajak membolos dengan mengendarai motor tanpa helm secara ugal-ugalan di jalan raya serta menghabiskan uang SPP untuk judi daring. Analisislah pelanggaran tersebut menurut prinsip Al-Kulliyatu Al-Khamsah!',
        nilaiKbc: 'Perlindungan menyeluruh atas martabat kemanusiaan yang rahmatan lil alamin.',
        aktif: true
      },
      {
        id: 'MAT-X-10',
        jenjang: 'X',
        semester: '2',
        bab: 10,
        judul: 'Peran Tokoh Ulama dalam Penyebaran Islam di Indonesia: Metode Dakwah Wali Songo',
        elemen: 'Sejarah Peradaban Islam',
        ringkasan:
          'Meneladani dakwah damai, bijaksana, dan kultural para ulama serta Walisongo dalam membangun peradaban Islam Nusantara.',
        apersepsi:
          'Islam masuk ke Nusantara tidak melalui paksaan, melainkan melalui keteladanan akhlak, perdagangan jujur, dan pendekatan budaya yang penuh cinta.',
        pemantik:
          'Strategi dakwah kultural Walisongo mana yang masih sangat relevan ditiru untuk menyampaikan nilai Islam yang ramah di era digital?',
        dnaPoin: [
          'Dakwah Damai Bil Hikmah',
          'Menghargai Kearifan Lokal',
          'Keteladanan Akhlak Pedagang & Ulama',
          'Cinta Tanah Air & Persatuan'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        slideUrl: '',
        pdfUrl: '',
        bukuUrl: 'https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview',
        lkpdUrl: '',
        studiKasus:
          'Mengapa metode dakwah yang merangkul budaya setempat lebih cepat diterima masyarakat dibandingkan pendekatan konfrontatif?',
        nilaiKbc: 'Dakwah yang menyejukkan, toleran, dan menghargai keberagaman.',
        aktif: true
      },
      {
        id: 'MAT-XI-01',
        jenjang: 'XI',
        semester: '1',
        bab: 1,
        judul: 'Membiasakan Berpikir Kritis dan Semangat Mencintai IPTEK',
        elemen: "Al-Qur'an & Hadis",
        ringkasan:
          'Mengkaji QS. Ali Imran/3: 190–191 dan QS. Ar-Rahman/55: 33 untuk membangun nalar ulul albab: zikir, pikir kritis, dan penguasaan ilmu pengetahuan teknologi.',
        apersepsi:
          'Al-Quran memerintahkan manusia merenungi langit dan bumi. Pelajar Muslim sejati tidak mudah menelan hoaks, melainkan memverifikasi informasi (tabayyun) dan berkarya dengan IPTEK.',
        pemantik:
          '1. Apa ciri utama generasi ulul albab menurut QS. Ali Imran: 190–191?\n2. Bagaimana etika pemanfaatan AI dan media digital agar tetap bernilai ibadah?',
        dnaPoin: [
          'Tafakur & Tadabbur Alam Semesta',
          'Tabayyun Sebelum Menyebarkan Info',
          'Sinergi Zikir dan Pikir (Ulul Albab)',
          'Inovasi IPTEK untuk Kemaslahatan'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: 'OarXrVcaIko',
        youtubeQuery: 'PAI Kelas XI Bab 1 Berpikir Kritis dan Mencintai IPTEK Kurikulum Merdeka',
        slideUrl: 'https://docs.google.com/presentation/d/1wzF3TmIOfhtEhDh5lw8f88_B2AWaRwj7/embed?slide=id.p1',
        pdfUrl: 'https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview',
        bukuUrl: 'https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview',
        lkpdUrl: 'https://drive.google.com/file/d/12Lmq9rXxVCD3ler7NVT5SJqKPgfaOCtE/preview',
        dalilUtama: {
          arab: 'إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ',
          latin: 'Inna fii khalqis-samaawaati wal-ardhi wakhtilaafil-laili wan-nahaari la-aayaatil li-ulil albaab.',
          sumber: 'QS. Ali ‘Imran/3: 190',
          arti: 'Sesungguhnya dalam penciptaan langit dan bumi serta pergantian malam dan siang terdapat tanda-tanda kebesaran Allah bagi orang-orang yang berakal (ulul albab).'
        },
        materiPokok: [
          'Tilawah & hukum bacaan tajwid pada QS. Ali ‘Imran/3: 190–191 dan QS. Ar-Rahman/55: 33.',
          'Karakteristik Ulul Albab: memadukan zikir dalam setiap keadaan dan tafakur kritis terhadap alam semesta.',
          'Konsep “Sulthan” (ilmu pengetahuan & teknologi) pada QS. Ar-Rahman/55: 33 untuk menembus penjuru langit dan bumi.',
          'Etika berpikir kritis di era AI dan disinformasi: tabayyun, verifikasi fakta, dan objektivitas ilmiah.',
          'Kontribusi ilmuwan Muslim klasik hingga inovasi teknologi ramah manusia masa kini.'
        ],
        berdiferensiasi: {
          kesiapan: 'Asesmen diagnostik awal bacaan tajwid QS. Ali ‘Imran: 190–191 dan literasi cek fakta berita digital.',
          visual: 'Membuat peta konsep grafis atau infografis 7 ciri Ulul Albab & hubungan sains dengan Al-Qur’an.',
          auditori: 'Menyimak bacaan Qari Mu‘allim serta diskusi kelompok/siniar singkat tentang etika AI dalam Islam.',
          kinestetik: 'Praktik riset mini “Detektif Hoaks Sekolah”: mengaudit 2 informasi viral dan menyusun panduan verifikasi.',
          produk: 'Bebas memilih produk E-LKPD: poster digital, rekaman audio refleksi 2 menit, atau laporan audit fakta HOTS.'
        },
        studiKasus:
          'Beredar kabar viral di grup pesan singkat yang memicu kepanikan dan prasangka antarwarga sekolah tanpa sumber jelas. Terapkan langkah berpikir kritis ulul albab dan prinsip tabayyun untuk menyikapi situasi ini!',
        nilaiKbc: 'Kejernihan berpikir disertai kasih sayang agar teknologi menyatukan, bukan memecah belah.',
        aktif: true
      },
      {
        id: 'MAT-XI-02',
        jenjang: 'XI',
        semester: '1',
        bab: 2,
        judul: 'Bukti Beriman: Memenuhi Janji, Mensyukuri Nikmat, Memelihara Lisan, Menutupi Aib',
        elemen: 'Akidah',
        ringkasan:
          'Membuktikan keimanan lewat integritas menepati janji, bersyukur atas nikmat Allah, menjaga ucapan (lisan & ketikan jari), serta menjaga privasi/aib sesama.',
        apersepsi:
          'Di zaman digital, "lisan" juga berarti jempol yang mengetik komentar. Keimanan seseorang diuji saat ia mampu menahan diri dari ghibah digital dan penyebaran aib.',
        pemantik:
          'Mengapa menyebarkan aib orang lain melalui tangkapan layar (screenshot) sangat bertentangan dengan bukti keimanan?',
        dnaPoin: [
          'Amanah & Menepati Janji',
          'Syukur dalam Ucapan & Aksi',
          'Menjaga Lisan & Ketikan Digital',
          'Menutup Aib Saudara'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: 'xbiScpFK3gs',
        youtubeQuery: 'PAI Kelas XI Bab 2 Bukti Beriman Memenuhi Janji Syukur Lisan Menutupi Aib Kurikulum Merdeka',
        slideUrl: 'https://docs.google.com/presentation/d/1sOLMBT5Kc_iOF4XlIGmRcDEZ8veHj4_a/embed?slide=id.p1',
        pdfUrl: 'https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview',
        bukuUrl: 'https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview',
        lkpdUrl: 'docs/lkpd.html?id=MAT-XI-02',
        dalilUtama: {
          arab: 'وَأَوْفُوا بِالْعَهْدِ ۖ إِنَّ الْعَهْدَ كَانَ مَسْئُولًا',
          latin: 'Wa aufuu bil-‘ahdi innal-‘ahda kaana mas-uulaa.',
          sumber: 'QS. Al-Isra’/17: 34',
          arti: 'Dan penuhilah janji; sesungguhnya janji itu pasti dimintai pertanggungjawaban.'
        },
        materiPokok: [
          'Cabang iman praktis (Syu‘abul Iman): integritas memenuhi janji kepada Allah dan sesama manusia (QS. Al-Isra’: 34).',
          'Hakikat syukur nikmat: mengakui dengan hati (qalbu), memuji dengan lisan, dan mendayagunakan nikmat dalam ketaatan (QS. Ibrahim: 7).',
          'Bahaya tergelincirnya lisan & jari digital (ghibah, namimah, fitnah, body shaming) serta pencegahannya.',
          'Keutamaan menutup aib orang lain dan batasan syar‘i kapan pengungkapan diperlukan (jalur hukum/bimbingan konseling).',
          'Dampak psikologis dan sosial budaya saling menjaga kehormatan di lingkungan sekolah.'
        ],
        berdiferensiasi: {
          kesiapan: 'Refleksi awal kebiasaan komunikasi harian (tatap muka & chat grup kelas) menggunakan kartu cek empati.',
          visual: 'Merancang komik strip / poster kampanye “Think Before You Screenshot & Post”.',
          auditori: 'Bedah kisah teladan kesetiaan janji dan diskusi studi kasus dilema rahasia sahabat.',
          kinestetik: 'Simulasi role-play mediasi antarteman untuk menyelesaikan kesalahpahaman tanpa menyebar aib.',
          produk: 'Pilihan tugas: komik digital/poster anti-ghibah, rekaman dialog santun, atau jurnal 7 hari jaga janji & syukur.'
        },
        studiKasus:
          'Seorang teman melakukan kesalahan pribadi dan videonya hendak disebarkan agar viral. Bagaimana sikap seorang pelajar beriman berdasarkan prinsip memelihara lisan dan menutupi aib orang lain?',
        nilaiKbc: 'Menjaga kehormatan sesama dengan empati, kelembutan tutur kata, dan kasih sayang.',
        aktif: true
      },
      {
        id: 'MAT-XI-03',
        jenjang: 'XI',
        semester: '1',
        bab: 3,
        judul: 'Menghindari Perkelahian Pelajar, Minuman Keras, dan Narkoba',
        elemen: 'Akhlak',
        ringkasan:
          'Memahami bahaya sosial, hukum Islam, dan dampak merusak kekerasan antarpelajar, khamr, serta narkotika demi menjaga jiwa dan akal (hifdzun nafs wal aql).',
        apersepsi:
          'Kekuatan sejati seorang pemuda bukan pada keberanian menyakiti teman, melainkan pada kemampuannya mengendalikan amarah dan menjaga akal tetap sehat.',
        pemantik:
          '1. Mengapa Islam mengharamkan khamr dan narkotika secara tegas meskipun dalam jumlah sedikit?\n2. Langkah nyata apa yang bisa dilakukan OSIS/Rohis untuk membangun budaya sekolah anti-tawuran dan anti-narkoba?',
        dnaPoin: [
          'Mengendalikan Amarah',
          'Menjaga Akal Sehat (Hifdzul Aql)',
          'Menolak Miras & Narkoba',
          'Persaudaraan Pelajar Damai'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        youtubeQuery: 'PAI Kelas XI Bab 3 Menghindari Perkelahian Pelajar Minuman Keras Narkoba Kurikulum Merdeka',
        slideUrl: 'docs/slide.html?id=MAT-XI-03',
        pdfUrl: 'https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview',
        bukuUrl: 'https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview',
        lkpdUrl: 'docs/lkpd.html?id=MAT-XI-03',
        dalilUtama: {
          arab: 'يَا أَيُّهَا الَّذِينَ آمَنُوا إِنَّمَا الْخَمْرُ وَالْمَيْسِرُ وَالْأَنصَابُ وَالْأَزْلَامُ رِجْسٌ مِّنْ عَمَلِ الشَّيْطَانِ فَاجْتَنِبُوهُ لَعَلَّكُمْ تُفْلِحُونَ',
          latin: 'Yaa ayyuhalladziina aamanuu innamal-khamru wal-maisiru wal-anshaabu wal-azlaamu rijsum-min ‘amalisy-syaithaani fajtanibuuhu la‘allakum tuflihuun.',
          sumber: 'QS. Al-Maidah/5: 90',
          arti: 'Wahai orang-orang yang beriman, sesungguhnya minuman keras, berjudi, berkorban untuk berhala, dan mengundi nasib adalah perbuatan keji (rijs) termasuk perbuatan setan, maka jauhilah agar kamu beruntung.'
        },
        materiPokok: [
          'Definisi, faktor pemicu psikologis-sosial, dan dampak hukum perkelahian antarpelajar/tawuran.',
          'Pengharaman khamr dan narkoba melalui pendekatan Maqashid Syariah: Hifdzun Nafs (jiwa) dan Hifdzul ‘Aql (akal).',
          'Kaidah ushul tentang zat memabukkan (kullu muskirin khamrun) serta konsekuensi fisik-mental adiksi zat adiktif.',
          'Strategi preventif: memilih pergaulan sehat, penyaluran bakat positif (olahraga/karya), dan manajemen emosi (ghadhab).',
          'Peran duta perdamaian pelajar dalam meredam provokasi solidaritas semu dan cyberbullying.'
        ],
        berdiferensiasi: {
          kesiapan: 'Pemetaan pemahaman siswa tentang jenis zat adiktif dan teknik mengendalikan emosi sesaat.',
          visual: 'Menyusun infografis dampak medis-sosial khamr & narkoba serta alur manajemen amarah Islami.',
          auditori: 'Menyimak studi kesaksian pemulihan penyalahgunaan dan diskusi panel solusi resolusi konflik.',
          kinestetik: 'Bermain peran (role-play) teknik de-eskalasi provokasi tawuran & merancang deklarasi kelas damai.',
          produk: 'Pilihan output E-LKPD: poster bahaya narkoba, skrip konseling teman sebaya, atau video kampanye anti-tawuran.'
        },
        studiKasus:
          'Sebuah akun provokatif menyebarkan ejekan di media sosial hingga memicu rencana bentrokan antarkelompok pelajar setelah jam pulang sekolah. Analisislah akar masalah solidaritas semu tersebut berdasarkan prinsip menjaga jiwa (hifdzun nafs), kendali amarah, dan langkah mediasi damai berbasis Kurikulum Berbasis Cinta!',
        nilaiKbc: 'Menghormati kesucian jiwa (hifdzun nafs), menjaga kejernihan akal (hifdzul aql), dan membangun persahabatan penuh kasih sayang.',
        aktif: true
      },
      {
        id: 'MAT-XI-04',
        jenjang: 'XI',
        semester: '1',
        bab: 4,
        judul: 'Menebarkan Islam dengan Santun dan Damai Melalui Dakwah, Khutbah, dan Tablig',
        elemen: 'Fikih',
        ringkasan:
          'Memahami ketentuan, rukun, syarat, metode, dan etika dakwah, khutbah, serta tablig yang menyejukkan dan membangun persatuan umat.',
        apersepsi:
          'Pesan kebaikan akan menyentuh hati apabila disampaikan dengan ketulusan, tutur kata santun, ilmu yang benar, dan bebas ujaran kebencian.',
        pemantik:
          '1. Apa perbedaan mendasar antara khutbah, tablig, dan dakwah dalam pelaksanaan dan ketentuannya?\n2. Mengapa metode hikmah dan mau‘izhah hasanah lebih efektif mengetuk hati generasi muda?',
        dnaPoin: [
          'Ketentuan Khutbah, Tablig, Dakwah',
          'Dakwah Santun Bil Hikmah',
          'Bebas Ujaran Kebencian',
          'Keteladanan Sikap Dai Muda'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        youtubeQuery: 'PAI Kelas XI Bab 4 Dakwah Khutbah dan Tabligh Kurikulum Merdeka',
        slideUrl: 'docs/slide.html?id=MAT-XI-04',
        pdfUrl: 'docs/modul.html?id=MAT-XI-04',
        bukuUrl: 'https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview',
        lkpdUrl: 'docs/lkpd.html?id=MAT-XI-04',
        dalilUtama: {
          arab: 'ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ ۖ وَجَادِلْهُم بِالَّتِي هِيَ أَحْسَنُ',
          latin: 'Ud‘u ilaa sabiili rabbika bil-hikmati wal-mau‘izhatil-hasanati wa jaadilhum billatii hiya ahsan.',
          sumber: 'QS. An-Nahl/16: 125',
          arti: 'Serulah (manusia) ke jalan Tuhanmu dengan hikmah dan pengajaran yang baik, serta berdebatlah dengan mereka menggunakan cara yang terbaik.'
        },
        materiPokok: [
          'Perbedaan definisi, waktu, syarat, dan tata cara khutbah (terikat rukun ibadah), tablig (penyampaian terbuka), dan dakwah (ajakan menyeluruh).',
          'Syarat khatib dan lima rukun dua khutbah Jumat yang sah menurut fikih.',
          'Tiga metode dakwah Qur’ani dalam QS. An-Nahl/16: 125: bil-hikmah, mau‘izhah hasanah, dan mujadalah bil-lati hiya ahsan.',
          'Etika dai dan mubalig di ruang publik maupun media digital: santun, jujur rujukan, tidak mengkafirkan atau menghina.',
          'Praktik menyusun naskah khutbah Jumat singkat atau kultum remaja yang relevan.'
        ],
        berdiferensiasi: {
          kesiapan: 'Identifikasi pemahaman siswa mengenai rukun khutbah Jumat vs praktik kultum/dakwah kreatif.',
          visual: 'Membuat bagan perbandingan Fikih antara Khutbah, Tablig, dan Dakwah lengkap dengan syarat & rukunnya.',
          auditori: 'Latihan intonasi, retorika santun, dan menyusun kerangka khutbah/kultum 3 menit.',
          kinestetik: 'Simulasi langsung praktik penyampaian khutbah/kultum atau membuat konten video dakwah mikro beradab.',
          produk: 'Pilihan produk: teks naskah khutbah/kultum, infografis rukun khutbah, atau audio/video dakwah 2–3 menit.'
        },
        studiKasus:
          'Di era media sosial banyak penceramah dadakan menyampaikan ceramah dengan nada merendahkan kelompok lain demi viralitas. Analisislah fenomena tersebut berdasarkan prinsip QS. An-Nahl/16: 125 lalu rancang kerangka kultum 3 menit bertema "Cinta Lingkungan & Anti-Bullying di Sekolah" yang memikat hati!',
        nilaiKbc: 'Menyampaikan kebenaran dengan kelembutan hati, hikmah, dan rasa hormat terhadap sesama.',
        aktif: true
      },
      {
        id: 'MAT-XI-05',
        jenjang: 'XI',
        semester: '1',
        bab: 5,
        judul: 'Meneladani Jejak Langkah Ulama Indonesia yang Mendunia',
        elemen: 'Sejarah Peradaban Islam',
        ringkasan:
          'Menggali kiprah intelektual dan spiritual ulama Nusantara mendunia: Syekh Nawawi al-Bantani, Syekh Ahmad Khatib al-Minangkabawi, Syekh Abdus Samad al-Palimbani, KH Hasyim Asy’ari, KH Ahmad Dahlan, dan Hamka.',
        apersepsi:
          'Ulama Indonesia bukan hanya tokoh lokal — kitab dan pemikiran mereka dipelajari di Masjidil Haram Makkah, Universitas Al-Azhar Mesir, hingga dunia akademik internasional.',
        pemantik:
          '1. Mengapa banyak kitab karya ulama Nusantara abad ke-19 dijadikan rujukan utama di Makkah dan pesantren dunia?\n2. Ketekunan belajar siapa yang paling menginspirasimu untuk mencintai literasi sejak masa SMA?',
        dnaPoin: [
          'Semangat Literasi & Menulis Karya',
          'Rihlah Ilmiah (Merantau Menuntut Ilmu)',
          'Moderasi & Cinta Tanah Air',
          'Pengabdian untuk Masyarakat'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        youtubeQuery: 'PAI Kelas XI Bab 5 Meneladani Jejak Langkah Ulama Indonesia yang Mendunia Kurikulum Merdeka',
        slideUrl: 'docs/slide.html?id=MAT-XI-05',
        pdfUrl: 'docs/modul.html?id=MAT-XI-05',
        bukuUrl: 'https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview',
        lkpdUrl: 'docs/lkpd.html?id=MAT-XI-05',
        dalilUtama: {
          arab: 'يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ',
          latin: 'Yarfa‘illaahulladziina aamanuu minkum walladziina uutul-‘ilma darajaat.',
          sumber: 'QS. Al-Mujadilah/58: 11',
          arti: 'Allah akan mengangkat derajat orang-orang yang beriman di antaramu dan orang-orang yang diberi ilmu pengetahuan beberapa derajat.'
        },
        materiPokok: [
          'Jaringan intelektual ulama Nusantara–Haramain abad ke-17 hingga ke-20 (rihlah ilmiah & sanad keilmuan).',
          'Biografi, pemikiran, dan karya Syekh Abdus Samad al-Palimbani (*Hidayatus Salikin*) dan Syekh Nuruddin ar-Raniri.',
          'Syekh Nawawi al-Bantani (*Sayyidul Hijaz*, penulis 115+ kitab seperti *Tafsir al-Munir*) & Syekh Ahmad Khatib al-Minangkabawi (Imam & Khatib Masjidil Haram).',
          'Perjuangan pendidikan & kebangsaan KH Hasyim Asy’ari (*Adabul ‘Alim wal Muta‘allim*), KH Ahmad Dahlan, dan Buya HAMKA (*Tafsir al-Azhar*).',
          'Nilai keteladanan: gemar menulis, memadukan iman dan keilmuan, serta kecintaan pada kemerdekaan bangsa.'
        ],
        berdiferensiasi: {
          kesiapan: 'Identifikasi pengetahuan awal tokoh ulama Nusantara dari berbagai daerah di Indonesia.',
          visual: 'Membuat lini masa (timeline) interaktif atau peta biografi tokoh ulama Indonesia & karya monumentalnya.',
          auditori: 'Mendengarkan kisah perjalanan rihlah ilmiah ulama dan menceritakan ulang ibrah karakter utamanya.',
          kinestetik: 'Mencari & meresensi 1 kutipan hikmah karya ulama Nusantara serta menyusun target karya tulis pelajar.',
          produk: 'Pilihan output: biografi visual (poster/kartu tokoh), esai inspiratif, atau presentasi jejak keilmuan ulama.'
        },
        studiKasus:
          'Banyak pelajar zaman sekarang pandai mengonsumsi konten singkat tetapi enggan membaca buku mendalam maupun menulis gagasan ilmiah. Bagaimana ketekunan Syekh Nawawi al-Bantani (menulis lebih dari 100 kitab) dan Buya HAMKA menginspirasi gerakan literasi pelajar PAI yang beradab dan cinta tanah air?',
        nilaiKbc: 'Kecintaan terhadap ilmu pengetahuan, adab kepada guru, dan pengabdian tulus kepada umat serta tanah air.',
        aktif: true
      },
      {
        id: 'MAT-XI-06',
        jenjang: 'XI',
        semester: '2',
        bab: 6,
        judul: 'Toleransi dan Memelihara Kehidupan Manusia',
        elemen: "Al-Qur'an & Hadis",
        ringkasan:
          'Menganalisis QS. Yunus/10: 40–41 dan QS. Al-Maidah/5: 32 tentang sikap tasamuh (toleransi), menghargai perbedaan keyakinan tanpa paksaan, dan menjaga keselamatan jiwa manusia.',
        apersepsi:
          'Keberagaman adalah ketetapan Allah (sunnatullah). Toleransi berarti menghormati hak hidup dan kebebasan berkeyakinan dalam muamalah sosial tanpa mengorbankan prinsip akidah.',
        pemantik:
          '1. Mengapa Allah melarang pemaksaan agama dan mengajarkan prinsip QS. Yunus/10: 40–41?\n2. Mengapa QS. Al-Maidah/5: 32 menyamakan menyelamatkan satu nyawa manusia dengan menyelamatkan seluruh umat manusia?',
        dnaPoin: [
          'Tasamuh (Toleransi Aktif)',
          'Menghargai Keberagaman',
          'Anti-Kekerasan & Kemanusiaan',
          'Moderasi Beragama'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        youtubeQuery: 'PAI Kelas XI Bab 6 Toleransi dan Memelihara Kehidupan Manusia Kurikulum Merdeka',
        slideUrl: 'docs/slide.html?id=MAT-XI-06',
        pdfUrl: 'docs/modul.html?id=MAT-XI-06',
        bukuUrl: 'https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview',
        lkpdUrl: 'docs/lkpd.html?id=MAT-XI-06',
        dalilUtama: {
          arab: 'وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا',
          latin: 'Wa man ahyaahaa faka-annamaa ahyan-naasa jamii‘aa.',
          sumber: 'QS. Al-Maidah/5: 32',
          arti: 'Dan barangsiapa memelihara kehidupan seorang manusia, maka seakan-akan dia telah memelihara kehidupan semua manusia.'
        },
        materiPokok: [
          'Kajian tajwid, mufradat, dan asbabun nuzul QS. Yunus/10: 40–41 serta QS. Al-Maidah/5: 32.',
          'Batas toleransi dalam Islam: rukun dan bekerja sama dalam aspek sosial-kemanusiaan, tetap teguh menjaga akidah dan ibadah masing-masing.',
          'Prinsip larangan membunuh, perundungan berat, dan kekerasan atas nama apa pun.',
          'Penerapan moderasi beragama (wasathiyah), dialog damai, dan empati kemanusiaan di masyarakat majemuk Indonesia.'
        ],
        berdiferensiasi: {
          kesiapan: 'Survei sikap dan pemahaman siswa terhadap perbedaan batas akidah dan toleransi sosial.',
          visual: 'Merancang poster atau skema perbandingan “Toleransi Muamalah vs Kemurnian Akidah”.',
          auditori: 'Menyimak pelafalan tartil QS. Yunus: 40–41 & Al-Maidah: 32 serta debat konstruktif kerukunan sekolah.',
          kinestetik: 'Menyusun protokol kelas inklusif dan aksi sosial kemanusiaan lintas latar belakang.',
          produk: 'Pilihan tugas: poster moderasi beragama, skrip drama kerukunan siswa, atau kajian analisis HOTS QS. Al-Maidah: 32.'
        },
        studiKasus:
          'Di sebuah kelas majemuk muncul ketegangan saat menyusun jadwal kegiatan bakti sosial sekolah karena bertepatan dengan waktu ibadah siswa agama lain, sekaligus muncul komentar merendahkan di media sosial. Bagaimana penerapan pesan QS. Yunus/10: 40–41, QS. Al-Maidah/5: 32, dan moderasi beragama menyelesaikan situasi ini dengan penuh kasih sayang?',
        nilaiKbc: 'Pilar utama Kurikulum Berbasis Cinta: kasih sayang universal lintas perbedaan, anti-kekerasan, dan menjaga martabat kemanusiaan.',
        aktif: true
      },
      {
        id: 'MAT-XI-07',
        jenjang: 'XI',
        semester: '2',
        bab: 7,
        judul: 'Menguatkan Iman dengan Menjaga Kehormatan, Ikhlas, Malu, dan Zuhud',
        elemen: 'Akidah',
        ringkasan:
          'Memahami serta membiasakan cabang iman penopang karakter luhur: menjaga kehormatan diri (‘iffah dan muru’ah), ikhlas karena Allah, sifat malu berbuat dosa (al-haya’), serta sikap zuhud yang proporsional.',
        apersepsi:
          'Zuhud bukanlah hidup miskin atau malas bekerja, melainkan menjadikan harta berada di genggaman tangan, bukan menguasai hati hingga melalaikan akhirat.',
        pemantik:
          '1. Mengapa Nabi Muhammad Saw. menegaskan bahwa rasa malu (al-haya’) tidak mendatangkan sesuatu kecuali kebaikan?\n2. Bagaimana pelajar modern mempraktikkan ‘iffah dan zuhud di tengah tren pamer gaya hidup di media sosial?',
        dnaPoin: [
          '‘Iffah & Muru’ah (Menjaga Harga Diri)',
          'Ikhlas Beramal Bebas Pamrih',
          'Al-Haya’ (Malu Berbuat Maksiat)',
          'Zuhud Proporsional & Dermawan'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        youtubeQuery: 'PAI Kelas XI Bab 7 Menjaga Kehormatan Ikhlas Malu dan Zuhud Kurikulum Merdeka',
        slideUrl: 'docs/slide.html?id=MAT-XI-07',
        pdfUrl: 'docs/modul.html?id=MAT-XI-07',
        bukuUrl: 'https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview',
        lkpdUrl: 'docs/lkpd.html?id=MAT-XI-07',
        dalilUtama: {
          arab: 'وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ حُنَفَاءَ',
          latin: 'Wa maa umiruu illaa liya‘budullaaha mukhlishiina lahud-diina hunafaa’.',
          sumber: 'QS. Al-Bayyinah/98: 5',
          arti: 'Padahal mereka hanya diperintah menyembah Allah dengan ikhlas menaati-Nya semata-mata karena menjalankan agama yang lurus.'
        },
        materiPokok: [
          'Pengertian dan keutamaan menjaga kehormatan diri (‘iffah/muru’ah) dari perbuatan rendah dan mengemis validasi.',
          'Hakikat ikhlas sebagai pemurni niat amal dari riya’, ‘ujub, dan sum‘ah (QS. Al-Bayyinah: 5).',
          'Makna sifat malu positif (al-haya’): malu bermaksiat dan bermalas-malasan, tetap berani bertanya & belajar kebenaran.',
          'Pelurusan makna zuhud: bekerja keras dan berprestasi sambil tetap menjaga hati tidak diperbudak gemerlap dunia.',
          'Keterkaitan keempat sifat terhadap ketenangan batin dan integritas pelajar.'
        ],
        berdiferensiasi: {
          kesiapan: 'Identifikasi miskonsepsi umum tentang zuhud (malas vs hati merdeka) dan sifat malu (minder vs malu berbuat dosa).',
          visual: 'Membuat mind-map hubungan empat pilar karakter: ‘Iffah, Ikhlas, Malu, dan Zuhud beserta contoh perilaku.',
          auditori: 'Refleksi kisah teladan sahabat zuhud (Abdurrahman bin Auf / Abu Dzar) dalam format diskusi terpimpin.',
          kinestetik: 'Tantangan “Detoks Flexing 7 Hari”: mencatat tindakan baik tanpa dipamerkan di media sosial.',
          produk: 'Pilihan output: mind-map karakter, catatan refleksi audio/tertulis bebas riya’, atau studi kasus konsumerisme remaja.'
        },
        studiKasus:
          'Seorang siswa aktif berorganisasi ingin mengunggah konten gaya hidup mewah demi meraih pengikut media sosial, padahal harus berutang untuk membelinya. Bagaimana nilai menjaga kehormatan (‘iffah), malu, ikhlas, dan zuhud menjadi jalan keluar terbaik?',
        nilaiKbc: 'Kesucian hati, kerendahan diri yang mulia, dan kebebasan dari diperbudak materi.',
        aktif: true
      },
      {
        id: 'MAT-XI-08',
        jenjang: 'XI',
        semester: '2',
        bab: 8,
        judul: 'Adab Menggunakan Media Sosial dalam Islam',
        elemen: 'Akhlak',
        ringkasan:
          'Menerapkan etika digital Islami: menjaga niat, tabayyun sebelum berbagi, santun berkomentar, menjaga privasi, dan memanfaatkan media sosial untuk konten maslahat.',
        apersepsi:
          'Setiap unggahan, komentar, dan like kita kelak dipertanggungjawabkan. Jadikan jejak digital kita sebagai jejak amal jariyah, bukan jejak dosa jariyah.',
        pemantik:
          '1. Mengapa prinsip tabayyun dalam QS. Al-Hujurat: 6 menjadi pondasi utama etika media sosial modern?\n2. Buatlah 3 prinsip pribadi sebelum menekan tombol "Bagikan/Kirim" di media sosial!',
        dnaPoin: [
          'Saring Sebelum Sharing (Tabayyun)',
          'Santun Berkomentar & Anti-Hate Speech',
          'Menjaga Privasi Diri & Orang Lain',
          'Konten Kreatif Penuh Manfaat'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        youtubeQuery: 'PAI Kelas XI Bab 8 Adab Menggunakan Media Sosial dalam Islam Kurikulum Merdeka',
        slideUrl: 'docs/slide.html?id=MAT-XI-08',
        pdfUrl: 'docs/modul.html?id=MAT-XI-08',
        bukuUrl: 'https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview',
        lkpdUrl: 'docs/lkpd.html?id=MAT-XI-08',
        dalilUtama: {
          arab: 'يَا أَيُّهَا الَّذِينَ آمَنُوا إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا أَن تُصِيبُوا قَوْمًا بِجَهَالَةٍ',
          latin: 'Yaa ayyuhalladziina aamanuu in jaa-akum faasiqun binaba-in fatabayyanuu an tushiibuu qauman bijahaalah.',
          sumber: 'QS. Al-Hujurat/49: 6',
          arti: 'Wahai orang-orang yang beriman, jika seseorang yang fasik datang kepadamu membawa suatu berita, maka telitilah kebenarannya (tabayyun) agar kamu tidak mencelakakan suatu kaum karena kebodohan.'
        },
        materiPokok: [
          'Pengertian adab bermedia sosial dalam pandangan Islam dan tantangan ruang digital (FOMO, hoaks, perundungan siber).',
          'Prinsip utama etika digital: niat baik, tabayyun (verifikasi sumber & konteks), menghindari ghibah/ujaran kebencian/body shaming.',
          'Menjaga aurat, privasi pribadi, serta hak kekayaan intelektual (anti-plagiarisme karya orang lain).',
          'Memanfaatkan algoritma dan kreativitas media sosial sebagai sarana dakwah sejuk dan literasi bermanfaat.'
        ],
        berdiferensiasi: {
          kesiapan: 'Audit singkat waktu layar harian dan jenis komentar yang biasa ditemui siswa di media sosial.',
          visual: 'Mendesain kartu panduan/infografis “Piagam Netizen Muslim Berakhlak Mulia” untuk kelas.',
          auditori: 'Podcast mini atau diskusi studi kasus cyberbullying & etika menanggapi kolom komentar.',
          kinestetik: 'Membuat 1 draf konten mikro positif (caption, carousel edukasi, atau poster dakwah kreatif) yang terverifikasi.',
          produk: 'Pilihan output: poster piagam netizen, skrip edukasi digital 60 detik, atau analisis etika konten viral.'
        },
        studiKasus:
          'Ketika sebuah akun anonim menghina temanmu di kolom komentar hingga temanmu enggan masuk sekolah, lalu sebagian teman lain malah membalas dengan komentar caci maki balik terhadap akun lain yang belum tentu bersalah, langkah digital dan moral apa yang paling tepat secara Islam untuk menghentikan rantai cyberbullying tersebut?',
        nilaiKbc: 'Empati tulus di ruang digital, santun dalam tutur kata, dan merawat ekosistem internet yang ramah serta penuh kasih sayang.',
        aktif: true
      },
      {
        id: 'MAT-XI-09',
        jenjang: 'XI',
        semester: '2',
        bab: 9,
        judul: 'Ketentuan Pernikahan dalam Islam',
        elemen: 'Fikih',
        ringkasan:
          'Memahami hukum, rukun, syarat sah, wali, mahar, hak-kewajiban suami istri, UU Perkawinan, serta hikmah membangun keluarga sakinah, mawaddah, wa rahmah.',
        apersepsi:
          'Keluarga yang sehat berawal dari kesiapan mental, spiritual, tanggung jawab ekonomi-sosial, dan pemahaman hukum yang matang.',
        pemantik:
          '1. Apa perbedaan antara syarat dan rukun pernikahan dalam fikih Islam?\n2. Mengapa kesiapan usia, ilmu, kedewasaan emosi, dan tanggung jawab menjadi kunci membangun keluarga sakinah serta mencegah pernikahan dini?',
        dnaPoin: [
          'Tujuan Sakinah Mawaddah Rahmah',
          'Syarat & Rukun Pernikahan',
          'Kesetaraan Tanggung Jawab & Kasih Sayang',
          'Pencegahan Pernikahan Usia Dini'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        youtubeQuery: 'PAI Kelas XI Bab 9 Ketentuan Pernikahan dalam Islam Munakahat Kurikulum Merdeka',
        slideUrl: 'docs/slide.html?id=MAT-XI-09',
        pdfUrl: 'docs/modul.html?id=MAT-XI-09',
        bukuUrl: 'https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview',
        lkpdUrl: 'docs/lkpd.html?id=MAT-XI-09',
        dalilUtama: {
          arab: 'وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً',
          latin: 'Wa min aayaatihii an khalaqa lakum min anfusikum azwaajan litaskunuu ilaihaa wa ja‘ala bainakum mawaddataw wa rahmah.',
          sumber: 'QS. Ar-Rum/30: 21',
          arti: 'Di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri agar kamu cenderung dan merasa tenteram kepadanya, serta Dia menjadikan di antaramu rasa kasih dan sayang.'
        },
        materiPokok: [
          'Pengertian dan 5 hukum nikah dalam Islam (wajib, sunnah, mubah, makruh, haram) sesuai kondisi pelakunya.',
          'Lima rukun nikah (calon suami, calon istri, wali nikah, dua saksi adil, shighat ijab qabul) & urutan wali nasab serta wali hakim.',
          'Perempuan yang haram dinikahi (mahram karena nasab, persusuan/radha‘ah, dan pernikahan/mushaharah).',
          'Ketentuan sah pernikahan menurut UU No. 16 Tahun 2019 (batas usia minimal 19 tahun & pencatatan KUA) demi kemaslahatan.',
          'Konsep mu‘asyarah bil ma‘ruf, musyawarah keluarga, pencegahan KDRT, dan tujuan keluarga sakinah mawaddah wa rahmah.'
        ],
        berdiferensiasi: {
          kesiapan: 'Identifikasi pemahaman awal siswa seputar rukun nikah, mahar, dan kesiapan usia membangun rumah tangga.',
          visual: 'Membuat bagan alur urutan wali nikah & diagram hak-kewajiban seimbang suami istri dalam keluarga sakinah.',
          auditori: 'Diskusi panel interaktif mengenai dampak kesiapan mental/ekonomi dan bahaya pernikahan usia anak.',
          kinestetik: 'Menyusun simulasi susunan rukun & prosesi ijab qabul yang sah sekaligus membedah kasus fikih munakahat.',
          produk: 'Pilihan output: bagan fikih munakahat, esai edukasi pencegahan nikah dini, atau analisis studi kasus mu‘asyarah bil ma‘ruf.'
        },
        studiKasus:
          'Sebuah pasangan muda berencana menikah di bawah batas usia undang-undang secara siri tanpa wali nasab yang berhak dan tanpa pencatatan KUA agar cepat selesai. Analisislah keabsahan syariat beserta dampak hukum, sosial, dan psikologisnya dalam bingkai tujuan maqashid pernikahan (hifdzun nasl) dan kasih sayang keluarga!',
        nilaiKbc: 'Cinta kasih yang suci, adil, dan bertanggung jawab dalam bingkai sakinah, mawaddah, wa rahmah.',
        aktif: true
      },
      {
        id: 'MAT-XI-10',
        jenjang: 'XI',
        semester: '2',
        bab: 10,
        judul: 'Peradaban Islam pada Masa Modern',
        elemen: 'Sejarah Peradaban Islam',
        ringkasan:
          'Menganalisis latar belakang kebangkitan dan pembaruan Islam sejak tahun 1800 M, pemikiran tokoh pembaharu dunia Islam (Muhammad Ali Pasya, Jamaluddin al-Afghani, Muhammad Abduh, Rasyid Ridha, Muhammad Iqbal), serta pengaruhnya terhadap kebangkitan pendidikan Islam di Indonesia.',
        apersepsi:
          'Kemunduran umat Islam terjadi ketika pintu ijtihad dan riset keilmuan sempat lesu; kebangkitan modern mengajarkan bahwa memadukan iman dan penguasaan sains adalah kunci kemajuan.',
        pemantik:
          'Gagasan pembaruan tokoh mana (misalnya integrasi ilmu agama dan sains oleh Muhammad Abduh atau KH Ahmad Dahlan) yang paling relevan untuk memajukan pendidikan Indonesia saat ini?',
        dnaPoin: [
          'Kesadaran Tajdid & Kebangkitan Intelektual',
          'Menolak Taklid Buta & Membuka Ijtihad',
          'Integrasi Iman, Pendidikan Modern & Sains',
          'Semangat Persatuan Melawan Kolonialisme'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        youtubeQuery: 'PAI Kelas XI Bab 10 Peradaban Islam pada Masa Modern Kurikulum Merdeka',
        slideUrl: 'docs/slide.html?id=MAT-XI-10',
        pdfUrl: 'docs/modul.html?id=MAT-XI-10',
        bukuUrl: 'https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview',
        lkpdUrl: 'docs/lkpd.html?id=MAT-XI-10',
        dalilUtama: {
          arab: 'إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ',
          latin: 'Innallaaha laa yughayyiru maa biqaumin hattaa yughayyiruu maa bi-anfusihim.',
          sumber: 'QS. Ar-Ra‘d/13: 11',
          arti: 'Sesungguhnya Allah tidak akan mengubah keadaan suatu kaum sebelum mereka mengubah keadaan yang ada pada diri mereka sendiri.'
        },
        materiPokok: [
          'Periodisasi sejarah Islam menurut Harun Nasution: Klasik (650–1250 M), Pertengahan (1250–1800 M), Modern (1800 M–sekarang).',
          'Faktor pemicu kesadaran pembaruan (tajdid): stagnasi intelektual, taklid buta, dan kolonialisme Barat atas dunia Islam.',
          'Gagasan tokoh pembaharu: Muhammad Ali Pasya & Rifa‘ah al-Tahtawi (pendidikan sains-teknologi Mesir), Jamaluddin al-Afghani (Pan-Islamisme & anti-penjajahan).',
          'Muhammad Abduh & Rasyid Ridha (reformasi kurikulum Al-Azhar, tafsir rasional *Al-Manar*), serta Sir Sayyid Ahmad Khan & Muhammad Iqbal (India/Pakistan).',
          'Jejak pengaruh pembaruan Islam di Nusantara: munculnya sekolah modern, pers Islam, dan kebangkitan nasional.'
        ],
        berdiferensiasi: {
          kesiapan: 'Identifikasi pemahaman siswa mengenai perbedaan masa kejayaan klasik dan kemunduran sebelum 1800 M.',
          visual: 'Membuat tabel perbandingan atau kartu profil 6 tokoh pembaru Islam modern beserta gagasan utamanya.',
          auditori: 'Diskusi telaah dampak gagasan Muhammad Abduh dan Jamaluddin al-Afghani terhadap sekolah/madrasah Indonesia.',
          kinestetik: 'Misi simulasi perancangan sekolah/madrasah masa depan yang memadukan iman, teknologi digital, dan budaya damai.',
          produk: 'Pilihan output: matriks tokoh pembaru modern, peta alur pengaruh ke Indonesia, atau esai HOTS pembaruan pendidikan.'
        },
        studiKasus:
          'Beberapa pelajar masih menganggap ilmu pengetahuan modern terpisah dari nilai agama. Bagaimana pelajaran sejarah pembaruan Islam masa modern membuktikan bahwa Islam mendorong kemajuan sains dan peradaban?',
        nilaiKbc: 'Keterbukaan pemikiran penuh hikmah demi kemajuan ilmu dan kemaslahatan umat.',
        aktif: true
      },
      {
        id: 'MAT-XII-01',
        jenjang: 'XII',
        semester: '1',
        bab: 1,
        judul: 'Sabar dalam Menghadapi Musibah dan Ujian',
        elemen: "Al-Qur'an & Hadis",
        ringkasan:
          'Mengkaji QS. Al-Baqarah/2: 155–156 dan QS. Ibrahim/14: 9 tentang ketangguhan mental, klasifikasi kesabaran aktif, istirja‘, dan husnuzan kepada Allah saat diuji.',
        apersepsi:
          'Sabar bukan pasrah tanpa usaha, melainkan keteguhan hati untuk tetap berbuat baik, ikhtiar rasional, dan mencari solusi terbaik di tengah kesulitan hidup.',
        pemantik:
          '1. Bagaimana membedakan sikap sabar yang produktif dengan sikap menyerah pasif pada keadaan?\n2. Mengapa musibah dan ujian hidup dalam QS. Al-Baqarah: 155 justru melatih ketangguhan mental seorang mukmin?',
        dnaPoin: [
          'Sabar dalam Ketaatan',
          'Sabar Menahan Diri dari Maksiat',
          'Sabar Saat Menerima Ujian (Istirja)',
          'Ikhtiar & Tawakal Positif'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        youtubeQuery: 'PAI Kelas XII Bab 1 Sabar Menghadapi Musibah dan Ujian Kurikulum Merdeka',
        slideUrl: 'docs/slide.html?id=MAT-XII-01',
        pdfUrl: 'docs/modul.html?id=MAT-XII-01',
        bukuUrl: 'https://smartpai.kemenag.go.id',
        lkpdUrl: 'docs/lkpd.html?id=MAT-XII-01',
        dalilUtama: {
          arab: 'وَبَشِّرِ الصَّابِرِينَ ۝ الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ',
          latin: 'Wa basysyirish-shaabiriin. Alladziina idzaa ashaabathum mushiibatun qaaluu innaa lillaahi wa innaa ilaihi raaji‘uun.',
          sumber: 'QS. Al-Baqarah/2: 155–156',
          arti: 'Dan sampaikanlah kabar gembira kepada orang-orang yang sabar, yaitu orang-orang yang apabila ditimpa musibah, mereka mengucapkan “Inna lillaahi wa inna ilaihi raaji‘uun” (sesungguhnya kami milik Allah dan kepada-Nya kami kembali).'
        },
        materiPokok: [
          'Tilawah, tajwid (ghunnah, mad thabi‘i, qalqalah, idgham), dan kandungan QS. Al-Baqarah/2: 155–156 serta QS. Ibrahim/14: 9.',
          'Lima macam ujian dalam QS. Al-Baqarah: 155: rasa takut (khauf), kelaparan, kekurangan harta, kehilangan jiwa, dan kekurangan buah-buahan/hasil karya.',
          'Tiga pembagian sabar menurut ulama akhlak: sabar dalam ketaatan, sabar menjauhi maksiat, dan sabar menghadapi takdir musibah.',
          'Makna filosofis kalimat istirja‘ (*Inna lillahi wa inna ilaihi raji‘un*) sebagai penguat ketahanan psikologis dan husnuzan kepada Allah Swt.',
          'Kisah keteguhan umat terdahulu pada QS. Ibrahim/14: 9 serta strategi coping stres Islami pelajar tingkat akhir.'
        ],
        berdiferensiasi: {
          kesiapan: 'Identifikasi tantangan/kecemasan pelajar kelas XII (ujian, SNBP/SNBT, keluarga) dan tingkat kefasihan tajwid.',
          visual: 'Membuat peta konsep “3 Pilar Sabar Aktif & Peta Solusi Keluar dari Ujian” atau kartu afirmasi Qur’ani.',
          auditori: 'Menyimak tartil QS. Al-Baqarah: 155–156 dan berbagi cerita pengalaman bangkit dari kegagalan dalam kelompok kecil.',
          kinestetik: 'Menyusun rencana aksi darurat manajemen stres & penguatan teman sebaya (*peer support* kelas XII).',
          produk: 'Pilihan tugas: jurnal ketangguhan 5 langkah ikhtiar+tawakal, infografis 3 macam sabar, atau audio refleksi istirja‘.'
        },
        studiKasus:
          'Seorang siswa kelas XII gagal lolos seleksi jalur awal perguruan tinggi impiannya dan mulai putus asa hingga enggan belajar untuk seleksi berikutnya. Bagaimana bimbingan konsep sabar aktif (taat, tahan maksiat, sabar musibah), kalimat istirja‘, dan husnuzan memulihkan semangat ikhtiarnya?',
        nilaiKbc: 'Kasih sayang terhadap diri sendiri (*self-compassion*), empati menguatkan teman sebaya, dan prasangka baik penuh cinta kepada Allah Swt.',
        aktif: true
      },
      {
        id: 'MAT-XII-02',
        jenjang: 'XII',
        semester: '1',
        bab: 2,
        judul: 'Indahnya Kehidupan Bermakna',
        elemen: 'Akidah',
        ringkasan:
          'Menelaah hakikat Iman, Islam, dan Ihsan berdasarkan Hadis Jibril untuk membangun makna hidup, rasa syukur, kesadaran muraqabah (diawasi Allah Swt.), dan orientasi amal bermanfaat.',
        apersepsi:
          'Kesuksesan tidak diukur hanya dari angka nilai atau harta, melainkan dari sejauh mana setiap langkah hidup kita bermakna, menenangkan hati (ihsan), dan bermanfaat bagi sesama.',
        pemantik:
          '1. Bagaimana Hadis Jibril merangkum keterkaitan antara rukun Islam, rukun iman, dan ihsan dalam perilaku pelajar kelas XII?\n2. Mengapa kesadaran ihsan menjadikan ibadah maupun belajar terasa penuh ketulusan?',
        dnaPoin: [
          'Integrasi Iman, Islam, dan Ihsan',
          'Muraqabah (Beramal Seakan Melihat Allah)',
          'Menemukan Makna Hidup Penuh Syukur',
          'Konsistensi Kebaikan Hingga Akhir Hayat'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        youtubeQuery: 'PAI Kelas XII Bab 2 Indahnya Kehidupan Bermakna Iman Islam Ihsan Kurikulum Merdeka',
        slideUrl: 'docs/slide.html?id=MAT-XII-02',
        pdfUrl: 'docs/modul.html?id=MAT-XII-02',
        bukuUrl: 'https://smartpai.kemenag.go.id',
        lkpdUrl: 'docs/lkpd.html?id=MAT-XII-02',
        dalilUtama: {
          arab: 'قَالَ فَأَخْبِرْنِي عَنِ الْإِحْسَانِ، قَالَ: أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ، فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ',
          latin: 'Qaala fa-akhbirnii ‘anil-ihsaan, qaala: an ta‘budallaaha ka-annaka taraahu, fa-in lam takun taraahu fa-innahuu yaraak.',
          sumber: 'HR. Muslim (Hadis Jibril dari ‘Umar bin Khattab ra.)',
          arti: 'Dia bertanya, “Kabarkan kepadaku tentang ihsan.” Nabi menjawab, “Engkau menyembah Allah seakan-akan melihat-Nya; jika engkau tidak mampu melihat-Nya, maka sesungguhnya Dia melihatmu.”'
        },
        materiPokok: [
          'Trilogi ajaran Islam dalam Hadis Jibril: Islam (syariat/lahiriah), Iman (akidah/keyakinan batin), dan Ihsan (kualitas puncak/akhlak).',
          'Dua tingkatan Ihsan: *Muqarrabin* (seakan melihat Allah — cinta tinggi) dan *Muraqabah* (merasa selalu dilihat Allah — disiplin jujur).',
          'Mewujudkan ihsan dalam ibadah ritual, ihsan dalam belajar/karya profesional, ihsan kepada orang tua, sesama manusia, dan alam.',
          'Membangun *purpose of life* (makna hidup bermartabat) pelajar SMA menuju fase dewasa yang syukur dan bermanfaat.'
        ],
        berdiferensiasi: {
          kesiapan: 'Refleksi awal: membedakan aktivitas hidup yang sekadar sibuk vs aktivitas yang bermakna (*meaningful*).',
          visual: 'Membuat diagram konsentris hubungan Islam, Iman, dan Ihsan serta peta jalan hidup bermakna 5 tahun ke depan.',
          auditori: 'Menelaah matan Hadis Jibril (HR. Muslim) & diskusi kelompok mengenai contoh nyata sikap muraqabah saat ujian.',
          kinestetik: 'Menjalankan “Proyek Ihsan Kecil Hari Ini” (berbakti pada orang tua/membantu teman/kebersihan sekolah) tanpa pamrih.',
          produk: 'Pilihan output: peta jalan hidup bermakna (infografis/tulisan), laporan aksi ihsan, atau rekaman refleksi makna hidup.'
        },
        studiKasus:
          'Menjelang kelulusan SMA, sebagian pelajar merasa hidupnya hampa meskipun aktif di media sosial, atau sebaliknya rela melakukan kecurangan ujian demi nilai semata. Bagaimana penerapan konsep Iman, Islam, dan Ihsan (muraqabah) menghadirkan ketenangan batin, integritas, dan makna hidup yang tangguh?',
        nilaiKbc: 'Cinta kepada Allah (mahabbatullah) yang memancarkan keteduhan akhlak, kejujuran batin, dan kasih sayang kepada semesta.',
        aktif: true
      },
      {
        id: 'MAT-XII-03',
        jenjang: 'XII',
        semester: '1',
        bab: 3,
        judul: 'Munafik dan Keras Hati Tak Akan Pernah Maju',
        elemen: 'Akhlak',
        ringkasan:
          'Mengidentifikasi bahaya sifat munafik (nifaq amali: dusta, ingkar janji, khianat amanah), keras hati (qaswatul qalbi), dan keras kepala menolak kebenaran beserta cara melunakkan hati dalam Islam.',
        apersepsi:
          'Hati yang keras menolak nasihat kebenaran layaknya batu karang yang tidak mampu menyerap air hujan ilmu pengetahuan dan hidayah.',
        pemantik:
          'Apa penyebab hati menjadi keras (QS. Al-Hadid: 16) dan amalan lembut apa yang dianjurkan Rasulullah Saw. untuk melunakkan kembali hati seorang mukmin?',
        dnaPoin: [
          'Kejujuran Anti-Nifaq (Jauhi Dusta & Khianat)',
          'Keterbukaan Menerima Nasihat Kebenaran',
          'Melembutkan Hati dengan Dzikir & Al-Qur’an',
          'Menyayangi Yatim dan Kaum Dhuafa'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        youtubeQuery: 'PAI Kelas XII Bab 3 Munafik dan Keras Hati Tak Akan Pernah Maju Kurikulum Merdeka',
        slideUrl: 'docs/slide.html?id=MAT-XII-03',
        pdfUrl: 'docs/modul.html?id=MAT-XII-03',
        bukuUrl: 'https://smartpai.kemenag.go.id',
        lkpdUrl: 'docs/lkpd.html?id=MAT-XII-03',
        dalilUtama: {
          arab: 'أَلَمْ يَأْنِ لِلَّذِينَ آمَنُوا أَن تَخْشَعَ قُلُوبُهُمْ لِذِكْرِ اللَّهِ وَمَا نَزَلَ مِنَ الْحَقِّ وَلَا يَكُونُوا كَالَّذِينَ أُوتُوا الْكِتَابَ مِن قَبْلُ فَطَالَ عَلَيْهِمُ الْأَمَدُ فَقَسَتْ قُلُوبُهُمْ',
          latin: 'Alam ya’ni lilladziina aamanuu an takhsya‘a quluubuhum lidzikrillaahi wa maa nazala minal-haqqi... faqasat quluubuhum.',
          sumber: 'QS. Al-Hadid/57: 16',
          arti: 'Belumkah tiba waktunya bagi orang-orang yang beriman untuk tunduk hati mereka mengingat Allah dan kebenaran yang turun, serta tidak menjadi seperti kaum terdahulu yang berlalu masa panjang hingga hati mereka menjadi keras?'
        },
        materiPokok: [
          'Pengertian Nifaq I‘tiqadi (kemunafikan akidah) dan Nifaq ‘Amali (tiga ciri dalam hadis: dusta, ingkar janji, khianat amanah + fujur saat berselisih).',
          'Bahaya sifat keras hati (*qaswatul qalbi*) dan keras kepala (*ta‘ashshub*/defensif menolak kebenaran ilmiah & nasihat baik).',
          'Penyebab membatunya hati: lalai dzikir berkepanjangan, dosa menumpuk, cinta dunia berlebihan, dan memutus kasih sayang.',
          'Terapi Qur’ani & Nabawi melembutkan hati: membaca Al-Qur’an dengan tadabbur, shalat malam, menyantuni yatim-dhuafa (mengusap kepala yatim & memberi makan orang miskin), serta berteman dengan orang shalih.'
        ],
        berdiferensiasi: {
          kesiapan: 'Inventori refleksi pribadi tertutup mengenai kebiasaan menepati janji tim dan sikap saat dikritik.',
          visual: 'Membuat poster komparasi “Ciri Hati yang Mati/Keras vs Terapi Pelunak Hati dalam Islam”.',
          auditori: 'Diskusi kelompok membedah dampak nifaq amali terhadap runtuhnya kepercayaan organisasi/persahabatan.',
          kinestetik: 'Merancang program sedekah/santunan kelas bagi anak yatim/teman membutuhkan sebagai praktik melunakkan hati.',
          produk: 'Pilihan output: infografis terapi hati, rencana proyek empati yatim/dhuafa, atau esai analisis HOTS nifaq & organisasi.'
        },
        studiKasus:
          'Seorang pengurus kegiatan sering mengingkari kesepakatan tim dan selalu bersikap defensif ketika diberi masukan konstruktif. Analisislah dampak sifat nifaq amali dan keras hati tersebut terhadap kemajuan tim!',
        nilaiKbc: 'Ketulusan batin, kerendahan hati menerima masukan, dan empati kepada yang lemah.',
        aktif: true
      },
      {
        id: 'MAT-XII-04',
        jenjang: 'XII',
        semester: '1',
        bab: 4,
        judul: 'Kewarisan dalam Islam: Berbagi dalam Kearifan dan Keadilan',
        elemen: 'Fikih',
        ringkasan:
          'Memahami ketentuan ilmu faraid (kewajiban tajhiz jenazah/utang/wasiat, ahli waris, dzawil furudh, ashabah, dan hijab) sebagai wujud keadilan sosial dan penjagaan kerukunan keluarga.',
        apersepsi:
          'Aturan waris Islam diturunkan langsung rinciannya agar pembagian harta peninggalan berjalan adil dan tidak memutus tali silaturahmi keluarga.',
        pemantik:
          '1. Hak-hak apa saja yang wajib ditunaikan dari harta peninggalan sebelum dibagi kepada ahli waris?\n2. Mengapa dalam hukum waris Islam pembagian hak selalu sejalan dengan besarnya tanggung jawab nafkah dalam keluarga?',
        dnaPoin: [
          'Rukun & Sebab Mewarisi',
          'Bagian Pasti (Dzawil Furudh)',
          'Keadilan Proporsional Syariat',
          'Menjaga Silaturahmi Keluarga'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        youtubeQuery: 'PAI Kelas XII Bab 4 Kewarisan dalam Islam Ilmu Faraid Mawaris Kurikulum Merdeka',
        slideUrl: 'docs/slide.html?id=MAT-XII-04',
        pdfUrl: 'docs/modul.html?id=MAT-XII-04',
        bukuUrl: 'https://smartpai.kemenag.go.id',
        lkpdUrl: 'docs/lkpd.html?id=MAT-XII-04',
        dalilUtama: {
          arab: 'يُوصِيكُمُ اللَّهُ فِي أَوْلَادِكُمْ ۖ لِلذَّكَرِ مِثْلُ حَظِّ الْأُنثَيَيْنِ',
          latin: 'Yuushiikumullaahu fii aulaadikum lidz-dzakari mitslu hazhzhil-untsayain.',
          sumber: 'QS. An-Nisa’/4: 11',
          arti: 'Allah mensyariatkan bagimu tentang pembagian pusaka untuk anak-anakmu: bagian seorang anak laki-laki sama dengan bagian dua orang anak perempuan.'
        },
        materiPokok: [
          'Dasar hukum mawaris (QS. An-Nisa’: 7, 11, 12, 176) dan empat kewajiban sebelum pembagian (tajhiz jenazah, pelunasan utang, pelaksanaan wasiat maks. 1/3, lalu waris).',
          'Rukun waris (pewaris/muwarrits, ahli waris/warits, harta bersih/tirkah), sebab mewarisi (nasab, perkawinan, wala’), dan penghalang waris (pembunuhan, beda agama, perbudakan).',
          'Ketentuan enam pecahan Dzawil Furudh (1/2, 1/4, 1/8, 2/3, 1/3, 1/6) untuk suami, istri, ayah, ibu, anak perempuan, dan saudara.',
          'Konsep Ashabah (bi nafsihi, bil ghair 2:1, ma‘al ghair) dan Hijab (penghalangan penuh/hirman & pengurangan/nuqshan).',
          'Hikmah keadilan proporsional waris Islam & penerapannya pada Kompilasi Hukum Islam (KHI) di Indonesia.'
        ],
        berdiferensiasi: {
          kesiapan: 'Asesmen kemampuan berhitung pecahan dasar & identifikasi hubungan kekerabatan keluarga inti.',
          visual: 'Membuat bagan silsilah keluarga lengkap dengan kotak porsi pecahan Dzawil Furudh & aturan Hijab.',
          auditori: 'Penjelasan bertahap alur penyelesaian kasus faraid dari Harta Kotor (Bruto) $\\rightarrow$ Tirkah $\\rightarrow$ Nominal Rupiah.',
          kinestetik: 'Simulasi interaktif menggunakan fitur **Lab Tantangan Faraid** di Arena Game untuk menguji variasi komposisi ahli waris.',
          produk: 'Pilihan output: lembar penyelesaian kasus faraid step-by-step, infografis ketentuan dzawil furudh, atau simulasi kasus keluarga.'
        },
        studiKasus:
          'Seorang wafat meninggalkan harta total Rp260.000.000 dengan biaya pemakaman Rp5.000.000 dan utang resmi Rp15.000.000 (sisa tirkah Rp240.000.000), meninggalkan seorang istri, 1 anak laki-laki, dan 1 anak perempuan. Hitunglah bagian masing-masing ahli waris lengkap dengan dalil pecahannya dan jelaskan bagaimana cara bermusyawarah penuh kasih agar kerukunan keluarga tetap terjaga!',
        nilaiKbc: 'Menjaga keutuhan kasih sayang keluarga dan persaudaraan melalui keadilan serta transparansi pembagian hak.',
        aktif: true
      },
      {
        id: 'MAT-XII-05',
        jenjang: 'XII',
        semester: '1',
        bab: 5,
        judul: 'Perkembangan Peradaban Islam di Dunia',
        elemen: 'Sejarah Peradaban Islam',
        ringkasan:
          'Menelusuri jalur perkembangan, pusat peradaban, bukti sejarah, dan tokoh Muslim inspiratif di berbagai benua (Asia, Afrika, Eropa, Amerika, hingga Australia dan Pasifik) beserta ibrah kemajuannya.',
        apersepsi:
          'Peradaban Islam melintasi batas geografis dari Andalusia di Eropa, Samarkand di Asia Tengah, Timbuktu di Afrika, hingga diaspora Muslim modern di Amerika dan Australia.',
        pemantik:
          '1. Faktor utama apa yang membuat pusat ilmu Islam masa keemasan seperti Cordoba dan Baghdad unggul selama berabad-abad?\n2. Pelajaran apa yang harus dijaga umat Islam agar kemunduran peradaban tidak terulang?',
        dnaPoin: [
          'Keterbukaan Terhadap Riset & Ilmu Lintas Bangsa',
          'Kegigihan Berdakwah Lintas Benua',
          'Dialog Budaya Penuh Hikmah',
          'Menjaga Persatuan dari Konflik Internal'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        youtubeQuery: 'PAI Kelas XII Bab 5 Perkembangan Peradaban Islam di Dunia Kurikulum Merdeka',
        slideUrl: 'docs/slide.html?id=MAT-XII-05',
        pdfUrl: 'docs/modul.html?id=MAT-XII-05',
        bukuUrl: 'https://smartpai.kemenag.go.id',
        lkpdUrl: 'docs/lkpd.html?id=MAT-XII-05',
        dalilUtama: {
          arab: 'وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ',
          latin: 'Wa maa arsalnaaka illaa rahmatal lil-‘aalamiin.',
          sumber: 'QS. Al-Anbiya’/21: 107',
          arti: 'Dan Kami tidak mengutus engkau (Muhammad), melainkan untuk menjadi rahmat bagi seluruh alam.'
        },
        materiPokok: [
          'Perkembangan Islam di Benua Asia (Timur Tengah, India/Mughal, Tiongkok/Cheng Ho, Asia Tenggara) & Benua Afrika (Mesir/Al-Azhar, Universitas Sankore Timbuktu Mali).',
          'Peradaban Islam di Benua Eropa: kejayaan Andalusia (Cordoba, Granada, Alhambra) & pengaruh keilmuan terhadap Renaisans Eropa.',
          'Perkembangan komunitas Muslim di Benua Amerika dan Benua Australia (jejak pelaut Makassar di Australia Utara & penunggang unta Afghan membangun Masjid Adelaide 1888).',
          'Faktor kunci kemajuan peradaban (etos ilmu, keterbukaan, toleransi) & sebab kemunduran (konflik kekuasaan, dekadensi moral, jumud).'
        ],
        berdiferensiasi: {
          kesiapan: 'Pemetaan awal pengetahuan letak geografis pusat peradaban Islam klasik dan modern lintas 5 benua.',
          visual: 'Membuat peta dunia beranotasi 5 benua berisi jejak masjid/pusat ilmu Islam monumental.',
          auditori: 'Presentasi naratif sejarah pertemuan budaya (seperti jejak pelaut Makassar–Aborigin Australia & ilmuwan Cordoba).',
          kinestetik: 'Misi penjelajahan sejarah pada Arena Game **Ekspedisi Peradaban & Ulama** + menyusun kartu profil pusat ilmu dunia.',
          produk: 'Pilihan output: infografis Islam di 5 benua, esai faktor kemajuan-kemunduran peradaban, atau ulasan jejak diaspora Muslim.'
        },
        studiKasus:
          'Pelajari jejak masjid dan komunitas Muslim di Australia yang berinteraksi harmonis melalui kegiatan sosial kemanusiaan. Strategi dakwah global apa yang paling efektif memperkenalkan Islam damai di negara minoritas Muslim?',
        nilaiKbc: 'Persaudaraan kemanusiaan universal lintas benua yang damai dan berkemajuan.',
        aktif: true
      },
      {
        id: 'MAT-XII-06',
        jenjang: 'XII',
        semester: '2',
        bab: 6,
        judul: 'Cinta Tanah Air dan Moderasi Beragama',
        elemen: "Al-Qur'an & Hadis",
        ringkasan:
          'Mengkaji QS. Al-Qashash/28: 85 dan QS. Al-Baqarah/2: 143 (Ummatan Wasathan) tentang keterpaduan cinta tanah air (hubbul wathan), tasamuh, dan moderasi beragama dalam merawat NKRI.',
        apersepsi:
          'Cinta agama dan cinta tanah air tidak pernah bertentangan — keduanya saling menguatkan untuk membangun Indonesia yang rukun, adil, dan bermartabat.',
        pemantik:
          '1. Apa pesan cinta tanah air yang tersirat pada asbabun nuzul QS. Al-Qashash/28: 85 ketika Nabi Muhammad Saw. berhijrah dari Makkah?\n2. Bagaimana wujud nyata sikap Ummatan Wasathan (QS. Al-Baqarah: 143) di masyarakat majemuk?',
        dnaPoin: [
          'Hubbul Wathan Minal Iman (Cinta Tanah Air)',
          'Ummatan Wasathan (Sikap Jalan Tengah)',
          'Toleransi Aktif & Anti-Kekerasan',
          'Kolaborasi Kebaikan Merawat NKRI'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        youtubeQuery: 'PAI Kelas XII Bab 6 Cinta Tanah Air dan Moderasi Beragama Kurikulum Merdeka',
        slideUrl: 'docs/slide.html?id=MAT-XII-06',
        pdfUrl: 'docs/modul.html?id=MAT-XII-06',
        bukuUrl: 'https://smartpai.kemenag.go.id',
        lkpdUrl: 'docs/lkpd.html?id=MAT-XII-06',
        dalilUtama: {
          arab: 'وَكَذَٰلِكَ جَعَلْنَاكُمْ أُمَّةً وَسَطًا لِّتَكُونُوا شُهَدَاءَ عَلَى النَّاسِ',
          latin: 'Wa kadzaalika ja‘alnaakum ummataw wasathal litakuunuu syuhadaa-a ‘alan-naas.',
          sumber: 'QS. Al-Baqarah/2: 143 & QS. Al-Qashash/28: 85',
          arti: 'Dan demikian pula Kami telah menjadikan kamu umat pertengahan (moderat, adil, dan pilihan) agar kamu menjadi saksi teladan atas umat manusia.'
        },
        materiPokok: [
          'Bacaan tartil, kaidah tajwid (ghunnah musyaddadah, idgham bighunnah, mad), dan tafsir QS. Al-Qashash/28: 85 & QS. Al-Baqarah/2: 143.',
          'Makna Ummatan Wasathan (moderat, adil, seimbang, menjauhi sikap ekstrem kiri maupun ekstrem kanan dalam beragama).',
          'Empat indikator moderasi beragama Kemenag RI: komitmen kebangsaan, toleransi, anti-kekerasan, dan ramah terhadap budaya lokal.',
          'Harmoni agama dan Pancasila serta aksi nyata merawat persatuan pelajar dalam kebinekaan Indonesia.'
        ],
        berdiferensiasi: {
          kesiapan: 'Identifikasi pemahaman siswa mengenai keterkaitan antara nilai ajaran Islam dan wawasan kebangsaan NKRI.',
          visual: 'Mendesain infografis “4 Pilar Moderasi Beragama & Wujud Cinta Tanah Air Pelajar”.',
          auditori: 'Bedah ayat QS. Al-Baqarah: 143 & Al-Qashash: 85 disertai diskusi skenario pencegahan polarisasi SARA.',
          kinestetik: 'Menyusun ikrar/proyek bakti sekolah lintas kelas bertema “Merawat Indonesia Damai dari Kelas XII”.',
          produk: 'Pilihan tugas: infografis moderasi beragama, naskah orasi kebangsaan santun, atau analisis HOTS konflik identitas.'
        },
        studiKasus:
          'Bagaimana peran pelajar Muslim ketika muncul perbedaan pandangan keagamaan maupun isu kebangsaan di ruang publik agar tetap menjunjung adab, toleransi, dan persatuan nasional?',
        nilaiKbc: 'Islam Rahmatan lil Alamin: mencintai tanah air dan sesama warga bangsa dengan tulus tanpa diskriminasi.',
        aktif: true
      },
      {
        id: 'MAT-XII-07',
        jenjang: 'XII',
        semester: '2',
        bab: 7,
        judul: 'Ilmu Kalam',
        elemen: 'Akidah',
        ringkasan:
          'Memahami pengertian, ruang lingkup bahasan (Ilahiyah, Nubuwat, Ruhaniyah, Sam‘iyyat), latar sejarah lahirnya pemikiran kalam, pengenalan aliran utama secara objektif, serta adab menyikapi perbedaan pendapat akidah furu‘iyah.',
        apersepsi:
          'Ilmu kalam lahir untuk mempertahankan prinsip tauhid dengan argumentasi rasional (burhani) dan dalil Al-Qur’an-Hadis (naqli) ketika umat Islam berinteraksi dengan pemikiran filsafat dunia.',
        pemantik:
          'Mengapa mempelajari sejarah aliran ilmu kalam justru seharusnya membuat pelajar lebih arif dan menghargai ulama Ahlussunnah wal Jamaah (Asy‘ariyah & Maturidiyah), bukan mudah mengkafirkan sesama?',
        dnaPoin: [
          'Argumen Rasional Selaras Dalil Naqli',
          'Mengenal Ilahiyah, Nubuwat, Ruhaniyah, Sam‘iyyat',
          'Adab Ilmiah Menghargai Khazanah Ulama',
          'Menolak Sikap Mudah Mengkafirkan (Takfir)'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        youtubeQuery: 'PAI Kelas XII Bab 7 Ilmu Kalam Kurikulum Merdeka',
        slideUrl: 'docs/slide.html?id=MAT-XII-07',
        pdfUrl: 'docs/modul.html?id=MAT-XII-07',
        bukuUrl: 'https://smartpai.kemenag.go.id',
        lkpdUrl: 'docs/lkpd.html?id=MAT-XII-07',
        dalilUtama: {
          arab: 'لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ',
          latin: 'Laisa kamitslihii syai-uw wa huwas-samii‘ul bashiir.',
          sumber: 'QS. Asy-Syura/42: 11',
          arti: 'Tidak ada sesuatu pun yang serupa dengan Dia. Dan Dia Yang Maha Mendengar lagi Maha Melihat.'
        },
        materiPokok: [
          'Definisi, nama lain (Ilmu Tauhid, Ushuluddin, Aqa’id), fungsi, serta empat objek kajian Ilmu Kalam (Ilahiyah, Nubuwat, Ruhaniyah, Sam‘iyyat).',
          'Latar sejarah kemunculan pemikiran kalam pasca peristiwa Tahkim serta isu klasik dosa besar, qada-qadar, dan akal vs wahyu.',
          'Pemetaan objektif pemikiran aliran klasik (Khawarij, Murji’ah, Qadariyah, Jabariyah, Mu‘tazilah) serta posisi jalan tengah Ahlussunnah wal Jamaah (Asy‘ariyah & Maturidiyah).',
          'Sikap dewasa pelajar menghadapi perbedaan furu‘iyah kalam: memperkuat dalil naqli-aqli dan menghindari sikap mudah mengkafirkan (takfiri).'
        ],
        berdiferensiasi: {
          kesiapan: 'Identifikasi perbedaan masalah pokok akidah (ushul) yang wajib disepakati vs persoalan cabang pemahaman kalam.',
          visual: 'Membuat tabel matriks perbandingan pemikiran aliran kalam beserta posisi jalan tengah Asy‘ariyah & Maturidiyah.',
          auditori: 'Diskusi telaah argumentasi rasional-naqli tentang hubungan usaha manusia (ikhtiar) dan takdir Allah Swt.',
          kinestetik: 'Bermain studi kasus mediasi teologis di Arena Game (*Dilema Etika Dialog Kalam*) untuk menyikapi perdebatan akidah online.',
          produk: 'Pilihan output: matriks 4 bidang & aliran kalam, esai sikap anti-takfiri, atau rangkuman dialog ilmiah beradab.'
        },
        studiKasus:
          'Di media sosial kerap muncul perdebatan keras antarwarganet terkait isu teologi klasik hingga saling mencela. Bagaimana pendekatan moderat Ilmu Kalam melatih nalar kritis dan etika berdialog?',
        nilaiKbc: 'Kedewasaan iman, ketenangan nalar, dan penghormatan terhadap ukhuwah Islamiyah.',
        aktif: true
      },
      {
        id: 'MAT-XII-08',
        jenjang: 'XII',
        semester: '2',
        bab: 8,
        judul: 'Sikap Inovatif dan Etika dalam Berorganisasi',
        elemen: 'Akhlak',
        ringkasan:
          'Menerapkan etos kreatif-inovatif berlandaskan QS. At-Taubah/9: 105 dan QS. Al-Qashash/28: 77 serta adab musyawarah (syura), amanah, dan komunikasi santun dalam berorganisasi.',
        apersepsi:
          'Organisasi bukan sekadar tempat mencari pengakuan jabatan, melainkan ladang melatih kepemimpinan melayani, kreativitas solutif, musyawarah lapang dada, dan amanah sosial.',
        pemantik:
          '1. Bagaimana cara menyeimbangkan orientasi prestasi duniawi dan pahala ukhrawi dalam organisasi pelajar (OSIS/Rohis) sesuai QS. Al-Qashash: 77?\n2. Bagaimana etika menyampaikan kritik kepada pengurus organisasi tanpa merendahkan martabatnya?',
        dnaPoin: [
          'Inovatif & Solutif bagi Kemaslahatan Umum',
          'Musyawarah (Syura) Tanpa Memaksakan Diri',
          'Amanah Tugas & Transparansi Laporan',
          'Komunikasi Santun Antarpengurus'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        youtubeQuery: 'PAI Kelas XII Bab 8 Sikap Inovatif dan Etika dalam Berorganisasi Kurikulum Merdeka',
        slideUrl: 'docs/slide.html?id=MAT-XII-08',
        pdfUrl: 'docs/modul.html?id=MAT-XII-08',
        bukuUrl: 'https://smartpai.kemenag.go.id',
        lkpdUrl: 'docs/lkpd.html?id=MAT-XII-08',
        dalilUtama: {
          arab: 'فَبِمَا رَحْمَةٍ مِّنَ اللَّهِ لِنتَ لَهُمْ ۖ وَلَوْ كُنتَ فَظًّا غَلِيظَ الْقَلْبِ لَانفَضُّوا مِنْ حَوْلِكَ ۖ فَاعْفُ عَنْهُمْ وَاسْتَغْفِرْ لَهُمْ وَشَاوِرْهُمْ فِي الْأَمْرِ',
          latin: 'Fabimaa rahmatim-minallaahi linta lahum... fa‘fu ‘anhum wastaghfir lahum wa syaawirhum fil-amr.',
          sumber: 'QS. Ali ‘Imran/3: 159',
          arti: 'Maka berkat rahmat Allah engkau berlaku lemah lembut terhadap mereka; sekiranya engkau bersikap keras dan berhati kasar tentulah mereka menjauhkan diri darimu; maafkanlah, mohonkanlah ampunan, dan bermusyawarahlah dengan mereka dalam urusan itu.'
        },
        materiPokok: [
          'Makna sikap inovatif dalam Islam: kreatif melahirkan solusi kebaikan tanpa melanggar batasan syariat (muamalah).',
          'Landasan kepemimpinan santun & musyawarah (syura) pada QS. Ali ‘Imran/3: 159 dan keseimbangan dunia-akhirat pada QS. Al-Qashash/28: 77.',
          'Etika berorganisasi Islami: amanah jabatan, transparansi keuangan kegiatan, menghargai pemimpin & anggota, serta menerima keputusan musyawarah dengan lapang dada.',
          'Strategi menyelesaikan konflik internal organisasi secara adil dan membangun budaya kerja tim produktif.'
        ],
        berdiferensiasi: {
          kesiapan: 'Identifikasi peran peserta didik di organisasi sekolah (OSIS/MPK/Rohis/Pramuka/ekstrakurikuler) dan tantangan koordinasi.',
          visual: 'Membuat bagan alur penyelesaian konflik rapat & kode etik pengurus OSIS/Rohis berlandaskan QS. Ali ‘Imran: 159.',
          auditori: 'Simulasi rapat koordinasi organisasi dengan praktik penyampaian kritik konstruktif secara santun.',
          kinestetik: 'Merancang 1 proposal mini inovasi kegiatan sekolah (ramah lingkungan/sosial/literasi digital) lengkap dengan pembagian amanah.',
          produk: 'Pilihan output: kode etik organisasi Islami, proposal mini program inovatif, atau analisis HOTS kebuntuan rapat tim.'
        },
        studiKasus:
          'Sebuah rapat panitia kegiatan sekolah menemui jalan buntu karena dua kubu bertahan pada usulannya masing-masing. Terapkan prinsip musyawarah, inovasi kolaboratif, dan etika berorganisasi Islami untuk mencapai mufakat!',
        nilaiKbc: 'Kepemimpinan yang melayani dengan kasih sayang, keadilan, dan kreativitas.',
        aktif: true
      },
      {
        id: 'MAT-XII-09',
        jenjang: 'XII',
        semester: '2',
        bab: 9,
        judul: 'Ijtihad',
        elemen: 'Fikih',
        ringkasan:
          'Memahami pengertian ijtihad, dasar hukum (Al-Qur’an, Hadis Nabi & kisah Mu‘adz bin Jabal), syarat mujtahid, metode ijtihad (Ijma‘, Qiyas, Maslahah Mursalah, ‘Urf), serta urgensi ijtihad kolektif menjawab isu kontemporer.',
        apersepsi:
          'Teks wahyu sudah sempurna sementara persoalan zaman terus berkembang — mulai dari transaksi keuangan digital, kecerdasan buatan, hingga persoalan medis modern. Di sinilah peran ijtihad para ulama menjaga relevansi syariat.',
        pemantik:
          'Mengapa tidak semua orang boleh sembarangan berijtihad menetapkan hukum agama tanpa menguasai bahasa Arab, tafsir, hadis, serta kaidah ushul fikih?',
        dnaPoin: [
          'Menghargai Metodologi Ulama Mujtahid',
          'Mengenal Ijma‘, Qiyas & Maslahah Mursalah',
          'Kewaspadaan Terhadap Fatwa Tanpa Ilmu',
          'Menghormati Perbedaan Hasil Ijtihad Furu‘'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        youtubeQuery: 'PAI Kelas XII Bab 9 Ijtihad Fikih Kontemporer Kurikulum Merdeka',
        slideUrl: 'docs/slide.html?id=MAT-XII-09',
        pdfUrl: 'docs/modul.html?id=MAT-XII-09',
        bukuUrl: 'https://smartpai.kemenag.go.id',
        lkpdUrl: 'docs/lkpd.html?id=MAT-XII-09',
        dalilUtama: {
          arab: 'إِذَا حَكَمَ الْحَاكِمُ فَاجْتَهَدَ ثُمَّ أَصَابَ فَلَهُ أَجْرَانِ، وَإِذَا حَكَمَ فَاجْتَهَدَ ثُمَّ أَخْطَأَ فَلَهُ أَجْرٌ',
          latin: 'Idzaa hakamal-haakimu fajtahada tsumma ashaaba falahuu ajraani, wa idzaa hakama fajtahada tsumma akhtha-a falahuu ajr.',
          sumber: 'HR. Bukhari & Muslim',
          arti: 'Apabila seorang hakim berijtihad lalu keputusannya benar maka baginya dua pahala, dan apabila ia berijtihad lalu keliru maka baginya satu pahala.'
        },
        materiPokok: [
          'Pengertian ijtihad secara bahasa dan istilah fikih, kedudukan sebagai sumber hukum Islam setelah Al-Qur’an dan Hadis (kisah Mu‘adz bin Jabal ra.).',
          'Syarat ketat seorang mujtahid (penguasaan bahasa Arab, Al-Qur’an, As-Sunnah, Ijma‘, Qiyas, Maqashid Syariah, serta integritas moral).',
          'Tingkatan ijtihad serta metode penetapan hukum: Ijma‘ (kesepakatan ulama), Qiyas (analogi), Istihsan, Maslahah Mursalah, Saddu Dzari‘ah, dan ‘Urf.',
          'Urgensi ijtihad kolektif (ijtihad jama‘i) oleh lembaga fatwa (MUI, Bahsul Masail NU, Majelis Tarjih Muhammadiyah) pada masalah modern & adab menyikapi ikhtilaf.'
        ],
        berdiferensiasi: {
          kesiapan: 'Identifikasi pemahaman siswa mengenai urutan dalil Al-Qur’an $\\rightarrow$ Hadis $\\rightarrow$ Ijtihad.',
          visual: 'Membuat bagan alur metode ijtihad (Ijma‘, Qiyas, Maslahah Mursalah, ‘Urf) beserta 1 contoh kasus kekinian tiap metode.',
          auditori: 'Membahas kasus dialog Mu‘adz bin Jabal ra. serta diskusi kenapa fatwa butuh riset keilmuan kolektif.',
          kinestetik: 'Menyusun urutan hierarki rujukan hukum Islam dan menganalisis kasus hukum dompet digital/transaksi modern di Arena Game Fikih.',
          produk: 'Pilihan output: bagan metode ijtihad, ringkasan 1 fatwa lembaga ulama di Indonesia, atau analisis studi kasus fatwa medsos.'
        },
        studiKasus:
          'Banyak konten kreator non-ulama di media sosial dengan mudah mengeluarkan label halal-haram tanpa dasar ilmu ushul fikih. Bagaimana pelajar menyikapi persoalan fikih kontemporer seperti dompet digital atau transplantasi medis menurut prinsip ijtihad jama‘i ulama?',
        nilaiKbc: 'Kehati-hatian ilmiah, rendah hati atas ilmu, dan rahmat dalam beragama.',
        aktif: true
      },
      {
        id: 'MAT-XII-10',
        jenjang: 'XII',
        semester: '2',
        bab: 10,
        judul: 'Peran Organisasi Islam di Indonesia',
        elemen: 'Sejarah Peradaban Islam',
        ringkasan:
          'Mempelajari sejarah lahir, model dakwah, tokoh pendiri, serta kontribusi organisasi kemasyarakatan Islam & pesantren di Indonesia (SDI/SI, Muhammadiyah, Nahdlatul Ulama, Persis, Perti, Al-Washliyah, NW, dll.) bagi kemerdekaan dan pembangunan bangsa.',
        apersepsi:
          'Jauh sebelum proklamasi 1945, organisasi Islam dan pesantren telah menanam benih kecerdasan bangsa lewat sekolah, klinik kesehatan, panti asuhan, pers, hingga perjuangan kemerdekaan.',
        pemantik:
          'Bagaimana sinergi antara organisasi Islam bidang pendidikan, sosial kesehatan, dan kemasyarakatan memperkokoh persatuan Indonesia dari masa prakemerdekaan hingga era milenial?',
        dnaPoin: [
          'Khidmat Pendidikan & Kesejahteraan Umat',
          'Peran Laskar & Santri dalam Kemerdekaan',
          'Ukhuwah Wathaniyah Antarormas Islam',
          'Siap Berkontribusi di Masyarakat Pascasma'
        ],
        coverImage: '',
        infografisUrl: '',
        galeriGambar: [],
        youtubeId: '',
        youtubeQuery: 'PAI Kelas XII Bab 10 Peran Organisasi Islam di Indonesia Kurikulum Merdeka',
        slideUrl: 'docs/slide.html?id=MAT-XII-10',
        pdfUrl: 'docs/modul.html?id=MAT-XII-10',
        bukuUrl: 'https://smartpai.kemenag.go.id',
        lkpdUrl: 'docs/lkpd.html?id=MAT-XII-10',
        dalilUtama: {
          arab: 'وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا',
          latin: 'Wa‘tashimuu bihablillaahi jamii‘aw wa laa tafarraquu.',
          sumber: 'QS. Ali ‘Imran/3: 103',
          arti: 'Dan berpegangteguhlah kamu semuanya pada tali (agama) Allah, dan janganlah kamu bercerai-berai.'
        },
        materiPokok: [
          'Munculnya kesadaran berorganisasi modern di Nusantara sejak awal abad ke-20 (Sarekat Dagang Islam/SI oleh H. Samanhudi & HOS Tjokroaminoto).',
          'Profil, tokoh pendiri, dan fokus dakwah Muhammadiyah (1912 - KH Ahmad Dahlan: pendidikan modern, rumah sakit, panti asuhan) & Al-Irsyad (1914).',
          'Profil, tokoh pendiri, dan fokus dakwah Nahdlatul Ulama (1926 - KH Hasyim Asy’ari & KH Wahab Hasbullah: jejaring pesantren, Resolusi Jihad, Islam Nusantara).',
          'Kontribusi ormas regional & nasional lainnya: Persis (1923), Perti (1928), Al-Washliyah (1930), Nahdlatul Wathan (1953) dalam kemerdekaan serta ketahanan bangsa.',
          'Prinsip ukhuwah Islamiyah dan ukhuwah wathaniyah antarormas demi kemajuan Indonesia masa depan.'
        ],
        berdiferensiasi: {
          kesiapan: 'Identifikasi ragam amal usaha pendidikan/kesehatan ormas Islam yang dikenal siswa di lingkungan sekitar.',
          visual: 'Membuat lini masa atau infografis kontribusi lintas ormas Islam dari 1905 hingga pembangunan Indonesia modern.',
          auditori: 'Presentasi kelompok membandingkan keunikan strategi dakwah sosial Muhammadiyah, NU, Persis, dan ormas daerah.',
          kinestetik: 'Misi penelusuran ormas & tokoh di Arena Game **Ekspedisi Ulama** + merancang peta kolaborasi amal sosial pelajar.',
          produk: 'Pilihan output: poster sejarah ormas Islam, esai refleksi ukhuwah wathaniyah pasca-SMA, atau laporan wawancara/observasi lembaga sosial Islam sekitar.'
        },
        studiKasus:
          'Di daerah tempat tinggal Anda terdapat amal usaha pendidikan milik ormas Islam yang berbeda corak tradisi ibadahnya. Bagaimana sikap generasi muda Muslim agar perbedaan ormas tetap menjadi rahmat kolaborasi bagi kemajuan bangsa?',
        nilaiKbc: 'Persaudaraan kebangsaan (ukhuwah wathaniyah) yang rukun dan saling menguatkan.',
        aktif: true
      }
    ],

    tajwid: [
      {
        id: 'TJW-01',
        materiId: 'MAT-X-01',
        lafalArab: 'لِكُلٍّ جَعَلْنَا',
        transliterasi: "Likullin ja'alnaa",
        sumberAyat: 'QS. Al-Maidah: 48',
        hukum: 'Ikhfa Haqiqi',
        alasan: 'Terdapat kasrah tanwin (ـٍ) pada huruf lam bertemu huruf jim (ج).',
        caraBaca: 'Dibaca samar-samar antara izhar dan idgham dengan dengung (ghunnah) sepanjang 2 harakat.'
      },
      {
        id: 'TJW-02',
        materiId: 'MAT-X-01',
        lafalArab: 'فَاسْتَبِقُوا الْخَيْرَاتِ',
        transliterasi: 'Fastabiqul khairaat',
        sumberAyat: 'QS. Al-Maidah: 48',
        hukum: 'Alif Lam Qamariyah & Mad Arid Lissukun',
        alasan: 'Alif lam bertemu huruf kha (خ) yang bersifat qamariyah; di akhir waqaf terdapat mad thabii sebelum huruf mati.',
        caraBaca: 'Huruf lam dibaca jelas; jika waqaf di akhir ayat, bunyi "raat" dipanjangkan 2, 4, atau 6 harakat.'
      },
      {
        id: 'TJW-03',
        materiId: 'MAT-X-01',
        lafalArab: 'فَسَيَرَى اللَّهُ',
        transliterasi: 'Fasayarallaahu',
        sumberAyat: 'QS. At-Taubah: 105',
        hukum: 'Tafkhim pada Lam Jalalah',
        alasan: 'Lafadz Jalalah (الله) didahului oleh huruf berharakat fathah.',
        caraBaca: 'Huruf lam pada lafadz Allah dibaca tebal dan penuh (mulut agak membulat).'
      },
      {
        id: 'TJW-04',
        materiId: 'MAT-X-01',
        lafalArab: 'عَمَلَكُمْ وَرَسُولُهُ',
        transliterasi: "'Amalakum wa rasuuluhuu",
        sumberAyat: 'QS. At-Taubah: 105',
        hukum: 'Idzhar Syafawi',
        alasan: 'Mim sukun (مْ) bertemu huruf wawu (و).',
        caraBaca: 'Huruf mim mati dibaca jelas dengan merapatkan bibir tanpa mendengung panjang.'
      },
      {
        id: 'TJW-05',
        materiId: 'MAT-X-01',
        lafalArab: 'كُنتُمْ تَعْمَلُونَ',
        transliterasi: "Kuntum ta'maluun",
        sumberAyat: 'QS. At-Taubah: 105',
        hukum: 'Ikhfa Haqiqi & Idzhar Syafawi',
        alasan: 'Nun sukun bertemu ta (ت) adalah Ikhfa Haqiqi; mim sukun bertemu ta (ت) adalah Idzhar Syafawi.',
        caraBaca: 'Pada "kun-tum" disamarkan berdengung 2 harakat, sedangkan mim sukun pada "tum ta" dibaca jelas.'
      },
      {
        id: 'TJW-06',
        materiId: 'MAT-XI-01',
        lafalArab: 'لِأُولِي الْأَلْبَابِ',
        transliterasi: 'Li-ulil albaab',
        sumberAyat: 'QS. Ali Imran: 190',
        hukum: 'Alif Lam Qamariyah & Qalqalah Kubra',
        alasan: 'Alif lam bertemu hamzah/alif, dan huruf ba (ب) di akhir kalimat disukunkan karena waqaf.',
        caraBaca: 'Lam dibaca jelas; huruf ba akhir dipantulkan secara kuat saat berhenti (waqaf).'
      },
      {
        id: 'TJW-07',
        materiId: 'MAT-XI-01',
        lafalArab: 'مِن ذِكْرِ اللَّهِ',
        transliterasi: 'Min dzikrillaah',
        sumberAyat: 'Tematik Ulul Albab',
        hukum: 'Ikhfa Haqiqi & Tarqiq Lam Jalalah',
        alasan: 'Nun sukun bertemu dzal (ذ) dibaca ikhfa; Lafadz Jalalah didahului harakat kasrah.',
        caraBaca: 'Dengung samar 2 harakat pada nun mati, lalu lafadz Allah dibaca tipis (tarqiq).'
      },
      {
        id: 'TJW-08',
        materiId: 'MAT-XI-02',
        lafalArab: 'وَتَشْكُرُونَ',
        transliterasi: 'Wa tasykuruun',
        sumberAyat: 'Tematik Syukur Nikmat',
        hukum: 'Mad Arid Lissukun',
        alasan: 'Huruf mad (wawu sukun setelah dhammah) berada sebelum huruf akhir yang disukunkan ketika waqaf.',
        caraBaca: 'Boleh dipanjangkan 2, 4, atau 6 harakat secara konsisten saat berhenti.'
      },
      {
        id: 'TJW-09',
        materiId: 'MAT-X-06',
        lafalArab: 'وَلَا تَقْرَبُوا الزِّنَا',
        transliterasi: 'Wa lā taqrabuz-zinā',
        sumberAyat: 'QS. Al-Isra’: 32',
        hukum: 'Qalqalah Sughra & Alif Lam Syamsiyah',
        alasan: 'Huruf Qaf (قْ) sukun di tengah kalimat memantul ringan; Alif Lam pada الزِّنَا bertemu huruf Zai (ز) bertasydid.',
        caraBaca: 'Pantulkan Qaf ringan tanpa spasi lalu langsung masuk ke huruf Zai (taqrabuz-zinā).'
      },
      {
        id: 'TJW-10',
        materiId: 'MAT-XII-06',
        lafalArab: 'أُمَّةً وَسَطًا',
        transliterasi: 'Ummataw-wasathā',
        sumberAyat: 'QS. Al-Baqarah: 143',
        hukum: 'Ghunnah Musyaddadah & Idgham Bighunnah',
        alasan: 'Mim bertasydid berdengung 2 harakat; fathah tanwin pada ةً bertemu huruf Wawu (و) melebur disertai dengung.',
        caraBaca: 'Tahan dengung pada Mim bertasydid "um-ma", lalu leburkan tanwin masuk ke Wawu dengan dengung 2 harakat.'
      }
    ],

    bankSoal: [
      {
        id: 'SOAL-01',
        jenjang: 'X',
        bab: 1,
        pertanyaan:
          'Dalam QS. Al-Maidah/5: 48 Allah Swt. memerintahkan umat Islam untuk berlomba-lomba dalam kebaikan (fastabiqul khairat). Sikap pelajar SMA yang paling mencerminkan ayat tersebut adalah...',
        opsi: [
          'Menunda tugas kelompok hingga mendekati tenggat waktu agar tidak terlalu lelah',
          'Aktif meningkatkan prestasi, membantu teman belajar, dan disiplin menyelesaikan amanah tepat waktu',
          'Menyalahkan teman jika proyek kelas gagal karena merasa sudah paling pintar',
          'Hanya mengerjakan tugas yang diberi nilai tambahan oleh guru',
          'Berusaha mengalahkan teman dengan menyembunyikan sumber belajar yang dimiliki'
        ],
        kunci: 1,
        pembahasan:
          'Fastabiqul khairat bermakna kompetisi sehat dalam kebaikan yang produktif, kolaboratif, dan penuh keikhlasan—bukan menjatuhkan orang lain.',
        level: 'HOTS (C4)'
      },
      {
        id: 'SOAL-02',
        jenjang: 'X',
        bab: 1,
        pertanyaan:
          'Perhatikan potongan ayat berikut: لِكُلٍّ جَعَلْنَا (QS. Al-Maidah: 48). Hukum bacaan tajwid pada kasrah tanwin bertemu huruf jim adalah...',
        opsi: [
          'Idzhar Halqi',
          'Idgham Bighunnah',
          'Ikhfa Haqiqi',
          'Iqlab',
          'Idzhar Syafawi'
        ],
        kunci: 2,
        pembahasan:
          'Huruf jim (ج) termasuk 15 huruf Ikhfa Haqiqi. Ketika nun mati atau tanwin bertemu jim, bacaannya disamarkan disertai dengung 2 harakat.',
        level: 'C2'
      },
      {
        id: 'SOAL-03',
        jenjang: 'X',
        bab: 1,
        pertanyaan:
          'Berdasarkan QS. At-Taubah/9: 105, Allah Swt., Rasul-Nya, dan orang-orang mukmin akan melihat setiap amal perbuatan manusia. Implikasi terkuat ayat ini bagi etos kerja pelajar di era digital adalah...',
        opsi: [
          'Mengerjakan ujian dengan jujur meskipun pengawas sedang tidak berada di ruangan',
          'Membuat dokumentasi foto setiap kali membantu orang tua agar dipuji warganet',
          'Menggunakan aplikasi AI untuk menyalin seluruh jawaban tugas tanpa membacanya',
          'Menunggu perintah guru berkali-kali sebelum memulai piket kelas',
          'Mengutamakan hasil akhir instan walaupun melanggar aturan sekolah'
        ],
        kunci: 0,
        pembahasan:
          'Kesadaran muraqabah (merasa diawasi Allah) melahirkan integritas tinggi dan kerja profesional meski tidak ada pengawasan manusia.',
        level: 'HOTS (C5)'
      },
      {
        id: 'SOAL-04',
        jenjang: 'X',
        bab: 1,
        pertanyaan:
          'Lafadz فَسَيَرَى اللَّهُ pada QS. At-Taubah: 105 memiliki hukum bacaan Lam Jalalah yang dibaca...',
        opsi: [
          'Tarqiq (tipis) karena huruf sebelumnya berharakat kasrah',
          'Tafkhim (tebal) karena didahului huruf berharakat fathah',
          'Qalqalah karena berada di tengah kalimat',
          'Idgham Bilaghunnah karena tidak menggunakan dengung',
          'Mad Wajib Muttashil selama 5 harakat'
        ],
        kunci: 1,
        pembahasan:
          'Lam Jalalah pada lafadz Allah dibaca tafkhim (tebal) apabila huruf sebelumnya berharakat fathah atau dhammah.',
        level: 'C3'
      },
      {
        id: 'SOAL-05',
        jenjang: 'X',
        bab: 1,
        pertanyaan:
          'Pada potongan ayat عَمَلَكُمْ وَرَسُولُهُ hukum bacaan mim sukun bertemu wawu adalah...',
        opsi: [
          'Ikhfa Syafawi',
          'Idgham Mimi',
          'Idzhar Syafawi',
          'Mad Thabii',
          'Ghunnah Musyaddadah'
        ],
        kunci: 2,
        pembahasan:
          'Mim sukun bertemu huruf selain mim dan ba disebut Idzhar Syafawi dan harus dibaca jelas, terutama saat bertemu wawu dan fa agar tidak tertukar menjadi ikhfa.',
        level: 'C2'
      },
      {
        id: 'SOAL-06',
        jenjang: 'XI',
        bab: 1,
        pertanyaan:
          'Menurut QS. Ali Imran/3: 190–191, ciri utama seorang Ulul Albab dalam merespons fenomena alam dan perkembangan IPTEK adalah...',
        opsi: [
          'Mengutamakan penelitian rasional sambil mengabaikan nilai ketuhanan',
          'Mengingat Allah dalam setiap keadaan (zikir) sekaligus memikirkan ciptaan-Nya secara kritis (pikir)',
          'Menghindari teknologi modern karena dikhawatirkan merusak tradisi',
          'Menerima semua berita viral di media sosial tanpa melakukan verifikasi',
          'Hanya fokus menghafal teori tanpa melakukan aksi nyata'
        ],
        kunci: 1,
        pembahasan:
          'QS. Ali Imran: 191 menggambarkan Ulul Albab memadukan zikir (spiritualitas) dan tafakur/pikir kritis sehingga teknologi selalu diarahkan untuk kemaslahatan.',
        level: 'HOTS (C4)'
      },
      {
        id: 'SOAL-07',
        jenjang: 'XI',
        bab: 1,
        pertanyaan:
          'Ketika menerima pesan berantai di grup kelas yang berisi kabar menyudutkan guru atau teman tanpa bukti valid, langkah pertama yang sesuai prinsip berpikir kritis Islami adalah...',
        opsi: [
          'Langsung meneruskan ke grup lain agar cepat diketahui banyak orang',
          'Memberi komentar emosional sebelum mengecek sumber beritanya',
          'Melakukan tabayyun (klarifikasi fakta dan sumber) serta tidak menyebarkan kabar yang belum pasti',
          'Menghapus akun media sosial seluruh anggota grup',
          'Memercayainya jika jumlah yang menyebarkan sudah sangat banyak'
        ],
        kunci: 2,
        pembahasan:
          'Tabayyun adalah pilar berpikir kritis dalam Islam (QS. Al-Hujurat: 6) guna mencegah fitnah dan perpecahan.',
        level: 'HOTS (C4)'
      },
      {
        id: 'SOAL-08',
        jenjang: 'XI',
        bab: 2,
        pertanyaan:
          'Salah satu bukti beriman yang sangat relevan di ruang digital saat ini adalah memelihara lisan dan menutupi aib sesama. Tindakan yang mencerminkan perilaku tersebut adalah...',
        opsi: [
          'Membagikan tangkapan layar percakapan pribadi teman sebagai bahan bercanda',
          'Menasihati teman secara empat mata dengan santun tanpa mempermalukannya di media sosial',
          'Membuat utas sindiran agar pelaku kesalahan merasa jera di depan publik',
          'Menjanjikan bantuan namun membatalkannya tanpa kabar',
          'Menganggap komentar kasar di kolom publik sebagai hal wajar'
        ],
        kunci: 1,
        pembahasan:
          'Menjaga kehormatan saudara dan menasihati dengan kelembutan secara tertutup merupakan cermin keimanan dan Kurikulum Berbasis Cinta.',
        level: 'HOTS (C5)'
      },
      {
        id: 'SOAL-09',
        jenjang: 'XII',
        bab: 1,
        pertanyaan:
          'Makna sabar yang tepat ketika seorang pelajar mengalami kegagalan dalam seleksi perlombaan atau ujian menurut perspektif PAI adalah...',
        opsi: [
          'Berhenti berusaha dan menyalahkan kondisi sekitar',
          'Menahan diri dari keluh kesah berlebihan, mengevaluasi kekurangan, dan terus berikhtiar dengan husnuzan',
          'Melampiaskan kekecewaan di media sosial dengan kata-kata kasar',
          'Menghindari semua aktivitas belajar agar tidak gagal lagi',
          'Membandingkan diri terus-menerus hingga merasa rendah diri'
        ],
        kunci: 1,
        pembahasan:
          'Kesabaran dalam Islam bersifat aktif dan konstruktif: menjaga ketenangan jiwa, melakukan refleksi, dan bangkit berikhtiar kembali.',
        level: 'HOTS (C4)'
      },
      {
        id: 'SOAL-10',
        jenjang: 'XII',
        bab: 4,
        pertanyaan:
          'Seorang wafat meninggalkan ahli waris yang terdiri dari seorang istri dan seorang anak laki-laki dengan total harta waris bersih Rp160.000.000. Berapakah bagian istri menurut ketentuan ilmu faraid?',
        opsi: [
          'Rp40.000.000 (1/4 karena ada anak)',
          'Rp20.000.000 (1/8 karena ada anak)',
          'Rp80.000.000 (1/2 dari harta)',
          'Rp53.333.000 (1/3 dari harta)',
          'Rp140.000.000 sebagai ashabah'
        ],
        kunci: 1,
        pembahasan:
          'Dalam QS. An-Nisa: 12, istri memperoleh bagian 1/8 apabila pewaris meninggalkan anak/keturunan (1/8 x Rp160.000.000 = Rp20.000.000), sedangkan sisanya (Rp140.000.000) menjadi bagian anak laki-laki sebagai ashabah.',
        level: 'HOTS (C3)'
      },
      {
        id: 'SOAL-11',
        jenjang: 'X',
        bab: 2,
        pertanyaan:
          'Dalam konsep Syu‘abul Iman (77 cabang keimanan), iman seseorang dikelompokkan ke dalam tiga ranah besar, yaitu...',
        opsi: [
          'Keyakinan hati (tashdiq bil qalbi), ucapan lisan (iqrar bil lisan), dan perbuatan nyata (amal bil arkan)',
          'Kekuasaan jabatan, kecerdasan logika, dan banyaknya harta benda',
          'Hafalan sejarah masa lampau, kemampuan pidato, dan penguasaan bahasa asing',
          'Doa di tempat sunyi saja tanpa memedulikan kepedulian sosial',
          'Tradisi keluarga semata tanpa perlu memahami makna syahadat'
        ],
        kunci: 0,
        pembahasan:
          'Imam Al-Baihaqi dalam Syu‘abul Iman merangkum seluruh cabang iman ke dalam tiga dimensi: niat/keyakinan hati, pengakuan lisan, dan pembuktian amal perbuatan.',
        level: 'Mudah (C2)'
      },
      {
        id: 'SOAL-12',
        jenjang: 'X',
        bab: 2,
        pertanyaan:
          'Cabang iman yang paling tinggi kedudukannya menurut hadis riwayat Imam Muslim adalah mengucapkan Laa ilaaha illallaah, sedangkan cabang paling rendah adalah...',
        opsi: [
          'Membeli barang bermerek setiap akhir pekan',
          'Menyingkirkan duri atau gangguan yang membahayakan orang di jalan',
          'Berdebat panjang di kolom komentar media sosial',
          'Mengumpulkan foto dokumentasi seluruh kegiatan amal',
          'Memilih diam saat menyaksikan perundungan teman'
        ],
        kunci: 1,
        pembahasan:
          'Hadis Nabi Saw. menegaskan kepedulian kecil terhadap keselamatan publik (menyingkirkan gangguan di jalan) pun termasuk bukti cabang iman dan sifat malu bagian dari iman.',
        level: 'Mudah (C1)'
      },
      {
        id: 'SOAL-13',
        jenjang: 'X',
        bab: 3,
        pertanyaan:
          'Seorang pelajar sengaja menceritakan kepada seluruh teman di kelas bahwa ia rutin bersedekah jutaan rupiah agar namanya dipuji dan dianggap dermawan. Perilaku tersebut termasuk penyakit hati...',
        opsi: [
          'Tawadhu‘',
          'Qana‘ah',
          'Sum‘ah',
          'Husnuzan',
          'Wara‘'
        ],
        kunci: 2,
        pembahasan:
          'Sum‘ah berarti menceritakan amal kebaikan kepada orang lain agar didengar dan dipuji, sedangkan riya’ berarti mempertontonkan amal agar dilihat manusia.',
        level: 'Mudah (C2)'
      },
      {
        id: 'SOAL-14',
        jenjang: 'X',
        bab: 4,
        pertanyaan:
          'Pada transaksi pembiayaan Koperasi Syariah, barang dibeli koperasi seharga Rp10.000.000 kemudian dijual kepada anggota seharga Rp11.500.000 dengan pencicilan transparan yang disepakati bersama sejak awal akad. Akad tersebut dinamakan...',
        opsi: [
          'Riba Qardh',
          'Murabahah',
          'Gharar',
          'Maysir',
          'Riba Nasi‘ah'
        ],
        kunci: 1,
        pembahasan:
          'Murabahah merupakan akad jual beli barang dengan menyatakan harga perolehan (pokok) ditambah margin keuntungan yang jelas dan disepakati kedua belah pihak.',
        level: 'Sedang (C3)'
      },
      {
        id: 'SOAL-15',
        jenjang: 'X',
        bab: 6,
        pertanyaan:
          'Larangan mendekati perbuatan zina dalam QS. Al-Isra’/17: 32 ("Wa laa taqrabuz-zinaa") menggunakan pendekatan preventif (saddudz-dzari‘ah). Langkah pelajar yang paling selaras dengan prinsip ayat tersebut ialah...',
        opsi: [
          'Menjaga batas pergaulan sehat, menjaga pandangan, dan menghindari interaksi privat berdua di ruang tertutup maupun daring',
          'Menganggap interaksi bebas di media sosial tidak berpengaruh terhadap kehormatan diri',
          'Menjauhi seluruh kegiatan belajar kelompok di sekolah secara total',
          'Mengikuti gaya hidup bebas demi menjaga popularitas pergaulan',
          'Menunda pengamalan nilai akhlak sampai lulus perguruan tinggi'
        ],
        kunci: 0,
        pembahasan:
          'Islam memelihara martabat generasi muda dengan menutup celah menuju pergaulan bebas sebelum kemaksiatan terjadi.',
        level: 'Sedang (C3)'
      },
      {
        id: 'SOAL-16',
        jenjang: 'X',
        bab: 10,
        pertanyaan:
          'Keberhasilan para ulama dan Walisongo menyebarkan Islam secara cepat di Nusantara terutama disebabkan oleh pendekatan dakwah yang mengutamakan...',
        opsi: [
          'Pendekatan budaya yang santun, keteladanan akhlak, dan dialog damai tanpa paksaan',
          'Penerapan pajak berat bagi masyarakat non-Muslim',
          'Penghapusan seluruh kesenian tradisional masyarakat secara paksa',
          'Ekspansi kekuasaan bersenjata terhadap kerajaan lokal',
          'Isolasi pesantren dari kehidupan sosial masyarakat'
        ],
        kunci: 0,
        pembahasan:
          'Walisongo memadukan ajaran tauhid dengan kearifan lokal Nusantara seperti wayang, tembang, dan keteladanan perdagangan jujur sehingga diterima luas dengan damai.',
        level: 'Mudah (C2)'
      },
      {
        id: 'SOAL-17',
        jenjang: 'XI',
        bab: 1,
        pertanyaan:
          'Pada QS. Ali ‘Imran/3: 190 terdapat potongan ayat إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ. Hukum tajwid pada huruf Nun bertasydid (إِنَّ) dan Alif Lam pada (السَّمَاوَاتِ) secara berurutan adalah...',
        opsi: [
          'Idzhar Halqi dan Alif Lam Qamariyah',
          'Ghunnah Musyaddadah dan Alif Lam Syamsiyah',
          'Ikhfa Haqiqi dan Mad Wajib Muttashil',
          'Iqlab dan Qalqalah Kubra',
          'Idgham Bilaghunnah dan Idzhar Syafawi'
        ],
        kunci: 1,
        pembahasan:
          'Nun bertasydid (نّ) wajib didengungkan 2 harakat (Ghunnah Musyaddadah), sedangkan Alif Lam bertemu huruf Sin (س) melebur ke tasydid Sin (Alif Lam Syamsiyah).',
        level: 'Sedang (C3)'
      },
      {
        id: 'SOAL-18',
        jenjang: 'XI',
        bab: 3,
        pertanyaan:
          'Syariat Islam secara tegas melarang perkelahian antarpelajar, minuman keras (khamr), dan narkotika karena bertentangan dengan dua pokok tujuan syariat (maqashid syariah), yakni menjaga...',
        opsi: [
          'Popularitas diri dan kekuasaan ekonomi semata',
          'Keselamatan jiwa (hifdzun nafs) dan kejernihan akal sehat (hifdzul aql)',
          'Gaya hidup bebas tanpa pengawasan keluarga',
          'Kesenangan sesaat di kalangan teman sebaya',
          'Persaingan antarorganisasi pelajar di luar sekolah'
        ],
        kunci: 1,
        pembahasan:
          'Kekerasan pelajar mengancam keselamatan nyawa (hifdzun nafs), sedangkan khamr dan narkotika merusak fungsi akal sehat (hifdzul aql).',
        level: 'Sedang (C3)'
      },
      {
        id: 'SOAL-19',
        jenjang: 'XI',
        bab: 4,
        pertanyaan:
          'Saat pelaksanaan Shalat Jumat, seorang khatib berkhotbah sangat fasih, tetapi lupa membaca satu ayat suci Al-Qur’an pada khutbah pertama maupun kedua serta lupa berdoa untuk kaum mukminin di khutbah kedua. Bagaimana hukum khutbah tersebut?',
        opsi: [
          'Tetap sah karena isi nasihatnya sudah menyentuh hati jamaah',
          'Makruh saja dan cukup diganti dengan membaca tasbih setelah salam',
          'Tidak sah karena membaca ayat Al-Qur’an dan doa bagi kaum mukminin termasuk Rukun Khutbah',
          'Sah khusus apabila suhu masjid sangat panas',
          'Batal hanya bagi makmum yang datang terlambat'
        ],
        kunci: 2,
        pembahasan:
          'Lima rukun khutbah Jumat wajib dipenuhi seluruhnya: hamdalah, shalawat, wasiat takwa (di kedua khutbah), membaca ayat Al-Qur’an, serta doa kaum mukminin di khutbah kedua.',
        level: 'HOTS (C4)'
      },
      {
        id: 'SOAL-20',
        jenjang: 'XI',
        bab: 5,
        pertanyaan:
          'Keteladanan intelektual Syekh Nawawi Al-Bantani yang dijuluki "Sayyid Ulama al-Hijaz" dan menulis lebih dari seratus kitab di Makkah relevan diteladani pelajar SMA masa kini melalui...',
        opsi: [
          'Ketekunan menuntut ilmu lintas wilayah, penguatan budaya literasi, serta menghasilkan karya tulis ilmiah yang bermanfaat',
          'Memilih belajar hanya bila dijanjikan hadiah materi besar',
          'Menolak mempelajari bahasa asing dan literatur dunia',
          'Menyimpan seluruh catatan ilmu untuk diri sendiri tanpa berbagi',
          'Menghindari diskusi akademik bersama guru maupun rekan'
        ],
        kunci: 0,
        pembahasan:
          'Syekh Nawawi membuktikan pelajar Nusantara mampu berprestasi di tingkat dunia berkat kesungguhan rihlah ilmiah, akhlak rendah hati, dan produktivitas menulis karya.',
        level: 'HOTS (C4)'
      },
      {
        id: 'SOAL-21',
        jenjang: 'XI',
        bab: 6,
        pertanyaan:
          'Firman Allah Swt. dalam QS. Al-Maidah/5: 32 menegaskan bahwa siapa saja yang memelihara kehidupan seorang manusia seolah-olah telah memelihara kehidupan seluruh manusia. Nilai KBC utama dari ayat ini adalah...',
        opsi: [
          'Menjunjung tinggi nilai kemanusiaan universal, anti-kekerasan, dan toleransi antarsesama',
          'Membatasi empati hanya kepada anggota keluarga dekat saja',
          'Mengabaikan keselamatan warga berbeda suku atau agama',
          'Membenarkan tindakan main hakim sendiri di media sosial',
          'Menilai nyawa manusia berdasarkan status ekonominya'
        ],
        kunci: 0,
        pembahasan:
          'QS. Al-Maidah: 32 menekankan kemuliaan setiap nyawa manusia sebagai fondasi persaudaraan kemanusiaan (ukhuwah basyariyah) dan penolakan segala bentuk kekerasan.',
        level: 'Sedang (C3)'
      },
      {
        id: 'SOAL-22',
        jenjang: 'XI',
        bab: 8,
        pertanyaan:
          'Di grup WhatsApp kelas beredar poster pengumuman libur mendadak tanpa tanda tangan resmi kepala sekolah maupun konfirmasi wali kelas. Tindakan bermedia sosial yang sesuai adab Islam adalah...',
        opsi: [
          'Langsung meneruskan ke grup orang tua agar seluruh siswa tidak berangkat ke sekolah',
          'Melakukan verifikasi sumber resmi ke wali kelas atau portal sekolah (tabayyun) sebelum menyebarkan',
          'Menulis komentar bernada marah sebelum mengetahui kebenarannya',
          'Mengubah tanggal pada poster agar tampak lebih meyakinkan',
          'Memercayainya hanya karena sudah dibagikan berkali-kali'
        ],
        kunci: 1,
        pembahasan:
          'Tabayyun sebelum membagikan informasi mencegah tersebarnya hoaks yang merugikan ketertiban belajar di sekolah (QS. Al-Hujurat: 6).',
        level: 'HOTS (C4)'
      },
      {
        id: 'SOAL-23',
        jenjang: 'XI',
        bab: 9,
        pertanyaan:
          'Berikut ini yang BUKAN termasuk lima rukun pernikahan menurut ketentuan syariat Islam adalah...',
        opsi: [
          'Calon suami dan calon istri yang memenuhi syarat syar‘i',
          'Wali nikah yang sah dari pihak mempelai perempuan',
          'Dua orang saksi yang adil',
          'Resepsi pesta mewah di gedung hotel berbintang',
          'Pengucapan ijab dan qabul dalam satu majelis'
        ],
        kunci: 3,
        pembahasan:
          'Rukun nikah ada lima: calon suami, calon istri, wali nikah, dua saksi adil, dan ijab qabul. Resepsi (walimatul ‘ursy) dianjurkan secara sederhana sesuai kemampuan dan tidak termasuk rukun.',
        level: 'Mudah (C2)'
      },
      {
        id: 'SOAL-24',
        jenjang: 'XII',
        bab: 1,
        pertanyaan:
          'Perhatikan ayat penutup QS. Al-Baqarah/2: 155: وَبَشِّرِ الصَّابِرِيْنَ. Apabila membaca berhenti (waqaf) pada kata الصَّابِرِيْنَ, hukum tajwid mad yang berlaku beserta takaran panjangnya adalah...',
        opsi: [
          'Mad Arid Lissukun, boleh dipanjangkan konsisten 2, 4, atau 6 harakat',
          'Mad Thabi‘i mutlak 1 harakat saja',
          'Mad Lazim Harfi sepanjang 8 harakat',
          'Ikhfa Syafawi dengan dengung 2 harakat',
          'Qalqalah Sughra pada huruf Nun mati'
        ],
        kunci: 0,
        pembahasan:
          'Mad Thabi‘i (ya sukun) bertemu huruf Nun yang disukunkan karena waqaf di akhir ayat disebut Mad Arid Lissukun dengan pilihan panjang 2, 4, atau 6 harakat.',
        level: 'Sedang (C3)'
      },
      {
        id: 'SOAL-25',
        jenjang: 'XII',
        bab: 4,
        pertanyaan:
          'Seseorang wafat meninggalkan harta bersih Rp240.000.000. Ahli waris yang ada ialah seorang istri, ibu kandung, seorang anak laki-laki, dan seorang saudara laki-laki kandung. Berapakah bagian saudara laki-laki kandung tersebut?',
        opsi: [
          'Mendapat 1/6 sebesar Rp40.000.000',
          'Mendapat 1/4 sebesar Rp60.000.000',
          'Mahjub (terhalang penuh / Rp0) karena pewaris masih memiliki anak laki-laki',
          'Membagi rata sisa harta bersama ibu kandung',
          'Mengambil seluruh sisa harta sebagai ashabah utama'
        ],
        kunci: 2,
        pembahasan:
          'Dalam ilmu faraid, keberadaan anak laki-laki (far‘un warits mudzakkar) menghijab saudara laki-laki kandung secara total (Hijab Hirman).',
        level: 'HOTS (C5)'
      },
      {
        id: 'SOAL-26',
        jenjang: 'XII',
        bab: 6,
        materiId: 'MAT-XII-06',
        pertanyaan:
          'Dalam kegiatan diskusi lintas agama dan budaya di lingkungan kampus maupun sekolah, seorang pelajar Muslim diajak menjaga toleransi tanpa mengorbankan prinsip keimanan. Sikap moderasi beragama (wasathiyah) yang tepat ditunjukkan melalui...',
        opsi: [
          'Menolak berkomunikasi sosial dengan warga berbeda keyakinan',
          'Mengikuti seluruh tata cara ibadah ritual agama lain demi pergaulan',
          'Bekerja sama dengan adil dalam urusan kemanusiaan dan sosial seraya menghormati keyakinan masing-masing tanpa mencampuradukkan akidah',
          'Memaksakan pendapat kelompoknya dalam setiap musyawarah kelas',
          'Menghindari kegiatan kebangsaan bersama masyarakat umum'
        ],
        kunci: 2,
        pembahasan:
          'Moderasi beragama (QS. Al-Baqarah: 143 & QS. Al-Qashash: 85) memadukan komitmen akidah ("lakum dīnukum wa liya dīn"), cinta tanah air, toleransi aktif, dan kolaborasi kebaikan bagi kemaslahatan bangsa.',
        level: 'HOTS (C5)'
      },
      {
        id: 'SOAL-27',
        jenjang: 'X',
        bab: 5,
        materiId: 'MAT-X-05',
        pertanyaan:
          'Menurut catatan sejarah masuknya Islam di Nusantara, salah satu faktor tercepat Islam diterima masyarakat pesisir pada masa awal adalah...',
        opsi: [
          'Kejujuran pedagang Muslim, keteladanan akhlak ulama, perkawinan, dan dakwah damai melalui jalur budaya & pendidikan',
          'Penerapan paksaan pajak tinggi terhadap kerajaan lokal',
          'Penghapusan seluruh tata krama adat Nusantara secara keras',
          'Isolasi total kaum pendatang dari masyarakat setempat',
          'Syarat masuk Islam yang mahal bagi masyarakat biasa'
        ],
        kunci: 0,
        pembahasan:
          'Saluran Islamisasi di Indonesia berlangsung damai melalui perdagangan jujur, pernikahan, tasawuf, pendidikan surau/pesantren, seni budaya, dan keteladanan ulama.',
        level: 'Mudah (C2)'
      },
      {
        id: 'SOAL-28',
        jenjang: 'X',
        bab: 7,
        materiId: 'MAT-X-07',
        pertanyaan:
          'Pelajar yang takut melakukan kecurangan ujian karena yakin Allah Swt. Maha Melihat (khauf), sekaligus belajar sungguh-sungguh dan penuh harap akan pertolongan-Nya (raja’) mencerminkan sikap...',
        opsi: [
          'Putus asa terhadap hasil belajar',
          'Keseimbangan khauf dan raja’ yang melahirkan ikhtiar optimal serta tawakal',
          'Takabur karena merasa pasti berhasil tanpa belajar',
          'Sum‘ah mencari perhatian pengawas',
          'Pasrah tanpa usaha sebelum ujian'
        ],
        kunci: 1,
        pembahasan:
          'Khauf mencegah manusia dari kemaksiatan sedangkan raja’ menjaga optimisme berikhtiar lalu bertawakal kepada Allah Swt.',
        level: 'Sedang (C3)'
      },
      {
        id: 'SOAL-29',
        jenjang: 'X',
        bab: 8,
        materiId: 'MAT-X-08',
        pertanyaan:
          'Ketika diprovokasi kemarahan di ruang kelas maupun kolom komentar digital, langkah pengendalian diri (mujahadah an-nafs) sesuai tuntunan hadis Nabi Saw. ialah...',
        opsi: [
          'Membalas dengan suara lebih keras agar tampak berwibawa',
          'Membaca ta‘awudz, menahan lisan (diam), mengubah posisi atau berwudhu, serta memilih memaafkan secara santun',
          'Menyimpan dendam lalu menyebarkan tangkapan layar',
          'Mengajak teman berkelahi di luar sekolah',
          'Memutus tali silaturahmi dengan seluruh anggota kelas'
        ],
        kunci: 1,
        pembahasan:
          'Rasulullah Saw. mengajarkan terapi meredam ghadhab (amarah) melalui ta‘awudz, menjaga lisan, mengubah posisi duduk/berbaring, dan berwudhu agar akal sehat tetap memimpin.',
        level: 'Sedang (C3)'
      },
      {
        id: 'SOAL-30',
        jenjang: 'X',
        bab: 9,
        materiId: 'MAT-X-09',
        pertanyaan:
          'Larangan tegas terhadap peredaran narkoba, minuman keras, dan konten judi online dalam Islam berorientasi menjaga dua unsur utama Al-Kulliyatu Al-Khamsah, yakni...',
        opsi: [
          'Popularitas dan hiburan pribadi',
          'Menjaga akal sehat (hifdzul-‘aql) serta menjaga harta dan jiwa (hifdzul-mal & hifdzun-nafs)',
          'Persaingan gaya hidup bebas',
          'Kebebasan transaksi berisiko tinggi',
          'Adat istiadat kelompok tertutup'
        ],
        kunci: 1,
        pembahasan:
          'Al-Kulliyatu Al-Khamsah bertujuan melindungi lima prinsip pokok: agama, jiwa, akal, keturunan/kehormatan, dan harta.',
        level: 'HOTS (C4)'
      },
      {
        id: 'SOAL-31',
        jenjang: 'XI',
        bab: 7,
        materiId: 'MAT-XI-07',
        pertanyaan:
          'Pelajar yang giat berusaha menggapai prestasi dan mengelola uang saku dengan hemat, namun hatinya tidak diperbudak oleh ambisi pamer barang mewah, sedang mengamalkan akhlak...',
        opsi: [
          'Zuhud dan menjaga kehormatan (‘iffah)',
          'Israf (berlebihan)',
          'Riya’ di ruang publik',
          'Hasad terhadap rezeki teman',
          'Kemalasan meninggalkan ikhtiar'
        ],
        kunci: 0,
        pembahasan:
          'Zuhud bukanlah meninggalkan dunia atau malas bekerja, melainkan menaruh kecintaan tertinggi kepada Allah dan memanfaatkan harta di jalan halal tanpa diperbudak kemewahan.',
        level: 'Sedang (C3)'
      },
      {
        id: 'SOAL-32',
        jenjang: 'XI',
        bab: 10,
        materiId: 'MAT-XI-10',
        pertanyaan:
          'Gagasan utama tokoh pembaru Islam masa modern seperti Muhammad Abduh serta ulama pembaru Nusantara seperti KH. Ahmad Dahlan yang sangat relevan bagi dunia pendidikan SMA adalah...',
        opsi: [
          'Memisahkan ilmu agama dari sains dan teknologi modern',
          'Mengintegrasikan keimanan yang kokoh dengan penguasaan ilmu pengetahuan modern, berpikir kritis, dan amal sosial nyata',
          'Menolak pendirian lembaga pendidikan sekolah formal',
          'Mengutamakan taklid buta tanpa riset ilmiah',
          'Menutup interaksi keilmuan dengan dunia internasional'
        ],
        kunci: 1,
        pembahasan:
          'Gerakan pembaruan Islam masa modern mendorong kebangkitan ijtihad, literasi sains, dan pendidikan Islam yang berkemajuan.',
        level: 'HOTS (C4)'
      },
      {
        id: 'SOAL-33',
        jenjang: 'XII',
        bab: 2,
        materiId: 'MAT-XII-02',
        pertanyaan:
          'Dalam Hadis Jibril, hakikat "Ihsan" adalah beribadah kepada Allah Swt. seakan-akan engkau melihat-Nya, dan jika tidak melihat-Nya maka yakini bahwa Dia melihatmu. Dampak nyata Ihsan bagi pelajar ketika mengerjakan tugas mandiri ialah...',
        opsi: [
          'Rajin hanya ketika diawasi guru atau orang tua',
          'Menjaga ketulusan, kejujuran, serta kualitas karya terbaik karena kesadaran muraqabah (merasa diawasi Allah)',
          'Mencari jalan pintas menyalin pekerjaan rekan',
          'Beribadah secara seremonial tanpa ketenangan hati',
          'Menunda seluruh kewajiban belajar'
        ],
        kunci: 1,
        pembahasan:
          'Tingkatan ihsan melahirkan integritas batin (muraqabah) sehingga setiap aktivitas bernilai ibadah dan hidup menjadi lebih bermakna.',
        level: 'HOTS (C4)'
      },
      {
        id: 'SOAL-34',
        jenjang: 'XII',
        bab: 3,
        materiId: 'MAT-XII-03',
        pertanyaan:
          'Rasulullah Saw. menyebutkan tiga ciri utama orang munafik dalam perbuatan (nifaq amali), salah satunya ialah...',
        opsi: [
          'Berbicara jujur meski terasa berat',
          'Apabila dipercaya mengemban amanah, ia berkhianat',
          'Selalu menepati janji tepat waktu',
          'Gemar menyantuni anak yatim dan fakir miskin',
          'Lapang dada menerima nasihat perbaikan'
        ],
        kunci: 1,
        pembahasan:
          'Hadis muttafaqun ‘alaih menyebutkan tiga tanda munafik: apabila berkata ia berdusta, apabila berjanji ia mengingkari, dan apabila dipercaya ia berkhianat.',
        level: 'Mudah (C2)'
      },
      {
        id: 'SOAL-35',
        jenjang: 'XII',
        bab: 5,
        materiId: 'MAT-XII-05',
        pertanyaan:
          'Kejayaan peradaban Islam klasik di Cordoba (Andalusia) dan Baghdad (Baitul Hikmah) memberikan pelajaran sejarah terbesar bahwa kemajuan umat tercapai ketika...',
        opsi: [
          'Umat Islam membatasi penerjemahan karya ilmu pengetahuan',
          'Penguasa, ulama, dan ilmuwan mendukung tradisi riset ilmiah, perpustakaan terbuka, serta persatuan sosial',
          'Terjadi perebutan kekuasaan antardinasti tanpa henti',
          'Masyarakat mengabaikan etika ilmu dan fokus berfoya-foya',
          'Pendidikan tinggi ditutup bagi masyarakat umum'
        ],
        kunci: 1,
        pembahasan:
          'Tradisi intelektual, dukungan negara terhadap sains dan kebudayaan, serta ukhuwah menjadi kunci kemajuan peradaban Islam di berbagai benua.',
        level: 'Sedang (C3)'
      },
      {
        id: 'SOAL-36',
        jenjang: 'XII',
        bab: 7,
        materiId: 'MAT-XII-07',
        pertanyaan:
          'Empat ruang lingkup bahasan utama dalam Ilmu Kalam menurut kajian akidah Islam secara berurutan mencakup persoalan ketuhanan, kenabian, alam gaib/rohani, serta berita wahyu masa depan yang dikenal sebagai...',
        opsi: [
          'Ilahiyah, Nubuwat, Ruhaniyah, dan Sam‘iyyat',
          'Muamalah, Jinayah, Siyasah, dan Munakahat',
          'Idzhar, Idgham, Iqlab, dan Ikhfa’',
          'Wajib, Sunnah, Mubah, dan Makruh',
          'Shadaqah, Hibah, Waqaf, dan Wasiat'
        ],
        kunci: 0,
        pembahasan:
          'Ruang lingkup Ilmu Kalam meliputi Ilahiyah (ketuhanan), Nubuwat (kenabian), Ruhaniyah (makhluk rohani seperti malaikat), dan Sam‘iyyat (akhirat/surga-neraka).',
        level: 'Mudah (C2)'
      },
      {
        id: 'SOAL-37',
        jenjang: 'XII',
        bab: 8,
        materiId: 'MAT-XII-08',
        pertanyaan:
          'Dalam rapat evaluasi program kerja OSIS/Rohis terdapat usulan berbeda antara dua divisi. Keputusan terbaik sesuai etika berorganisasi Islam dan QS. Ali ‘Imran: 159 ialah...',
        opsi: [
          'Ketua menetapkan keputusan sepihak tanpa mendengar argumen divisi lain',
          'Mengutamakan musyawarah dengan tutur kata lembut, menguji gagasan inovatif paling maslahat, lalu bertawakal bersama menjalankan mufakat',
          'Menyebarluaskan kekurangan rekan di grup chat tidak resmi',
          'Membubarkan kepanitiaan sebelum program dimulai',
          'Menghindari tanggung jawab saat program menemui kendala'
        ],
        kunci: 1,
        pembahasan:
          'QS. Ali ‘Imran: 159 menuntun pemimpin bersikap lembut, bermusyawarah mencari gagasan terbaik, lalu menjaga komitmen tawakal bersama.',
        level: 'HOTS (C4)'
      },
      {
        id: 'SOAL-38',
        jenjang: 'XII',
        bab: 9,
        materiId: 'MAT-XII-09',
        pertanyaan:
          'Metode penetapan hukum ijtihad dengan cara menganalogikan atau menyamakan hukum suatu masalah baru (kontemporer) dengan masalah yang telah memiliki nash jelas karena kesamaan sebab hukum (‘illat) disebut...',
        opsi: ['Ijma‘', 'Qiyas', '‘Urf', 'Taqlid', 'Istihsan'],
        kunci: 1,
        pembahasan:
          'Qiyas menghubungkan kasus baru (seperti narkotika jenis baru) dengan hukum nash lama (khamr) karena kesamaan ‘illat hukum yakni sama-sama memabukkan dan merusak akal.',
        level: 'Sedang (C3)'
      },
      {
        id: 'SOAL-39',
        jenjang: 'XII',
        bab: 10,
        materiId: 'MAT-XII-10',
        pertanyaan:
          'Kontribusi nyata organisasi kemasyarakatan Islam dan jaringan pondok pesantren di Indonesia sejak masa pergerakan nasional hingga pembangunan masa kini paling tampak pada bidang...',
        opsi: [
          'Pembentukan monopoli perdagangan pribadi',
          'Pendidikan umat, pelayanan kesehatan dan sosial, penguatan literasi, serta perjuangan menjaga kemerdekaan dan keutuhan NKRI',
          'Penolakan terhadap kerja sama sosial lintas daerah',
          'Pembatasan akses masyarakat terhadap sekolah umum',
          'Penghentian kegiatan pemberdayaan ekonomi masyarakat'
        ],
        kunci: 1,
        pembahasan:
          'Ormas Islam seperti SDI, Muhammadiyah, Nahdlatul Ulama, Persis, Perti, Al-Washliyah, NW, serta pesantren berkiprah nyata dalam pendidikan, sosial kemanusiaan, kemerdekaan, dan persatuan nasional.',
        level: 'Sedang (C3)'
      }
    ],

    absensi: [
      {
        id: 'ABS-001',
        timestamp: '2026-08-18T07:35:00',
        jadwalId: 'JDW-001',
        tanggal: '2026-08-18',
        jadwal: 'Jam 1–2 (07.15–08.45)',
        materi: 'Bab 1: Kompetisi dalam Kebaikan dan Etos Kerja (QS. Al-Maidah: 48)',
        kelas: 'X M1',
        nisn: '0091000101',
        nama: 'Ahmad Fauzan',
        status: 'Hadir',
        catatan: 'Aktif bedah ayat'
      },
      {
        id: 'ABS-002',
        timestamp: '2026-08-18T07:35:00',
        jadwalId: 'JDW-001',
        tanggal: '2026-08-18',
        jadwal: 'Jam 1–2 (07.15–08.45)',
        materi: 'Bab 1: Kompetisi dalam Kebaikan dan Etos Kerja (QS. Al-Maidah: 48)',
        kelas: 'X M1',
        nisn: '0091000102',
        nama: 'Siti Aisyah',
        status: 'Hadir',
        catatan: ''
      },
      {
        id: 'ABS-003',
        timestamp: '2026-08-18T07:35:00',
        jadwalId: 'JDW-001',
        tanggal: '2026-08-18',
        jadwal: 'Jam 1–2 (07.15–08.45)',
        materi: 'Bab 1: Kompetisi dalam Kebaikan dan Etos Kerja (QS. Al-Maidah: 48)',
        kelas: 'X M1',
        nisn: '0091000103',
        nama: 'Rafa Aditya',
        status: 'Izin',
        catatan: 'Izin lomba sekolah'
      },
      {
        id: 'ABS-004',
        timestamp: '2026-08-18T07:35:00',
        jadwalId: 'JDW-001',
        tanggal: '2026-08-18',
        jadwal: 'Jam 1–2 (07.15–08.45)',
        materi: 'Bab 1: Kompetisi dalam Kebaikan dan Etos Kerja (QS. Al-Maidah: 48)',
        kelas: 'X M1',
        nisn: '0091000104',
        nama: 'Aulia Putri',
        status: 'Hadir',
        catatan: ''
      },
      {
        id: 'ABS-005',
        timestamp: '2026-11-18T09:00:00',
        jadwalId: 'JDW-002',
        tanggal: '2026-11-18',
        jadwal: 'Jam 3–4 (09.00–10.30)',
        materi: 'Bab 1: Membiasakan Berpikir Kritis & Mencintai IPTEK',
        kelas: 'XI M1',
        nisn: '0081100101',
        nama: 'Muhammad Rizky',
        status: 'Hadir',
        catatan: ''
      },
      {
        id: 'ABS-006',
        timestamp: '2026-11-18T09:00:00',
        jadwalId: 'JDW-002',
        tanggal: '2026-11-18',
        jadwal: 'Jam 3–4 (09.00–10.30)',
        materi: 'Bab 1: Membiasakan Berpikir Kritis & Mencintai IPTEK',
        kelas: 'XI M1',
        nisn: '0081100102',
        nama: 'Zahra Humaira',
        status: 'Hadir',
        catatan: ''
      }
    ],

    evaluasi: [
      {
        id: 'EVL-001',
        timestamp: '2026-11-18T09:10:00',
        nama: 'Ahmad Fauzan (Contoh)',
        kelas: 'X M1',
        jenjang: 'X',
        bab: 1,
        skor: 100,
        benar: 5,
        totalSoal: 5,
        waktuDetik: 145
      },
      {
        id: 'EVL-002',
        timestamp: '2026-11-18T09:18:00',
        nama: 'Siti Aisyah (Contoh)',
        kelas: 'X M1',
        jenjang: 'X',
        bab: 1,
        skor: 80,
        benar: 4,
        totalSoal: 5,
        waktuDetik: 170
      },
      {
        id: 'EVL-003',
        timestamp: '2026-11-18T10:05:00',
        nama: 'Muhammad Rizky (Contoh)',
        kelas: 'XI M1',
        jenjang: 'XI',
        bab: 1,
        skor: 100,
        benar: 2,
        totalSoal: 2,
        waktuDetik: 92
      }
    ],

    ruangKritis: [
      {
        id: 'KRIT-001',
        timestamp: '2026-11-18T09:25:00',
        nama: 'Siswa X M1 (Terkurasi)',
        kelas: 'X M1',
        materiId: 'MAT-X-01',
        analisis:
          'Berdasarkan QS. At-Taubah: 105, sikap Budi lebih mencerminkan etos kerja Islami karena Allah dan Rasul-Nya menilai kesungguhan amal di balik layar, bukan sekadar pencitraan foto. Namun Andi tetap bisa diajak berkolaborasi secara santun agar dokumentasi ditujukan untuk inspirasi kebaikan, bukan pamer.',
        nilaiKbc: 'Keikhlasan & Empati Kolaborasi',
        dikurasi: true
      },
      {
        id: 'KRIT-002',
        timestamp: '2026-11-18T10:20:00',
        nama: 'Siswa XI M1 (Terkurasi)',
        kelas: 'XI M1',
        materiId: 'MAT-XI-01',
        analisis:
          'Pelajar ulul albab tidak langsung menyebarkan kabar yang belum tentu benar. Langkah pertamanya adalah tabayyun ke pihak sekolah/wali kelas, menenangkan suasana dengan kata-kata lembut, dan mengajak teman menjaga kedamaian sekolah.',
        nilaiKbc: 'Tabayyun & Kasih Sayang',
        dikurasi: true
      }
    ],

    amaliyah: [
      {
        id: 'AML-001',
        timestamp: '2026-11-18T19:30:00',
        nama: 'Siti Aisyah (Contoh)',
        kelas: 'X M1',
        bab: 'Bab 1: Etos Kerja & Fastabiqul Khairat',
        lulusSensorGadget: true,
        zeroProkrastinasi: true,
        petarungFokus: true,
        pencapaianTerbaik: 'Membatasi screen time hiburan maksimal 1 jam/hari dan langsung merapikan catatan tajwid sepulang sekolah.',
        refleksiKbc: 'Menolong adik belajar mengaji di rumah dengan penuh kesabaran dan kasih sayang.'
      }
    ],

    tugas: [
      {
        id: 'TGS-001',
        timestamp: '2026-11-18T14:20:00',
        nama: 'Ahmad Fauzan (Contoh)',
        kelas: 'X M1',
        bab: 'Bab 1 (Kelas X)',
        jenisTugas: 'Infografis Etos Kerja Islami',
        fileUrl: 'https://drive.google.com/file/d/1XZyrDERANb5lDWOsc3z3LoLXbxktf4If/preview',
        catatan: 'TugasPAIBP_XM1_AhmadFauzan.pdf'
      }
    ],

    diskusi: [
      {
        id: 'DSK-001',
        timestamp: '2026-11-18T08:40:00',
        materiId: 'MAT-X-01',
        nama: 'Perwakilan Kelas X M1',
        kelas: 'X M1',
        pesan: 'Dari video bedah ayat QS. Al-Maidah: 48 hari ini, saya belajar bahwa perbedaan di sekolah adalah peluang untuk saling berlomba memberi manfaat, bukan saling merendahkan.'
      },
      {
        id: 'DSK-002',
        timestamp: '2026-11-18T08:52:00',
        materiId: 'MAT-X-01',
        nama: 'Perwakilan Kelas X M2',
        kelas: 'X M2',
        pesan: 'Tantangan terbesar saya adalah menunda tugas karena scroll medsos. Mulai hari ini saya pakai target 25 menit belajar fokus tanpa HP!'
      }
    ],

    galeri: [
      {
        id: 'GAL-001',
        judul: 'Analisis HOTS Terbaik: Ikhlas Bekerja ala QS. At-Taubah 105',
        kelas: 'X M1',
        kategori: 'Analisis HOTS',
        kreator: 'Siswa X M1 (Pilihan Guru)',
        ringkasan:
          'Menjelaskan perbandingan etos kerja Budi vs Andi secara mendalam dengan mengaitkan konsep muraqabah (diawasi Allah) dan etika dokumentasi sosial media.',
        gambarUrl: '',
        tautan: ''
      },
      {
        id: 'GAL-002',
        judul: 'Jurnal Amaliyah: Gerakan Anti-Prokrastinasi & Peduli Sesama',
        kelas: 'X M2',
        kategori: 'Amaliyah KBC',
        kreator: 'Siswa X M2 (Pilihan Guru)',
        ringkasan:
          'Konsisten menyelesaikan tantangan mingguan Zero Prokrastinasi selama 7 hari penuh dan menginisiasi pojok baca doa di kelas.',
        gambarUrl: '',
        tautan: ''
      },
      {
        id: 'GAL-003',
        judul: 'Karya Tabayyun Digital & Poster Anti-Hoaks Ulul Albab',
        kelas: 'XI M1',
        kategori: 'Karya Kreatif',
        kreator: 'Siswa XI M1 (Pilihan Guru)',
        ringkasan:
          'Infografis edukatif tentang 4 langkah saring sebelum sharing berdasarkan QS. Ali Imran: 190–191 dan adab bermedia sosial.',
        gambarUrl: '',
        tautan: ''
      }
    ],

    belajarCategoriesMeta: [
      { id: 'cat-thaharah', kategoriId: 'thaharah', kategoriTitle: 'Kartu Kategori Utama', defaultJudul: 'Thaharah & Bersuci' },
      { id: 'cat-shalat', kategoriId: 'shalat', kategoriTitle: 'Kartu Kategori Utama', defaultJudul: 'Shalat Wajib & Sunnah' },
      { id: 'cat-jenazah', kategoriId: 'jenazah', kategoriTitle: 'Kartu Kategori Utama', defaultJudul: 'Penyelenggaraan Jenazah' },
      { id: 'cat-zakat', kategoriId: 'zakat', kategoriTitle: 'Kartu Kategori Utama', defaultJudul: 'Zakat & Simulasi Hitungan' },
      { id: 'cat-haji', kategoriId: 'haji', kategoriTitle: 'Kartu Kategori Utama', defaultJudul: 'Haji & Umrah (Manasik)' },
      { id: 'cat-tajwid', kategoriId: 'tajwid', kategoriTitle: 'Kartu Kategori Utama', defaultJudul: 'Ilmu Tajwid & Contoh Suara' }
    ],

    belajarTopicsMeta: [
      { id: 'thaharah-wudhu', kategoriId: 'thaharah', kategoriTitle: 'Thaharah & Bersuci', defaultJudul: 'Praktikum Wudhu Lengkap', defaultYoutubeId: '', youtubeQuery: 'Tata Cara Wudhu Sesuai Syariat Bimas Islam Kemenag' },
      { id: 'thaharah-tayamum', kategoriId: 'thaharah', kategoriTitle: 'Thaharah & Bersuci', defaultJudul: 'Praktikum Tayamum', defaultYoutubeId: '', youtubeQuery: 'Tata Cara Tayamum Fiqih Islam Kemenag' },
      { id: 'thaharah-mandi', kategoriId: 'thaharah', kategoriTitle: 'Thaharah & Bersuci', defaultJudul: 'Praktikum Mandi Wajib (Janabah/Haid)', defaultYoutubeId: '', youtubeQuery: 'Tata Cara Mandi Wajib Junub PAI Kemenag' },

      { id: 'shalat-fardhu', kategoriId: 'shalat', kategoriTitle: 'Shalat Wajib & Sunnah', defaultJudul: 'Shalat Fardhu 5 Waktu', defaultYoutubeId: '', youtubeQuery: 'Tata Cara Shalat Fardhu Lengkap Tuntunan Kemenag' },
      { id: 'shalat-jumat', kategoriId: 'shalat', kategoriTitle: 'Shalat Wajib & Sunnah', defaultJudul: 'Shalat Jumat & Dua Khutbah', defaultYoutubeId: '', youtubeQuery: 'Tata Cara Shalat Jumat dan Khutbah PAI Kemenag' },
      { id: 'shalat-dhuha', kategoriId: 'shalat', kategoriTitle: 'Shalat Wajib & Sunnah', defaultJudul: 'Shalat Dhuha', defaultYoutubeId: '', youtubeQuery: 'Tata Cara Shalat Dhuha dan Doa Kemenag' },
      { id: 'shalat-tahajud', kategoriId: 'shalat', kategoriTitle: 'Shalat Wajib & Sunnah', defaultJudul: 'Shalat Tahajud & Witir', defaultYoutubeId: '', youtubeQuery: 'Tata Cara Shalat Tahajud dan Witir Kemenag' },
      { id: 'shalat-tarawih', kategoriId: 'shalat', kategoriTitle: 'Shalat Wajib & Sunnah', defaultJudul: 'Shalat Tarawih & Witir', defaultYoutubeId: '', youtubeQuery: 'Tuntunan Shalat Tarawih Ramadhan Kemenag RI' },
      { id: 'shalat-hajat-istikharah', kategoriId: 'shalat', kategoriTitle: 'Shalat Wajib & Sunnah', defaultJudul: 'Shalat Hajat & Istikharah', defaultYoutubeId: '', youtubeQuery: 'Tata Cara Shalat Hajat dan Istikharah Kemenag' },
      { id: 'shalat-id-gerhana', kategoriId: 'shalat', kategoriTitle: 'Shalat Wajib & Sunnah', defaultJudul: 'Shalat Idul Fitri/Adha & Gerhana', defaultYoutubeId: '', youtubeQuery: 'Tata Cara Shalat Idul Fitri dan Gerhana Bimas Islam Kemenag' },
      { id: 'shalat-jama-qashar', kategoriId: 'shalat', kategoriTitle: 'Shalat Wajib & Sunnah', defaultJudul: "Shalat Jama' & Qashar", defaultYoutubeId: '', youtubeQuery: 'Tata Cara Shalat Jamak dan Qashar PAI Kemenag' },

      { id: 'jenazah-mandi', kategoriId: 'jenazah', kategoriTitle: 'Penyelenggaraan Jenazah', defaultJudul: '1. Memandikan Jenazah', defaultYoutubeId: 'EUy787UM6Sr', youtubeQuery: 'Tutorial Memandikan Jenazah Kemenag RI' },
      { id: 'jenazah-kafan', kategoriId: 'jenazah', kategoriTitle: 'Penyelenggaraan Jenazah', defaultJudul: '2. Mengkafani Jenazah', defaultYoutubeId: 'EUy787UM6Sr', youtubeQuery: 'Tutorial Mengkafani Jenazah Laki dan Perempuan Kemenag' },
      { id: 'jenazah-shalat', kategoriId: 'jenazah', kategoriTitle: 'Penyelenggaraan Jenazah', defaultJudul: '3. Menyalatkan Jenazah', defaultYoutubeId: 'QH6QfzK6aYM', youtubeQuery: 'Tutorial Shalat Jenazah Resmi Kemenag RI' },
      { id: 'jenazah-kubur', kategoriId: 'jenazah', kategoriTitle: 'Penyelenggaraan Jenazah', defaultJudul: '4. Menguburkan Jenazah', defaultYoutubeId: 'QH6QfzK6aYM', youtubeQuery: 'Tutorial Menguburkan Jenazah Pemulasaraan Kemenag' },

      { id: 'zakat-fitrah', kategoriId: 'zakat', kategoriTitle: 'Zakat & Simulasi Hitungan', defaultJudul: '1. Praktikum Zakat Fitrah', defaultYoutubeId: 'FhvxhoAAYiX', youtubeQuery: 'Literasi Zakat Fitrah Bimas Islam Kemenag BAZNAS' },
      { id: 'zakat-maal', kategoriId: 'zakat', kategoriTitle: 'Zakat & Simulasi Hitungan', defaultJudul: '2. Zakat Maal (Emas, Tabungan & Pertanian)', defaultYoutubeId: 'GqRjM-3eZF_4', youtubeQuery: 'Zakat Mal Bimas Islam Kemenag BAZNAS' },
      { id: 'zakat-profesi', kategoriId: 'zakat', kategoriTitle: 'Zakat & Simulasi Hitungan', defaultJudul: '3. Zakat Profesi & 8 Golongan Asnaf', defaultYoutubeId: 'GqRjM-3eZF_4', youtubeQuery: 'Zakat Penghasilan Profesi BAZNAS Kemenag' },
      { id: 'zakat-simulasi', kategoriId: 'zakat', kategoriTitle: 'Zakat & Simulasi Hitungan', defaultJudul: '4. Simulasi & Hitungan Zakat Interaktif', defaultYoutubeId: 'FhvxhoAAYiX', youtubeQuery: 'Cara Menghitung Zakat Mal dan Fitrah BAZNAS Kemenag' },

      { id: 'haji-syarat-rukun', kategoriId: 'haji', kategoriTitle: 'Haji & Umrah (Manasik)', defaultJudul: '1. Rukun, Wajib, & Jenis Pelaksanaan Haji', defaultYoutubeId: 'dYKstMQiKW0', youtubeQuery: 'Manasik Haji Online Rukun Haji Kemenag RI' },
      { id: 'haji-ihram-miqat', kategoriId: 'haji', kategoriTitle: 'Haji & Umrah (Manasik)', defaultJudul: '2. Praktikum Ihram, Miqat & Talbiyah', defaultYoutubeId: 'NGnqYq16t6c', youtubeQuery: 'Manasik Haji Online Niat Ihram Kemenag RI' },
      { id: 'haji-thawaf-sai', kategoriId: 'haji', kategoriTitle: 'Haji & Umrah (Manasik)', defaultJudul: "3. Praktikum Thawaf, Sa'i & Tahallul", defaultYoutubeId: 'Q8s-Xw83MKA', youtubeQuery: 'Manasik Haji Online Thawaf dan Sai Kemenag RI' },
      { id: 'haji-wukuf-jumrah', kategoriId: 'haji', kategoriTitle: 'Haji & Umrah (Manasik)', defaultJudul: '4. Wukuf Arafah, Mabit & Lempar Jumrah', defaultYoutubeId: 'yXaoKUYeKjo', youtubeQuery: 'Manasik Haji Online Wukuf di Arafah Kemenag RI' },

      { id: 'tajwid-makhraj', kategoriId: 'tajwid', kategoriTitle: 'Ilmu Tajwid & Contoh Suara', defaultJudul: '1. Makharijul Huruf (5 Tempat Keluar Huruf)', defaultYoutubeId: 'QFYwyvI7fdH', youtubeQuery: 'Ilmu Tajwid Makharijul Huruf Lajnah Kemenag RI' },
      { id: 'tajwid-nun', kategoriId: 'tajwid', kategoriTitle: 'Ilmu Tajwid & Contoh Suara', defaultJudul: '2. Hukum Nun Sukun & Tanwin', defaultYoutubeId: 'HaOkAPB7xHH', youtubeQuery: 'Hukum Nun Sukun dan Tanwin Lajnah Kemenag PAI' },
      { id: 'tajwid-mim', kategoriId: 'tajwid', kategoriTitle: 'Ilmu Tajwid & Contoh Suara', defaultJudul: '3. Hukum Mim Sukun & Ghunnah', defaultYoutubeId: 'HaOkAPB7xHH', youtubeQuery: 'Hukum Mim Sukun Idzhar Ikhfa Idgham Mimi Tajwid' },
      { id: 'tajwid-mad-qalqalah', kategoriId: 'tajwid', kategoriTitle: 'Ilmu Tajwid & Contoh Suara', defaultJudul: '4. Hukum Mad (Panjang) & Qalqalah', defaultYoutubeId: 'QFYwyvI7fdH', youtubeQuery: 'Hukum Bacaan Mad dan Qalqalah Lajnah Kemenag' },
      { id: 'tajwid-lam-waqaf', kategoriId: 'tajwid', kategoriTitle: 'Ilmu Tajwid & Contoh Suara', defaultJudul: "5. Lam Ta'rif (Al-) & Tanda-Tanda Waqaf", defaultYoutubeId: 'g0v2K_X9SyA', youtubeQuery: 'Al Qamariyah Al Syamsiyah Tanda Waqaf Lajnah Kemenag' }
    ],

    belajarTopicPrayers: {
      'thaharah-wudhu': [
        { key: '0', label: 'Niat Wudhu', builtin: true, source: 'Audio Arab Otomatis', defaultAudioUrl: 'audio/niat-wudhu.mp3' },
        { key: '1', label: 'Doa Setelah Wudhu', builtin: true, source: 'Syaikh Hamad (Hisnul Muslim)' }
      ],
      'thaharah-tayamum': [
        { key: '0', label: 'Niat Tayamum', builtin: true, source: 'Audio Arab Otomatis', defaultAudioUrl: 'audio/niat-tayamum.mp3' }
      ],
      'thaharah-mandi': [
        { key: '0', label: 'Niat Mandi Wajib Janabah', builtin: true, source: 'Audio Arab Otomatis', defaultAudioUrl: 'audio/niat-mandi-janabah.mp3' },
        { key: '1', label: 'Niat Mandi Wajib Setelah Haid', builtin: true, source: 'Audio Arab Otomatis', defaultAudioUrl: 'audio/niat-mandi-haid.mp3' }
      ],
      'shalat-fardhu': [
        { key: '0', label: 'Niat Shalat Dzuhur', builtin: true, source: 'Audio Arab Otomatis', defaultAudioUrl: 'audio/niat-shalat-dzuhur.mp3' },
        { key: '1', label: 'Bacaan Rukuk, I\'tidal & Sujud', builtin: true, source: 'Syaikh Hamad (Hisnul Muslim)' }
      ],
      'shalat-jumat': [
        { key: '0', label: 'Niat Shalat Jumat (Makmum)', builtin: true, source: 'Audio Arab Otomatis', defaultAudioUrl: 'audio/niat-shalat-jumat.mp3' }
      ],
      'shalat-dhuha': [
        { key: '0', label: 'Niat & Doa Shalat Dhuha', builtin: true, source: 'Audio Arab Otomatis', defaultAudioUrl: 'audio/niat-doa-dhuha.mp3' }
      ],
      'shalat-tahajud': [
        { key: '0', label: 'Niat Shalat Tahajud & Witir', builtin: true, source: 'Audio Arab Otomatis', defaultAudioUrl: 'audio/niat-tahajud-witir.mp3' }
      ],
      'shalat-tarawih': [
        { key: '0', label: 'Niat Shalat Tarawih (Makmum)', builtin: true, source: 'Audio Arab Otomatis', defaultAudioUrl: 'audio/niat-tarawih.mp3' }
      ],
      'shalat-hajat-istikharah': [
        { key: '0', label: 'Niat Shalat Hajat & Istikharah', builtin: true, source: 'Audio Arab Otomatis', defaultAudioUrl: 'audio/niat-hajat-istikharah.mp3' }
      ],
      'shalat-id-gerhana': [
        { key: '0', label: 'Bacaan Tasbih Shalat Id', builtin: true, source: 'Audio Arab Otomatis', defaultAudioUrl: 'audio/tasbih-id.mp3' }
      ],
      'shalat-jama-qashar': [
        { key: '0', label: 'Niat Jama\' Taqdim Qashar', builtin: true, source: 'Audio Arab Otomatis', defaultAudioUrl: 'audio/niat-jama-qashar.mp3' }
      ],
      'jenazah-mandi': [
        { key: '0', label: 'Niat Memandikan Jenazah (Laki/Perempuan)', builtin: true, source: 'Audio Arab Otomatis', defaultAudioUrl: 'audio/niat-mandi-jenazah.mp3' }
      ],
      'jenazah-kafan': [
        { key: '0', label: 'Doa Saat Mengkafani Jenazah', builtin: true, source: 'Audio Arab Otomatis', defaultAudioUrl: 'audio/doa-mengkafani.mp3' }
      ],
      'jenazah-shalat': [
        { key: '0', label: 'Niat Shalat Jenazah (Mayyiti/Mayyitati)', builtin: true, source: 'Audio Arab Otomatis', defaultAudioUrl: 'audio/niat-shalat-jenazah.mp3' },
        { key: '1', label: 'Doa Takbir ke-3 Jenazah', builtin: true, source: 'Syaikh Hamad (Hisnul Muslim)' },
        { key: '2', label: 'Doa Takbir ke-4 & Salam', builtin: true, source: 'Audio Arab Otomatis', defaultAudioUrl: 'audio/doa-takbir4-jenazah.mp3' }
      ],
      'jenazah-kubur': [
        { key: '0', label: 'Bacaan Meletakkan & Doa Mengubur Jenazah', builtin: true, source: 'Syaikh Hamad (Hisnul Muslim)' }
      ],
      'zakat-fitrah': [
        { key: '0', label: 'Niat Zakat Fitrah', builtin: true, source: 'Audio Arab Otomatis', defaultAudioUrl: 'audio/niat-zakat-fitrah.mp3' }
      ],
      'zakat-maal': [
        { key: '0', label: 'Niat Zakat Maal', builtin: true, source: 'Audio Arab Otomatis', defaultAudioUrl: 'audio/niat-zakat-maal.mp3' }
      ],
      'zakat-profesi': [
        { key: '0', label: 'Dalil 8 Asnaf (QS. At-Taubah: 60)', builtin: true, source: 'Qari Al-Husary / Alafasy' }
      ],
      'haji-syarat-rukun': [
        { key: '0', label: 'Dalil Istitha\'ah (QS. Ali \'Imran: 97)', builtin: true, source: 'Qari Al-Husary / Alafasy' }
      ],
      'haji-ihram-miqat': [
        { key: '0', label: 'Kalimat Talbiyah Haji & Umrah', builtin: true, source: 'Syaikh Hamad (Hisnul Muslim)' }
      ],
      'haji-thawaf-sai': [
        { key: '0', label: 'Doa Rukun Yamani (QS. Al-Baqarah: 201)', builtin: true, source: 'Qari Al-Husary / Alafasy' }
      ],
      'haji-wukuf-jumrah': [
        { key: '0', label: 'Takbir Melontar Jumrah', builtin: true, source: 'Syaikh Hamad (Hisnul Muslim)' }
      ]
    },

    guruRiwayat: [
      {
        id: 'RWT-01',
        kategori: 'Mengajar',
        periode: '2021 – Sekarang',
        judul: 'Guru Mata Pelajaran PAI & Budi Pekerti',
        instansi: 'SMAN 20 Tebo, Provinsi Jambi',
        keterangan: 'Mengampu pembelajaran PAI-BP Kelas X, XI, XII serta pembinaan karakter dan keagamaan siswa.',
        urutan: 1
      },
      {
        id: 'RWT-02',
        kategori: 'Pendidikan',
        periode: 'Lulus S1 & PPG',
        judul: 'S1 Pendidikan Agama Islam (PAI) & PPG Dalam Jabatan (Gr.)',
        instansi: 'UIN / LPTK Kementerian Agama RI',
        keterangan: 'Kualifikasi akademik Pendidikan Agama Islam bersertifikat pendidik profesional.',
        urutan: 2
      },
      {
        id: 'RWT-03',
        kategori: 'Penghargaan',
        periode: '2025',
        judul: 'Inovator Pembelajaran Digital PAI-BP Terintegrasi',
        instansi: 'Lingkup Sekolah & MGMP PAI',
        keterangan: 'Pengembangan media pembelajaran interaktif berbasis Deep Learning & Kurikulum Berbasis Cinta.',
        urutan: 3
      },
      {
        id: 'RWT-04',
        kategori: 'Diklat',
        periode: '2024',
        judul: 'Diklat Implementasi Kurikulum Merdeka & Asesmen HOTS PAI',
        instansi: 'Balai Diklat Keagamaan / Ditjen Pendis Kemenag RI',
        keterangan: 'Peningkatan kompetensi pedagogik, perancangan soal HOTS, dan literasi digital pendidikan agama.',
        urutan: 4
      }
    ],

    belajarConfig: [],
    belajarKomentar: [],
    arenaGames: [
      {
        "id": "tajwid",
        "engine": "tajwid",
        "icon": "📖",
        "elemen": "Al-Qur'an & Hadis",
        "title": "Detektif Tajwid & Ketukan Harakat",
        "shortDesc": "Bedah hukum bacaan ayat suci bersuara Qari Mu‘allim & latih panjang Mad/Ghunnah.",
        "tone": "tone-emerald",
        "tagCls": "tag-emerald",
        "jenjangBadge": "X, XI, XII",
        "jenjangTarget": "Semua",
        "babFilter": "",
        "urutan": 1,
        "aktif": true
      },
      {
        "id": "akhlak",
        "engine": "akhlak",
        "icon": "🎭",
        "elemen": "Akidah & Akhlak",
        "title": "Simulasi Dilema Akhlak & Adab KBC",
        "shortDesc": "Cerita bercabang 3 babak berbasis tata bahasa baku: Tabayyun, Ikhlas, & Moderasi.",
        "tone": "tone-rose",
        "tagCls": "tag-rose",
        "jenjangBadge": "X, XI, XII",
        "jenjangTarget": "Semua",
        "babFilter": "",
        "urutan": 2,
        "aktif": true
      },
      {
        "id": "fikih",
        "engine": "fikih",
        "icon": "🧩",
        "elemen": "Fikih & Praktikum",
        "title": "Susun Tertib Ibadah & Vonis Fikih",
        "shortDesc": "Simulasi beranimasi orang (Wudhu, Shalat, Jenazah, Khutbah, Nikah) & kasus sah/batal.",
        "tone": "tone-sky",
        "tagCls": "tag-sky",
        "jenjangBadge": "Umum, X, XI",
        "jenjangTarget": "Umum",
        "babFilter": "",
        "urutan": 3,
        "aktif": true
      },
      {
        "id": "faraid",
        "engine": "faraid",
        "icon": "🧮",
        "elemen": "Fikih Muamalah & Waris",
        "title": "Lab Tantangan Faraid & Akad Syariah",
        "shortDesc": "Puzzle pembagian ahli waris (XII Bab 4) & klasifikasi akad ekonomi syariah (X Bab 4).",
        "tone": "tone-gold",
        "tagCls": "tag-gold",
        "jenjangBadge": "X Bab 4 & XII Bab 4",
        "jenjangTarget": "XII",
        "babFilter": "4",
        "urutan": 4,
        "aktif": true
      },
      {
        "id": "battle",
        "engine": "battle",
        "icon": "⚡",
        "elemen": "SPI & Lintas Bab",
        "title": "Ekspedisi Ulama & Battle 2 Tim PID",
        "shortDesc": "Jelajah peta ulama Nusantara & duel kuis layar terbagi khusus papan PID kelas.",
        "tone": "tone-violet",
        "tagCls": "tag-violet",
        "jenjangBadge": "Semua Kelas",
        "jenjangTarget": "Semua",
        "babFilter": "",
        "urutan": 5,
        "aktif": true
      }
    ],
    arenaGameItems: [
      {
        "id": "tj-c1",
        "gameId": "tajwid",
        "modeKey": "bedah",
        "jenjang": "X",
        "bab": 1,
        "materiId": "MAT-X-01",
        "title": "Ikhfa Haqiqi — QS. Al-Maidah [5]: 48",
        "data": {
          "surah": 5,
          "ayah": 48,
          "localAudioUrl": "audio/tajwid/tj-c1.mp3",
          "sumber": "QS. Al-Maidah [5]: 48",
          "lafalArab": "لِكُلٍّ جَعَلْنَا مِنْكُمْ شِرْعَةً وَمِنْهَاجًا",
          "fokusKata": "لِكُلٍّ جَعَلْنَا",
          "transliterasi": "Likullin ja‘alnā minkum syir‘ataw-wa minhājā",
          "hukum": "Ikhfa Haqiqi",
          "opsi": [
            "Ikhfa Haqiqi",
            "Idzhar Halqi",
            "Idgham Bighunnah",
            "Iqlab"
          ],
          "alasan": "Kasrah tanwin (ـٍ) pada lafal لِكُلٍّ bertemu huruf Jim (ج) sehingga dibaca samar disertai dengung 2 harakat.",
          "caraBaca": "Tahan dengung samar di pangkal hidung mengarah ke makhraj Jim sebelum melafalkan \"ja‘alnā\"."
        },
        "urutan": 1,
        "aktif": true
      },
      {
        "id": "tj-c2",
        "gameId": "tajwid",
        "modeKey": "bedah",
        "jenjang": "X",
        "bab": 1,
        "materiId": "MAT-X-01",
        "title": "Idzhar Syafawi — QS. At-Taubah [9]: 105",
        "data": {
          "surah": 9,
          "ayah": 105,
          "localAudioUrl": "audio/tajwid/tj-c2.mp3",
          "sumber": "QS. At-Taubah [9]: 105",
          "lafalArab": "فَسَيَرَى اللّٰهُ عَمَلَكُمْ وَرَسُوْلُهُ وَالْمُؤْمِنُوْنَ",
          "fokusKata": "عَمَلَكُمْ وَرَسُوْلُهُ",
          "transliterasi": "Fasayarallāhu ‘amalakum wa rasūluhū wal-mu’minūn",
          "hukum": "Idzhar Syafawi",
          "opsi": [
            "Idzhar Syafawi",
            "Ikhfa Syafawi",
            "Idgham Mitslain",
            "Ghunnah Musyaddadah"
          ],
          "alasan": "Mim sukun (مْ) bertemu huruf Wawu (و) dibaca terang dan jelas di bibir tanpa dengung panjang.",
          "caraBaca": "Rapatkan kedua bibir mantap saat mengucap \"-kum\", lalu segera ucapkan \"wa rasūluhū\" dengan jelas."
        },
        "urutan": 2,
        "aktif": true
      },
      {
        "id": "tj-c3",
        "gameId": "tajwid",
        "modeKey": "bedah",
        "jenjang": "X",
        "bab": 1,
        "materiId": "MAT-X-01",
        "title": "Mad Wajib Muttashil — QS. Al-Maidah [5]: 48",
        "data": {
          "surah": 5,
          "ayah": 48,
          "localAudioUrl": "audio/tajwid/tj-c3.mp3",
          "sumber": "QS. Al-Maidah [5]: 48",
          "lafalArab": "وَلَوْ شَاءَ اللّٰهُ لَجَعَلَكُمْ أُمَّةً وَاحِدَةً",
          "fokusKata": "شَاءَ",
          "transliterasi": "Walau syā’allāhu laja‘alakum ummataw-wāhidah",
          "hukum": "Mad Wajib Muttashil",
          "opsi": [
            "Mad Wajib Muttashil",
            "Mad Jaiz Munfashil",
            "Mad Thabi‘i",
            "Mad Tamkin"
          ],
          "alasan": "Huruf Mad Alif bertemu Hamzah (ء) berada dalam satu kata yang sama (شَاءَ).",
          "caraBaca": "Wajib dipanjangkan sepanjang 4 hingga 5 harakat secara konsisten sebelum mengucapkan hamzah."
        },
        "urutan": 3,
        "aktif": true
      },
      {
        "id": "tj-c4",
        "gameId": "tajwid",
        "modeKey": "bedah",
        "jenjang": "XI",
        "bab": 1,
        "materiId": "MAT-XI-01",
        "title": "Ghunnah Musyaddadah — QS. Ali ‘Imran [3]: 190",
        "data": {
          "surah": 3,
          "ayah": 190,
          "localAudioUrl": "audio/tajwid/tj-c4.mp3",
          "sumber": "QS. Ali ‘Imran [3]: 190",
          "lafalArab": "إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ",
          "fokusKata": "إِنَّ",
          "transliterasi": "Inna fī khalqis-samāwāti wal-ardh",
          "hukum": "Ghunnah Musyaddadah",
          "opsi": [
            "Ghunnah Musyaddadah",
            "Idzhar Halqi",
            "Qalqalah Sughra",
            "Mad Iwadh"
          ],
          "alasan": "Huruf Nun bertasydid (نّ) wajib dibaca berdengung sempurna ke rongga hidung (Al-Khaisyum).",
          "caraBaca": "Tahan dengung 2 harakat di rongga hidung pada bunyi \"In-na\"."
        },
        "urutan": 4,
        "aktif": true
      },
      {
        "id": "tj-c5",
        "gameId": "tajwid",
        "modeKey": "bedah",
        "jenjang": "XI",
        "bab": 1,
        "materiId": "MAT-XI-01",
        "title": "Alif Lam Syamsiyah — QS. Ali ‘Imran [3]: 191",
        "data": {
          "surah": 3,
          "ayah": 191,
          "localAudioUrl": "audio/tajwid/tj-c5.mp3",
          "sumber": "QS. Ali ‘Imran [3]: 191",
          "lafalArab": "وَيَتَفَكَّرُوْنَ فِيْ خَلْقِ السَّمَاوَاتِ",
          "fokusKata": "السَّمَاوَاتِ",
          "transliterasi": "Wa yatafakkarūna fī khalqis-samāwāti",
          "hukum": "Alif Lam Syamsiyah",
          "opsi": [
            "Alif Lam Syamsiyah",
            "Alif Lam Qamariyah",
            "Idgham Mutamatsilain",
            "Mad Arid Lissukun"
          ],
          "alasan": "Alif Lam (ال) bertemu huruf Sin (س) sehingga bunyi Lam melebur masuk ke tasydid Sin.",
          "caraBaca": "Bunyikan langsung \"khalqis-samāwāti\" tanpa melafalkan huruf Lam."
        },
        "urutan": 5,
        "aktif": true
      },
      {
        "id": "tj-c6",
        "gameId": "tajwid",
        "modeKey": "bedah",
        "jenjang": "XI",
        "bab": 6,
        "materiId": "MAT-XI-06",
        "title": "Idgham Bighunnah — QS. Yunus [10]: 40",
        "data": {
          "surah": 10,
          "ayah": 40,
          "localAudioUrl": "audio/tajwid/tj-c6.mp3",
          "sumber": "QS. Yunus [10]: 40",
          "lafalArab": "وَمِنْهُمْ مَنْ يُؤْمِنُ بِهِ",
          "fokusKata": "مَنْ يُؤْمِنُ",
          "transliterasi": "Wa minhum may-yu’minu bih",
          "hukum": "Idgham Bighunnah",
          "opsi": [
            "Idgham Bighunnah",
            "Idgham Bilaghunnah",
            "Ikhfa Haqiqi",
            "Idzhar Halqi"
          ],
          "alasan": "Nun sukun (نْ) bertemu huruf Ya (ي) melebur ke huruf Ya disertai dengung 2 harakat.",
          "caraBaca": "Leburkan bunyi \"man yu\" menjadi \"may-yu\" dengan dengung lembut di pangkal hidung."
        },
        "urutan": 6,
        "aktif": true
      },
      {
        "id": "tj-c7",
        "gameId": "tajwid",
        "modeKey": "bedah",
        "jenjang": "X",
        "bab": 6,
        "materiId": "MAT-X-06",
        "title": "Qalqalah Sughra — QS. Al-Isra’ [17]: 32",
        "data": {
          "surah": 17,
          "ayah": 32,
          "localAudioUrl": "audio/tajwid/tj-c7.mp3",
          "sumber": "QS. Al-Isra’ [17]: 32",
          "lafalArab": "وَلَا تَقْرَبُوا الزِّنَا ۖ إِنَّهُ كَانَ فَاحِشَةً",
          "fokusKata": "تَقْرَبُوا",
          "transliterasi": "Wa lā taqrabuz-zinā innahū kāna fāhisyah",
          "hukum": "Qalqalah Sughra",
          "opsi": [
            "Qalqalah Sughra",
            "Qalqalah Kubra",
            "Ikhfa Syafawi",
            "Idgham Bilaghunnah"
          ],
          "alasan": "Huruf Qaf (قْ) bertanda sukun asli di tengah kalimat termasuk huruf Qalqalah (ق ط ب ج د).",
          "caraBaca": "Pantulkan bunyi huruf Qaf secara ringan tanpa memutus aliran bacaan kalimat."
        },
        "urutan": 7,
        "aktif": true
      },
      {
        "id": "tj-c8",
        "gameId": "tajwid",
        "modeKey": "bedah",
        "jenjang": "XII",
        "bab": 1,
        "materiId": "MAT-XII-01",
        "title": "Mad Arid Lissukun — QS. Al-Baqarah [2]: 155",
        "data": {
          "surah": 2,
          "ayah": 155,
          "localAudioUrl": "audio/tajwid/tj-c8.mp3",
          "sumber": "QS. Al-Baqarah [2]: 155",
          "lafalArab": "وَبَشِّرِ الصَّابِرِيْنَ",
          "fokusKata": "الصَّابِرِيْنَ (Waqaf)",
          "transliterasi": "Wa basysyirish-shābirīn",
          "hukum": "Mad Arid Lissukun",
          "opsi": [
            "Mad Arid Lissukun",
            "Mad Wajib Muttashil",
            "Mad Jaiz Munfashil",
            "Mad Badal"
          ],
          "alasan": "Mad Thabi‘i (يْ) berada tepat sebelum huruf terakhir (ن) yang disukunkan karena berhenti (waqaf).",
          "caraBaca": "Panjangkan 2, 4, atau 6 harakat secara konsisten sebelum menutup bacaan pada huruf Nun."
        },
        "urutan": 8,
        "aktif": true
      },
      {
        "id": "tj-c9",
        "gameId": "tajwid",
        "modeKey": "bedah",
        "jenjang": "XII",
        "bab": 1,
        "materiId": "MAT-XII-01",
        "title": "Mad Jaiz Munfashil — QS. Al-Baqarah [2]: 156",
        "data": {
          "surah": 2,
          "ayah": 156,
          "localAudioUrl": "audio/tajwid/tj-c9.mp3",
          "sumber": "QS. Al-Baqarah [2]: 156",
          "lafalArab": "الَّذِيْنَ إِذَا أَصَابَتْهُمْ مُصِيْبَةٌ",
          "fokusKata": "إِذَا أَصَابَتْهُمْ",
          "transliterasi": "Alladzīna idzā ashābathum mushībah",
          "hukum": "Mad Jaiz Munfashil",
          "opsi": [
            "Mad Jaiz Munfashil",
            "Mad Wajib Muttashil",
            "Mad Shilah Qashirah",
            "Idgham Mitslain"
          ],
          "alasan": "Mad Thabi‘i di akhir kata (إِذَا) bertemu huruf Hamzah pada awal kata berikutnya (أَصَابَتْهُمْ).",
          "caraBaca": "Dipanjangkan 4–5 harakat (atau 2 harakat menurut riwayat Qashr) secara jelas dan tenang."
        },
        "urutan": 9,
        "aktif": true
      },
      {
        "id": "tj-c10",
        "gameId": "tajwid",
        "modeKey": "bedah",
        "jenjang": "Umum",
        "bab": 0,
        "materiId": "",
        "title": "Idzhar Halqi — QS. Al-Kautsar [108]: 2",
        "data": {
          "surah": 108,
          "ayah": 2,
          "localAudioUrl": "audio/tajwid/tj-c10.mp3",
          "sumber": "QS. Al-Kautsar [108]: 2",
          "lafalArab": "فَصَلِّ لِرَبِّكَ وَانْحَرْ",
          "fokusKata": "وَانْحَرْ",
          "transliterasi": "Fashalli lirabbika wan-har",
          "hukum": "Idzhar Halqi",
          "opsi": [
            "Idzhar Halqi",
            "Ikhfa Haqiqi",
            "Iqlab",
            "Idgham Bighunnah"
          ],
          "alasan": "Nun sukun (نْ) bertemu huruf Ha pedas (ح) dari tenggorokan tengah dibaca terang tanpa dengung.",
          "caraBaca": "Ucapkan huruf Nun dengan jelas lalu langsung lanjut ke makhraj Ha tenggorokan bersih."
        },
        "urutan": 10,
        "aktif": true
      },
      {
        "id": "tj-c11",
        "gameId": "tajwid",
        "modeKey": "bedah",
        "jenjang": "XII",
        "bab": 6,
        "materiId": "MAT-XII-06",
        "title": "Idgham Bighunnah — QS. Al-Baqarah [2]: 143",
        "data": {
          "surah": 2,
          "ayah": 143,
          "localAudioUrl": "audio/tajwid/tj-c11.mp3",
          "sumber": "QS. Al-Baqarah [2]: 143",
          "lafalArab": "وَكَذَٰلِكَ جَعَلْنَاكُمْ أُمَّةً وَسَطًا",
          "fokusKata": "أُمَّةً وَسَطًا",
          "transliterasi": "Wa kadzālika ja‘alnākum ummataw-wasathā",
          "hukum": "Idgham Bighunnah",
          "opsi": [
            "Idgham Bighunnah",
            "Idgham Bilaghunnah",
            "Ikhfa Haqiqi",
            "Idzhar Halqi"
          ],
          "alasan": "Fathah tanwin pada huruf Ta Marbuthah (ةً) bertemu huruf Wawu (و) melebur disertai dengung 2 harakat.",
          "caraBaca": "Leburkan bunyi tanwin masuk ke Wawu dengan dengung 2 ketukan (\"ummataw-wasathā\")."
        },
        "urutan": 11,
        "aktif": true
      },
      {
        "id": "tj-c12",
        "gameId": "tajwid",
        "modeKey": "bedah",
        "jenjang": "XII",
        "bab": 6,
        "materiId": "MAT-XII-06",
        "title": "Alif Lam Qamariyah & Mad Badal — QS. Al-Qashash [28]: 85",
        "data": {
          "surah": 28,
          "ayah": 85,
          "localAudioUrl": "audio/tajwid/tj-c12.mp3",
          "sumber": "QS. Al-Qashash [28]: 85",
          "lafalArab": "إِنَّ الَّذِي فَرَضَ عَلَيْكَ الْقُرْآنَ",
          "fokusKata": "الْقُرْآنَ",
          "transliterasi": "Innalladzī faradha ‘alaikal-Qur’ān",
          "hukum": "Alif Lam Qamariyah & Mad Badal",
          "opsi": [
            "Alif Lam Qamariyah & Mad Badal",
            "Alif Lam Syamsiyah",
            "Iqlab",
            "Qalqalah Kubra"
          ],
          "alasan": "Alif Lam (ال) bertemu Qaf (ق) dibaca terang \"Al-\", sedangkan pemanjangan Hamzah fathah berdiri (آ) pada القرآن adalah Mad Badal 2 harakat.",
          "caraBaca": "Baca jelas \"al-Qur’ān\" dengan panjang Mad Badal 2 ketukan sebelum berhenti pada akhir bacaan."
        },
        "urutan": 12,
        "aktif": true
      },
      {
        "id": "hc-1",
        "gameId": "tajwid",
        "modeKey": "ketuk",
        "jenjang": "Umum",
        "bab": 0,
        "materiId": "",
        "title": "Mad Thabi‘i (Asli) (2 ketuk) — QS. Hud [11]: 49 (Kata ke-5)",
        "data": {
          "surah": 11,
          "ayah": 49,
          "wbwWord": 5,
          "localAudioUrl": "audio/tajwid/hc-1.mp3",
          "sumber": "QS. Hud [11]: 49 (Kata ke-5)",
          "lafal": "نُوْحِيْهَا (نُوْ)",
          "hukum": "Mad Thabi‘i (Asli)",
          "targetBeats": 2,
          "minOk": 2,
          "maxOk": 2,
          "petunjuk": "Mad Thabi‘i (dhammah diikuti wawu sukun tanpa hamzah/sukun sesudahnya) selalu dibaca tepat 2 harakat."
        },
        "urutan": 13,
        "aktif": true
      },
      {
        "id": "hc-2",
        "gameId": "tajwid",
        "modeKey": "ketuk",
        "jenjang": "XI",
        "bab": 1,
        "materiId": "MAT-XI-01",
        "title": "Ghunnah Musyaddadah (2 ketuk) — QS. An-Naba’ [78]: 1",
        "data": {
          "surah": 78,
          "ayah": 1,
          "localAudioUrl": "audio/tajwid/hc-2.mp3",
          "sumber": "QS. An-Naba’ [78]: 1",
          "lafal": "عَمَّ يَتَسَاءَلُوْنَ (مَّ)",
          "hukum": "Ghunnah Musyaddadah",
          "targetBeats": 2,
          "minOk": 2,
          "maxOk": 3,
          "petunjuk": "Mim atau Nun bertasydid ditahan dengungnya di pangkal hidung (Al-Khaisyum) sekitar 2–3 ketukan."
        },
        "urutan": 14,
        "aktif": true
      },
      {
        "id": "hc-3",
        "gameId": "tajwid",
        "modeKey": "ketuk",
        "jenjang": "Umum",
        "bab": 0,
        "materiId": "",
        "title": "Mad Lazim Mutsaqqal Kilmi (6 ketuk) — QS. Al-Fatihah [1]: 7",
        "data": {
          "surah": 1,
          "ayah": 7,
          "localAudioUrl": "audio/tajwid/hc-3.mp3",
          "sumber": "QS. Al-Fatihah [1]: 7",
          "lafal": "وَلَا الضَّالِّيْنَ (الضَّا)",
          "hukum": "Mad Lazim Mutsaqqal Kilmi",
          "targetBeats": 6,
          "minOk": 5,
          "maxOk": 6,
          "petunjuk": "Mad bertemu huruf bertasydid dalam satu kata wajib dipanjangkan penuh 6 harakat (3 alif) sebelum menekan tasydid."
        },
        "urutan": 15,
        "aktif": true
      },
      {
        "id": "hc-4",
        "gameId": "tajwid",
        "modeKey": "ketuk",
        "jenjang": "X",
        "bab": 1,
        "materiId": "MAT-X-01",
        "title": "Mad Wajib Muttashil (4 ketuk) — QS. An-Nashr [110]: 1",
        "data": {
          "surah": 110,
          "ayah": 1,
          "localAudioUrl": "audio/tajwid/hc-4.mp3",
          "sumber": "QS. An-Nashr [110]: 1",
          "lafal": "إِذَا جَاءَ نَصْرُ اللّٰهِ (جَاءَ)",
          "hukum": "Mad Wajib Muttashil",
          "targetBeats": 4,
          "minOk": 4,
          "maxOk": 5,
          "petunjuk": "Mad bertemu Hamzah dalam satu kata wajib dipanjangkan 4 hingga 5 harakat."
        },
        "urutan": 16,
        "aktif": true
      },
      {
        "id": "hc-5",
        "gameId": "tajwid",
        "modeKey": "ketuk",
        "jenjang": "XII",
        "bab": 1,
        "materiId": "MAT-XII-01",
        "title": "Idgham Bilaghunnah (1 ketuk) — QS. Al-Ma‘un [107]: 4",
        "data": {
          "surah": 107,
          "ayah": 4,
          "localAudioUrl": "audio/tajwid/hc-5.mp3",
          "sumber": "QS. Al-Ma‘un [107]: 4",
          "lafal": "فَوَيْلٌ لِّلْمُصَلِّيْنَ (ـٌ لّ)",
          "hukum": "Idgham Bilaghunnah",
          "targetBeats": 1,
          "minOk": 1,
          "maxOk": 1,
          "petunjuk": "Tanwin bertemu huruf Lam (ل) melebur langsung ke Lam bertasydid TANPA dengung panjang (1 ketukan tegas)."
        },
        "urutan": 17,
        "aktif": true
      },
      {
        "id": "ak-medsos",
        "gameId": "akhlak",
        "modeKey": "dilema",
        "jenjang": "XI",
        "bab": 8,
        "materiId": "MAT-XI-08,MAT-XI-02",
        "title": "Dilema Grup WhatsApp: Tangkapan Layar Aib Teman",
        "data": {
          "title": "Dilema Grup WhatsApp: Tangkapan Layar Aib Teman",
          "materiIds": [
            "MAT-XI-08",
            "MAT-XI-02"
          ],
          "babLabel": "Kelas XI • Bab 8 (Adab Media Sosial) & Bab 2 (Menutupi Aib)",
          "intro": "Pada sore hari, grup percakapan WhatsApp kelas menjadi ramai karena seorang peserta didik mengunggah foto memalukan milik rekan sekelasnya, disertai komentar ejekan.",
          "dalil": "QS. Al-Hujurat [49]: 6 dan 12 — Perintah melakukan tabayyun saat menerima berita serta larangan mengolok-olok dan mencari-cari kesalahan orang lain.",
          "steps": [
            {
              "id": "s1",
              "scene": "Babak 1 — Sikap Pertama Saat Melihat Unggahan",
              "narasi": "Pemberitahuan grup terus berdatangan. Beberapa rekan ikut menertawakan unggahan tersebut dan menyebut nama Anda agar turut berkomentar.",
              "choices": [
                {
                  "label": "A. Turut mengirimkan stiker tawa agar tetap dianggap akrab oleh teman pergaulan di grup.",
                  "delta": {
                    "tabayyun": -10,
                    "mahabbah": -15,
                    "prinsip": -15
                  },
                  "feedback": "Ikut menertawakan memperparah perundungan digital serta mengabaikan adab menjaga kehormatan sesama.",
                  "nextStep": 1
                },
                {
                  "label": "B. Menahan diri dari komentar publik, memeriksa konteks kejadian secara tenang, lalu menegur pengunggah lewat pesan pribadi secara santun.",
                  "delta": {
                    "tabayyun": 25,
                    "mahabbah": 20,
                    "prinsip": 20
                  },
                  "feedback": "Langkah yang tepat. Menasihati melalui pesan pribadi menjaga martabat pengunggah sekaligus melindungi korban dari rasa malu di ruang terbuka.",
                  "nextStep": 1
                },
                {
                  "label": "C. Memarahi pengunggah menggunakan kata-kata keras di dalam grup kelas agar merasa jera.",
                  "delta": {
                    "tabayyun": 5,
                    "mahabbah": -5,
                    "prinsip": 15
                  },
                  "feedback": "Niat membela kebenaran sudah baik, tetapi kemarahan di ruang publik sering memicu pertikaian baru. Amar ma’ruf tetap memerlukan hikmah.",
                  "nextStep": 1
                }
              ]
            },
            {
              "id": "s2",
              "scene": "Babak 2 — Penanganan Lanjutan di Grup Percakapan",
              "narasi": "Pengunggah mengakui bahwa perbuatannya hanyalah candaan yang keliru, tetapi foto tersebut telanjur diteruskan ke grup percakapan lain.",
              "choices": [
                {
                  "label": "A. Mengajak pengelola grup segera menghapus pesan itu, memfasilitasi permohonan maaf kepada korban, serta mengingatkan etika bermedia sosial.",
                  "delta": {
                    "tabayyun": 20,
                    "mahabbah": 25,
                    "prinsip": 20
                  },
                  "feedback": "Sangat baik. Sikap ini mencerminkan Kurikulum Berbasis Cinta (KBC): tegas menolak perbuatan salah, tetapi tetap merangkul pelakunya agar memperbaiki diri.",
                  "nextStep": 2
                },
                {
                  "label": "B. Membiarkan persoalan tersebut berlalu begitu saja karena menganggapnya bukan tanggung jawab Anda.",
                  "delta": {
                    "tabayyun": 0,
                    "mahabbah": -5,
                    "prinsip": -10
                  },
                  "feedback": "Pembiaran secara terus-menerus menjadikan perundungan digital dianggap sebagai kebiasaan wajar di lingkungan sekolah.",
                  "nextStep": 2
                }
              ]
            },
            {
              "id": "s3",
              "scene": "Babak 3 — Pendampingan Moral Terhadap Korban",
              "narasi": "Rekan yang fotonya tersebar merasa sangat malu dan berencana tidak menghadiri kegiatan belajar di sekolah keesokan harinya.",
              "choices": [
                {
                  "label": "A. Menghubungi rekan tersebut dengan penuh empati, menguatkan semangatnya, dan memastikan suasana kelas esok hari tetap mendukungnya secara positif.",
                  "delta": {
                    "tabayyun": 15,
                    "mahabbah": 25,
                    "prinsip": 20
                  },
                  "feedback": "Persaudaraan (ukhuwah) yang tulus tercermin saat kita hadir menenangkan dan menguatkan rekan yang sedang tertimpa kesulitan."
                },
                {
                  "label": "B. Menunggu keadaan mereda dengan sendirinya tanpa memberikan perhatian kepada korban.",
                  "delta": {
                    "tabayyun": 5,
                    "mahabbah": -5,
                    "prinsip": 0
                  },
                  "feedback": "Korban perundungan sangat membutuhkan dukungan moral secepatnya agar tidak mengalami tekanan mental berkepanjangan."
                }
              ]
            }
          ]
        },
        "urutan": 18,
        "aktif": true
      },
      {
        "id": "ak-etos",
        "gameId": "akhlak",
        "modeKey": "dilema",
        "jenjang": "X",
        "bab": 1,
        "materiId": "MAT-X-01,MAT-X-02,MAT-X-03",
        "title": "Tantangan Panitia Bakti Sosial & Godaan Riya’",
        "data": {
          "title": "Tantangan Panitia Bakti Sosial & Godaan Riya’",
          "materiIds": [
            "MAT-X-01",
            "MAT-X-02",
            "MAT-X-03"
          ],
          "babLabel": "Kelas X • Bab 1 (Etos Kerja), Bab 2 (Syu‘abul Iman) & Bab 3 (Menghindari Riya’)",
          "intro": "Anda dipercaya menjadi koordinator penggalangan donasi Jumat Berkah di kelas. Dua anggota tim mulai kendur karena kelelahan, sementara seorang rekan menyarankan agar Anda mengunggah nominal donasi pribadi ke media sosial.",
          "dalil": "QS. Al-Maidah [5]: 48 & HR. Muslim — Fastabiqul khairat dilandasi keikhlasan semata karena Allah Swt., menjauhi riya’ serta sum‘ah.",
          "steps": [
            {
              "id": "s1",
              "scene": "Babak 1 — Mengelola Semangat Kerja Tim",
              "narasi": "Menjelang batas waktu pengumpulan paket bantuan sosial, penyelesaian tugas tim baru mencapai 40 persen.",
              "choices": [
                {
                  "label": "A. Mengeluh dan menyindir anggota tim di grup percakapan karena merasa bekerja paling keras.",
                  "delta": {
                    "tabayyun": 0,
                    "mahabbah": -15,
                    "prinsip": -5
                  },
                  "feedback": "Sindiran justru melemahkan kerja sama tim dan menumbuhkan sifat ujub maupun takabur.",
                  "nextStep": 1
                },
                {
                  "label": "B. Membagi tugas yang terukur secara adil, memberi keteladanan kerja dengan tulus, dan menyemangati rekan satu tim.",
                  "delta": {
                    "tabayyun": 15,
                    "mahabbah": 25,
                    "prinsip": 25
                  },
                  "feedback": "Etos kerja Islami yang terpuji. Pemimpin yang amanah menggerakkan tim melalui keteladanan nyata (uswah hasanah).",
                  "nextStep": 1
                }
              ]
            },
            {
              "id": "s2",
              "scene": "Babak 2 — Menghadapi Godaan Riya’ dan Sum‘ah",
              "narasi": "Seorang teman menyarankan agar Anda mengunggah bukti transfer sedekah pribadi di status media sosial supaya dinilai dermawan.",
              "choices": [
                {
                  "label": "A. Menolak memamerkan nominal pribadi; hanya mempublikasikan laporan keuangan kas panitia secara transparan sebagai bentuk amanah.",
                  "delta": {
                    "tabayyun": 25,
                    "mahabbah": 20,
                    "prinsip": 25
                  },
                  "feedback": "Keputusan yang bijaksana. Akuntabilitas laporan panitia tetap terjaga, sedangkan keikhlasan amal pribadi tetap terpelihara.",
                  "nextStep": 2
                },
                {
                  "label": "B. Mengunggah nominal sumbangan pribadi disertai keterangan pujian diri agar memperoleh banyak simpati.",
                  "delta": {
                    "tabayyun": -10,
                    "mahabbah": -10,
                    "prinsip": -20
                  },
                  "feedback": "Sikap riya’ dapat menghapus nilai pahala amal dan menumbuhkan ketergantungan pada pujian manusia.",
                  "nextStep": 2
                }
              ]
            },
            {
              "id": "s3",
              "scene": "Babak 3 — Mengendalikan Hasad Saat Kelas Lain Lebih Unggul",
              "narasi": "Panitia dari kelas lain berhasil menghimpun donasi lebih besar dan mendapatkan apresiasi dari pimpinan sekolah.",
              "choices": [
                {
                  "label": "A. Menyampaikan ucapan selamat secara tulus dan mempelajari strategi baik mereka untuk perbaikan kegiatan berikutnya.",
                  "delta": {
                    "tabayyun": 20,
                    "mahabbah": 25,
                    "prinsip": 20
                  },
                  "feedback": "Makna fastabiqul khairat ialah turut berbahagia menyaksikan kebaikan berkembang serta termotivasi meningkatkan kualitas diri."
                },
                {
                  "label": "B. Menyebarkan desas-desus bahwa capaian kelas lain pasti tidak murni.",
                  "delta": {
                    "tabayyun": -15,
                    "mahabbah": -20,
                    "prinsip": -15
                  },
                  "feedback": "Sifat hasad merusak ukhuwah pelajar dan menghilangkan ketenteraman hati."
                }
              ]
            }
          ]
        },
        "urutan": 19,
        "aktif": true
      },
      {
        "id": "ak-pergaulan",
        "gameId": "akhlak",
        "modeKey": "dilema",
        "jenjang": "X",
        "bab": 6,
        "materiId": "MAT-X-06,MAT-XI-03",
        "title": "Tekanan Pergaulan di Luar Jam Sekolah",
        "data": {
          "title": "Tekanan Pergaulan di Luar Jam Sekolah",
          "materiIds": [
            "MAT-X-06",
            "MAT-XI-03"
          ],
          "babLabel": "Kelas X Bab 6 (Menjauhi Pergaulan Bebas) & Kelas XI Bab 3 (Anti Kekerasan/Narkoba)",
          "intro": "Sepulang sekolah, seorang sahabat dekat mengajak Anda berkumpul di lokasi sepi bersama kelompok yang membawa minuman terlarang serta berencana melakukan perkelahian pelajar.",
          "dalil": "QS. Al-Isra’ [17]: 32 & QS. Al-Maidah [5]: 90 — Perintah menjauhi segala jalan yang mendekati kemaksiatan, khamr, dan kekerasan.",
          "steps": [
            {
              "id": "s1",
              "scene": "Babak 1 — Menjaga Prinsip di Hadapan Teman Sebaya",
              "narasi": "Sahabat Anda berkata, \"Jika tidak ikut berkumpul, berarti kesetiaan persahabatan kita perlu dipertanyakan.\"",
              "choices": [
                {
                  "label": "A. Menolak dengan tenang tetapi tegas bahwa Anda tetap bersahabat, namun tidak dapat mengikuti perbuatan yang melanggar ajaran agama dan hukum.",
                  "delta": {
                    "tabayyun": 20,
                    "mahabbah": 20,
                    "prinsip": 30
                  },
                  "feedback": "Keteguhan prinsip yang patut dicontoh. Menolak ajakan negatif secara santun mencerminkan kemandirian karakter pelajar Muslim.",
                  "nextStep": 1
                },
                {
                  "label": "B. Mengikuti ajakan tersebut sejenak demi menjaga perasaan sahabat meskipun tidak berniat ikut melanggar.",
                  "delta": {
                    "tabayyun": -5,
                    "mahabbah": 0,
                    "prinsip": -25
                  },
                  "feedback": "Memasuki lingkungan berisiko tinggi sangat rentan menyeret seseorang pada pelanggaran norma, hukum, dan pergaulan bebas.",
                  "nextStep": 1
                }
              ]
            },
            {
              "id": "s2",
              "scene": "Babak 2 — Mencegah Terjadinya Kekerasan",
              "narasi": "Anda mengetahui rencana bentrokan antarpelajar benar-benar akan berlangsung pada sore hari.",
              "choices": [
                {
                  "label": "A. Segera melaporkan informasi tersebut secara rahasia kepada Guru BK atau Pembina Kesiswaan guna mencegah jatuhnya korban.",
                  "delta": {
                    "tabayyun": 25,
                    "mahabbah": 25,
                    "prinsip": 25
                  },
                  "feedback": "Langkah pencegahan yang menyelamatkan keselamatan jiwa sahabat maupun pihak lain dari bahaya serius.",
                  "nextStep": 2
                },
                {
                  "label": "B. Memilih diam karena khawatir disebut sebagai pengadu oleh rekan sejawat.",
                  "delta": {
                    "tabayyun": 0,
                    "mahabbah": -15,
                    "prinsip": -15
                  },
                  "feedback": "Membiarkan bahaya fisik menimpa sahabat bukanlah bentuk kesetiaan, melainkan kelalaian menjaga keselamatan sesama."
                }
              ]
            },
            {
              "id": "s3",
              "scene": "Babak 3 — Mengajak pada Kegiatan Positif",
              "narasi": "Keesokan harinya ketegangan berhasil diredam oleh pihak sekolah, dan sahabat Anda tampak cemas.",
              "choices": [
                {
                  "label": "A. Mengajaknya bergabung dalam kegiatan positif seperti olahraga sekolah, organisasi kerohanian, atau kelompok belajar.",
                  "delta": {
                    "tabayyun": 15,
                    "mahabbah": 25,
                    "prinsip": 15
                  },
                  "feedback": "Dakwah melalui keteladanan nyata memberi alternatif lingkungan sehat bagi rekan sebaya."
                },
                {
                  "label": "B. Memutus seluruh komunikasi dan menjauhinya secara permanen.",
                  "delta": {
                    "tabayyun": 0,
                    "mahabbah": -15,
                    "prinsip": 5
                  },
                  "feedback": "Ajaran Islam membimbing kita menjauhi perbuatan buruknya, seraya tetap membuka jalan kebaikan bagi pelakunya."
                }
              ]
            }
          ]
        },
        "urutan": 20,
        "aktif": true
      },
      {
        "id": "ak-moderasi",
        "gameId": "akhlak",
        "modeKey": "dilema",
        "jenjang": "XII",
        "bab": 6,
        "materiId": "MAT-XII-06,MAT-XI-06",
        "title": "Toleransi Kerja Kelompok dan Jadwal Ibadah",
        "data": {
          "title": "Toleransi Kerja Kelompok dan Jadwal Ibadah",
          "materiIds": [
            "MAT-XII-06",
            "MAT-XI-06"
          ],
          "babLabel": "Kelas XII Bab 6 (Moderasi Beragama) & Kelas XI Bab 6 (Toleransi)",
          "intro": "Kelompok proyek Anda beranggotakan peserta didik Muslim dan non-Muslim. Penentuan jadwal diskusi kelompok bersinggungan dengan waktu shalat Ashar serta agenda peribadatan rekan yang berbeda keyakinan.",
          "dalil": "QS. Al-Kafirun [109]: 6 & QS. Al-Mumtahanah [60]: 8 — Berlaku adil, santun, dan menghormati keyakinan sesama tanpa mencampuradukkan akidah.",
          "steps": [
            {
              "id": "s1",
              "scene": "Babak 1 — Menyusun Jadwal Diskusi yang Adil",
              "narasi": "Rekan non-Muslim memohon agar pertemuan akhir pekan dimulai setelah jadwal ibadah paginya selesai.",
              "choices": [
                {
                  "label": "A. Menyepakati jadwal musyawarah yang memberi kesempatan ibadah bagi setiap anggota (termasuk jeda waktu shalat).",
                  "delta": {
                    "tabayyun": 20,
                    "mahabbah": 25,
                    "prinsip": 25
                  },
                  "feedback": "Keadilan sosial dan penghormatan terhadap hak beribadah merupakan wujud nyata Islam Rahmatan lil ‘Alamin.",
                  "nextStep": 1
                },
                {
                  "label": "B. Menetapkan jadwal sepihak sesuai kepentingan mayoritas kelompok tanpa memberi ruang penyesuaian.",
                  "delta": {
                    "tabayyun": 0,
                    "mahabbah": -20,
                    "prinsip": -10
                  },
                  "feedback": "Mengabaikan hak ibadah rekan lain tidak selaras dengan prinsip keadilan dan toleransi dalam Islam.",
                  "nextStep": 1
                }
              ]
            },
            {
              "id": "s2",
              "scene": "Babak 2 — Batas Akidah dan Toleransi Muamalah",
              "narasi": "Dalam rangkaian kegiatan sekolah lintas budaya, muncul gagasan pembacaan doa bersama dengan mencampurkan tata cara ritual agama yang berbeda.",
              "choices": [
                {
                  "label": "A. Menyampaikan secara santun prinsip \"Lakum dīnukum wa liya dīn\": tetap menghormati kebersamaan sosial, namun berdoa sesuai ajaran agama masing-masing.",
                  "delta": {
                    "tabayyun": 25,
                    "mahabbah": 20,
                    "prinsip": 30
                  },
                  "feedback": "Sangat tepat. Moderasi beragama memelihara kemurnian akidah sekaligus menjaga kerukunan hidup bermasyarakat.",
                  "nextStep": 2
                },
                {
                  "label": "B. Membatalkan kerja kelompok secara sepihak dengan nada menuduh.",
                  "delta": {
                    "tabayyun": -10,
                    "mahabbah": -20,
                    "prinsip": 5
                  },
                  "feedback": "Pendekatan yang kaku dan keras dapat merusak harmoni padahal dialog yang santun sangat memungkinkan."
                }
              ]
            },
            {
              "id": "s3",
              "scene": "Babak 3 — Kolaborasi Karya Terbaik",
              "narasi": "Proyek berhasil diselesaikan tepat waktu dengan hasil yang memuaskan seluruh anggota tim.",
              "choices": [
                {
                  "label": "A. Memberikan apresiasi yang objektif atas kontribusi setiap anggota kelompok.",
                  "delta": {
                    "tabayyun": 20,
                    "mahabbah": 25,
                    "prinsip": 15
                  },
                  "feedback": "Sikap amanah, adil, dan menghargai sesama warga bangsa adalah karakter utama pelajar Pancasila dan KBC."
                },
                {
                  "label": "B. Mengakui seluruh hasil kerja kelompok sebagai prestasi pribadi semata.",
                  "delta": {
                    "tabayyun": -15,
                    "mahabbah": -15,
                    "prinsip": -15
                  },
                  "feedback": "Menghilangkan kontribusi orang lain bertentangan dengan nilai kejujuran."
                }
              ]
            }
          ]
        },
        "urutan": 21,
        "aktif": true
      },
      {
        "id": "ord-wudhu",
        "gameId": "fikih",
        "modeKey": "susun",
        "jenjang": "Umum",
        "bab": 0,
        "materiId": "",
        "title": "6 Fardhu (Rukun) Wudhu Secara Tertib",
        "data": {
          "title": "6 Fardhu (Rukun) Wudhu Secara Tertib",
          "animType": "wudhu",
          "audioUrl": "audio/niat-wudhu.mp3",
          "audioLabel": "Putar Niat Wudhu (Tempo Tenang 0.78× + Kaidah Tajwid)",
          "info": "Ketuk langkah secara berurutan dari nomor 1 hingga 6 dan perhatikan animasi peragaan orang berwudhu. Panduan Tajwid Niat: Mad Wajib Muttashil 4–5 harakat pada الْوُضُوْءَ • Idgham Bilaghunnah pada فَرْضًا لِلّٰهِ (dibaca fardhal-lillāhi, tanpa bunyi \"n\") • Lam Jalalah Tarqiq tipis pada لِلّٰهِ.",
          "steps": [
            "Niat berwudhu di dalam hati bersamaan membasuh muka",
            "Membasuh seluruh wajah (dari batas rambut dahi ke dagu dan antar telinga)",
            "Membasuh kedua tangan hingga melewati siku",
            "Mengusap sebagian kepala dengan air suci",
            "Membasuh kedua kaki hingga di atas mata kaki",
            "Tertib (melaksanakan seluruh rukun secara berurutan tanpa tertukar)"
          ]
        },
        "urutan": 22,
        "aktif": true
      },
      {
        "id": "ord-shalat",
        "gameId": "fikih",
        "modeKey": "susun",
        "jenjang": "Umum",
        "bab": 0,
        "materiId": "",
        "title": "Urutan 8 Tahap Inti Pelaksanaan Shalat Fardhu",
        "data": {
          "title": "Urutan 8 Tahap Inti Pelaksanaan Shalat Fardhu",
          "animType": "shalat",
          "audioUrl": "audio/niat-shalat-dzuhur.mp3",
          "audioLabel": "Putar Niat Shalat Wajib (Audio Arab Faseh)",
          "info": "Susun gerakan rukun shalat dari berdiri hingga salam sambil melihat animasi gerakannya.",
          "steps": [
            "Berdiri tegak menghadap kiblat dan berniat shalat di dalam hati",
            "Takbiratul Ihram dengan mengangkat kedua tangan mengucap \"Allāhu Akbar\"",
            "Bersedekap dan membaca Surah Al-Fatihah dengan tartil",
            "Rukuk membungkuk 90° dengan thuma’ninah (kedua tangan menggenggam lutut)",
            "I‘tidal bangun berdiri tegak kembali setelah rukuk dengan tenang",
            "Sujud dua kali dengan menempelkan dahi, hidung, tangan, lutut, dan ujung jari kaki",
            "Duduk Tasyahud Akhir serta membaca shalawat kepada Nabi Muhammad Saw.",
            "Mengucapkan Salam dengan menoleh ke kanan dan ke kiri"
          ]
        },
        "urutan": 23,
        "aktif": true
      },
      {
        "id": "ord-jenazah",
        "gameId": "fikih",
        "modeKey": "susun",
        "jenjang": "Umum",
        "bab": 0,
        "materiId": "",
        "title": "4 Tahap Kewajiban Pengurusan Jenazah Muslim",
        "data": {
          "title": "4 Tahap Kewajiban Pengurusan Jenazah Muslim",
          "animType": "jenazah",
          "audioUrl": "audio/niat-shalat-jenazah.mp3",
          "audioLabel": "Putar Niat Shalat Jenazah (Audio Arab Faseh)",
          "info": "Susun urutan fardhu kifayah pengurusan jenazah muslim serta amati animasi posisi imam.",
          "steps": [
            "Memandikan jenazah dengan air suci serta menutup auratnya",
            "Mengkafani jenazah (3 helai untuk laki-laki atau 5 helai untuk perempuan)",
            "Menyalatkan jenazah (4 kali takbir tanpa rukuk dan tanpa sujud)",
            "Menguburkan jenazah di liang lahat dengan posisi menghadap kiblat"
          ]
        },
        "urutan": 24,
        "aktif": true
      },
      {
        "id": "ord-khutbah",
        "gameId": "fikih",
        "modeKey": "susun",
        "jenjang": "XI",
        "bab": 4,
        "materiId": "MAT-XI-04",
        "title": "5 Rukun Dua Khutbah Jumat",
        "data": {
          "title": "5 Rukun Dua Khutbah Jumat",
          "animType": "khutbah",
          "audioUrl": "audio/niat-shalat-jumat.mp3",
          "audioLabel": "Putar Niat Shalat Jumat (Audio Arab Faseh)",
          "info": "Susunlah 5 rukun khutbah Jumat yang wajib dipenuhi khatib agar shalat Jumat sah.",
          "steps": [
            "Membaca hamdalah (pujian kepada Allah Swt.) pada kedua khutbah",
            "Membaca shalawat kepada Nabi Muhammad Saw. pada kedua khutbah",
            "Berwasiat ketakwaan kepada jamaah pada kedua khutbah",
            "Membaca satu ayat suci Al-Qur’an pada salah satu khutbah",
            "Membaca doa bagi kaum mukminin pada khutbah kedua"
          ]
        },
        "urutan": 25,
        "aktif": true
      },
      {
        "id": "ord-nikah",
        "gameId": "fikih",
        "modeKey": "susun",
        "jenjang": "XI",
        "bab": 9,
        "materiId": "MAT-XI-09",
        "title": "5 Rukun Sah Pernikahan Menurut Islam",
        "data": {
          "title": "5 Rukun Sah Pernikahan Menurut Islam",
          "animType": "nikah",
          "audioUrl": "",
          "audioLabel": "",
          "info": "Susunlah 5 rukun wajib dalam pelaksanaan akad nikah sesuai tuntunan syariat Islam.",
          "steps": [
            "Calon suami (muslim, memenuhi syarat syar‘i, dan bukan mahram)",
            "Calon istri (memenuhi syarat syar‘i dan tidak dalam masa iddah)",
            "Wali nikah (wali nasab yang sah dari pihak mempelai perempuan)",
            "Dua orang saksi yang adil (muslim, baligh, dan berakal sehat)",
            "Ijab dan Qabul (ucapan serah terima akad nikah dalam satu majelis)"
          ]
        },
        "urutan": 26,
        "aktif": true
      },
      {
        "id": "vf-1",
        "gameId": "fikih",
        "modeKey": "vonis",
        "jenjang": "Umum",
        "bab": 0,
        "materiId": "",
        "title": "Ahmad kehabisan air bersih lalu berwudhu menggunakan air teh hangat manis sebelum melaksanakan shalat Dzuhur.",
        "data": {
          "animType": "wudhu",
          "kasus": "Ahmad kehabisan air bersih lalu berwudhu menggunakan air teh hangat manis sebelum melaksanakan shalat Dzuhur.",
          "opsi": [
            "Sah Wudhunya",
            "Tidak Sah (Wajib Mengulang)",
            "Makruh tetapi Sah",
            "Sunnah Dilakukan"
          ],
          "correctIdx": 1,
          "alasan": "Tidak Sah. Syarat sah wudhu adalah menggunakan air mutlak (suci dan menyucikan). Air teh telah berubah sifat sehingga tidak lagi menyucikan."
        },
        "urutan": 27,
        "aktif": true
      },
      {
        "id": "vf-2",
        "gameId": "fikih",
        "modeKey": "vonis",
        "jenjang": "Umum",
        "bab": 0,
        "materiId": "",
        "title": "Saat menyalatkan jenazah perempuan, imam berdiri lurus di bagian kepala jenazah sama seperti jenazah laki-laki.",
        "data": {
          "animType": "jenazah",
          "kasus": "Saat menyalatkan jenazah perempuan, imam berdiri lurus di bagian kepala jenazah sama seperti jenazah laki-laki.",
          "opsi": [
            "Tetap Sah namun Kurang Sesuai Sunnah Posisi",
            "Otomatis Batal Shalatnya",
            "Haram Dilakukan",
            "Wajib Sujud Sahwi"
          ],
          "correctIdx": 0,
          "alasan": "Shalat tetap sah, namun menurut tuntunan sunnah Kemenag RI, posisi imam jenazah perempuan berada sejajar pinggang/perut, sedangkan jenazah laki-laki sejajar kepala."
        },
        "urutan": 28,
        "aktif": true
      },
      {
        "id": "vf-3",
        "gameId": "fikih",
        "modeKey": "vonis",
        "jenjang": "XI",
        "bab": 4,
        "materiId": "MAT-XI-04",
        "title": "Pada Khutbah Jumat, khatib menyampaikan ceramah selama 15 menit, tetapi lupa membaca satu ayat Al-Qur’an dan doa kaum mukminin di khutbah kedua.",
        "data": {
          "animType": "khutbah",
          "kasus": "Pada Khutbah Jumat, khatib menyampaikan ceramah selama 15 menit, tetapi lupa membaca satu ayat Al-Qur’an dan doa kaum mukminin di khutbah kedua.",
          "opsi": [
            "Sah Khutbahnya",
            "Tidak Sah Khutbahnya",
            "Makruh Saja",
            "Cukup Diganti Istighfar"
          ],
          "correctIdx": 1,
          "alasan": "Tidak Sah karena membaca ayat Al-Qur’an serta doa untuk kaum mukminin pada khutbah kedua merupakan Rukun Khutbah."
        },
        "urutan": 29,
        "aktif": true
      },
      {
        "id": "vf-4",
        "gameId": "fikih",
        "modeKey": "vonis",
        "jenjang": "Umum",
        "bab": 0,
        "materiId": "",
        "title": "Ketika sakit berat dan dilarang dokter menyentuh air, Budi bertayamum memakai debu suci pada wajah serta kedua tangan.",
        "data": {
          "animType": "tayamum",
          "kasus": "Ketika sakit berat dan dilarang dokter menyentuh air, Budi bertayamum memakai debu suci pada wajah serta kedua tangan.",
          "opsi": [
            "Batal karena wajib menunggu air",
            "Sah sebagai Rukhsah Syariat",
            "Makruh berat",
            "Hanya berlaku saat safar"
          ],
          "correctIdx": 1,
          "alasan": "Sah sebagai rukhsah (keringanan syariat) bagi orang sakit yang berisiko membahayakan kesehatannya bila terkena air."
        },
        "urutan": 30,
        "aktif": true
      },
      {
        "id": "vf-5",
        "gameId": "fikih",
        "modeKey": "vonis",
        "jenjang": "XI",
        "bab": 9,
        "materiId": "MAT-XI-09",
        "title": "Acara akad nikah tetap dilaksanakan dengan ayah kandung sebagai wali, namun hanya dihadiri seorang saksi karena saksi kedua tidak hadir.",
        "data": {
          "animType": "nikah",
          "kasus": "Acara akad nikah tetap dilaksanakan dengan ayah kandung sebagai wali, namun hanya dihadiri seorang saksi karena saksi kedua tidak hadir.",
          "opsi": [
            "Sah bila didokumentasikan video",
            "Tidak Sah karena kurang rukun dua saksi",
            "Sah bersyarat",
            "Boleh disusulkan esok hari"
          ],
          "correctIdx": 1,
          "alasan": "Tidak Sah. Rukun nikah mensyaratkan kehadiran minimal dua orang saksi yang adil pada saat pengucapan ijab qabul."
        },
        "urutan": 31,
        "aktif": true
      },
      {
        "id": "vf-6",
        "gameId": "fikih",
        "modeKey": "vonis",
        "jenjang": "Umum",
        "bab": 0,
        "materiId": "",
        "title": "Dalam shalat Dzuhur, seseorang melakukan gerakan rukuk terlalu cepat tanpa berhenti sejenak (tanpa thuma’ninah).",
        "data": {
          "animType": "shalat",
          "kasus": "Dalam shalat Dzuhur, seseorang melakukan gerakan rukuk terlalu cepat tanpa berhenti sejenak (tanpa thuma’ninah).",
          "opsi": [
            "Tetap Sah",
            "Tidak Sah (Kurang Rukun Thuma’ninah)",
            "Sunnah Diulangi",
            "Cukup Beristighfar"
          ],
          "correctIdx": 1,
          "alasan": "Tidak Sah karena thuma’ninah (tenang sejenak seukuran membaca subhanallah) termasuk rukun pada rukuk, i‘tidal, sujud, dan duduk di antara dua sujud."
        },
        "urutan": 32,
        "aktif": true
      },
      {
        "id": "far-1",
        "gameId": "faraid",
        "modeKey": "waris",
        "jenjang": "XII",
        "bab": 4,
        "materiId": "MAT-XII-04",
        "title": "Kasus 1 (Dasar): Istri, 1 Anak Laki-laki & 1 Anak Perempuan",
        "data": {
          "title": "Kasus 1 (Dasar): Istri, 1 Anak Laki-laki & 1 Anak Perempuan",
          "cerita": "Bapak Fulan wafat meninggalkan harta Rp 200.000.000, biaya pemakaman Rp 10.000.000, dan utang Rp 30.000.000. Ahli waris terdiri atas Istri, 1 Anak Laki-laki, dan 1 Anak Perempuan.",
          "totalHarta": 200000000,
          "biayaTajhiz": 10000000,
          "hutang": 30000000,
          "wasiat": 0,
          "dalil": "QS. An-Nisa’ [4]: 12 (Istri memperoleh 1/8 karena ada keturunan) & QS. An-Nisa’ [4]: 11 (Anak laki-laki dan perempuan menerima sisa Ashabah dengan perbandingan 2 : 1).",
          "heirs": [
            {
              "id": "istri",
              "label": "Istri",
              "correctShare": "1/8",
              "numFraction": 0.125,
              "role": "furudh",
              "explain": "Mendapat bagian pasti 1/8 karena pewaris memiliki anak."
            },
            {
              "id": "anak_lk",
              "label": "1 Anak Laki-laki",
              "correctShare": "Ashabah 2:1",
              "isAshabah": true,
              "weight": 2,
              "role": "ashabah",
              "explain": "Menerima sisa harta bersama anak perempuan dengan rasio 2 bagian."
            },
            {
              "id": "anak_pr",
              "label": "1 Anak Perempuan",
              "correctShare": "Ashabah 2:1",
              "isAshabah": true,
              "weight": 1,
              "role": "ashabah",
              "explain": "Menjadi Ashabah bil Ghair bersama saudara laki-laki (1 bagian)."
            }
          ]
        },
        "urutan": 33,
        "aktif": true
      },
      {
        "id": "far-2",
        "gameId": "faraid",
        "modeKey": "waris",
        "jenjang": "XII",
        "bab": 4,
        "materiId": "MAT-XII-04",
        "title": "Kasus 2: Suami & 1 Anak Perempuan Tunggal",
        "data": {
          "title": "Kasus 2: Suami & 1 Anak Perempuan Tunggal",
          "cerita": "Ibu Fulanah wafat meninggalkan harta bersih Rp 120.000.000 tanpa utang dan wasiat. Ahli waris yang ada ialah Suami dan 1 Anak Perempuan tunggal.",
          "totalHarta": 120000000,
          "biayaTajhiz": 0,
          "hutang": 0,
          "wasiat": 0,
          "dalil": "QS. An-Nisa’ [4]: 12 (Suami 1/4 karena ada anak) & QS. An-Nisa’ [4]: 11 (1 Anak Perempuan tunggal mendapat 1/2).",
          "heirs": [
            {
              "id": "suami",
              "label": "Suami",
              "correctShare": "1/4",
              "numFraction": 0.25,
              "role": "furudh",
              "explain": "Suami memperoleh 1/4 karena pewaris memiliki keturunan."
            },
            {
              "id": "anak_pr",
              "label": "1 Anak Perempuan",
              "correctShare": "1/2",
              "numFraction": 0.5,
              "role": "furudh",
              "explain": "Anak perempuan tunggal (tanpa saudara laki-laki) memperoleh bagian pasti 1/2."
            }
          ]
        },
        "urutan": 34,
        "aktif": true
      },
      {
        "id": "far-3",
        "gameId": "faraid",
        "modeKey": "waris",
        "jenjang": "XII",
        "bab": 4,
        "materiId": "MAT-XII-04",
        "title": "Kasus 3 (Uji Hijab): Istri, Ibu, 1 Anak Laki-laki & Saudara Laki-laki Kandung",
        "data": {
          "title": "Kasus 3 (Uji Hijab): Istri, Ibu, 1 Anak Laki-laki & Saudara Laki-laki Kandung",
          "cerita": "Pewaris wafat meninggalkan harta bersih Rp 240.000.000. Ahli waris terdiri atas Istri, Ibu, 1 Anak Laki-laki, dan 1 Saudara Laki-laki Kandung.",
          "totalHarta": 240000000,
          "biayaTajhiz": 0,
          "hutang": 0,
          "wasiat": 0,
          "dalil": "Keberadaan Anak Laki-laki menghijab (menghalangi) Saudara Laki-laki Kandung secara penuh (Hijab Hirman), sedangkan Ibu mendapat 1/6 dan Istri 1/8.",
          "heirs": [
            {
              "id": "istri",
              "label": "Istri",
              "correctShare": "1/8",
              "numFraction": 0.125,
              "role": "furudh",
              "explain": "Istri mendapat 1/8 karena pewaris memiliki anak."
            },
            {
              "id": "ibu",
              "label": "Ibu Kandung",
              "correctShare": "1/6",
              "numFraction": 0.16666666666666666,
              "role": "furudh",
              "explain": "Ibu mendapat 1/6 karena pewaris meninggalkan anak."
            },
            {
              "id": "anak_lk",
              "label": "1 Anak Laki-laki",
              "correctShare": "Ashabah",
              "isAshabah": true,
              "weight": 1,
              "role": "ashabah",
              "explain": "Mengambil seluruh sisa harta sesudah bagian pasti 1/8 dan 1/6."
            },
            {
              "id": "sdr_lk",
              "label": "Saudara Laki-laki Kandung",
              "correctShare": "Mahjub (Terhalang)",
              "numFraction": 0,
              "role": "mahjub",
              "explain": "Terhalang penuh (Mahjub) karena adanya Anak Laki-laki kandung."
            }
          ]
        },
        "urutan": 35,
        "aktif": true
      },
      {
        "id": "far-4",
        "gameId": "faraid",
        "modeKey": "waris",
        "jenjang": "XII",
        "bab": 4,
        "materiId": "MAT-XII-04",
        "title": "Kasus 4: Suami & 2 Anak Perempuan (Tanpa Anak Laki-laki)",
        "data": {
          "title": "Kasus 4: Suami & 2 Anak Perempuan (Tanpa Anak Laki-laki)",
          "cerita": "Ibu Rina wafat meninggalkan harta Rp 150.000.000, biaya pemakaman Rp 6.000.000, serta utang Rp 24.000.000 (harta bersih Rp 120.000.000). Ahli waris: Suami dan 2 Anak Perempuan.",
          "totalHarta": 150000000,
          "biayaTajhiz": 6000000,
          "hutang": 24000000,
          "wasiat": 0,
          "dalil": "QS. An-Nisa’ [4]: 11–12 — Suami mendapat 1/4, dan dua orang anak perempuan atau lebih mendapat bagian bersama 2/3.",
          "heirs": [
            {
              "id": "suami",
              "label": "Suami",
              "correctShare": "1/4",
              "numFraction": 0.25,
              "role": "furudh",
              "explain": "Suami memperoleh 1/4 karena terdapat keturunan."
            },
            {
              "id": "2_anak_pr",
              "label": "2 Anak Perempuan (Bersama)",
              "correctShare": "2/3",
              "numFraction": 0.6666666666666666,
              "role": "furudh",
              "explain": "Dua anak perempuan tanpa saudara laki-laki memperoleh total 2/3."
            }
          ]
        },
        "urutan": 36,
        "aktif": true
      },
      {
        "id": "akd-1",
        "gameId": "faraid",
        "modeKey": "akad",
        "jenjang": "X",
        "bab": 4,
        "materiId": "MAT-X-04",
        "title": "[Wadi’ah] Nasabah menitipkan dana pada Bank Syariah melalui rekening tabungan murni tanpa mempersyaratkan imbalan di muka.",
        "data": {
          "transaksi": "Nasabah menitipkan dana pada Bank Syariah melalui rekening tabungan murni tanpa mempersyaratkan imbalan di muka.",
          "correct": "Wadi’ah",
          "explain": "Wadi‘ah adalah akad penitipan dana/barang di mana bank menjaga amanah serta diperkenankan memberi bonus sukarela."
        },
        "urutan": 37,
        "aktif": true
      },
      {
        "id": "akd-2",
        "gameId": "faraid",
        "modeKey": "akad",
        "jenjang": "X",
        "bab": 4,
        "materiId": "MAT-X-04",
        "title": "[Murabahah] Anggota Koperasi Syariah membeli kendaraan melalui pembiayaan: harga perolehan Rp20.000.000 dijual Rp23.000.000 secara angsuran dengan margin transparan.",
        "data": {
          "transaksi": "Anggota Koperasi Syariah membeli kendaraan melalui pembiayaan: harga perolehan Rp20.000.000 dijual Rp23.000.000 secara angsuran dengan margin transparan.",
          "correct": "Murabahah",
          "explain": "Murabahah ialah akad jual beli dengan menyampaikan harga pokok ditambah margin keuntungan yang disepakati bersama sejak awal."
        },
        "urutan": 38,
        "aktif": true
      },
      {
        "id": "akd-3",
        "gameId": "faraid",
        "modeKey": "akad",
        "jenjang": "X",
        "bab": 4,
        "materiId": "MAT-X-04",
        "title": "[Mudharabah] Bank Syariah menyalurkan modal usaha 100% kepada pelaku UMKM, sementara pengelola menyumbangkan keahliannya dengan nisbah bagi hasil 60:40.",
        "data": {
          "transaksi": "Bank Syariah menyalurkan modal usaha 100% kepada pelaku UMKM, sementara pengelola menyumbangkan keahliannya dengan nisbah bagi hasil 60:40.",
          "correct": "Mudharabah",
          "explain": "Mudharabah ialah kerja sama usaha di mana pemilik dana menanggung 100% modal dan pengelola menjalankan operasional usaha."
        },
        "urutan": 39,
        "aktif": true
      },
      {
        "id": "akd-4",
        "gameId": "faraid",
        "modeKey": "akad",
        "jenjang": "X",
        "bab": 4,
        "materiId": "MAT-X-04",
        "title": "[Musyarakah] Dua mitra usaha bersama Bank Syariah masing-masing menyertakan modal patungan untuk membangun perumahan syariah dengan bagi hasil sesuai porsi modal.",
        "data": {
          "transaksi": "Dua mitra usaha bersama Bank Syariah masing-masing menyertakan modal patungan untuk membangun perumahan syariah dengan bagi hasil sesuai porsi modal.",
          "correct": "Musyarakah",
          "explain": "Musyarakah merupakan perkongsian dua pihak atau lebih yang bersama-sama menyertakan modal dan mengelola usaha."
        },
        "urutan": 40,
        "aktif": true
      },
      {
        "id": "akd-5",
        "gameId": "faraid",
        "modeKey": "akad",
        "jenjang": "X",
        "bab": 4,
        "materiId": "MAT-X-04",
        "title": "[Riba / Terlarang] Pinjaman dana tunai Rp5.000.000 yang mewajibkan pengembalian Rp6.000.000 disertai denda bunga harian apabila terlambat melunasi.",
        "data": {
          "transaksi": "Pinjaman dana tunai Rp5.000.000 yang mewajibkan pengembalian Rp6.000.000 disertai denda bunga harian apabila terlambat melunasi.",
          "correct": "Riba / Terlarang",
          "explain": "Riba Nasi’ah — tambahan nilai yang dipersyaratkan pada pinjaman uang tunai tanpa transaksi riil dilarang tegas dalam syariat Islam."
        },
        "urutan": 41,
        "aktif": true
      },
      {
        "id": "akd-6",
        "gameId": "faraid",
        "modeKey": "akad",
        "jenjang": "X",
        "bab": 4,
        "materiId": "MAT-X-04",
        "title": "[Takaful / Tabarru’] Asuransi Syariah mengumpulkan iuran peserta sebagai dana tolong-menolong (tabarru’) guna membantu peserta lain yang tertimpa musibah.",
        "data": {
          "transaksi": "Asuransi Syariah mengumpulkan iuran peserta sebagai dana tolong-menolong (tabarru’) guna membantu peserta lain yang tertimpa musibah.",
          "correct": "Takaful / Tabarru’",
          "explain": "Prinsip Asuransi Syariah ialah saling menanggung risiko antarpeserta lewat akad tabarru’ (hibah tolong-menolong) yang bebas riba."
        },
        "urutan": 42,
        "aktif": true
      },
      {
        "id": "ul-1",
        "gameId": "battle",
        "modeKey": "spi",
        "jenjang": "X",
        "bab": 10,
        "materiId": "MAT-X-10",
        "title": "Sunan Kalijaga (Raden Said) (Pulau Jawa (Demak & Tuban))",
        "data": {
          "wilayah": "Pulau Jawa (Demak & Tuban)",
          "era": "Abad ke-15–16 M (Kelas X Bab 10)",
          "tokoh": "Sunan Kalijaga (Raden Said)",
          "strategi": "Dakwah kultural melalui pertunjukan wayang, tembang Ilir-ilir, serta akulturasi budaya lokal tanpa pemaksaan.",
          "karya": "Media seni wayang bernilai tauhid & tembang suluk Nusantara"
        },
        "urutan": 43,
        "aktif": true
      },
      {
        "id": "ul-2",
        "gameId": "battle",
        "modeKey": "spi",
        "jenjang": "X",
        "bab": 10,
        "materiId": "MAT-X-10",
        "title": "Syekh Abdurrauf As-Singkili (Kesultanan Aceh Darussalam)",
        "data": {
          "wilayah": "Kesultanan Aceh Darussalam",
          "era": "Abad ke-17 M (Kelas X Bab 10)",
          "tokoh": "Syekh Abdurrauf As-Singkili",
          "strategi": "Mufti kesultanan yang mendamaikan perbedaan paham keagamaan secara santun dan menerjemahkan tafsir Al-Qur’an.",
          "karya": "Tafsir Tarjuman al-Mustafid (tafsir Melayu-Jawi pertama lengkap 30 juz)"
        },
        "urutan": 44,
        "aktif": true
      },
      {
        "id": "ul-3",
        "gameId": "battle",
        "modeKey": "spi",
        "jenjang": "XI",
        "bab": 5,
        "materiId": "MAT-XI-05",
        "title": "Syekh Muhammad Arsyad Al-Banjari (Kalimantan Selatan (Banjar))",
        "data": {
          "wilayah": "Kalimantan Selatan (Banjar)",
          "era": "Abad ke-18 M (Kelas XI Bab 5)",
          "tokoh": "Syekh Muhammad Arsyad Al-Banjari",
          "strategi": "Pengajaran fikih secara sistematis dan pembenahan sistem peradilan syariat Islam di Kesultanan Banjar.",
          "karya": "Kitab Sabilal Muhtadin (rujukan fikih mazhab Syafi‘i di Asia Tenggara)"
        },
        "urutan": 45,
        "aktif": true
      },
      {
        "id": "ul-4",
        "gameId": "battle",
        "modeKey": "spi",
        "jenjang": "XI",
        "bab": 5,
        "materiId": "MAT-XI-05",
        "title": "Syekh Nawawi Al-Bantani (Banten & Haramain (Makkah))",
        "data": {
          "wilayah": "Banten & Haramain (Makkah)",
          "era": "Abad ke-19 M (Kelas XI Bab 5)",
          "tokoh": "Syekh Nawawi Al-Bantani",
          "strategi": "Mahaguru Masjidil Haram asal Banten yang mendidik ulama-ulama besar Nusantara serta melahirkan ratusan karya ilmiah.",
          "karya": "Tafsir Marah Labid (Al-Munir), Nihayatuz Zain, dan lebih dari 100 kitab Arab"
        },
        "urutan": 46,
        "aktif": true
      },
      {
        "id": "ul-5",
        "gameId": "battle",
        "modeKey": "spi",
        "jenjang": "XI",
        "bab": 5,
        "materiId": "MAT-XI-05",
        "title": "KH. Hasyim Asy‘ari (Jawa Timur (Jombang))",
        "data": {
          "wilayah": "Jawa Timur (Jombang)",
          "era": "Awal Abad ke-20 M (Kelas XI Bab 5)",
          "tokoh": "KH. Hasyim Asy‘ari",
          "strategi": "Penguatan jaringan pesantren, adab menuntut ilmu, serta Resolusi Jihad membela kemerdekaan tanah air.",
          "karya": "Kitab Adabul ‘Alim wal Muta‘allim & pendiri Nahdlatul Ulama (1926)"
        },
        "urutan": 47,
        "aktif": true
      },
      {
        "id": "ul-6",
        "gameId": "battle",
        "modeKey": "spi",
        "jenjang": "XI",
        "bab": 5,
        "materiId": "MAT-XI-05",
        "title": "KH. Ahmad Dahlan (Yogyakarta (Kauman))",
        "data": {
          "wilayah": "Yogyakarta (Kauman)",
          "era": "Awal Abad ke-20 M (Kelas XI Bab 5)",
          "tokoh": "KH. Ahmad Dahlan",
          "strategi": "Pembaruan pendidikan Islam modern (sekolah, rumah sakit, teologi Al-Ma‘un aksi sosial nyata).",
          "karya": "Gerakan Islam Berkemajuan & pendiri Muhammadiyah (1912)"
        },
        "urutan": 48,
        "aktif": true
      },
      {
        "id": "aq-1",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 1,
        "materiId": "",
        "title": "Makna istilah \"Fastabiqul Khairat\" dalam QS. Al-Maidah [5]: 48 adalah...",
        "data": {
          "q": "Makna istilah \"Fastabiqul Khairat\" dalam QS. Al-Maidah [5]: 48 adalah...",
          "opsi": [
            "Berlomba-lomba dalam berbuat kebaikan",
            "Menunggu rekan lain berhasil dahulu",
            "Memamerkan amal di media sosial",
            "Menunda pekerjaan hingga tenggat waktu"
          ],
          "ans": 0,
          "info": "Fastabiqul khairat berarti berlomba dalam kebaikan dengan etos kerja bersungguh-sungguh."
        },
        "urutan": 49,
        "aktif": true
      },
      {
        "id": "aq-2",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 2,
        "materiId": "",
        "title": "Dalam konsep Syu‘abul Iman, iman terwujud pada tiga dimensi utama yaitu...",
        "data": {
          "q": "Dalam konsep Syu‘abul Iman, iman terwujud pada tiga dimensi utama yaitu...",
          "opsi": [
            "Keyakinan hati, ucapan lisan, dan perbuatan nyata",
            "Hafalan teori tanpa pengamalan",
            "Kekayaan materi semata",
            "Status sosial masyarakat"
          ],
          "ans": 0,
          "info": "Iman yang sempurna memadukan tashdiq bil qalbi, iqrar bil lisan, dan amal bil arkan."
        },
        "urutan": 50,
        "aktif": true
      },
      {
        "id": "aq-3",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 3,
        "materiId": "",
        "title": "Menceritakan amal kebaikan agar didengar dan dipuji sesama disebut penyakit hati...",
        "data": {
          "q": "Menceritakan amal kebaikan agar didengar dan dipuji sesama disebut penyakit hati...",
          "opsi": [
            "Sum‘ah",
            "Qana‘ah",
            "Tawadhu‘",
            "Tawakal"
          ],
          "ans": 0,
          "info": "Riya’ memperlihatkan amal agar dilihat, sedangkan Sum‘ah menceritakan amal agar didengar orang lain."
        },
        "urutan": 51,
        "aktif": true
      },
      {
        "id": "aq-4",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 4,
        "materiId": "",
        "title": "Akad jual beli pada perbankan syariah dengan menyebutkan harga pokok beserta margin keuntungan di awal disebut...",
        "data": {
          "q": "Akad jual beli pada perbankan syariah dengan menyebutkan harga pokok beserta margin keuntungan di awal disebut...",
          "opsi": [
            "Murabahah",
            "Riba Fadhl",
            "Maisir",
            "Gharar"
          ],
          "ans": 0,
          "info": "Murabahah berlandaskan kejujuran harga pokok ditambah margin keuntungan yang disepakati."
        },
        "urutan": 52,
        "aktif": true
      },
      {
        "id": "aq-5",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 6,
        "materiId": "",
        "title": "Firman Allah Swt. \"Wa lā taqrabuz-zinā\" (QS. Al-Isra’: 32) mengandung hikmah...",
        "data": {
          "q": "Firman Allah Swt. \"Wa lā taqrabuz-zinā\" (QS. Al-Isra’: 32) mengandung hikmah...",
          "opsi": [
            "Menutup seluruh pintu yang mengarah pada pergaulan bebas & zina",
            "Membatasi kegiatan belajar kelompok",
            "Melarang keikutsertaan organisasi sekolah",
            "Menolak interaksi sosial yang sehat"
          ],
          "ans": 0,
          "info": "Syariat mencegah sebelum kerusakan terjadi melalui penjagaan pandangan dan adab pergaulan."
        },
        "urutan": 53,
        "aktif": true
      },
      {
        "id": "aq-6",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 10,
        "materiId": "",
        "title": "Strategi dakwah damai Walisongo yang paling menonjol di Pulau Jawa ialah...",
        "data": {
          "q": "Strategi dakwah damai Walisongo yang paling menonjol di Pulau Jawa ialah...",
          "opsi": [
            "Pendekatan kultural melalui seni budaya dan keteladanan akhlak",
            "Ekspansi militer antarkerajaan",
            "Penghapusan seluruh adat sopan santun",
            "Pemaksaan keyakinan kepada penduduk"
          ],
          "ans": 0,
          "info": "Walisongo memadukan dakwah bil hikmah dengan kearifan budaya setempat secara ramah."
        },
        "urutan": 54,
        "aktif": true
      },
      {
        "id": "aq-7",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 1,
        "materiId": "",
        "title": "Ciri golongan \"Ulul Albab\" menurut QS. Ali ‘Imran [3]: 190–191 adalah memadukan...",
        "data": {
          "q": "Ciri golongan \"Ulul Albab\" menurut QS. Ali ‘Imran [3]: 190–191 adalah memadukan...",
          "opsi": [
            "Zikir mengingat Allah & pikir kritis terhadap alam/IPTEK",
            "Hafalan tanpa penalaran sebab akibat",
            "Kekayaan tanpa kepedulian sosial",
            "Debat tanpa bukti ilmiah"
          ],
          "ans": 0,
          "info": "Ulul Albab mengintegrasikan spiritualitas zikir dan tafakur ilmiah bagi kemaslahatan."
        },
        "urutan": 55,
        "aktif": true
      },
      {
        "id": "aq-8",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 2,
        "materiId": "",
        "title": "Memenuhi janji serta menjaga rahasia aib sesama pelajar mencerminkan sifat...",
        "data": {
          "q": "Memenuhi janji serta menjaga rahasia aib sesama pelajar mencerminkan sifat...",
          "opsi": [
            "Amanah dan Wafa’ bil ‘Ahd",
            "Takabur",
            "Hasad",
            "Israf"
          ],
          "ans": 0,
          "info": "Menepati janji merupakan bukti nyata keimanan yang dimintai pertanggungjawaban kelak (QS. Al-Isra’: 34)."
        },
        "urutan": 56,
        "aktif": true
      },
      {
        "id": "aq-9",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 3,
        "materiId": "",
        "title": "Tujuan utama syariat Islam melarang perkelahian pelajar, khamr, serta narkoba adalah menjaga...",
        "data": {
          "q": "Tujuan utama syariat Islam melarang perkelahian pelajar, khamr, serta narkoba adalah menjaga...",
          "opsi": [
            "Keselamatan jiwa (hifdzun nafs) & kejernihan akal (hifdzul aql)",
            "Popularitas pergaulan",
            "Kebebasan tanpa aturan",
            "Persaingan fisik antarsekolah"
          ],
          "ans": 0,
          "info": "Menjaga jiwa dan akal termasuk pokok kemaslahatan utama (maqashid syariah) bagi generasi muda."
        },
        "urutan": 57,
        "aktif": true
      },
      {
        "id": "aq-10",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 4,
        "materiId": "",
        "title": "Manakah yang BUKAN termasuk rukun dua khutbah Jumat?",
        "data": {
          "q": "Manakah yang BUKAN termasuk rukun dua khutbah Jumat?",
          "opsi": [
            "Membaca pantun hiburan selama dua puluh menit",
            "Membaca hamdalah di kedua khutbah",
            "Bershalawat kepada Nabi Muhammad Saw.",
            "Berwasiat takwa serta membaca ayat Al-Qur’an"
          ],
          "ans": 0,
          "info": "Lima rukun khutbah Jumat meliputi hamdalah, shalawat, wasiat takwa, membaca ayat Al-Qur’an, dan doa mukminin."
        },
        "urutan": 58,
        "aktif": true
      },
      {
        "id": "aq-11",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 5,
        "materiId": "",
        "title": "Ulama asal Banten abad ke-19 M yang menjadi pengajar besar di Masjidil Haram dan menulis lebih dari 100 kitab Arab adalah...",
        "data": {
          "q": "Ulama asal Banten abad ke-19 M yang menjadi pengajar besar di Masjidil Haram dan menulis lebih dari 100 kitab Arab adalah...",
          "opsi": [
            "Syekh Nawawi Al-Bantani",
            "Sunan Giri",
            "Sultan Agung",
            "Raden Fatah"
          ],
          "ans": 0,
          "info": "Syekh Nawawi Al-Bantani mendapat gelar Sayyid Ulama al-Hijaz atas kontribusi keilmuannya di kancah dunia."
        },
        "urutan": 59,
        "aktif": true
      },
      {
        "id": "aq-12",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 6,
        "materiId": "",
        "title": "Menurut QS. Al-Maidah [5]: 32, memelihara satu kehidupan manusia tanpa hak bernilai seperti...",
        "data": {
          "q": "Menurut QS. Al-Maidah [5]: 32, memelihara satu kehidupan manusia tanpa hak bernilai seperti...",
          "opsi": [
            "Memelihara kehidupan seluruh manusia",
            "Sekadar tugas petugas keamanan",
            "Tindakan yang biasa saja",
            "Kewajiban bagi pejabat daerah"
          ],
          "ans": 0,
          "info": "Islam menjunjung tinggi martabat setiap nyawa manusia dan melarang keras segala bentuk kekerasan."
        },
        "urutan": 60,
        "aktif": true
      },
      {
        "id": "aq-13",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 8,
        "materiId": "",
        "title": "Sikap utama seorang pelajar Muslim saat menerima informasi viral di grup WhatsApp adalah...",
        "data": {
          "q": "Sikap utama seorang pelajar Muslim saat menerima informasi viral di grup WhatsApp adalah...",
          "opsi": [
            "Melakukan tabayyun terhadap sumber & kebenarannya sebelum membagikan",
            "Langsung meneruskan agar menjadi yang tercepat",
            "Menambahkan komentar sindiran tanpa bukti",
            "Mengunggah ulang tanpa membaca isi berita"
          ],
          "ans": 0,
          "info": "QS. Al-Hujurat: 6 mewajibkan tabayyun agar kita tidak menimpakan mudarat kepada pihak lain."
        },
        "urutan": 61,
        "aktif": true
      },
      {
        "id": "aq-14",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 9,
        "materiId": "",
        "title": "Dalam ketentuan pernikahan Islam, rukun nikah berjumlah lima. Siapakah wali utama mempelai perempuan?",
        "data": {
          "q": "Dalam ketentuan pernikahan Islam, rukun nikah berjumlah lima. Siapakah wali utama mempelai perempuan?",
          "opsi": [
            "Ayah kandung (wali nasab yang sah sesuai urutan syariat)",
            "Ketua lingkungan meski ayah masih hidup",
            "Teman akrab sekolah",
            "Salah seorang tamu undangan"
          ],
          "ans": 0,
          "info": "Wali nasab terdekat yang sah ialah ayah kandung; wali hakim hanya berlaku apabila wali nasab berhalangan syar‘i."
        },
        "urutan": 62,
        "aktif": true
      },
      {
        "id": "aq-15",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 1,
        "materiId": "",
        "title": "Kalimat istirja’ (\"Innā lillāhi wa innā ilaihi rāji‘ūn\") saat menghadapi musibah mencerminkan sikap...",
        "data": {
          "q": "Kalimat istirja’ (\"Innā lillāhi wa innā ilaihi rāji‘ūn\") saat menghadapi musibah mencerminkan sikap...",
          "opsi": [
            "Kesabaran aktif dan pengakuan bahwa segala sesuatu milik Allah Swt.",
            "Putus asa dari rahmat Allah Swt.",
            "Kemarahan terhadap keadaan",
            "Menyalahkan orang lain atas musibah"
          ],
          "ans": 0,
          "info": "QS. Al-Baqarah [2]: 156 menegaskan ciri orang sabar yang mengembalikan setiap ujian dengan husnuzan kepada Allah Swt."
        },
        "urutan": 63,
        "aktif": true
      },
      {
        "id": "aq-16",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 4,
        "materiId": "",
        "title": "Apabila pewaris wafat meninggalkan seorang istri dan seorang anak laki-laki, bagian pasti (furudh) istri adalah...",
        "data": {
          "q": "Apabila pewaris wafat meninggalkan seorang istri dan seorang anak laki-laki, bagian pasti (furudh) istri adalah...",
          "opsi": [
            "1/8 dari harta waris bersih",
            "1/2 dari harta waris bersih",
            "1/4 dari harta waris bersih",
            "2/3 dari harta waris bersih"
          ],
          "ans": 0,
          "info": "QS. An-Nisa’ [4]: 12: istri memperoleh 1/8 apabila pewaris meninggalkan anak, dan 1/4 apabila tidak ada anak."
        },
        "urutan": 64,
        "aktif": true
      },
      {
        "id": "aq-17",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 4,
        "materiId": "",
        "title": "Ahli waris yang terhalang hak warisnya karena keberadaan ahli waris yang lebih dekat disebut...",
        "data": {
          "q": "Ahli waris yang terhalang hak warisnya karena keberadaan ahli waris yang lebih dekat disebut...",
          "opsi": [
            "Mahjub",
            "Ashabah",
            "Dzawil Furudh",
            "Kalalah"
          ],
          "ans": 0,
          "info": "Contohnya saudara laki-laki kandung menjadi Mahjub apabila pewaris memiliki anak laki-laki."
        },
        "urutan": 65,
        "aktif": true
      },
      {
        "id": "aq-18",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 6,
        "materiId": "",
        "title": "Menjaga keseimbangan antara komitmen kebangsaan, toleransi, anti-kekerasan, serta penghargaan budaya lokal disebut...",
        "data": {
          "q": "Menjaga keseimbangan antara komitmen kebangsaan, toleransi, anti-kekerasan, serta penghargaan budaya lokal disebut...",
          "opsi": [
            "Moderasi Beragama (Wasathiyah)",
            "Ekstremisme (Ghuluw)",
            "Sekularisme",
            "Fanatisme sempit"
          ],
          "ans": 0,
          "info": "Wasathiyah ialah sikap beragama jalan tengah yang adil, santun, dan merawat persatuan Indonesia."
        },
        "urutan": 66,
        "aktif": true
      },
      {
        "id": "aq-19",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 5,
        "materiId": "",
        "title": "Berikut merupakan saluran damai penyebaran Islam awal di Nusantara, KECUALI...",
        "data": {
          "q": "Berikut merupakan saluran damai penyebaran Islam awal di Nusantara, KECUALI...",
          "opsi": [
            "Penaklukan paksa disertai perampasan hak penduduk",
            "Perdagangan jujur di pelabuhan pesisir",
            "Perkawinan dan pembentukan keluarga Muslim",
            "Pendidikan pesantren serta pendekatan seni budaya"
          ],
          "ans": 0,
          "info": "Islam masuk ke Indonesia melalui dakwah damai perdagangan, perkawinan, tasawuf, pendidikan, dan seni budaya."
        },
        "urutan": 67,
        "aktif": true
      },
      {
        "id": "aq-20",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 7,
        "materiId": "",
        "title": "Perasaan takut melanggar larangan Allah Swt. yang seimbang dengan harapan akan rahmat-Nya dikenal sebagai...",
        "data": {
          "q": "Perasaan takut melanggar larangan Allah Swt. yang seimbang dengan harapan akan rahmat-Nya dikenal sebagai...",
          "opsi": [
            "Khauf dan Raja’",
            "Riya’ dan Sum‘ah",
            "Hasad dan Ghadhab",
            "Israf dan Tabdzir"
          ],
          "ans": 0,
          "info": "Khauf mencegah kemaksiatan, sedangkan raja’ menjaga optimisme berikhtiar dan berdoa."
        },
        "urutan": 68,
        "aktif": true
      },
      {
        "id": "aq-21",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 8,
        "materiId": "",
        "title": "Langkah tuntunan Rasulullah Saw. untuk meredam kemarahan (ghadhab) yang memuncak adalah...",
        "data": {
          "q": "Langkah tuntunan Rasulullah Saw. untuk meredam kemarahan (ghadhab) yang memuncak adalah...",
          "opsi": [
            "Mengucapkan ta‘awudz, menahan ucapan, mengubah posisi/duduk, lalu berwudhu",
            "Memukul meja agar diperhatikan teman",
            "Melampiaskan amarah lewat media sosial",
            "Menyimpan dendam berkepanjangan"
          ],
          "ans": 0,
          "info": "Mujahadah an-nafs menenangkan emosi sesaat dengan dzikir, perubahan posisi tubuh, dan air wudhu."
        },
        "urutan": 69,
        "aktif": true
      },
      {
        "id": "aq-22",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 9,
        "materiId": "",
        "title": "Dalam Al-Kulliyatu Al-Khamsah (Maqashid Syariah), kewajiban melindungi akal sehat dari khamr dan narkotika disebut...",
        "data": {
          "q": "Dalam Al-Kulliyatu Al-Khamsah (Maqashid Syariah), kewajiban melindungi akal sehat dari khamr dan narkotika disebut...",
          "opsi": [
            "Hifdzul-‘Aql",
            "Hifdzul-Mal",
            "Hifdzud-Din",
            "Hifdzun-Nasl"
          ],
          "ans": 0,
          "info": "Lima prinsip dasar syariat meliputi Hifdzud-Din (agama), Hifdzun-Nafs (jiwa), Hifdzul-‘Aql (akal), Hifdzun-Nasl (keturunan), dan Hifdzul-Mal (harta)."
        },
        "urutan": 70,
        "aktif": true
      },
      {
        "id": "aq-23",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 7,
        "materiId": "",
        "title": "Menjaga kesucian kehormatan diri dari perbuatan tercela meski ada peluang melakukannya disebut...",
        "data": {
          "q": "Menjaga kesucian kehormatan diri dari perbuatan tercela meski ada peluang melakukannya disebut...",
          "opsi": [
            "‘Iffah",
            "Ghibah",
            "Takabur",
            "Sum‘ah"
          ],
          "ans": 0,
          "info": "‘Iffah dan muru’ah menjaga martabat seorang mukmin tetap luhur dalam pergaulan maupun kesendirian."
        },
        "urutan": 71,
        "aktif": true
      },
      {
        "id": "aq-24",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 10,
        "materiId": "",
        "title": "Tokoh pembaru Islam masa modern di Mesir yang menegaskan keselarasan wahyu Islam dengan akal dan sains adalah...",
        "data": {
          "q": "Tokoh pembaru Islam masa modern di Mesir yang menegaskan keselarasan wahyu Islam dengan akal dan sains adalah...",
          "opsi": [
            "Syekh Muhammad Abduh",
            "Sultan Agung",
            "Sunan Bonang",
            "Raden Patah"
          ],
          "ans": 0,
          "info": "Muhammad Abduh dan Rasyid Ridha menyerukan kebangkitan pendidikan Islam yang membuka pintu ijtihad dan menguasai IPTEK."
        },
        "urutan": 72,
        "aktif": true
      },
      {
        "id": "aq-25",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 2,
        "materiId": "",
        "title": "Tingkatan tertinggi pengamalan agama berupa kesadaran beribadah seolah melihat Allah Swt. (muraqabah) adalah...",
        "data": {
          "q": "Tingkatan tertinggi pengamalan agama berupa kesadaran beribadah seolah melihat Allah Swt. (muraqabah) adalah...",
          "opsi": [
            "Ihsan",
            "Nifaq",
            "Taqlid",
            "Riya’"
          ],
          "ans": 0,
          "info": "Dalam Hadis Jibril, Ihsan memadukan keyakinan iman dan amal Islam sehingga hidup penuh kebermaknaan."
        },
        "urutan": 73,
        "aktif": true
      },
      {
        "id": "aq-26",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 3,
        "materiId": "",
        "title": "Manakah yang termasuk salah satu tanda sifat munafik amali menurut sabda Nabi Saw.?",
        "data": {
          "q": "Manakah yang termasuk salah satu tanda sifat munafik amali menurut sabda Nabi Saw.?",
          "opsi": [
            "Apabila diberi amanah ia berkhianat",
            "Selalu menepati janji rapat",
            "Jujur mengakui kesalahan",
            "Gemar menyantuni anak yatim"
          ],
          "ans": 0,
          "info": "Dusta saat bicara, ingkar janji, dan khianat amanah adalah tiga tanda nifaq amali yang melemahkan kemajuan pribadi dan tim."
        },
        "urutan": 74,
        "aktif": true
      },
      {
        "id": "aq-27",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 5,
        "materiId": "",
        "title": "Kota pusat keilmuan dan perpustakaan peradaban Islam klasik yang termasyhur di Eropa Selatan (Andalusia) adalah...",
        "data": {
          "q": "Kota pusat keilmuan dan perpustakaan peradaban Islam klasik yang termasyhur di Eropa Selatan (Andalusia) adalah...",
          "opsi": [
            "Cordoba",
            "Baghdad",
            "Makkah",
            "Pasai"
          ],
          "ans": 0,
          "info": "Cordoba menjadi mercusuar ilmu kedokteran, astronomi, dan filsafat yang memicu kebangkitan ilmu pengetahuan di Eropa."
        },
        "urutan": 75,
        "aktif": true
      },
      {
        "id": "aq-28",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 7,
        "materiId": "",
        "title": "Kajian ketuhanan dan kenabian dalam ruang lingkup Ilmu Kalam masing-masing dikenal sebagai...",
        "data": {
          "q": "Kajian ketuhanan dan kenabian dalam ruang lingkup Ilmu Kalam masing-masing dikenal sebagai...",
          "opsi": [
            "Ilahiyah dan Nubuwat",
            "Ruhaniyah dan Sam‘iyyat",
            "Muamalah dan Jinayah",
            "Thaharah dan Munakahat"
          ],
          "ans": 0,
          "info": "Ruang lingkup Ilmu Kalam terdiri atas Ilahiyah, Nubuwat, Ruhaniyah, dan Sam‘iyyat."
        },
        "urutan": 76,
        "aktif": true
      },
      {
        "id": "aq-29",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 8,
        "materiId": "",
        "title": "Prinsip pengambilan keputusan bersama dalam organisasi OSIS/Rohis yang selaras dengan QS. Ali ‘Imran: 159 adalah...",
        "data": {
          "q": "Prinsip pengambilan keputusan bersama dalam organisasi OSIS/Rohis yang selaras dengan QS. Ali ‘Imran: 159 adalah...",
          "opsi": [
            "Musyawarah (Syura) secara lembut dan bertanggung jawab",
            "Otoriter sepihak ketua umum",
            "Boikot apabila pendapat ditolak",
            "Membiarkan rapat tanpa notulensi"
          ],
          "ans": 0,
          "info": "Etika berorganisasi menuntut kelembutan sikap, musyawarah, inovasi maslahat, dan tawakal."
        },
        "urutan": 77,
        "aktif": true
      },
      {
        "id": "aq-30",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 9,
        "materiId": "",
        "title": "Sumber rujukan hukum ketiga yang ditegaskan Mu‘adz bin Jabal ra. setelah Al-Qur’an dan Sunnah saat diutus ke Yaman adalah...",
        "data": {
          "q": "Sumber rujukan hukum ketiga yang ditegaskan Mu‘adz bin Jabal ra. setelah Al-Qur’an dan Sunnah saat diutus ke Yaman adalah...",
          "opsi": [
            "Berijtihad dengan sungguh-sungguh (Ijtihad bil Ra’yi)",
            "Mengikuti rumor masyarakat",
            "Memilih hukum yang paling menguntungkan pribadi",
            "Mengabaikan konteks masalah"
          ],
          "ans": 0,
          "info": "Hadis dialog Nabi Saw. dan Mu‘adz bin Jabal menjadi landasan penting keabsahan ijtihad ulama."
        },
        "urutan": 78,
        "aktif": true
      },
      {
        "id": "aq-31",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 10,
        "materiId": "",
        "title": "Dua organisasi massa Islam besar di Indonesia yang berjasa luas membangun ribuan sekolah, pesantren, dan layanan sosial adalah...",
        "data": {
          "q": "Dua organisasi massa Islam besar di Indonesia yang berjasa luas membangun ribuan sekolah, pesantren, dan layanan sosial adalah...",
          "opsi": [
            "Muhammadiyah (1912) dan Nahdlatul Ulama (1926)",
            "VOC dan Kongsi Dagang Asing",
            "Serikat Pekerja Kolonial",
            "Lembaga Ekonomi Konvensional"
          ],
          "ans": 0,
          "info": "Organisasi Islam dan pesantren berperan besar mencerdaskan kehidupan bangsa sejak era pergerakan hingga kini."
        },
        "urutan": 79,
        "aktif": true
      },
      {
        "id": "hc-6",
        "gameId": "tajwid",
        "modeKey": "ketuk",
        "jenjang": "X",
        "bab": 6,
        "materiId": "MAT-X-06",
        "title": "Mad Jaiz Munfashil (4–5 ketuk) — QS. Al-Isra’ [17]: 32",
        "data": {
          "surah": 17,
          "ayah": 32,
          "sumber": "QS. Al-Isra’ [17]: 32",
          "lafal": "وَلَا تَقْرَبُوا الزِّنَآ إِنَّهُ",
          "hukum": "Mad Jaiz Munfashil",
          "targetBeats": 4,
          "minOk": 4,
          "maxOk": 5,
          "petunjuk": "Mad Thabi‘i bertemu Hamzah pada kata terpisah (الزِّنَآ إِنَّهُ) dibaca panjang 4–5 harakat."
        },
        "urutan": 80,
        "aktif": true
      },
      {
        "id": "hc-7",
        "gameId": "tajwid",
        "modeKey": "ketuk",
        "jenjang": "XI",
        "bab": 6,
        "materiId": "MAT-XI-06",
        "title": "Mad Wajib Muttashil (4–5 ketuk) — QS. Al-Maidah [5]: 32",
        "data": {
          "surah": 5,
          "ayah": 32,
          "sumber": "QS. Al-Maidah [5]: 32",
          "lafal": "فَكَأَنَّمَآ أَحْيَا / جَآءَتْهُمْ",
          "hukum": "Mad Wajib Muttashil",
          "targetBeats": 5,
          "minOk": 4,
          "maxOk": 5,
          "petunjuk": "Huruf Mad bertemu Hamzah dalam satu kata wajib dipanjangkan 4–5 ketukan secara konsisten."
        },
        "urutan": 81,
        "aktif": true
      },
      {
        "id": "hc-8",
        "gameId": "tajwid",
        "modeKey": "ketuk",
        "jenjang": "XII",
        "bab": 6,
        "materiId": "MAT-XII-06",
        "title": "Ghunnah Musyaddadah (2 ketuk) — QS. Al-Baqarah [2]: 143",
        "data": {
          "surah": 2,
          "ayah": 143,
          "sumber": "QS. Al-Baqarah [2]: 143",
          "lafal": "أُمَّةً وَسَطًا (مَّ)",
          "hukum": "Ghunnah Musyaddadah",
          "targetBeats": 2,
          "minOk": 2,
          "maxOk": 3,
          "petunjuk": "Huruf Mim bertasydid pada 'ummah' ditahan dengungnya jelas sekitar 2–3 harakat sebelum Idgham Bighunnah."
        },
        "urutan": 82,
        "aktif": true
      },
      {
        "id": "ak-khauf-raja",
        "gameId": "akhlak",
        "modeKey": "dilema",
        "jenjang": "X",
        "bab": 7,
        "materiId": "MAT-X-07",
        "title": "Mencintai Allah: Menyeimbangkan Khauf, Raja’, & Tawakal Menjelang Ujian",
        "data": {
          "title": "Mencintai Allah: Menyeimbangkan Khauf, Raja’, & Tawakal Menjelang Ujian",
          "materiIds": ["MAT-X-07"],
          "babLabel": "Kelas X • Bab 7 (Mahabbah, Khauf, Raja’ & Tawakal)",
          "intro": "Pekan Penilaian Akhir Semester semakin dekat. Dua temanmu bersikap berlawanan: satu menyerah belajar karena takut nilai jeblok, satu lagi mengabaikan persiapan dengan alasan sudah bertawakal penuh.",
          "dalil": "QS. Ali ‘Imran [3]: 159 & QS. Al-Mu’minun: 60 — Cinta kepada Allah memadukan kesungguhan ikhtiar, rasa takut berbuat kecurangan (khauf), optimisme rahmat-Nya (raja’), dan tawakal.",
          "steps": [
            {
              "id": "s1",
              "scene": "Babak 1 — Mengelola Kecemasan & Optimisme Belajar",
              "narasi": "Anda sendiri merasa materi ujian cukup padat dan hanya tersisa lima hari efektif untuk belajar.",
              "choices": [
                {
                  "label": "A. Menyusun jadwal belajar bertahap penuh ikhtiar sambil berdoa memohon pertolongan dan ketenangan hati kepada Allah Swt.",
                  "delta": { "tabayyun": 20, "mahabbah": 25, "prinsip": 25 },
                  "feedback": "Tepat sekali! Keseimbangan ikhtiar sungguh-sungguh dan harapan optimis kepada Allah (raja’) adalah wujud cinta yang sehat.",
                  "nextStep": 1
                },
                {
                  "label": "B. Pasrah total tanpa membaca catatan karena meyakini nilai akhir sudah ditentukan takdir sepenuhnya.",
                  "delta": { "tabayyun": -5, "mahabbah": -10, "prinsip": -20 },
                  "feedback": "Membiarkan diri tanpa usaha bukanlah tawakal, melainkan sikap menyerah yang keliru memahami takdir.",
                  "nextStep": 1
                }
              ]
            },
            {
              "id": "s2",
              "scene": "Babak 2 — Ujian Kejujuran di Ruang Kelas (Khauf)",
              "narasi": "Saat mengerjakan soal tersulit, pengawas keluar ruangan sebentar dan teman di sebelah menyodorkan catatan contekan.",
              "choices": [
                {
                  "label": "A. Menolak dengan santun karena takut kepada pengawasan Allah (khauf & muraqabah) lebih utama daripada sekadar angka rapor.",
                  "delta": { "tabayyun": 25, "mahabbah": 20, "prinsip": 30 },
                  "feedback": "Luar biasa! Rasa khauf membentengi jiwa dari kecurangan meski tidak ada manusia yang melihat.",
                  "nextStep": 2
                },
                {
                  "label": "B. Melihat sejenak catatan teman demi mengejar peringkat kelas lalu berencana bertaubat sesudahnya.",
                  "delta": { "tabayyun": -15, "mahabbah": -15, "prinsip": -25 },
                  "feedback": "Mengganti kejujuran dengan hasil instan merusak makna tawakal dan mengikis keberkahan ilmu.",
                  "nextStep": 2
                }
              ]
            },
            {
              "id": "s3",
              "scene": "Babak 3 — Menyikapi Hasil Akhir dengan Hati Lapang",
              "narasi": "Hasil ujian diumumkan: nilaimu tuntas melampaui KKTP, namun ada seorang teman yang masih di bawah target dan bersedih.",
              "choices": [
                {
                  "label": "A. Bersyukur atas hasil ikhtiar dengan rendah hati dan mengajak teman belajar bersama menghadapi perbaikan dengan penuh semangat.",
                  "delta": { "tabayyun": 15, "mahabbah": 30, "prinsip": 20 },
                  "feedback": "Sempurna! Tawakal melahirkan syukur, kerendahan hati, serta kasih sayang (KBC) menguatkan sahabat."
                },
                {
                  "label": "B. Memamerkan nilai kepada kelas dan membiarkan teman berjuang sendirian.",
                  "delta": { "tabayyun": 0, "mahabbah": -20, "prinsip": -10 },
                  "feedback": "Sikap abai dan ujub mengurangi nilai syukur atas nikmat kecerdasan yang Allah anugerahkan."
                }
              ]
            }
          ]
        },
        "urutan": 83,
        "aktif": true
      },
      {
        "id": "ak-ghadhab",
        "gameId": "akhlak",
        "modeKey": "dilema",
        "jenjang": "X",
        "bab": 8,
        "materiId": "MAT-X-08",
        "title": "Menjinakkan Amarah (Ghadhab) & Berani Jujur Secara Santun (Syaja‘ah)",
        "data": {
          "title": "Menjinakkan Amarah (Ghadhab) & Berani Jujur Secara Santun (Syaja‘ah)",
          "materiIds": ["MAT-X-08"],
          "babLabel": "Kelas X • Bab 8 (Akhlak Mahmudah: Mujahadah an-Nafs & Syaja‘ah)",
          "intro": "Saat diskusi kelompok berlangsung, seorang rekan memotong pembicaraanmu dengan nada sinis lalu meremehkan idemu di depan kelas.",
          "dalil": "HR. Bukhari & Muslim — \"Orang kuat bukanlah yang pandai bergulat, melainkan yang mampu mengendalikan dirinya ketika marah.\"",
          "steps": [
            {
              "id": "s1",
              "scene": "Babak 1 — Menahan Emosi Sesaat (Mujahadah an-Nafs)",
              "narasi": "Detak jantungmu cepat dan rasa kesal memuncak mendengar ejekan teman di hadapan teman-teman lain.",
              "choices": [
                {
                  "label": "A. Mengucapkan ta‘awudz dalam hati, menarik napas tenang, duduk sejenak, lalu menunggu giliran bicara dengan kepala dingin.",
                  "delta": { "tabayyun": 25, "mahabbah": 25, "prinsip": 20 },
                  "feedback": "Inilah tuntunan Nabi Saw. untuk meredam ghadhab dengan kontrol diri sebelum berkata.",
                  "nextStep": 1
                },
                {
                  "label": "B. Memukul meja dan membalas ucapan kasar agar wibawa tidak jatuh di depan kelas.",
                  "delta": { "tabayyun": -10, "mahabbah": -25, "prinsip": -15 },
                  "feedback": "Reaksi meledak-ledak justru menunjukkan kekalahan diri terhadap amarah dan memperkeruh suasana.",
                  "nextStep": 1
                }
              ]
            },
            {
              "id": "s2",
              "scene": "Babak 2 — Keberanian Menyampaikan Fakta (Syaja‘ah)",
              "narasi": "Setelah suasana tenang, kamu melihat ada kekeliruan data pada draf presentasi kelompok yang dapat menyesatkan isi tugas.",
              "choices": [
                {
                  "label": "A. Menyampaikan koreksi data dengan bahasa santun, objektif, dan berfokus pada perbaikan karya bersama.",
                  "delta": { "tabayyun": 25, "mahabbah": 20, "prinsip": 25 },
                  "feedback": "Syaja‘ah adalah keberanian moral membela kebenaran dengan cara yang tetap menjaga kehormatan sesama.",
                  "nextStep": 2
                },
                {
                  "label": "B. Memilih diam saja meskipun salah karena takut kembali berdebat dengan teman tadi.",
                  "delta": { "tabayyun": 0, "mahabbah": 5, "prinsip": -20 },
                  "feedback": "Takut menyampaikan kebenaran saat diperlukan mengurangi tanggung jawab keilmuan."
                }
              ]
            },
            {
              "id": "s3",
              "scene": "Babak 3 — Mengulurkan Maaf Usai Diskusi",
              "narasi": "Usai pelajaran berakhir, teman yang sempat menyindir tampak canggung dan mulai menyadari kekeliruannya.",
              "choices": [
                {
                  "label": "A. Menyapa ramah lebih dahulu, memaafkan dengan tulus, dan mengajak merampungkan revisi presentasi bersama.",
                  "delta": { "tabayyun": 15, "mahabbah": 30, "prinsip": 20 },
                  "feedback": "Akhlak mahmudah memuliakan pelakunya: pemaafan tulus menyembuhkan retaknya ukhuwah."
                },
                {
                  "label": "B. Memasang wajah dingin dan memutus komunikasi sampai teman tersebut meminta maaf sambil menunduk.",
                  "delta": { "tabayyun": 0, "mahabbah": -20, "prinsip": -10 },
                  "feedback": "Menyimpan dendam menghalangi ketenangan hati serta merusak kenyamanan belajar bersama."
                }
              ]
            }
          ]
        },
        "urutan": 84,
        "aktif": true
      },
      {
        "id": "ak-iffah-zuhud",
        "gameId": "akhlak",
        "modeKey": "dilema",
        "jenjang": "XI",
        "bab": 7,
        "materiId": "MAT-XI-07",
        "title": "Dilema Gaya Hidup: Menjaga Kehormatan (‘Iffah), Ikhlas, Malu, & Zuhud",
        "data": {
          "title": "Dilema Gaya Hidup: Menjaga Kehormatan (‘Iffah), Ikhlas, Malu, & Zuhud",
          "materiIds": ["MAT-XI-07"],
          "babLabel": "Kelas XI • Bab 7 (‘Iffah, Ikhlas, Malu/Al-Haya’ & Zuhud)",
          "intro": "Lingkaran pertemananmu sering nongkrong di kafe mahal untuk pamer foto media sosial. Di sisi lain, tabunganmu disiapkan untuk membeli buku referensi dan membantu kebutuhan adik.",
          "dalil": "QS. Al-Bayyinah [98]: 5 & HR. Bukhari — \"Al-haya’ (rasa malu) sebagian dari iman dan selalu mendatangkan kebaikan.\"",
          "steps": [
            {
              "id": "s1",
              "scene": "Babak 1 — Menjaga Kehormatan dari Godaan Utang Demi Validasi",
              "narasi": "Sebagian teman menyarankan menggunakan layanan paylater/utang agar tetap terlihat mengikuti tren gaya hidup.",
              "choices": [
                {
                  "label": "A. Menjaga ‘iffah dengan bersikap jujur pada kemampuan diri dan memilih kegiatan kumpul positif yang hemat tanpa berutang.",
                  "delta": { "tabayyun": 20, "mahabbah": 20, "prinsip": 30 },
                  "feedback": "Zuhud dan ‘iffah membebaskan diri dari perbudakan gaya hidup dan menjaga martabat keluarga.",
                  "nextStep": 1
                },
                {
                  "label": "B. Mengambil pinjaman konsumtif agar tidak ketinggalan tren konten harian.",
                  "delta": { "tabayyun": -10, "mahabbah": -10, "prinsip": -25 },
                  "feedback": "Membebani diri demi pujian manusia melemahkan ketenangan batin dan melanggar hidup bersahaja.",
                  "nextStep": 1
                }
              ]
            },
            {
              "id": "s2",
              "scene": "Babak 2 — Ujian Ikhlas Membantu Teman Tanpa Sorotan",
              "narasi": "Ada teman sekelas kesulitan biaya alat praktikum dan hanya kamu yang mengetahuinya secara diam-diam.",
              "choices": [
                {
                  "label": "A. Membantu diam-diam dengan sebagian uang tabungan tanpa menyebut nama atau mengunggahnya ke media sosial.",
                  "delta": { "tabayyun": 20, "mahabbah": 30, "prinsip": 25 },
                  "feedback": "MasyaAllah! Inilah amal ikhlas penuh kasih sayang yang menjaga kehormatan penerima bantuan.",
                  "nextStep": 2
                },
                {
                  "label": "B. Membantu dengan syarat diizinkan merekam video serah terima untuk konten media sosial pribadi.",
                  "delta": { "tabayyun": -10, "mahabbah": -20, "prinsip": -15 },
                  "feedback": "Mengekspos kesulitan orang lain demi citra diri melukai perasaan saudara dan merusak keikhlasan.",
                  "nextStep": 2
                }
              ]
            },
            {
              "id": "s3",
              "scene": "Babak 3 — Memaknai Malu (Al-Haya’) Secara Produktif",
              "narasi": "Saat diskusi pelajaran PAI terdapat istilah yang belum kamu pahami, sementara teman yang lain tampak diam.",
              "choices": [
                {
                  "label": "A. Berani bertanya dengan sopan; malu yang benar adalah malu berbuat dosa dan malas belajar, bukan malu mencari ilmu.",
                  "delta": { "tabayyun": 25, "mahabbah": 20, "prinsip": 25 },
                  "feedback": "Sempurna! Pelajar berilmu memahami batas positif sifat al-haya’."
                },
                {
                  "label": "B. Memilih diam karena malu dianggap belum mengerti pelajaran.",
                  "delta": { "tabayyun": -5, "mahabbah": 0, "prinsip": -15 },
                  "feedback": "Minder bertanya menghambat pertumbuhan ilmu yang bermanfaat."
                }
              ]
            }
          ]
        },
        "urutan": 85,
        "aktif": true
      },
      {
        "id": "ak-sabar-musibah",
        "gameId": "akhlak",
        "modeKey": "dilema",
        "jenjang": "XII",
        "bab": 1,
        "materiId": "MAT-XII-01",
        "title": "Ujian Gagal Seleksi & Sabar Aktif Pelajar Kelas XII",
        "data": {
          "title": "Ujian Gagal Seleksi & Sabar Aktif Pelajar Kelas XII",
          "materiIds": ["MAT-XII-01"],
          "babLabel": "Kelas XII • Bab 1 (Sabar Menghadapi Musibah & Ujian)",
          "intro": "Pengumuman seleksi masuk perguruan tinggi baru saja dirilis. Namamu belum tercantum sebagai peserta lolos, sementara beberapa teman sudah merayakannya.",
          "dalil": "QS. Al-Baqarah [2]: 155–156 — Sabar aktif diawali ucapan istirja‘, husnuzan kepada Allah, lalu bangkit merapikan ikhtiar berikutnya.",
          "steps": [
            {
              "id": "s1",
              "scene": "Babak 1 — Reaksi Pertama Hati (Shabr ‘indash-Shadmah al-Ula)",
              "narasi": "Kesedihan mendalam muncul dan sejenak terlintas pikiran untuk berhenti berusaha menghadapi jalur ujian tulis.",
              "choices": [
                {
                  "label": "A. Mengucapkan \"Inna lillahi wa inna ilaihi raji‘un\", menerima takdir dengan lapang, dan mengevaluasi kekeliruan strategi belajar.",
                  "delta": { "tabayyun": 25, "mahabbah": 25, "prinsip": 25 },
                  "feedback": "Kesabaran sejati teruji di benturan pertama, memadukan keikhlasan istirja‘ dan evaluasi diri rasional.",
                  "nextStep": 1
                },
                {
                  "label": "B. Menyalahkan sekolah maupun orang tua dan mengurung diri menolak membuka buku belajar.",
                  "delta": { "tabayyun": -10, "mahabbah": -15, "prinsip": -20 },
                  "feedback": "Menyalahkan keadaan hanya menguras energi dan menjauhkan kita dari solusi ikhtiar berikutnya.",
                  "nextStep": 1
                }
              ]
            },
            {
              "id": "s2",
              "scene": "Babak 2 — Sabar Menahan Diri dari Jalan Pintas (Sabar dari Maksiat)",
              "narasi": "Seorang kenalan menawarkan kunci bocoran/joki seleksi berbayar agar pasti lolos pada kesempatan kedua.",
              "choices": [
                {
                  "label": "A. Menolak tegas kecurangan; keberkahan masa depan hanya lahir dari proses halal dan usaha jujur.",
                  "delta": { "tabayyun": 20, "mahabbah": 20, "prinsip": 30 },
                  "feedback": "MasyaAllah! Kesabaran menahan diri dari godaan jalan pintas haram menjaga kehormatan diri seumur hidup.",
                  "nextStep": 2
                },
                {
                  "label": "B. Mencobanya diam-diam karena merasa sudah terlanjur kecewa gagal di tahap pertama.",
                  "delta": { "tabayyun": -20, "mahabbah": -15, "prinsip": -30 },
                  "feedback": "Kecurangan merusak integritas akademik dan menjauhkan pertolongan Allah Swt.",
                  "nextStep": 2
                }
              ]
            },
            {
              "id": "s3",
              "scene": "Babak 3 — Menguatkan Teman Sesama Pejuang",
              "narasi": "Teman karibmu juga belum lolos dan merasa sangat terpukul secara emosional.",
              "choices": [
                {
                  "label": "A. Mengajak membentuk kelompok belajar saling menguatkan dan tetap mengucapkan selamat tulus bagi teman yang lolos.",
                  "delta": { "tabayyun": 15, "mahabbah": 30, "prinsip": 20 },
                  "feedback": "Husnuzan dan empati KBC mengubah ujian pribadi menjadi energi kebersamaan yang tangguh."
                },
                {
                  "label": "B. Menjauhi teman yang lolos karena merasa iri atas keberhasilannya.",
                  "delta": { "tabayyun": 0, "mahabbah": -20, "prinsip": -10 },
                  "feedback": "Iri hati melukai kebersihan batin; setiap orang memiliki waktu terbaik yang diatur Allah Swt."
                }
              ]
            }
          ]
        },
        "urutan": 86,
        "aktif": true
      },
      {
        "id": "ak-ihsan-bermakna",
        "gameId": "akhlak",
        "modeKey": "dilema",
        "jenjang": "XII",
        "bab": 2,
        "materiId": "MAT-XII-02",
        "title": "Menghadirkan Ihsan & Muraqabah untuk Kehidupan Bermakna",
        "data": {
          "title": "Menghadirkan Ihsan & Muraqabah untuk Kehidupan Bermakna",
          "materiIds": ["MAT-XII-02"],
          "babLabel": "Kelas XII • Bab 2 (Indahnya Kehidupan Bermakna: Iman, Islam, Ihsan)",
          "intro": "Sebagai siswa tingkat akhir, kesibukan persiapan kelulusan sering terasa melelahkan dan hampa apabila hanya mengejar nilai angka semata.",
          "dalil": "HR. Muslim (Hadis Jibril) — \"Ihsan adalah beribadah kepada Allah seakan melihat-Nya, dan bila tidak mampu, yakinlah Dia selalu melihatmu.\"",
          "steps": [
            {
              "id": "s1",
              "scene": "Babak 1 — Menata Niat & Makna Belajar",
              "narasi": "Setiap hari jadwal les dan tugas sekolah padat sehingga rasa bosan mulai muncul.",
              "choices": [
                {
                  "label": "A. Memperbarui niat bahwa menuntut ilmu adalah ibadah (Ihsan) untuk memberi manfaat luas bagi keluarga dan masyarakat.",
                  "delta": { "tabayyun": 20, "mahabbah": 25, "prinsip": 25 },
                  "feedback": "Kesadaran makna (purpose) mengangkat rutinitas belajar biasa menjadi amal ibadah bernilai tinggi.",
                  "nextStep": 1
                },
                {
                  "label": "B. Belajar asal selesai syarat presensi karena menganggap tugas sekolah sekadar beban.",
                  "delta": { "tabayyun": 0, "mahabbah": -15, "prinsip": -15 },
                  "feedback": "Kehilangan orientasi ihsan membuat aktivitas terasa kosong dan cepat melelahkan."
                }
              ]
            },
            {
              "id": "s2",
              "scene": "Babak 2 — Ujian Muraqabah Saat Tidak Diawasi",
              "narasi": "Anda mengerjakan asesmen daring dari rumah tanpa pengawasan kamera dan memiliki peluang membuka jawaban instan dari luar.",
              "choices": [
                {
                  "label": "A. Mengerjakan murni kemampuan pribadi dengan keyakinan penuh bahwa Allah Maha Melihat (Muraqabah).",
                  "delta": { "tabayyun": 25, "mahabbah": 25, "prinsip": 30 },
                  "feedback": "Ihsan sejati tercermin ketika kesendirian tetap terjaga sama jujurnya dengan saat berada di keramaian.",
                  "nextStep": 2
                },
                {
                  "label": "B. Mencari jalan pintas karena beranggapan semua orang juga mungkin melakukannya.",
                  "delta": { "tabayyun": -15, "mahabbah": -15, "prinsip": -25 },
                  "feedback": "Menjadikan kebiasaan buruk orang lain sebagai pembenaran mengikis cahaya keimanan di hati."
                }
              ]
            },
            {
              "id": "s3",
              "scene": "Babak 3 — Mengubah Kesuksesan Menjadi Manfaat Sosial",
              "narasi": "Akhir pekan tiba; ada waktu luang selama dua jam sebelum sore.",
              "choices": [
                {
                  "label": "A. Meluangkan waktu membantu orang tua di rumah serta berbagi catatan ringkas dengan teman sekelas.",
                  "delta": { "tabayyun": 15, "mahabbah": 30, "prinsip": 20 },
                  "feedback": "Indahnya hidup bermakna terletak pada ibadah yang khusyuk berpadu dengan bakti tulus kepada sesama."
                },
                {
                  "label": "B. Menghabiskan seluruh waktu bergulir di media sosial tanpa jeda dan mengabaikan panggilan orang tua.",
                  "delta": { "tabayyun": -5, "mahabbah": -20, "prinsip": -10 },
                  "feedback": "Menelantarkan amanah kecil di rumah menjauhkan keberkahan ilmu dan makna hidup."
                }
              ]
            }
          ]
        },
        "urutan": 87,
        "aktif": true
      },
      {
        "id": "ak-antinifaq",
        "gameId": "akhlak",
        "modeKey": "dilema",
        "jenjang": "XII",
        "bab": 3,
        "materiId": "MAT-XII-03",
        "title": "Menjauhi Nifaq ‘Amali & Terapi Melunakkan Hati yang Keras",
        "data": {
          "title": "Menjauhi Nifaq ‘Amali & Terapi Melunakkan Hati yang Keras",
          "materiIds": ["MAT-XII-03"],
          "babLabel": "Kelas XII • Bab 3 (Munafik & Keras Hati Tak Akan Maju)",
          "intro": "Anda melihat anggota inti kepanitiaan kelas sering berjanji hadir namun ingkar tanpa kabar, lalu marah ketika diberi saran perbaikan.",
          "dalil": "QS. Al-Hadid [57]: 16 & HR. Bukhari — Dusta, ingkar janji, dan khianat adalah tanda nifaq; hati dilunakkan lewat dzikir dan menyayangi kaum lemah.",
          "steps": [
            {
              "id": "s1",
              "scene": "Babak 1 — Menjaga Integritas Janji & Ucapan",
              "narasi": "Anda sendiri sedang diberi amanah memegang dana kas kegiatan kelas sekaligus harus mengabarkan progres tepat waktu.",
              "choices": [
                {
                  "label": "A. Menyampaikan kondisi apa adanya secara jujur bila ada kendala, tidak menjanjikan hal di luar kesanggupan.",
                  "delta": { "tabayyun": 25, "mahabbah": 20, "prinsip": 30 },
                  "feedback": "Konsistensi ucapan dan perbuatan menjadi tameng utama dari sifat munafik.",
                  "nextStep": 1
                },
                {
                  "label": "B. Mengarang alasan terlambat agar terkesan selalu siap di hadapan pembina.",
                  "delta": { "tabayyun": -20, "mahabbah": -10, "prinsip": -25 },
                  "feedback": "Dusta kecil demi pencitraan meruntuhkan kepercayaan jangka panjang dalam organisasi.",
                  "nextStep": 1
                }
              ]
            },
            {
              "id": "s2",
              "scene": "Babak 2 — Sikap Saat Menerima Kritik Tajam",
              "narasi": "Dalam evaluasi, pekerjaanmu dikritik oleh seorang anggota karena dinilai kurang teliti bagian publikasinya.",
              "choices": [
                {
                  "label": "A. Mendengarkan dengan lapang dada, berterima kasih atas masukan, dan langsung memperbaiki bagian yang kurang tepat.",
                  "delta": { "tabayyun": 25, "mahabbah": 25, "prinsip": 20 },
                  "feedback": "Hati yang lembut siap menerima kebenaran dari siapa pun dan berkembang lebih cepat.",
                  "nextStep": 2
                },
                {
                  "label": "B. Bersikap defensif dan membalas mencari-cari kesalahan pengkritik di masa lalu.",
                  "delta": { "tabayyun": -15, "mahabbah": -20, "prinsip": -15 },
                  "feedback": "Keras hati menutup peluang kemajuan diri dan memperpanjang konflik tim."
                }
              ]
            },
            {
              "id": "s3",
              "scene": "Babak 3 — Amalan Pelunak Hati dalam Keseharian",
              "narasi": "Pembina mengajak kelas mengadakan kegiatan penutup semester yang menumbuhkan kelembutan nurani.",
              "choices": [
                {
                  "label": "A. Menginisiasi tadabbur Al-Qur’an bersama dilanjutkan aksi nyata santunan yatim/dhuafa sekitar sekolah.",
                  "delta": { "tabayyun": 15, "mahabbah": 30, "prinsip": 20 },
                  "feedback": "Tepat sekali! Dzikir, tadabbur Al-Qur’an, dan menyayangi anak yatim adalah terapi Nabi Saw. melembutkan hati."
                },
                {
                  "label": "B. Mengadakan pesta hura-hura tanpa agenda refleksi maupun kepedulian sosial.",
                  "delta": { "tabayyun": 0, "mahabbah": -15, "prinsip": -10 },
                  "feedback": "Hiburan berlebihan tanpa kepekaan sosial berisiko mengeraskan kepekaan hati."
                }
              ]
            }
          ]
        },
        "urutan": 88,
        "aktif": true
      },
      {
        "id": "ak-kalam-org",
        "gameId": "akhlak",
        "modeKey": "dilema",
        "jenjang": "XII",
        "bab": 8,
        "materiId": "MAT-XII-07,MAT-XII-08",
        "title": "Adab Dialog Ilmu Kalam & Musyawarah Inovatif Berorganisasi",
        "data": {
          "title": "Adab Dialog Ilmu Kalam & Musyawarah Inovatif Berorganisasi",
          "materiIds": ["MAT-XII-07", "MAT-XII-08"],
          "babLabel": "Kelas XII • Bab 7 (Ilmu Kalam) & Bab 8 (Inovatif & Etika Berorganisasi)",
          "intro": "Rapat pengurus OSIS/Rohis terbelah dua kubu mengenai tema kajian keagamaan serta anggaran program inovasi literasi digital sekolah.",
          "dalil": "QS. Ali ‘Imran [3]: 159 — Kelembutan hati dan musyawarah (syura) mengikat persaudaraan dalam perbedaan pemikiran maupun organisasi.",
          "steps": [
            {
              "id": "s1",
              "scene": "Babak 1 — Menyikapi Perbedaan Paham Keagamaan Furu‘iyah",
              "narasi": "Di kolom diskusi anggota muncul perdebatan sengit mengenai pendapat ulama kalam klasik hingga ada yang mudah melabeli sesat.",
              "choices": [
                {
                  "label": "A. Menengahi secara santun bahwa khazanah Ahlussunnah wal Jamaah mengutamakan dalil, hormat pada ulama, dan dilarang bermudah takfir.",
                  "delta": { "tabayyun": 30, "mahabbah": 25, "prinsip": 25 },
                  "feedback": "Dewasa dalam beragama: memahami perbedaan pemikiran kalam secara ilmiah sambil merawat ukhuwah.",
                  "nextStep": 1
                },
                {
                  "label": "B. Memihak debat panas dengan komentar mengejek demi memenangkan kubu tertentu.",
                  "delta": { "tabayyun": -15, "mahabbah": -25, "prinsip": -10 },
                  "feedback": "Fanatisme tak beradab memecah ukhuwah Islamiyah dan menjauhi esensi tauhid."
                }
              ]
            },
            {
              "id": "s2",
              "scene": "Babak 2 — Memecah Kebuntuan Rapat dengan Musyawarah (Syura)",
              "narasi": "Dua tim mengajukan konsep kegiatan yang sama-sama bagus tetapi dana sekolah hanya mencukupi satu program besar.",
              "choices": [
                {
                  "label": "A. Mengajak kedua tim berinovasi menggabungkan kekuatan kedua gagasan agar lebih hemat biaya dan berdampak bagi seluruh siswa.",
                  "delta": { "tabayyun": 20, "mahabbah": 25, "prinsip": 25 },
                  "feedback": "Sikap inovatif dan syura melahirkan kolaborasi menang-menang (*win-win*) penuh kemaslahatan.",
                  "nextStep": 2
                },
                {
                  "label": "B. Memaksakan voting cepat dengan memboikot usulan kubu seberang.",
                  "delta": { "tabayyun": -5, "mahabbah": -20, "prinsip": -15 },
                  "feedback": "Pemaksaan kehendak melemahkan rasa memiliki tim terhadap keputusan bersama."
                }
              ]
            },
            {
              "id": "s3",
              "scene": "Babak 3 — Amanah & Transparansi Laporan Usai Acara",
              "narasi": "Kegiatan inovasi literasi sukses terlaksana. Masih tersisa sisa anggaran panitia sebesar Rp250.000.",
              "choices": [
                {
                  "label": "A. Melaporkan seluruh nota belanja secara terbuka kepada anggota serta mengembalikan sisa dana ke kas organisasi sesuai aturan.",
                  "delta": { "tabayyun": 25, "mahabbah": 20, "prinsip": 30 },
                  "feedback": "Amanah transparansi menjaga kepercayaan seluruh warga sekolah terhadap generasi pemimpin muda."
                },
                {
                  "label": "B. Membagi diam-diam sisa kas untuk jajan tim inti tanpa dicatat dalam laporan.",
                  "delta": { "tabayyun": -20, "mahabbah": -15, "prinsip": -30 },
                  "feedback": "Menyalahgunakan sisa amanah organisasi merusak integritas pribadi maupun nama baik lembaga."
                }
              ]
            }
          ]
        },
        "urutan": 89,
        "aktif": true
      },
      {
        "id": "ord-kulliyatu",
        "gameId": "fikih",
        "modeKey": "susun",
        "jenjang": "X",
        "bab": 9,
        "materiId": "MAT-X-09",
        "title": "Urutan Prioritas 5 Prinsip Al-Kulliyatu Al-Khamsah (Maqashid Syariah)",
        "data": {
          "title": "Urutan Prioritas 5 Prinsip Al-Kulliyatu Al-Khamsah (Maqashid Syariah)",
          "animType": "faraid",
          "info": "Susun urutan 5 pokok perlindungan syariat Islam dari prioritas paling tinggi (Agama hingga Harta) menurut Imam Al-Ghazali dan Asy-Syathibi (Kelas X Bab 9).",
          "steps": [
            "Hifdzud-Din (Menjaga Kesucian Agama & Kebebasan Akidah)",
            "Hifdzun-Nafs (Menjaga Keselamatan Jiwa & Raga Manusia)",
            "Hifdzul-‘Aql (Menjaga Akal Sehat dari Khamr, Narkoba & Hoaks)",
            "Hifdzun-Nasl (Menjaga Keturunan & Kehormatan Diri)",
            "Hifdzul-Mal (Menjaga Harta Halal, Amanah & Bebas Riba)"
          ]
        },
        "urutan": 90,
        "aktif": true
      },
      {
        "id": "ord-ijtihad",
        "gameId": "fikih",
        "modeKey": "susun",
        "jenjang": "XII",
        "bab": 9,
        "materiId": "MAT-XII-09",
        "title": "Hierarki Rujukan Hukum & Metode Ijtihad (Hadis Mu‘adz bin Jabal ra.)",
        "data": {
          "title": "Hierarki Rujukan Hukum & Metode Ijtihad (Hadis Mu‘adz bin Jabal ra.)",
          "animType": "ulama",
          "info": "Susun tahapan rujukan penetapan hukum Islam yang beradab dan ilmiah saat menjawab masalah kontemporer (Kelas XII Bab 9).",
          "steps": [
            "Al-Qur’anul Karim (Sumber Wahyu Utama & Mutlak)",
            "As-Sunnah / Hadis Shahih Nabi Muhammad Saw.",
            "Ijma‘ (Kesepakatan Ulama Mujtahid Secara Kolektif)",
            "Qiyas (Menganalogikan Hukum Masalah Baru karena Kesamaan ‘Illat)",
            "Maslahah Mursalah & ‘Urf Baik (Kemaslahatan Umum yang Tidak Bertentangan Dalil)"
          ]
        },
        "urutan": 91,
        "aktif": true
      },
      {
        "id": "vf-7",
        "gameId": "fikih",
        "modeKey": "vonis",
        "jenjang": "X",
        "bab": 9,
        "materiId": "MAT-X-09",
        "title": "[X Bab 9] Pelajar berkendara motor kebut-kebutan tanpa helm demi konten media sosial.",
        "data": {
          "animType": "shalat",
          "kasus": "[Kelas X Bab 9 • Al-Kulliyatu Al-Khamsah] Seorang pelajar berkendara motor tanpa helm sambil balapan di jalan umum demi konten media sosial. Prinsip Maqashid Syariah manakah yang paling dilanggar langsung?",
          "opsi": [
            "Hifdzun-Nafs (Kewajiban menjaga keselamatan jiwa)",
            "Hifdzul-Mal semata (pengeluaran bensin)",
            "Sunnah Muakkad tanpa dampak hukum",
            "Boleh selama belum terjadi kecelakaan"
          ],
          "correctIdx": 0,
          "alasan": "Membahayakan keselamatan diri dan pengguna jalan lain melanggar prinsip Hifdzun-Nafs (perlindungan jiwa) dalam Al-Kulliyatu Al-Khamsah."
        },
        "urutan": 92,
        "aktif": true
      },
      {
        "id": "vf-8",
        "gameId": "fikih",
        "modeKey": "vonis",
        "jenjang": "X",
        "bab": 9,
        "materiId": "MAT-X-09",
        "title": "[X Bab 9] Menggunakan uang iuran SPP untuk taruhan slot/judi online.",
        "data": {
          "animType": "faraid",
          "kasus": "[Kelas X Bab 9 • Al-Kulliyatu Al-Khamsah] Seorang pelajar menyalahgunakan uang pembayaran SPP dari orang tua untuk ikut taruhan judi daring (maysir). Bagaimanakah statusnya menurut Maqashid Syariah?",
          "opsi": [
            "Haram — Melanggar Hifdzul-Mal (harta) & amanah orang tua",
            "Mubah apabila berharap menang untuk membayar SPP",
            "Makruh ringan tanpa konsekuensi dosa",
            "Sah sebagai ikhtiar keuangan mandiri"
          ],
          "correctIdx": 0,
          "alasan": "Judi daring haram tegas dan melanggar Hifdzul-Mal serta mengkhianati amanah orang tua sekaligus merusak akal serta kehormatan keluarga."
        },
        "urutan": 93,
        "aktif": true
      },
      {
        "id": "vf-9",
        "gameId": "fikih",
        "modeKey": "vonis",
        "jenjang": "XII",
        "bab": 9,
        "materiId": "MAT-XII-09",
        "title": "[XII Bab 9] Konten kreator tanpa ilmu ushul fikih mengeluarkan vonis haram/kafir sepihak.",
        "data": {
          "animType": "ulama",
          "kasus": "[Kelas XII Bab 9 • Ijtihad] Seseorang di media sosial yang tidak menguasai bahasa Arab, tafsir, hadis, maupun ushul fikih merasa berhak berijtihad sendiri melabeli produk dan golongan lain haram/sesat. Bagaimana kedudukan ijtihadnya?",
          "opsi": [
            "Tidak Sah sebagai Ijtihad (Menyalahi Syarat Mujtahid & Adab Ilmu)",
            "Sah karena bebas berpendapat di era digital",
            "Wajib diikuti selama pengikutnya ratusan ribu",
            "Mendapat dua pahala mutlak seperti imam mujtahid"
          ],
          "correctIdx": 0,
          "alasan": "Berijtihad mensyaratkan keahlian bahasa Arab, Al-Qur’an, Sunnah, Ijma‘, Qiyas, dan Maqashid Syariah; masalah kontemporer sepatutnya merujuk ijtihad jama‘i lembaga ulama."
        },
        "urutan": 94,
        "aktif": true
      },
      {
        "id": "vf-10",
        "gameId": "fikih",
        "modeKey": "vonis",
        "jenjang": "XII",
        "bab": 9,
        "materiId": "MAT-XII-09",
        "title": "[XII Bab 9] Lembaga fatwa menetapkan hukum zakat penghasilan & transaksi dompet digital syariah.",
        "data": {
          "animType": "faraid",
          "kasus": "[Kelas XII Bab 9 • Ijtihad Jama‘i] Para ulama lintas keahlian bersidang menetapkan ketentuan zakat profesi (dianalogikan ke zakat hasil panen/emas) serta kebolehan dompet digital syariah bebas riba demi kemaslahatan umat. Metode apakah yang digunakan?",
          "opsi": [
            "Ijtihad Jama‘i melalui Qiyas & Maslahah Mursalah",
            "Mengada-ada hukum baru tanpa dalil",
            "Taklid buta menolak transaksi modern",
            "Bid‘ah terlarang dalam semua bentuk muamalah"
          ],
          "correctIdx": 0,
          "alasan": "Dalam muamalah kontemporer, lembaga ulama menerapkan Ijtihad Jama‘i menggunakan metode Qiyas (kesamaan ‘illat) dan Maslahah Mursalah selaras Al-Qur’an & Sunnah."
        },
        "urutan": 95,
        "aktif": true
      },
      {
        "id": "ul-7",
        "gameId": "battle",
        "modeKey": "spi",
        "jenjang": "X",
        "bab": 5,
        "materiId": "MAT-X-05",
        "title": "Sultan Malik Al-Saleh (Samudra Pasai, Aceh)",
        "data": {
          "wilayah": "Samudra Pasai (Pesisir Aceh)",
          "era": "Abad ke-13 M (Kelas X Bab 5)",
          "tokoh": "Sultan Malik Al-Saleh (Merah Silu)",
          "strategi": "Membangun kerajaan maritim Islam pertama di Nusantara yang mengutamakan kejujuran dagang internasional dan pusat kajian ulama.",
          "karya": "Kesultanan Samudra Pasai & mata uang Dirham emas pertama Nusantara"
        },
        "urutan": 96,
        "aktif": true
      },
      {
        "id": "ul-8",
        "gameId": "battle",
        "modeKey": "spi",
        "jenjang": "X",
        "bab": 5,
        "materiId": "MAT-X-05",
        "title": "Syekh Maulana Malik Ibrahim (Sunan Gresik, Jawa Timur)",
        "data": {
          "wilayah": "Pesisir Utara Jawa (Gresik)",
          "era": "Awal Abad ke-15 M (Kelas X Bab 5)",
          "tokoh": "Maulana Malik Ibrahim (Sunan Gresik)",
          "strategi": "Berdakwah penuh kasih sayang melalui pengobatan gratis, pengajaran teknik pengairan pertanian, serta perdagangan adil tanpa diskriminasi kasta.",
          "karya": "Perintis pesantren & dakwah kemasyarakatan awal di Pulau Jawa"
        },
        "urutan": 97,
        "aktif": true
      },
      {
        "id": "ul-9",
        "gameId": "battle",
        "modeKey": "spi",
        "jenjang": "XI",
        "bab": 10,
        "materiId": "MAT-XI-10",
        "title": "Jamaluddin Al-Afghani (Kebangkitan Modern Dunia Islam)",
        "data": {
          "wilayah": "Afganistan, Iran, India, Mesir & Paris",
          "era": "Abad ke-19 M (Kelas XI Bab 10)",
          "tokoh": "Sayyid Jamaluddin Al-Afghani",
          "strategi": "Menggerakkan solidaritas Pan-Islamisme melawan kolonialisme Barat sekaligus membangkitkan kembali nalar ilmiah dan keberanian ijtihad umat.",
          "karya": "Jurnal Al-‘Urwah al-Wutsqa & gagasan kemerdekaan umat Islam modern"
        },
        "urutan": 98,
        "aktif": true
      },
      {
        "id": "ul-10",
        "gameId": "battle",
        "modeKey": "spi",
        "jenjang": "XI",
        "bab": 10,
        "materiId": "MAT-XI-10",
        "title": "Syekh Muhammad Abduh & Rasyid Ridha (Mesir)",
          "data": {
          "wilayah": "Kairo (Universitas Al-Azhar, Mesir)",
          "era": "Abad ke-19–20 M (Kelas XI Bab 10)",
          "tokoh": "Syekh Muhammad Abduh & Rasyid Ridha",
          "strategi": "Memodernisasi kurikulum pendidikan Islam agar selaras dengan sains rasional dan wahyu serta memberantas taklid buta.",
          "karya": "Tafsir Al-Manar, Risalah at-Tauhid & pembaruan Al-Azhar Kairo"
        },
        "urutan": 99,
        "aktif": true
      },
      {
        "id": "ul-11",
        "gameId": "battle",
        "modeKey": "spi",
        "jenjang": "XII",
        "bab": 5,
        "materiId": "MAT-XII-05",
        "title": "Pusat Ilmu Cordoba Andalusia (Benua Eropa)",
        "data": {
          "wilayah": "Cordoba & Granada (Andalusia, Eropa)",
          "era": "Abad ke-8–15 M (Kelas XII Bab 5)",
          "tokoh": "Ibnu Rusyd, Az-Zahrawi & Peradaban Cordoba",
          "strategi": "Membangun perpustakaan ratusan ribu kitab, penerjemahan karya sains, toleransi antarumat di Andalusia hingga memicu Renaisans Eropa.",
          "karya": "Masjid Agung Cordoba, Kitab At-Tashrif (Bedah) & Istana Alhambra"
        },
        "urutan": 100,
        "aktif": true
      },
      {
        "id": "ul-12",
        "gameId": "battle",
        "modeKey": "spi",
        "jenjang": "XII",
        "bab": 5,
        "materiId": "MAT-XII-05",
        "title": "Jejak Muslim Makassar & Masjid Adelaide (Benua Australia)",
        "data": {
          "wilayah": "Australia Utara & Adelaide (Australia Selatan)",
          "era": "Abad ke-18–19 M (Kelas XII Bab 5)",
          "tokoh": "Pelaut Makassar & Penunggang Unta Muslim (Afghan)",
          "strategi": "Menjalin persahabatan budaya damai dengan suku Aborigin serta berjasa membuka jalur transportasi pedalaman Australia.",
          "karya": "Masjid Sentral Adelaide (1888) — salah satu masjid tertua di Australia"
        },
        "urutan": 101,
        "aktif": true
      },
      {
        "id": "ul-13",
        "gameId": "battle",
        "modeKey": "spi",
        "jenjang": "XII",
        "bab": 10,
        "materiId": "MAT-XII-10",
        "title": "HOS Tjokroaminoto & Sarekat Islam (Indonesia)",
        "data": {
          "wilayah": "Surakarta & Surabaya (Pergerakan Nasional)",
          "era": "Awal Abad ke-20 M (1905–1920-an) (Kelas XII Bab 10)",
          "tokoh": "H. Samanhudi & HOS Tjokroaminoto (Sarekat Islam)",
          "strategi": "Menghimpun kekuatan ekonomi pedagang pribumi dan mencetak kader pemimpin bangsa dari berbagai kalangan.",
          "karya": "Kebangkitan ekonomi pribumi & organisasi massa nasional pertama di Hindia Belanda"
        },
        "urutan": 102,
        "aktif": true
      },
      {
        "id": "ul-14",
        "gameId": "battle",
        "modeKey": "spi",
        "jenjang": "XII",
        "bab": 10,
        "materiId": "MAT-XII-10",
        "title": "KH. Zamzam, A. Hassan & Persatuan Islam / PERSIS",
        "data": {
          "wilayah": "Bandung (Jawa Barat)",
          "era": "1923–Kemerdekaan (Kelas XII Bab 10)",
          "tokoh": "KH. Zamzam & Ahmad Hassan (PERSIS)",
          "strategi": "Penguatan pemikiran Islam berbasis Al-Qur’an & Hadis shahih melalui diskusi ilmiah, pesantren, serta penerbitan majalah dakwah.",
          "karya": "Majalah Pembela Islam, Tafsir Al-Furqan & kaderisasi intelektual bangsa"
        },
        "urutan": 103,
        "aktif": true
      },
      {
        "id": "ul-15",
        "gameId": "battle",
        "modeKey": "spi",
        "jenjang": "XII",
        "bab": 10,
        "materiId": "MAT-XII-10",
        "title": "Organisasi Islam Daerah: PERTI, Al-Washliyah & Nahdlatul Wathan",
        "data": {
          "wilayah": "Sumatra Barat, Sumatra Utara & Nusa Tenggara Barat",
          "era": "1928–1953 Hingga Kini (Kelas XII Bab 10)",
          "tokoh": "Syekh Sulaiman Ar-Rasuli, H. Abdurrahman Syihab & TGKH Zainuddin Abdul Madjid",
          "strategi": "Mendirikan ribuan madrasah, pesantren, layanan sosial, dan memupuk semangat cinta tanah air dalam bingkai NKRI.",
          "karya": "Jaringan madrasah-pesantren Nusantara penopang ukhuwah wathaniyah"
        },
        "urutan": 104,
        "aktif": true
      },
      {
        "id": "aq-32",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 1,
        "materiId": "MAT-X-01",
        "title": "[HOTS] Pelajar rajin mengerjakan tugas tanpa menunggu disorot kamera mencerminkan QS. At-Taubah: 105 karena...",
        "data": {
          "q": "Pelajar yang sungguh-sungguh menyelesaikan proyek sosial meski tidak diliput media mencerminkan QS. At-Taubah: 105 karena...",
          "opsi": [
            "Allah Swt., Rasul-Nya, dan orang beriman kelak menyaksikan kesungguhan amal ikhlasnya",
            "Hanya manusia yang memberi penilaian akhir",
            "Ketulusan kerja tidak berpengaruh terhadap hasil",
            "Amal baru sah apabila diunggah ke media sosial"
          ],
          "ans": 0,
          "info": "Etos kerja Islami berorientasi pada kualitas terbaik dan keikhlasan di hadapan Allah Swt. (Meaningful Learning)."
        },
        "urutan": 105,
        "aktif": true
      },
      {
        "id": "aq-33",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 1,
        "materiId": "MAT-X-01",
        "title": "Menurut QS. Al-Maidah [5]: 48, sikap paling bijak menyikapi perbedaan pendapat di antara sesama dalam hal kebaikan ialah...",
        "data": {
          "q": "Menurut QS. Al-Maidah [5]: 48, sikap paling bijak menyikapi perbedaan di masyarakat ialah...",
          "opsi": [
            "Menghindari pertengkaran sia-sia dan berlomba membuktikan karya kebaikan nyata (fastabiqul khairat)",
            "Saling meremehkan sampai pihak lain menyerah",
            "Menghentikan kerja sama sosial lintas kelompok",
            "Menunggu perintah tanpa berinisiatif"
          ],
          "ans": 0,
          "info": "Fastabiqul khairat mendorong energi kompetisi sehat menuju manfaat bersama."
        },
        "urutan": 106,
        "aktif": true
      },
      {
        "id": "aq-34",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 2,
        "materiId": "MAT-X-02",
        "title": "Berapa jumlah cabang keimanan (Syu‘abul Iman) yang diriwayatkan Imam Al-Baihaqi dari sabda Nabi Saw.?",
        "data": {
          "q": "Dalam kitab Syu‘abul Iman karya Imam Al-Baihaqi, cabang-cabang keimanan yang dirangkum dari hadis Nabi Saw. berjumlah...",
          "opsi": [
            "77 cabang iman (hati, lisan, dan anggota badan)",
            "12 cabang iman semata",
            "25 cabang yang khusus bagi ulama",
            "3 cabang lisan saja"
          ],
          "ans": 0,
          "info": "Syu‘abul Iman mengajarkan keutuhan akidah dari cabang tertinggi (tauhid) hingga terendah (menyingkirkan gangguan di jalan)."
        },
        "urutan": 107,
        "aktif": true
      },
      {
        "id": "aq-35",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 2,
        "materiId": "MAT-X-02",
        "title": "Menyingkirkan duri/pecahan kaca dari jalan sekolah agar teman tidak celaka termasuk Syu‘abul Iman dimensi...",
        "data": {
          "q": "Menyingkirkan pecahan kaca dari jalan sekolah agar warga sekolah selamat termasuk wujud Syu‘abul Iman ranah...",
          "opsi": [
            "Amal bil Arkan (perbuatan nyata anggota badan penuh kasih sayang)",
            "Tashdiq bil Qalbi tanpa tindakan",
            "Pencitraan sosial semata",
            "Sekadar kewajiban petugas kebersihan"
          ],
          "ans": 0,
          "info": "Kepedulian terhadap keselamatan dan kenyamanan sesama adalah bukti iman yang nyata (KBC)."
        },
        "urutan": 108,
        "aktif": true
      },
      {
        "id": "aq-36",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 3,
        "materiId": "MAT-X-03",
        "title": "Membeli barang mewah hanya demi gengsi dan pamer hingga melampaui kebutuhan wajar disebut perilaku...",
        "data": {
          "q": "Menghamburkan harta untuk hal tidak perlu demi pamer (flexing) agar dipuji mewah termasuk sifat tercela...",
          "opsi": [
            "Israf / Tabdzir dan Takabur",
            "Qana‘ah dan Syukur",
            "Zuhud dan Tawadhu‘",
            "Tawakal dan Amanah"
          ],
          "ans": 0,
          "info": "Islam menganjurkan gaya hidup sederhana, bersyukur, dan mengalihkan kelebihan harta untuk kemanfaatan."
        },
        "urutan": 109,
        "aktif": true
      },
      {
        "id": "aq-37",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 3,
        "materiId": "MAT-X-03",
        "title": "Obat batin paling efektif apabila melihat teman meraih prestasi atau rezeki agar terhindar dari penyakit hasad adalah...",
        "data": {
          "q": "Sikap hati paling tepat ketika melihat teman berprestasi agar selamat dari hasad (dengki) ialah...",
          "opsi": [
            "Mendoakan keberkahan untuknya dan menjadikan capaian tersebut motivasi kebaikan (ghibthah)",
            "Mencari-cari kekurangannya di belakang",
            "Menyebar isu negatif atas keberhasilannya",
            "Berhenti berteman dengannya"
          ],
          "ans": 0,
          "info": "Ghibthah yang sehat memicu semangat berprestasi tanpa mengharapkan nikmat orang lain hilang."
        },
        "urutan": 110,
        "aktif": true
      },
      {
        "id": "aq-38",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 4,
        "materiId": "MAT-X-04",
        "title": "Mengapa transaksi pinjaman online (pinjol) ilegal berbunga tinggi berlipat dilarang keras dalam fikih muamalah?",
        "data": {
          "q": "Mengapa pinjaman uang dengan bunga berbunga (riba nasi’ah) berlipat ganda sangat membahayakan menurut syariat?",
          "opsi": [
            "Menimbulkan kezaliman ekonomi yang menindas pihak membutuhkan dan mengandung riba haram",
            "Memperkuat solidaritas tolong-menolong",
            "Membagi risiko usaha secara adil",
            "Meringankan beban pengembalian peminjam"
          ],
          "ans": 0,
          "info": "Ekonomi syariah hadir membawa keadilan transaksi berbasis kerja sama (ta‘awun) tanpa penindasan riba."
        },
        "urutan": 111,
        "aktif": true
      },
      {
        "id": "aq-39",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 4,
        "materiId": "MAT-X-04",
        "title": "Dalam asuransi syariah (takaful), kedudukan perusahaan pengelola terhadap dana tabarru‘ peserta adalah sebagai...",
        "data": {
          "q": "Dalam sistem asuransi syariah (takaful), dana iuran peserta dihimpun dengan akad...",
          "opsi": [
            "Tabarru‘ (hibah dana tolong-menolong antarsesama peserta)",
            "Judi (maysir) spekulasi musibah",
            "Bunga pinjaman tetap",
            "Transaksi gharar tidak transparan"
          ],
          "ans": 0,
          "info": "Takaful mengubah hubungan jual-beli risiko menjadi solidaritas tolong-menolong penuh kasih sayang."
        },
        "urutan": 112,
        "aktif": true
      },
      {
        "id": "aq-40",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 5,
        "materiId": "MAT-X-05",
        "title": "Kerajaan Islam tertua di Indonesia yang berdiri di pesisir utara Sumatra pada abad ke-13 M dengan Sultan Malik Al-Saleh adalah...",
        "data": {
          "q": "Kesultanan Islam awal di pesisir Aceh abad ke-13 M yang dikenal melalui makam Sultan Malik Al-Saleh ialah...",
          "opsi": [
            "Kesultanan Samudra Pasai",
            "Kesultanan Ternate",
            "Kesultanan Gowa-Tallo",
            "Kesultanan Banjar"
          ],
          "ans": 0,
          "info": "Samudra Pasai membuktikan penyebaran Islam di Nusantara berlangsung damai lewat jalur pelabuhan dagang."
        },
        "urutan": 113,
        "aktif": true
      },
      {
        "id": "aq-41",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 5,
        "materiId": "MAT-X-05",
        "title": "Mengapa akhlak jujur para pedagang Muslim awal sangat berpengaruh menarik penduduk Nusantara memeluk Islam?",
        "data": {
          "q": "Mengapa kejujuran para pedagang Muslim awal di pelabuhan Nusantara cepat menarik simpati masyarakat lokal?",
          "opsi": [
            "Keteladanan amanah, keadilan timbangan, dan keramahan mereka langsung dirasakan manfaatnya dalam kehidupan sehari-hari",
            "Karena memaksakan pajak tinggi bagi penduduk",
            "Karena menutup pelabuhan dari bangsa lain",
            "Karena hanya berdagang dengan kalangan bangsawan"
          ],
          "ans": 0,
          "info": "Dakwah bil hal (keteladanan akhlak nyata) lebih menyentuh hati dibandingkan retorika semata."
        },
        "urutan": 114,
        "aktif": true
      },
      {
        "id": "aq-42",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 6,
        "materiId": "MAT-X-06",
        "title": "Batasan pergaulan sehat (healthy boundaries) antara siswa putra dan putri yang diajarkan Islam meliputi...",
        "data": {
          "q": "Contoh menjaga batas pergaulan sehat di era digital demi menghindari perbuatan mendekati zina (QS. Al-Isra’: 32) ialah...",
          "opsi": [
            "Menjaga pandangan, menutup aurat, menghindari khalwat (berduaan), dan berkomunikasi seperlunya secara sopan",
            "Memutus seluruh kerja sama kelompok pembelajaran di kelas",
            "Mengirim pesan pribadi larut malam tanpa keperluan jelas",
            "Mengikuti tren pacaran agar dianggap modern"
          ],
          "ans": 0,
          "info": "Islam memuliakan kehormatan laki-laki dan perempuan dengan mengatur pergaulan yang aman dari fitnah."
        },
        "urutan": 115,
        "aktif": true
      },
      {
        "id": "aq-43",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 6,
        "materiId": "MAT-X-06",
        "title": "Dampak sosial jangka panjang perbuatan zina terhadap kehormatan dan nasab keluarga adalah...",
        "data": {
          "q": "Dampak besar perbuatan zina terhadap tatanan keluarga dan kemasyarakatan yang dicegah keras oleh syariat ialah...",
          "opsi": [
            "Rusaknya garis keturunan (nasab), menyebarnya penyakit menular seksual, serta hilangnya kehormatan keluarga",
            "Menguatnya ikatan pernikahan resmi",
            "Meningkatnya kesejahteraan sosial",
            "Terjaganya kejelasan ahli waris"
          ],
          "ans": 0,
          "info": "Menjaga Hifdzun-Nasl (keturunan yang sah dan terhormat) melindungi masa depan anak serta keluarga."
        },
        "urutan": 116,
        "aktif": true
      },
      {
        "id": "aq-44",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 7,
        "materiId": "MAT-X-07",
        "title": "Menurut QS. Ali ‘Imran [3]: 31, bukti paling nyata seseorang mencintai Allah Swt. (mahabbatullah) ialah...",
        "data": {
          "q": "Dalam QS. Ali ‘Imran [3]: 31, tanda nyata seseorang benar-benar mencintai Allah Swt. ialah...",
          "opsi": [
            "Mengikuti teladan akhlak dan ajaran Rasulullah Saw. dalam kehidupan sehari-hari",
            "Sekadar mengaku cinta tanpa menjalankan perintah agama",
            "Mengisolasi diri dari tanggung jawab belajar",
            "Menghakimi orang lain yang berbeda"
          ],
          "ans": 0,
          "info": "Cinta sejati kepada Allah dibuktikan dengan keteladanan mengikuti sunnah Rasul yang penuh rahmat."
        },
        "urutan": 117,
        "aktif": true
      },
      {
        "id": "aq-45",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 7,
        "materiId": "MAT-X-07",
        "title": "Mengapa tawakal kepada Allah Swt. harus didahului oleh ikhtiar maksimal terlebih dahulu?",
        "data": {
          "q": "Dalam tuntunan hadis Nabi Saw. kepada pemilik unta (\"Ikatlah untamu lalu bertawakallah\"), tawakal bermakna...",
          "opsi": [
            "Menyerahkan hasil kepada Allah Swt. setelah mencurahkan seluruh ikhtiar dan doa terbaik",
            "Membiarkan urusan terbengkalai tanpa rencana",
            "Mengandalkan keberuntungan tanpa usaha belajar",
            "Menolak berobat ketika sakit"
          ],
          "ans": 0,
          "info": "Ikhtiar adalah sebab lahiriah yang dicintai Allah, sedangkan tawakal menenangkan hati terhadap ketetapan-Nya."
        },
        "urutan": 118,
        "aktif": true
      },
      {
        "id": "aq-46",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 8,
        "materiId": "MAT-X-08",
        "title": "Apa perbedaan mendasar antara keberanian terpuji (syaja‘ah) dengan sikap gegabah (tahawwur)?",
        "data": {
          "q": "Manakah perbedaan paling tepat antara keberanian terpuji (syaja‘ah) dan sikap nekat/gegabah (tahawwur)?",
          "opsi": [
            "Syaja‘ah berlandaskan akal sehat, pertimbangan maslahat, dan membela kebenaran secara santun",
            "Syaja‘ah selalu menggunakan kekerasan fisik di jalanan",
            "Gegabah berarti malu bertanya di kelas",
            "Keduanya sama-sama mengutamakan emosi sesaat"
          ],
          "ans": 0,
          "info": "Keberanian sejati ialah tetap berpegang pada kebenaran dengan kepala dingin dan penuh kasih sayang."
        },
        "urutan": 119,
        "aktif": true
      },
      {
        "id": "aq-47",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 8,
        "materiId": "MAT-X-08",
        "title": "Mengapa pengendalian nafsu (mujahadah an-nafs) penting saat terjadi kesalahpahaman di grup chat sekolah?",
        "data": {
          "q": "Bagaimana wujud mujahadah an-nafs (pengendalian diri) ketika terpicu komentar memancing emosi di grup WhatsApp?",
          "opsi": [
            "Menahan diri tidak membalas saat marah, menenangkan hati, lalu mengklarifikasi baik-baik secara pribadi",
            "Langsung mengetik balasan kasar dengan huruf kapital",
            "Membuat status sindiran untuk mempermalukan teman",
            "Keluar dari grup sambil memblokir semua anggota"
          ],
          "ans": 0,
          "info": "Jihad terbesar pelajar hari ini adalah mengendalikan hawa nafsu jari dan amarah demi menjaga kedamaian."
        },
        "urutan": 120,
        "aktif": true
      },
      {
        "id": "aq-48",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 9,
        "materiId": "MAT-X-09",
        "title": "Kewajiban menunaikan shalat, zakat, dan melindungi tempat ibadah termasuk penerapan prinsip Maqashid Syariah yakni...",
        "data": {
          "q": "Menjaga kelestarian ibadah, akidah, serta menghormati kebebasan beragama termasuk perwujudan prinsip...",
          "opsi": [
            "Hifdzud-Din (Menjaga Agama)",
            "Hifdzul-Mal (Menjaga Harta)",
            "Hifdzun-Nasl (Menjaga Keturunan)",
            "Hifdzul-Bi’ah semata"
          ],
          "ans": 0,
          "info": "Hifdzud-Din menempati urutan teratas tujuan syariat untuk menuntun seluruh aspek kehidupan manusia."
        },
        "urutan": 121,
        "aktif": true
      },
      {
        "id": "aq-49",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 9,
        "materiId": "MAT-X-09",
        "title": "Menuntut ilmu pengetahuan, membudayakan literasi, serta menjauhi berita bohong (hoaks) mendukung prinsip...",
        "data": {
          "q": "Memelihara daya nalar kritis, rajin belajar, dan menjauhi racun pikiran seperti hoaks merupakan realisasi prinsip...",
          "opsi": [
            "Hifdzul-‘Aql (Memelihara Akal Sehat)",
            "Hifdzul-Mal",
            "Hifdzun-Nafs fisik saja",
            "Sikap pasif"
          ],
          "ans": 0,
          "info": "Akal sehat menjadi syarat pembebanan taklif syariat sekaligus motor lahirnya inovasi kebaikan."
        },
        "urutan": 122,
        "aktif": true
      },
      {
        "id": "aq-50",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 10,
        "materiId": "MAT-X-10",
        "title": "Walisongo yang berdakwah di Demak–Kudus dan menghormati warga sekitar dengan tidak menyembelih sapi ialah...",
        "data": {
          "q": "Siapakah tokoh Walisongo yang meneladankan toleransi budaya tinggi dengan menganjurkan penyembelihan kerbau demi menghormati tradisi setempat di Kudus?",
          "opsi": [
            "Sunan Kudus (Ja‘far Shadiq)",
            "Sunan Muria",
            "Sunan Gresik",
            "Sunan Gunung Jati"
          ],
          "ans": 0,
          "info": "Keteladanan Sunan Kudus mengajarkan empati, kebijaksanaan kultural, dan dakwah penuh kasih sayang (KBC)."
        },
        "urutan": 123,
        "aktif": true
      },
      {
        "id": "aq-51",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "X",
        "bab": 10,
        "materiId": "MAT-X-10",
        "title": "Tembang Jawa bernuansa tauhid seperti \"Ilir-ilir\" dimanfaatkan sebagai media dakwah santun oleh...",
        "data": {
          "q": "Tembang macapat & suluk \"Ilir-ilir\" yang sarat pesan tasawuf pembersihan hati dipopulerkan oleh...",
          "opsi": [
            "Sunan Kalijaga",
            "Sunan Ampel",
            "Sunan Drajat",
            "Maulana Malik Ibrahim"
          ],
          "ans": 0,
          "info": "Sunan Kalijaga menyentuh hati masyarakat melalui kesenian yang mudah dicerna dan damai."
        },
        "urutan": 124,
        "aktif": true
      },
      {
        "id": "aq-52",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 1,
        "materiId": "MAT-XI-01",
        "title": "Dalam QS. Ar-Rahman [55]: 33, manusia ditantang menembus penjuru langit dan bumi dengan syarat memiliki...",
        "data": {
          "q": "Kata \"Sulthan\" dalam QS. Ar-Rahman [55]: 33 tentang menembus penjuru langit dan bumi dimaknai para mufasir sebagai...",
          "opsi": [
            "Penguasaan ilmu pengetahuan dan teknologi (IPTEK) yang dilandasi iman",
            "Kekuatan senjata perang semata",
            "Kekayaan harta benda tanpa riset",
            "Kesaktian magis di luar nalar"
          ],
          "ans": 0,
          "info": "Al-Qur’an memotivasi pelajar Muslim meneliti sains antariksa maupun teknologi modern untuk kemaslahatan."
        },
        "urutan": 125,
        "aktif": true
      },
      {
        "id": "aq-53",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 1,
        "materiId": "MAT-XI-01",
        "title": "[HOTS] Cara menerapkan berpikir kritis Ulul Albab saat memakai Artificial Intelligence (AI) untuk tugas sekolah adalah...",
        "data": {
          "q": "Etika berpikir kritis Ulul Albab ketika memanfaatkan AI dalam mengerjakan tugas belajar adalah...",
          "opsi": [
            "Memakainya sebagai teman diskusi ide lalu memverifikasi rujukan dengan buku paket serta menyusun analisis orisinal",
            "Menyalin mentah seluruh teks AI tanpa membaca ulang kebenarannya",
            "Menjadikan AI pengganti seluruh aktivitas membaca Al-Qur’an",
            "Menggunakannya untuk mengedit bukti ujian"
          ],
          "ans": 0,
          "info": "Teknologi harus memperkuat kejujuran ilmiah dan nalar kritis pelajar, bukan menggantikan integritas."
        },
        "urutan": 126,
        "aktif": true
      },
      {
        "id": "aq-54",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 2,
        "materiId": "MAT-XI-02",
        "title": "Tiga wujud syukur nikmat menurut para ulama akhlak meliputi syukur dengan...",
        "data": {
          "q": "Agar nikmat Allah Swt. terus bertambah sesuai QS. Ibrahim: 7, wujud syukur lengkap mencakup dimensi...",
          "opsi": [
            "Keyakinan hati, ucapan hamdalah lisan, dan memanfaatkan nikmat pada jalan kebaikan",
            "Ucapan lisan saja tanpa tindakan nyata",
            "Menyimpan nikmat untuk kepentingan pribadi saja",
            "Memamerkan fasilitas hidup kepada teman"
          ],
          "ans": 0,
          "info": "Syukur terbaik atas nikmat ilmu dan gadget ialah menggunakannya untuk karya bermanfaat dan membantu sesama."
        },
        "urutan": 127,
        "aktif": true
      },
      {
        "id": "aq-55",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 2,
        "materiId": "MAT-XI-02",
        "title": "Keutamaan menutupi aib saudara sesama Muslim menurut sabda Nabi Saw. adalah...",
        "data": {
          "q": "Ganjaran mulia bagi seorang Muslim yang menjaga kehormatan dan menutupi aib saudaranya ialah...",
          "opsi": [
            "Allah Swt. akan menutupi aibnya di dunia maupun pada hari kiamat",
            "Menjadi populer di media sosial sekolah",
            "Terbebas dari kewajiban menasihati sama sekali",
            "Memperoleh imbalan materi dari teman"
          ],
          "ans": 0,
          "info": "Menutupi aib berarti menasihati secara empat mata penuh kasih sayang, bukan mempermalukan di publik."
        },
        "urutan": 128,
        "aktif": true
      },
      {
        "id": "aq-56",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 3,
        "materiId": "MAT-XI-03",
        "title": "Kaidah fikih \"Kullu muskirin khamrun wa kullu khamrin haramun\" menegaskan tentang narkotika & zat adiktif bahwa...",
        "data": {
          "q": "Hadis \"Kullu muskirin khamrun wa kullu khamrin haramun\" berarti...",
          "opsi": [
            "Setiap zat yang memabukkan atau merusak kesadaran akal termasuk khamr dan hukumnya haram",
            "Zat adiktif hanya makruh bila sedikit",
            "Narkotika tidak disebut dalam hadis sehingga bebas dicoba",
            "Khamr hanya mencakup minuman anggur kuno"
          ],
          "ans": 0,
          "info": "Islam menutup rapat pintu konsumsi miras, oplosan, maupun narkotika demi melindungi generasi muda."
        },
        "urutan": 129,
        "aktif": true
      },
      {
        "id": "aq-57",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 3,
        "materiId": "MAT-XI-03",
        "title": "Langkah pencegahan paling efektif memutus rantai tawuran pelajar antar-SMA di lingkungan sekolah adalah...",
        "data": {
          "q": "Strategi pencegahan konflik antarsekolah berbasis ukhuwah dan KBC yang paling berdampak ialah...",
          "opsi": [
            "Menggelar kolaborasi OSIS/olahraga/seni lintas sekolah serta edukasi kendali emosi dan tabayyun",
            "Membalas provokasi di media sosial secara kompak",
            "Membawa benda berbahaya sebagai antisipasi",
            "Membiarkan akun provokator terus menyebarkan ejekan"
          ],
          "ans": 0,
          "info": "Persahabatan aktif dan kegiatan positif lintas sekolah mengubah rivalitas menjadi kolaborasi prestasi."
        },
        "urutan": 130,
        "aktif": true
      },
      {
        "id": "aq-58",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 4,
        "materiId": "MAT-XI-04",
        "title": "Perbedaan prinsip antara Khutbah Jumat dan Tablig/Ceramah Umum terletak pada...",
        "data": {
          "q": "Manakah perbedaan tepat antara Khutbah Jumat dan Tablig?",
          "opsi": [
            "Khutbah Jumat terikat waktu Dzuhur hari Jumat, rukun baku, dan menjadi syarat shalat Jumat, sedangkan tablig bersifat fleksibel",
            "Khutbah boleh digantikan kapan saja pada hari Selasa",
            "Tablig wajib diawali duduk di antara dua khutbah",
            "Keduanya tidak memiliki syarat pembeda sama sekali"
          ],
          "ans": 0,
          "info": "Memahami batas fikih khutbah menjaga kesahan ibadah Jumat sekaligus membuka kreativitas tablig & dakwah."
        },
        "urutan": 131,
        "aktif": true
      },
      {
        "id": "aq-59",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 4,
        "materiId": "MAT-XI-04",
        "title": "Tiga metode dakwah Qur’ani dalam QS. An-Nahl [16]: 125 yang menekankan kelembutan adalah...",
        "data": {
          "q": "Metode dakwah yang tercantum secara berurutan pada QS. An-Nahl [16]: 125 ialah...",
          "opsi": [
            "Al-Hikmah (bijaksana), Mau‘izhah Hasanah (nasihat baik), dan Mujadalah bil-lati hiya ahsan (dialog terbaik)",
            "Paksaan, sindiran keras, dan debat emosional",
            "Menghakimi, mengejek, dan boikot",
            "Diam tanpa menyampaikan kebenaran"
          ],
          "ans": 0,
          "info": "Dakwah yang penuh kasih sayang dan kebijaksanaan akan dirindukan serta menyatukan hati umat."
        },
        "urutan": 132,
        "aktif": true
      },
      {
        "id": "aq-60",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 5,
        "materiId": "MAT-XI-05",
        "title": "Ulama Nusantara asal Minangkabau yang menjabat Imam sekaligus Khatib di Masjidil Haram Makkah pada akhir abad ke-19 M ialah...",
        "data": {
          "q": "Ulama Indonesia asal Bukittinggi yang menjadi Imam dan Khatib Masjidil Haram serta guru bagi KH Ahmad Dahlan dan KH Hasyim Asy‘ari ialah...",
          "opsi": [
            "Syekh Ahmad Khatib Al-Minangkabawi",
            "Syekh Yusuf Al-Makassari",
            "Sunan Drajat",
            "Sultan Hasanuddin"
          ],
          "ans": 0,
          "info": "Sanad keilmuan ulama Nusantara bersambung erat melahirkan banyak tokoh pembaru serta pendiri ormas Islam."
        },
        "urutan": 133,
        "aktif": true
      },
      {
        "id": "aq-61",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 5,
        "materiId": "MAT-XI-05",
        "title": "Kitab \"Adabul ‘Alim wal Muta‘allim\" tentang etika guru dan pelajar ditulis oleh ulama pendiri pesantren Tebuireng yaitu...",
        "data": {
          "q": "Kitab klasik tentang etika luhur guru dan penuntut ilmu *Adabul ‘Alim wal Muta‘allim* disusun oleh...",
          "opsi": [
            "KH. Hasyim Asy‘ari",
            "Syekh Abdus Samad Al-Palimbani",
            "Buya HAMKA",
            "Syekh Arsyad Al-Banjari"
          ],
          "ans": 0,
          "info": "Keberkahan ilmu lahir dari kesungguhan belajar disertai adab hormat kepada guru dan sumber ilmu."
        },
        "urutan": 134,
        "aktif": true
      },
      {
        "id": "aq-62",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 6,
        "materiId": "MAT-XI-06",
        "title": "Pesan toleransi dalam QS. Yunus [10]: 40–41 menegaskan bahwa terhadap perbedaan keyakinan umat Islam bersikap...",
        "data": {
          "q": "Kalimat \"Lii ‘amalii wa lakum ‘amalukum\" pada QS. Yunus [10]: 41 mengajarkan sikap sosial...",
          "opsi": [
            "Saling menghormati kebebasan keyakinan tanpa pemaksaan serta bertanggung jawab atas amal masing-masing",
            "Mencampuradukkan tata cara ritual ibadah berbagai agama",
            "Memaksa teman sebangku berpindah keyakinan",
            "Menolak berteman dengan siswa berbeda agama"
          ],
          "ans": 0,
          "info": "Toleransi Islam menjaga keteguhan akidah sekaligus merawat kerukunan kemanusiaan."
        },
        "urutan": 135,
        "aktif": true
      },
      {
        "id": "aq-63",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 6,
        "materiId": "MAT-XI-06",
        "title": "[HOTS] Pelajar Muslim mengantarkan bantuan logistik banjir untuk seluruh warga lintas suku/agama. Tindakan ini selaras dengan...",
        "data": {
          "q": "Memberikan pertolongan medis dan pangan secara tulus kepada korban bencana tanpa memandang agama sejalan dengan prinsip...",
          "opsi": [
            "QS. Al-Maidah [5]: 32 (Memelihara kehidupan) & Islam Rahmatan lil ‘Alamin",
            "Sikap eksklusif sempit",
            "Fanatisme golongan",
            "Pengabaian ukhuwah insaniyah"
          ],
          "ans": 0,
          "info": "Nilai kemanusiaan dan kasih sayang universal merupakan inti ajaran Kurikulum Berbasis Cinta (KBC)."
        },
        "urutan": 136,
        "aktif": true
      },
      {
        "id": "aq-64",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 7,
        "materiId": "MAT-XI-07",
        "title": "Makna tepat sifat Zuhud yang diajarkan kepada generasi muda di tengah modernisasi adalah...",
        "data": {
          "q": "Manakah pemahaman yang PALING BENAR mengenai sikap Zuhud bagi pelajar dan pekerja Muslim?",
          "opsi": [
            "Hati tidak diperbudak kecintaan dunia; tetap giat berkarya mencari halal dan ringan berbagi kepada sesama",
            "Menolak sekolah serta membiarkan diri miskin tanpa ikhtiar",
            "Mengharamkan penggunaan teknologi dan fasilitas belajar",
            "Menimbun kekayaan sebanyaknya tanpa sedekah"
          ],
          "ans": 0,
          "info": "Zuhud sejati ialah menggenggam dunia di tangan untuk maslahat, namun meletakkan Allah semata di dalam hati."
        },
        "urutan": 137,
        "aktif": true
      },
      {
        "id": "aq-65",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 7,
        "materiId": "MAT-XI-07",
        "title": "Sabda Nabi Saw. \"Al-haya’u laa ya’tii illaa bikhairin\" menjelaskan kedudukan sifat malu (al-haya’) sebagai...",
        "data": {
          "q": "Malu (al-haya’) yang dipuji dalam hadis Rasulullah Saw. karena selalu mendatangkan kebaikan ialah...",
          "opsi": [
            "Malu berbuat dosa, menyakiti sesama, dan menyia-nyiakan amanah belajar",
            "Malu bertanya saat belum memahami pelajaran",
            "Minder tampil menyampaikan kebenaran",
            "Malu melakukan shalat berjamaah di sekolah"
          ],
          "ans": 0,
          "info": "Rasa malu yang sehat menjadi penjaga kehormatan (‘iffah) paling ampuh di keramaian maupun kesunyian."
        },
        "urutan": 138,
        "aktif": true
      },
      {
        "id": "aq-66",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 8,
        "materiId": "MAT-XI-08",
        "title": "Menggunakan gambar atau tulisan karya orang lain di media sosial tanpa menyebut sumber melanggar etika digital yakni...",
        "data": {
          "q": "Mengakui poster atau artikel buatan orang lain sebagai karya pribadi di media sosial melanggar akhlak Islam berupa...",
          "opsi": [
            "Kejujuran ilmiah dan penghargaan atas hak cipta karya orang lain (anti-plagiarisme)",
            "Semangat berbagi konten bebas",
            "Kreativitas kolaboratif",
            "Tabayyun sumber gambar"
          ],
          "ans": 0,
          "info": "Amanah di dunia maya mencakup kejujuran menyebutkan sumber dan menjaga hak karya penciptanya."
        },
        "urutan": 139,
        "aktif": true
      },
      {
        "id": "aq-67",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 8,
        "materiId": "MAT-XI-08",
        "title": "Mengubah ruang komentar media sosial agar sejuk meski menghadapi perbedaan pandangan merupakan penerapan prinsip...",
        "data": {
          "q": "Apabila menemukan unggahan yang memicu debat panas, komentar beradab pelajar PAI sebaiknya mencerminkan...",
          "opsi": [
            "Qaulan Sadida dan Qaulan Layyina (perkataan jujur, lembut, dan menyejukkan)",
            "Ejekan sarkasme agar terlihat kritis",
            "Penyebaran data pribadi lawan bicara (doxing)",
            "Pembuatan akun anonim untuk menyerang balik"
          ],
          "ans": 0,
          "info": "Jejak digital beradab menjadi amal jariyah dan menghadirkan ekosistem media sosial yang ramah bagi semua."
        },
        "urutan": 140,
        "aktif": true
      },
      {
        "id": "aq-68",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 9,
        "materiId": "MAT-XI-09",
        "title": "Pasangan yang saling mencintai berlandaskan iman, tanggung jawab, dan kasih sayang mencapai tujuan nikah QS. Ar-Rum: 21 yakni...",
        "data": {
          "q": "Tiga pilar keharmonisan rumah tangga dalam QS. Ar-Rum [30]: 21 dikenal dengan istilah...",
          "opsi": [
            "Sakinah (tenteram), Mawaddah (cinta kasih), wa Rahmah (rasa sayang mendalam)",
            "Gharar, Maysir, dan Riba",
            "Taqlid, Takabur, dan Hasad",
            "Imsak, Iktikaf, dan Istihsan"
          ],
          "ans": 0,
          "info": "Tujuan luhur pernikahan adalah melahirkan keluarga penuh kasih sayang dan perlindungan generasi."
        },
        "urutan": 141,
        "aktif": true
      },
      {
        "id": "aq-69",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 9,
        "materiId": "MAT-XI-09",
        "title": "Mengapa pencatatan resmi pernikahan di KUA serta batas usia minimal 19 tahun (UU No. 16 Tahun 2019) sejalan dengan syariat?",
        "data": {
          "q": "Kewajiban pencatatan resmi di KUA serta kesiapan usia dewasa (19 tahun) mendukung tujuan syariat yakni...",
          "opsi": [
            "Melindungi hak hukum istri-anak, menjamin kesiapan mental-ekonomi, dan mencegah perceraian dini (maslahah)",
            "Mempersulit ibadah tanpa tujuan",
            "Bertentangan dengan rukun nikah",
            "Mengganti fungsi ijab dan qabul"
          ],
          "ans": 0,
          "info": "Maslahah Mursalah menyelaraskan keabsahan fikih rukun nikah dengan perlindungan hukum negara bagi keluarga."
        },
        "urutan": 142,
        "aktif": true
      },
      {
        "id": "aq-70",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 10,
        "materiId": "MAT-XI-10",
        "title": "Faktor utama kemunduran umat Islam menjelang era modern (abad ke-18 M) menurut para tokoh pembaru adalah...",
        "data": {
          "q": "Menurut tokoh pembaru seperti Afghani dan Abduh, salah satu akar kemunduran dunia Islam sebelum kebangkitan modern ialah...",
          "opsi": [
            "Sikap taklid buta, tertutupnya ijtihad, serta lemahnya penguasaan sains dan pendidikan",
            "Terlalu giat mendirikan universitas riset",
            "Semangat membaca Al-Qur’an dan Hadis",
            "Terlalu aktif berdagang secara jujur"
          ],
          "ans": 0,
          "info": "Kebangkitan Islam modern mengajak umat membuka kembali nalar ijtihad, persatuan, dan penguasaan IPTEK."
        },
        "urutan": 143,
        "aktif": true
      },
      {
        "id": "aq-71",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XI",
        "bab": 10,
        "materiId": "MAT-XI-10",
        "title": "Tokoh pembaruan pendidikan modern pertama di Mesir yang membuka sekolah kedokteran, teknik, dan terjemahan sains adalah...",
        "data": {
          "q": "Penguasa sekaligus perintis modernisasi militer, administrasi, dan sekolah sains-teknologi modern di Mesir awal abad ke-19 ialah...",
          "opsi": [
            "Muhammad Ali Pasya",
            "Salahuddin Al-Ayyubi",
            "Harun Ar-Rasyid",
            "Sultan Malik Al-Saleh"
          ],
          "ans": 0,
          "info": "Muhammad Ali Pasya mengirim pelajar ke Eropa (termasuk Rifa‘ah al-Tahtawi) demi kebangkitan sains dunia Islam."
        },
        "urutan": 144,
        "aktif": true
      },
      {
        "id": "aq-72",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 1,
        "materiId": "MAT-XII-01",
        "title": "Tiga klasifikasi kesabaran yang harus dipraktikkan pelajar dalam kehidupan beriman meliputi sabar dalam...",
        "data": {
          "q": "Para ulama membagi kesabaran menjadi tiga wujud utama, yaitu sabar...",
          "opsi": [
            "Dalam menjalankan ketaatan, menjauhi maksiat, dan menghadapi musibah/ujian takdir",
            "Menunda pekerjaan, diam pasrah, dan menyerah",
            "Marah sesaat, mengeluh, dan membalas",
            "Dalam ibadah shalat Jumat saja"
          ],
          "ans": 0,
          "info": "Ketiga jenis kesabaran ini membentuk pelajar tangguh yang tetap berprestasi dan istikamah di segala kondisi."
        },
        "urutan": 145,
        "aktif": true
      },
      {
        "id": "aq-73",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 1,
        "materiId": "MAT-XII-01",
        "title": "QS. Al-Baqarah [2]: 155 menyebutkan lima bentuk ujian hidup manusia, di antaranya rasa takut (khauf), kelaparan, dan...",
        "data": {
          "q": "Salah satu bentuk ujian kehidupan manusia yang tercantum secara langsung dalam QS. Al-Baqarah [2]: 155 ialah...",
          "opsi": [
            "Kekurangan harta, jiwa, dan buah-buahan (hasil karya)",
            "Kemewahan jabatan abadi di dunia",
            "Bebas dari segala tantangan belajar",
            "Tidak pernah mengalami perbedaan pendapat"
          ],
          "ans": 0,
          "info": "Setiap ujian hadir untuk menguji ketulusan iman serta menempa kematangan akhlak seorang hamba."
        },
        "urutan": 146,
        "aktif": true
      },
      {
        "id": "aq-74",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 2,
        "materiId": "MAT-XII-02",
        "title": "Dalam Hadis Jibril (HR. Muslim), apabila Islam berbicara tentang syariat lahiriah dan Iman tentang keyakinan batin, maka Ihsan menyentuh...",
        "data": {
          "q": "Keterkaitan Iman, Islam, dan Ihsan dalam Hadis Jibril menjadikan kehidupan bermakna karena Ihsan menekankan...",
          "opsi": [
            "Kualitas puncak ketulusan hati dan kesadaran diawasi Allah (muraqabah) saat beribadah dan berbuat baik",
            "Hafalan teori tanpa pengamalan akhlak",
            "Penampilan fisik semata di ruang publik",
            "Mengabaikan syariat wajib"
          ],
          "ans": 0,
          "info": "Iman menguatkan niat, Islam menertibkan amal, dan Ihsan menghadirkan keteduhan serta makna dalam setiap langkah."
        },
        "urutan": 147,
        "aktif": true
      },
      {
        "id": "aq-75",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 2,
        "materiId": "MAT-XII-02",
        "title": "[HOTS] Pelajar yang tetap menjaga kebersihan kelas serta bekerja jujur meski pengawas tidak ada telah mempraktikkan sikap...",
        "data": {
          "q": "Bekerja tuntas, jujur, dan peduli lingkungan meski tanpa pengawasan guru mencerminkan penghayatan tingkat Ihsan berupa...",
          "opsi": [
            "Muraqabah (keyakinan bahwa Allah Swt. senantiasa melihat setiap amal)",
            "Riya’ tersembunyi",
            "Taklid formalitas",
            "Nifaq ‘amali"
          ],
          "ans": 0,
          "info": "Kesadaran muraqabah menjadi kompas integritas pelajar menuju kesuksesan dunia dan akhirat."
        },
        "urutan": 148,
        "aktif": true
      },
      {
        "id": "aq-76",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 3,
        "materiId": "MAT-XII-03",
        "title": "Mengapa sifat keras hati (qaswatul qalbi) membuat seseorang sulit berkembang dan maju dalam organisasi maupun ilmu?",
        "data": {
          "q": "Bahaya utama sifat keras hati (qaswatul qalbi) bagi pengembangan diri pelajar menurut QS. Al-Hadid: 16 ialah...",
          "opsi": [
            "Tertutupnya hati dari nasihat kebenaran, lalai dzikir, dan bersikap defensif terhadap perbaikan",
            "Meningkatnya kepekaan empati kepada teman",
            "Cepat beradaptasi terhadap kritik ilmiah",
            "Semakin lembut sikapnya terhadap kaum dhuafa"
          ],
          "ans": 0,
          "info": "Melunakkan hati melalui tadabbur Al-Qur’an dan menyantuni kaum lemah membuka pintu kemajuan ilmu dan akhlak."
        },
        "urutan": 149,
        "aktif": true
      },
      {
        "id": "aq-77",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 3,
        "materiId": "MAT-XII-03",
        "title": "Resep Nabawi ketika seseorang mengadukan hatinya yang terasa keras membatu kepada Rasulullah Saw. adalah...",
        "data": {
          "q": "Ketika seorang sahabat mengeluhkan hatinya yang keras, amalan yang dianjurkan Nabi Muhammad Saw. antara lain...",
          "opsi": [
            "Memperbanyak dzikir/Al-Qur’an, mengusap kepala anak yatim, dan memberi makan orang miskin",
            "Menyibukkan diri dengan debat tidak penting",
            "Membeli barang mewah agar senang",
            "Menghindar dari seluruh kegiatan sosial"
          ],
          "ans": 0,
          "info": "Empati kepada yatim dan dhuafa menumbuhkan kasih sayang mendalam yang menghancurkan kekerasan hati (KBC)."
        },
        "urutan": 150,
        "aktif": true
      },
      {
        "id": "aq-78",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 4,
        "materiId": "MAT-XII-04",
        "title": "Sebelum harta peninggalan (tirkah) dibagi kepada ahli waris, kewajiban manakah yang wajib dilunasi terlebih dahulu?",
        "data": {
          "q": "Urutan kewajiban paling awal yang wajib ditunaikan dari harta peninggalan pewaris sebelum pembagian faraid ialah...",
          "opsi": [
            "Biaya pemulasaraan jenazah (tajhiz), pelunasan utang pewaris, lalu pelaksanaan wasiat (maks. 1/3)",
            "Langsung dibagi rata tanpa menghitung utang",
            "Membagikan seluruh harta kepada teman dekat",
            "Menunggu 5 tahun tanpa pencatatan"
          ],
          "ans": 0,
          "info": "Tertib menyelesaikan tajhiz, utang, dan wasiat menjamin hak pewaris serta menjaga keharmonisan ahli waris."
        },
        "urutan": 151,
        "aktif": true
      },
      {
        "id": "aq-79",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 5,
        "materiId": "MAT-XII-05",
        "title": "Jejak awal pertemuan budaya Islam Nusantara dengan penduduk asli Aborigin di Australia Utara berlangsung damai melalui...",
        "data": {
          "q": "Bukti sejarah interaksi damai komunitas Muslim dengan Australia sejak abad ke-18 terjalin oleh...",
          "opsi": [
            "Pelaut Muslim Makassar di pesisir Australia Utara & penunggang unta Muslim pembuka jalur pedalaman Australia",
            "Invasi militer kerajaan Maritim ke Sydney",
            "Pelarangan perdagangan teripang antarpulau",
            "Pertempuran di pedalaman Eropa"
          ],
          "ans": 0,
          "info": "Sejarah mencatat kontribusi pelaut Nusantara dan komunitas Muslim membangun peradaban Australia yang harmonis."
        },
        "urutan": 152,
        "aktif": true
      },
      {
        "id": "aq-80",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 5,
        "materiId": "MAT-XII-05",
        "title": "Salah satu pusat ilmu pengetahuan Islam ternama di Benua Afrika Barat abad ke-15–16 M yang memiliki ratusan ribu manuskrip adalah...",
        "data": {
          "q": "Kota kuno di Afrika Barat (Mali) yang terkenal dengan Masjid & Universitas Sankore sebagai pusat manuskrip Islam ialah...",
          "opsi": [
            "Timbuktu",
            "Cordoba",
            "Samarkand",
            "Melbourne"
          ],
          "ans": 0,
          "info": "Timbuktu menunjukkan kejayaan literasi Islam berkembang pesat pula di Benua Afrika."
        },
        "urutan": 153,
        "aktif": true
      },
      {
        "id": "aq-81",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 6,
        "materiId": "MAT-XII-06",
        "title": "Ayat QS. Al-Qashash [28]: 85 yang turun di Juhfah saat Nabi Saw. hijrah menegaskan keterikatan batin seorang mukmin terhadap...",
        "data": {
          "q": "Makna penting dari turunnya QS. Al-Qashash [28]: 85 dalam perjalanan hijrah Rasulullah Saw. ke Madinah adalah...",
          "opsi": [
            "Kecintaan dan kerinduan mendalam terhadap tanah air (Hubbul Wathan) sejalan dengan keimanan",
            "Larangan mencintai tempat kelahiran",
            "Perintah melupakan kampung halaman selamanya",
            "Penolakan terhadap kerukunan warga Madinah"
          ],
          "ans": 0,
          "info": "Cinta tanah air dan cinta agama berpadu merawat persatuan Indonesia yang adil serta damai."
        },
        "urutan": 154,
        "aktif": true
      },
      {
        "id": "aq-82",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 6,
        "materiId": "MAT-XII-06",
        "title": "Istilah Al-Qur’an \"Ummatan Wasathan\" dalam QS. Al-Baqarah [2]: 143 menuntun pelajar Muslim bersikap...",
        "data": {
          "q": "Pengamalan sifat \"Ummatan Wasathan\" (QS. Al-Baqarah [2]: 143) dalam kehidupan berbangsa ditunjukkan dengan sikap...",
          "opsi": [
            "Adil, moderat, menjauhi sikap ekstremis maupun acuh, serta ramah dalam perbedaan budaya",
            "Menyerang kelompok berbeda pendapat di medsos",
            "Menganggap hanya golongannya yang berhak hidup damai",
            "Menolak upacara dan komitmen kebangsaan NKRI"
          ],
          "ans": 0,
          "info": "Sikap jalan tengah menjaga keseimbangan iman, akal, toleransi, dan cinta tanah air."
        },
        "urutan": 155,
        "aktif": true
      },
      {
        "id": "aq-83",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 7,
        "materiId": "MAT-XII-07",
        "title": "Dua imam besar aliran akidah Ahlussunnah wal Jamaah dalam Ilmu Kalam yang memadukan dalil naqli & argumen aqli ialah...",
        "data": {
          "q": "Dua tokoh utama perumus teologi Ahlussunnah wal Jamaah dalam kajian Ilmu Kalam adalah...",
          "opsi": [
            "Imam Abu al-Hasan Al-Asy‘ari dan Imam Abu Manshur Al-Maturidi",
            "Ibnu Sina dan Ibnu Khaldun semata",
            "Al-Farabi dan Ibnu Batutah",
            "Khawarij dan Jabariyah"
          ],
          "ans": 0,
          "info": "Asy‘ariyah dan Maturidiyah mengambil posisi moderat di tengah berbagai aliran teologi klasik."
        },
        "urutan": 156,
        "aktif": true
      },
      {
        "id": "aq-84",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 7,
        "materiId": "MAT-XII-07",
        "title": "Kajian tentang hal-hal gaib yang diinformasikan wahyu seperti hari akhir, surga, dan neraka dalam Ilmu Kalam disebut...",
        "data": {
          "q": "Bidang pembahasan Ilmu Kalam mengenai kabar gaib dari Al-Qur’an dan Hadis (seperti akhirat, mizan, dan shirath) dinamakan...",
          "opsi": [
            "Sam‘iyyat",
            "Ilahiyah",
            "Nubuwat",
            "Muamalah"
          ],
          "ans": 0,
          "info": "Sam‘iyyat memperkuat ketenangan iman kepada hal gaib berdasarkan berita wahyu yang pasti benar."
        },
        "urutan": 157,
        "aktif": true
      },
      {
        "id": "aq-85",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 8,
        "materiId": "MAT-XII-08",
        "title": "Dalam berorganisasi, cara memadukan orientasi prestasi dunia dan bekal akhirat sesuai QS. Al-Qashash [28]: 77 adalah...",
        "data": {
          "q": "Pesan QS. Al-Qashash [28]: 77 bagi pelajar yang aktif di organisasi OSIS/Rohis ialah...",
          "opsi": [
            "Berinovasi produktif dalam program sekolah secara amanah sekaligus meniatkannya sebagai amal shalih berdampak",
            "Mengejar jabatan ketua dengan segala cara",
            "Menelantarkan tugas sekolah demi acara luar",
            "Membiarkan fasilitas sekolah rusak"
          ],
          "ans": 0,
          "info": "Keseimbangan kerja kreatif duniawi dan niat akhirat melahirkan pemimpin muda yang amanah dan berdampak."
        },
        "urutan": 158,
        "aktif": true
      },
      {
        "id": "aq-86",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 8,
        "materiId": "MAT-XII-08",
        "title": "Etika terpuji saat usulan kita kalah suara dalam forum musyawarah (syura) organisasi sekolah adalah...",
        "data": {
          "q": "Apabila usulanmu belum menjadi keputusan akhir musyawarah OSIS yang sudah disepakati bersama secara sah, sikap etisnya ialah...",
          "opsi": [
            "Lapang dada menerima hasil syura dan ikut mendukung kesuksesan program bersama dengan tulus",
            "Membentuk kubu tandingan di luar forum",
            "Menghasut anggota lain memboikot acara",
            "Menyebar sindiran terhadap pengurus"
          ],
          "ans": 0,
          "info": "Kedewasaan berorganisasi terlihat dari kesediaan menjalankan keputusan musyawarah penuh amanah."
        },
        "urutan": 159,
        "aktif": true
      },
      {
        "id": "aq-87",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 9,
        "materiId": "MAT-XII-09",
        "title": "Metode ijtihad dengan menyamakan hukum kasus baru (tidak ada nash-nya) dengan kasus yang ada nash-nya karena kesamaan sebab (‘illat) disebut...",
        "data": {
          "q": "Menyamakan hukum minuman memabukkan sintetis modern dengan khamr karena kesamaan ‘illat (memabukkan & merusak akal) disebut metode...",
          "opsi": [
            "Qiyas",
            "‘Urf",
            "Ijma‘",
            "Taklid"
          ],
          "ans": 0,
          "info": "Qiyas menjaga syariat tetap mampu menjawab persoalan baru berdasar kejelasan alasan hukum (‘illat)."
        },
        "urutan": 160,
        "aktif": true
      },
      {
        "id": "aq-88",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 9,
        "materiId": "MAT-XII-09",
        "title": "Mengapa fatwa keagamaan atas persoalan modern seperti AI, perbankan digital, dan medis sebaiknya ditempuh lewat Ijtihad Jama‘i?",
        "data": {
          "q": "Keunggulan pendekatan Ijtihad Jama‘i (ijtihad kolektif para ulama bersama pakar sains/ekonomi) menjawab isu modern ialah...",
          "opsi": [
            "Keputusan hukum lebih teliti, multidisipliner, minim kekeliruan pribadi, dan membawa maslahah bersama",
            "Memudahkan sembarang orang berfatwa tanpa syarat",
            "Menghapus rujukan Al-Qur’an dan Hadis",
            "Menyeragamkan semua adat budaya lokal"
          ],
          "ans": 0,
          "info": "Kehati-hatian ilmiah dalam Ijtihad Jama‘i mencerminkan tanggung jawab moral serta kasih sayang syariat."
        },
        "urutan": 161,
        "aktif": true
      },
      {
        "id": "aq-89",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 10,
        "materiId": "MAT-XII-10",
        "title": "Resolusi Jihad 22 Oktober 1945 yang menggerakkan santri & ulama mempertahankan kemerdekaan Indonesia dicetuskan oleh...",
        "data": {
          "q": "Organisasi Islam di bawah pimpinan KH. Hasyim Asy‘ari yang melahirkan Resolusi Jihad mempertahankan kemerdekaan RI pada 1945 adalah...",
          "opsi": [
            "Nahdlatul Ulama (NU)",
            "Sarekat Dagang Hindia",
            "Perkumpulan Pelajar Kolonial",
            "Kongsi Dagang Timur"
          ],
          "ans": 0,
          "info": "Semangat Hubbul Wathan Minal Iman menggerakkan ulama dan santri bahu-membahu membela tanah air."
        },
        "urutan": 162,
        "aktif": true
      },
      {
        "id": "aq-90",
        "gameId": "battle",
        "modeKey": "duel",
        "jenjang": "XII",
        "bab": 10,
        "materiId": "MAT-XII-10",
        "title": "Bagaimana sikap tepat pelajar Muslim menghadapi beragam organisasi Islam (Muhammadiyah, NU, Persis, Perti, NW, dll.) di masyarakat?",
        "data": {
          "q": "Wujud nyata ukhuwah wathaniyah & ukhuwah Islamiyah terhadap ragam ormas Islam di Indonesia yang berbeda dalam cabang furu‘iyah ialah...",
          "opsi": [
            "Saling menghormati tradisi masing-masing dan berkolaborasi dalam amal pendidikan, sosial, serta menjaga NKRI",
            "Memperdebatkan perbedaan hingga memutus silaturahmi",
            "Membatasi kerja bakti hanya untuk anggota satu ormas",
            "Menganggap ormas lain bukan bagian dari bangsa"
          ],
          "ans": 0,
          "info": "Ragam ormas Islam adalah kekayaan sejarah bangsa yang memperkokoh pendidikan, kesehatan, dan persatuan Indonesia."
        },
        "urutan": 163,
        "aktif": true
      }
    ]
  };
})();
