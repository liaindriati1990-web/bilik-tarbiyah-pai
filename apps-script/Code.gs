/**
 * ============================================================================
 * Bilik Tarbiyah Digital — Google Apps Script Backend (Code.gs)
 * ============================================================================
 * - Otomatis membuat seluruh 20 sheet tabel (Pengaturan, Kelas, Siswa [NISN & Password],
 *   Jadwal, BannerSlide, Materi, Tajwid, BankSoal, Absensi, Evaluasi, RuangKritis,
 *   Amaliyah, Tugas, Diskusi, Galeri, AyoBelajarConfig, AyoBelajarKomentar,
 *   ProfilGuruRiwayat, ArenaGames, ArenaGameItems), folder Drive
 *   langsung di dalam folder induk Spreadsheet, & data awal PAI-BP.
 * - Mendukung Autentikasi Guru (Username/Password) & Autentikasi Siswa (NISN/NISN)
 *   serta Presensi Daring Mandiri KHUSUS untuk jadwal berstatus "Sedang Berlangsung" & "Daring".
 */

const DRIVE_TUGAS_FOLDER = 'Bilik_Tarbiyah_Tugas_Siswa';
const DRIVE_MEDIA_FOLDER = 'Bilik_Tarbiyah_Media';
const DRIVE_ABSENSI_FOLDER = 'absensi';
const SCHEMA_READY_PROP_KEY = 'btd_schema_ready_v5_3';
const PUBLIC_CACHE_PREFIX = 'btd_pub_v5_';
const SESSION_TOKEN_TTL_SEC = 21600; // 6 jam
const AUTH_RATE_LIMIT_MAX = 8;
const AUTH_RATE_LIMIT_WINDOW_SEC = 900; // 15 menit

const SHEET_SCHEMAS = {
  Pengaturan: ['key', 'value'],
  Kelas: ['id', 'namaKelas', 'jenjang', 'waliKelas', 'keterangan'],
  Siswa: ['id', 'nisn', 'nama', 'kelas', 'jenisKelamin', 'status', 'password'],
  Jadwal: ['id', 'tanggal', 'semester', 'jamKe', 'kelas', 'materiId', 'materiJudul', 'jenis', 'status', 'catatan'],
  BannerSlide: ['id', 'urutan', 'badge', 'judul', 'deskripsi', 'imageUrl', 'ctaLabel', 'ctaLink', 'aktif'],
  Materi: [
    'id', 'jenjang', 'semester', 'bab', 'judul', 'elemen', 'ringkasan', 'apersepsi',
    'pemantik', 'dnaPoin', 'coverImage', 'infografisUrl', 'galeriGambar',
    'youtubeId', 'youtubeIdTambahan', 'youtubeQuery', 'slideUrl', 'pdfUrl', 'bukuUrl',
    'lkpdUrl', 'dalilUtama', 'materiPokok', 'berdiferensiasi', 'studiKasus', 'nilaiKbc', 'aktif'
  ],
  Tajwid: ['id', 'materiId', 'lafalArab', 'transliterasi', 'sumberAyat', 'hukum', 'alasan', 'caraBaca'],
  BankSoal: ['id', 'kelas', 'jenjang', 'semester', 'bab', 'materiId', 'materiJudul', 'pertanyaan', 'gambarUrl', 'opsi', 'kunci', 'pembahasan', 'level'],
  Absensi: ['id', 'timestamp', 'jadwalId', 'tanggal', 'jadwal', 'materi', 'kelas', 'nisn', 'nama', 'status', 'catatan', 'fotoUrl'],
  Evaluasi: ['id', 'timestamp', 'nisn', 'nama', 'kelas', 'jenjang', 'bab', 'skor', 'benar', 'totalSoal', 'waktuDetik', 'catatanGuru', 'izinUlang'],
  RuangKritis: ['id', 'timestamp', 'nisn', 'nama', 'kelas', 'materiId', 'nilaiKbc', 'analisis', 'dikurasi', 'nilai', 'catatanGuru'],
  Amaliyah: [
    'id', 'timestamp', 'nisn', 'nama', 'kelas', 'bab', 'lulusSensorGadget',
    'zeroProkrastinasi', 'petarungFokus', 'pencapaianTerbaik', 'refleksiKbc', 'nilai', 'catatanGuru'
  ],
  Tugas: ['id', 'timestamp', 'nisn', 'nama', 'kelas', 'materiId', 'bab', 'jenisTugas', 'fileUrl', 'catatan', 'nilai', 'catatanGuru'],
  Diskusi: ['id', 'timestamp', 'materiId', 'nisn', 'nama', 'kelas', 'pesan'],
  Galeri: ['id', 'judul', 'kelas', 'kategori', 'kreator', 'ringkasan', 'gambarUrl', 'tautan'],
  AyoBelajarConfig: ['id', 'kategoriId', 'judul', 'youtubeId', 'coverImage', 'prayerAudios', 'komentarAktif', 'updatedAt'],
  AyoBelajarKomentar: ['id', 'timestamp', 'topicId', 'topicTitle', 'kategoriTitle', 'nama', 'instansi', 'pekerjaan', 'email', 'noHp', 'komentar'],
  ProfilGuruRiwayat: ['id', 'kategori', 'periode', 'judul', 'instansi', 'keterangan', 'urutan'],
  ArenaGames: ['id', 'engine', 'icon', 'elemen', 'title', 'shortDesc', 'tone', 'tagCls', 'jenjangBadge', 'jenjangTarget', 'babFilter', 'urutan', 'aktif'],
  ArenaGameItems: ['id', 'gameId', 'modeKey', 'jenjang', 'bab', 'materiId', 'title', 'dataJson', 'urutan', 'aktif']
};

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Bilik Tarbiyah DB')
    .addItem('Setup & Sinkronisasi Struktur Database Otomatis', 'setupDatabase')
    .addItem('Otorisasi & Buat Folder Drive (absensi)', 'otorisasiDriveAbsensi')
    .addToUi();
}

function otorisasiDriveAbsensi() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const absFolder = getOrCreateFolder_(DRIVE_ABSENSI_FOLDER, ss);
  getOrCreateFolder_(DRIVE_TUGAS_FOLDER, ss);
  getOrCreateFolder_(DRIVE_MEDIA_FOLDER, ss);
  const msg = 'Izin Google Drive aktif! Folder "' + absFolder.getName() + '" siap menyimpan foto selfie presensi.';
  try {
    ss.toast(msg, 'Bilik Tarbiyah Drive', 6);
  } catch (e) {
    // Abaikan di luar UI Spreadsheet
  }
  return {
    ok: true,
    folderId: absFolder.getId(),
    folderName: absFolder.getName(),
    message: msg
  };
}

function setupDatabase() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureDatabaseReady_(ss, true);
  let folderNote = 'Drive belum terotorisasi';
  let driveReady = false;
  let driveError = '';
  try {
    const absFolder = getOrCreateFolder_(DRIVE_ABSENSI_FOLDER, ss);
    getOrCreateFolder_(DRIVE_TUGAS_FOLDER, ss);
    getOrCreateFolder_(DRIVE_MEDIA_FOLDER, ss);
    const parentFolder = getSpreadsheetParentFolder_(ss);
    folderNote = 'folder "' + parentFolder.getName() + '" / "' + absFolder.getName() + '" siap';
    driveReady = true;
  } catch (e) {
    driveError = String((e && e.message) || e || '');
    folderNote = 'DriveApp belum diizinkan (' + driveError + ')';
  }
  const sheetCount = Object.keys(SHEET_SCHEMAS).length;
  const msg = driveReady
    ? 'Database ' + sheetCount + ' sheet & folder Drive ("' + DRIVE_ABSENSI_FOLDER + '") siap digunakan (' + folderNote + ').'
    : 'Database ' + sheetCount + ' sheet siap, TETAPI Google Drive belum aktif (' + driveError + '). Buka Editor Apps Script -> jalankan fungsi otorisasiDriveAbsensi -> klik Izinkan.';
  try {
    ss.toast(msg, 'Bilik Tarbiyah DB', 6);
  } catch (toastErr) {
    // Abaikan bila dipanggil di luar UI Spreadsheet (mis. Web App API)
  }
  return {
    message: msg,
    driveReady: driveReady,
    driveError: driveError,
    sheets: Object.keys(SHEET_SCHEMAS)
  };
}

function ensureSheetColumns_(sheet, expectedHeaders, sheetName) {
  if (!sheet || sheet.getLastRow() === 0) return;
  const lastCol = Math.max(1, sheet.getLastColumn());
  const rawHeaders = sheet.getRange(1, 1, 1, lastCol).getValues()[0].map((h) => String(h || '').trim());
  while (rawHeaders.length > 0 && !rawHeaders[rawHeaders.length - 1]) {
    rawHeaders.pop();
  }
  if (sheetName === 'Siswa' && rawHeaders.indexOf('nisn') === -1 && rawHeaders.indexOf('nis') !== -1) {
    const idxNis = rawHeaders.indexOf('nis') + 1;
    sheet.getRange(1, idxNis).setValue('nisn');
    rawHeaders[idxNis - 1] = 'nisn';
  }
  const missingCols = expectedHeaders.filter((h) => rawHeaders.indexOf(h) === -1);
  if (missingCols.length > 0) {
    const startCol = rawHeaders.length + 1;
    sheet.getRange(1, startCol, 1, missingCols.length).setValues([missingCols]);
    sheet.getRange(1, startCol, 1, missingCols.length)
      .setFontWeight('bold')
      .setBackground('#064e3b')
      .setFontColor('#ffffff');
  }
}

function ensureDatabaseReady_(ss, forceSeedCheck) {
  const props = PropertiesService.getScriptProperties();
  if (!forceSeedCheck && props.getProperty(SCHEMA_READY_PROP_KEY) === '1') {
    return;
  }

  let createdAny = false;

  Object.keys(SHEET_SCHEMAS).forEach((name) => {
    const expectedHeaders = SHEET_SCHEMAS[name];
    let sheet = ss.getSheetByName(name);

    if (!sheet) {
      sheet = ss.insertSheet(name);
      createdAny = true;
    }

    if (sheet.getLastRow() === 0) {
      sheet.getRange(1, 1, 1, expectedHeaders.length).setValues([expectedHeaders]);
      sheet.getRange(1, 1, 1, expectedHeaders.length)
        .setFontWeight('bold')
        .setBackground('#064e3b')
        .setFontColor('#ffffff');
      sheet.setFrozenRows(1);
      createdAny = true;
    } else {
      ensureSheetColumns_(sheet, expectedHeaders, name);
    }
    if (name === 'Siswa' || expectedHeaders.indexOf('nisn') !== -1 || expectedHeaders.indexOf('noHp') !== -1) {
      formatNisnColumnsAsText_(sheet, expectedHeaders, 1, Math.max(sheet.getMaxRows(), 200));
    }
  });

  if (createdAny || forceSeedCheck) {
    seedInitialData_(ss);
    try {
      getOrCreateFolder_(DRIVE_TUGAS_FOLDER, ss);
      getOrCreateFolder_(DRIVE_MEDIA_FOLDER, ss);
      getOrCreateFolder_(DRIVE_ABSENSI_FOLDER, ss);
    } catch (driveErr) {
      // Abaikan bila DriveApp tidak diberi izin; upload gambar memakai Base64 < 50.000 char di Sheets
    }

    const defaultSheet = ss.getSheetByName('Sheet1');
    if (defaultSheet && ss.getSheets().length > 1 && defaultSheet.getLastRow() <= 1) {
      ss.deleteSheet(defaultSheet);
    }
  }
  props.setProperty(SCHEMA_READY_PROP_KEY, '1');
  if (forceSeedCheck) invalidatePublicCache_();
}

function seedInitialData_(ss) {
  const cfgSheet = ss.getSheetByName('Pengaturan');
  const defaults = [
    ['siteName', 'Bilik Tarbiyah Digital'],
    ['siteSubtitle', 'Portal Pembelajaran PAI & Budi Pekerti'],
    ['teacherName', 'Lia Indriati, S.Pd.I., Gr.'],
    ['teacherNip', ''],
    ['teacherTitle', 'Guru PAI & Budi Pekerti'],
    ['teacherBio', 'Pendidik PAI-BP yang berfokus pada pembelajaran mendalam (Deep Learning) dan Kurikulum Berbasis Cinta.'],
    ['teacherPhotoUrl', ''],
    ['namaInstansi', 'Pemerintah Provinsi Jambi'],
    ['schoolName', 'SMAN 20 Tebo'],
    ['schoolNpsn', ''],
    ['schoolAddress', 'Kabupaten Tebo, Provinsi Jambi'],
    ['schoolCity', 'Kabupaten Tebo, Jambi'],
    ['schoolEmail', 'paibp@sman20tebo.sch.id'],
    ['schoolPhone', '-'],
    ['schoolWebsite', ''],
    ['schoolMapsUrl', ''],
    ['schoolCoords', '-1.396500, 102.371200'],
    ['schoolHours', 'Senin–Sabtu, 07.15–14.30 WIB'],
    ['academicYear', 'TA 2026/2027'],
    ['siteLogoUrl', ''],
    ['instansiLogoUrl', ''],
    ['schoolLogoUrl', ''],
    ['themeBgUrl', ''],
    ['themeColor1', '#042f24'],
    ['themeColor2', '#064e3b'],
    ['themeColor3', '#0f766e'],
    ['btnGradPreset', 'zamrud-toska'],
    ['btnColor1', '#064e3b'],
    ['btnColor2', '#0d9488'],
    ['classes', JSON.stringify(['X M1', 'X M2', 'XI M1', 'XI M2', 'XII M1', 'XII M2'])],
    ['elemenList', JSON.stringify(["Al-Qur'an & Hadis", 'Akidah', 'Akhlak', 'Fikih', 'Sejarah Peradaban Islam'])],
    ['smartPaiUrl', 'https://smartpai.kemenag.go.id'],
    ['kemenagUrl', 'https://pendis.kemenag.go.id'],
    ['kktp', '75'],
    ['bobotCbt', '40'],
    ['bobotTugas', '25'],
    ['bobotKritis', '20'],
    ['bobotAmaliyah', '15'],
    ['cbtMaxAttempts', '2'],
    ['cbtShuffle', 'true'],
    ['adminUsername', 'admin'],
    ['adminPassword', hashPasswordSha256_('admin123')]
  ];
  if (cfgSheet.getLastRow() <= 1) {
    cfgSheet.getRange(2, 1, defaults.length, 2).setNumberFormat('@');
    cfgSheet.getRange(2, 1, defaults.length, 2).setValues(defaults);
  } else {
    const existingKeys = {};
    const curKeys = cfgSheet.getRange(2, 1, cfgSheet.getLastRow() - 1, 1).getValues();
    curKeys.forEach((r) => {
      const k = String(r[0] || '').trim();
      if (k) existingKeys[k] = true;
    });
    const missingDefaults = defaults.filter((pair) => !existingKeys[pair[0]]);
    if (missingDefaults.length > 0) {
      const startRow = cfgSheet.getLastRow() + 1;
      cfgSheet.getRange(startRow, 1, missingDefaults.length, 2).setNumberFormat('@');
      cfgSheet.getRange(startRow, 1, missingDefaults.length, 2).setValues(missingDefaults);
    }
  }

  const kelasSheet = ss.getSheetByName('Kelas');
  if (kelasSheet.getLastRow() <= 1) {
    const starterKelas = [
      { id: 'KLS-X-M1', namaKelas: 'X M1', jenjang: 'X', waliKelas: 'Lia Indriati, S.Pd.I., Gr.', keterangan: 'Kelas X Merdeka 1' },
      { id: 'KLS-X-M2', namaKelas: 'X M2', jenjang: 'X', waliKelas: '-', keterangan: 'Kelas X Merdeka 2' },
      { id: 'KLS-XI-M1', namaKelas: 'XI M1', jenjang: 'XI', waliKelas: '-', keterangan: 'Kelas XI Merdeka 1' },
      { id: 'KLS-XI-M2', namaKelas: 'XI M2', jenjang: 'XI', waliKelas: '-', keterangan: 'Kelas XI Merdeka 2' },
      { id: 'KLS-XII-M1', namaKelas: 'XII M1', jenjang: 'XII', waliKelas: '-', keterangan: 'Kelas XII Merdeka 1' },
      { id: 'KLS-XII-M2', namaKelas: 'XII M2', jenjang: 'XII', waliKelas: '-', keterangan: 'Kelas XII Merdeka 2' }
    ];
    starterKelas.forEach((k) => appendObjectRow_(kelasSheet, SHEET_SCHEMAS.Kelas, k));
  }

  const siswaSheet = ss.getSheetByName('Siswa');
  if (siswaSheet.getLastRow() <= 1) {
    const starterSiswa = [
      { id: '0091000101', nisn: '0091000101', nama: 'Ahmad Fauzan', kelas: 'X M1', jenisKelamin: 'L', status: 'Aktif' },
      { id: '0091000102', nisn: '0091000102', nama: 'Siti Aisyah', kelas: 'X M1', jenisKelamin: 'P', status: 'Aktif' },
      { id: '0091000103', nisn: '0091000103', nama: 'Rafa Aditya', kelas: 'X M1', jenisKelamin: 'L', status: 'Aktif' },
      { id: '0091000201', nisn: '0091000201', nama: 'Nadia Putri', kelas: 'X M2', jenisKelamin: 'P', status: 'Aktif' },
      { id: '0081100101', nisn: '0081100101', nama: 'Muhammad Rizky', kelas: 'XI M1', jenisKelamin: 'L', status: 'Aktif' }
    ];
    starterSiswa.forEach((s) => appendObjectRow_(siswaSheet, SHEET_SCHEMAS.Siswa, s));
  }

  const jadwalSheet = ss.getSheetByName('Jadwal');
  if (jadwalSheet.getLastRow() <= 1) {
    const starterJadwal = [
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
        catatan: 'Pembelajaran tatap muka bedah ayat dan praktik tajwid.'
      },
      {
        id: 'JDW-002',
        tanggal: '2026-11-20',
        semester: '1',
        jamKe: 'Jam 1–2 (07.15–08.45)',
        kelas: 'X M1',
        materiId: 'MAT-X-02',
        materiJudul: "Bab 2: Mewujudkan Ketauhidan dengan Syu'abul Iman",
        jenis: 'Daring',
        status: 'Sedang Berlangsung',
        catatan: 'Siswa kelas X M1 mengisi presensi daring di Portal Siswa.'
      }
    ];
    starterJadwal.forEach((j) => appendObjectRow_(jadwalSheet, SHEET_SCHEMAS.Jadwal, j));
  }

  const bannerSheet = ss.getSheetByName('BannerSlide');
  if (bannerSheet.getLastRow() <= 1) {
    const starterBanners = [
      {
        id: 'BNR-01',
        urutan: 1,
        badge: 'Selamat Datang',
        judul: 'Bilik Tarbiyah Digital — PAI & Budi Pekerti',
        deskripsi: 'Portal pembelajaran interaktif berbasis Deep Learning dan Kurikulum Berbasis Cinta.',
        imageUrl: '',
        ctaLabel: 'Buka Ruang Materi',
        ctaLink: '#materi',
        aktif: true
      }
    ];
    starterBanners.forEach((b) => appendObjectRow_(bannerSheet, SHEET_SCHEMAS.BannerSlide, b));
  }

  const matSheet = ss.getSheetByName('Materi');
  const starterMateri = [
    {
      id: "MAT-X-01",
      jenjang: "X",
      semester: "1",
      bab: 1,
      judul: "Meraih Kesuksesan dengan Kompetisi dalam Kebaikan dan Etos Kerja",
      elemen: "Al-Qur'an & Hadis",
      ringkasan: "Menganalisis QS. Al-Maidah/5: 48 dan QS. At-Taubah/9: 105 tentang berlomba dalam kebaikan (fastabiqul khairat) serta etos kerja Islami.",
      apersepsi: "Waktu terus berjalan — bandingkan kebiasaan prokrastinasi digital dengan etos kerja produktif yang bernilai ibadah.",
      pemantik: "1. Mengapa banyak pelajar mengetahui pentingnya disiplin waktu, tetapi tetap terjebak prokrastinasi?\n2. Aksi kebaikan apa yang bisa kamu mulai minggu ini?",
      dnaPoin: "[\"Niat Lurus Karena Allah\",\"Disiplin Waktu & Anti-Prokrastinasi\",\"Pantang Menyerah\",\"Bertanggung Jawab & Amanah\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "4IKWLB3pi9s",
      youtubeIdTambahan: "CU3RyTRJcvU",
      slideUrl: "",
      pdfUrl: "https://drive.google.com/file/d/1lfg2CrksiKgezplXwIAqghrqAdNVly6c/preview",
      bukuUrl: "https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview",
      lkpdUrl: "https://drive.google.com/file/d/1XZyrDERANb5lDWOsc3z3LoLXbxktf4If/preview",
      studiKasus: "Budi bekerja keras merapikan logistik proyek sekolah tanpa disorot kamera, sedangkan Andi hanya aktif berfoto demi unggahan media sosial. Analisislah sikap keduanya menurut QS. At-Taubah: 105!",
      nilaiKbc: "Keikhlasan beramal, kasih sayang sosial, dan tanggung jawab amanah.",
      aktif: true
    },
    {
      id: "MAT-X-02",
      jenjang: "X",
      semester: "1",
      bab: 2,
      judul: "Memahami Hakikat dan Mewujudkan Ketauhidan dengan Syu'abul Iman",
      elemen: "Akidah",
      ringkasan: "Memahami 77 cabang iman (Syu'abul Iman) yang terwujud melalui keyakinan hati, ucapan lisan, dan amal perbuatan sehari-hari.",
      apersepsi: "Iman bukan sekadar pengakuan lisan, melainkan pohon rindang dengan cabang akhlak yang dirasakan oleh sesama.",
      pemantik: "Cabang iman apa yang paling menantang untuk dijaga di lingkungan pergaulan remaja saat ini?",
      dnaPoin: "[\"Tashdiq bil Qalbi\",\"Iqrar bil Lisan\",\"Amal bil Arkan\",\"Rasa Malu Berbuat Maksiat\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      slideUrl: "",
      pdfUrl: "https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview",
      bukuUrl: "https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview",
      lkpdUrl: "",
      studiKasus: "Seorang siswa rajin beribadah ritual, tetapi masih sering menyinggung perasaan temannya di grup kelas. Bagaimana konsep Syuabul Iman menilai kondisi tersebut?",
      nilaiKbc: "Keseimbangan cinta kepada Allah dan kepedulian kepada sesama.",
      aktif: true
    },
    {
      id: "MAT-X-03",
      jenjang: "X",
      semester: "1",
      bab: 3,
      judul: "Menghindari Berfoya-foya, Riya', Sum'ah, Takabur, dan Hasad",
      elemen: "Akhlak",
      ringkasan: "Menjauhi penyakit hati dan gaya hidup konsumtif agar hidup lebih bermakna, rendah hati, dan penuh keberkahan.",
      apersepsi: "Di era pamer (flexing) media sosial, menjaga hati dari riya dan hasad menjadi benteng kesehatan mental sekaligus spiritual.",
      pemantik: "Bagaimana membedakan antara berbagi inspirasi kebaikan dengan sikap riya atau sumah?",
      dnaPoin: "[\"Qanaah & Hidup Sederhana\",\"Ikhlas Tanpa Validasi Manusia\",\"Tawadhu (Rendah Hati)\",\"Bahagia atas Nikmat Sesama\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      slideUrl: "",
      pdfUrl: "",
      bukuUrl: "https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview",
      lkpdUrl: "",
      studiKasus: "Mengapa tren pamer barang mewah sering memicu hasad dan gaya hidup konsumtif di kalangan pelajar, serta bagaimana solusi Islam?",
      nilaiKbc: "Empati terhadap sesama, pengendalian diri, dan rasa syukur.",
      aktif: true
    },
    {
      id: "MAT-X-04",
      jenjang: "X",
      semester: "1",
      bab: 4,
      judul: "Asuransi, Bank, dan Koperasi Syariah untuk Perekonomian Umat",
      elemen: "Fikih",
      ringkasan: "Memahami prinsip muamalah bebas riba, gharar, dan maysir melalui lembaga keuangan syariah yang berkeadilan.",
      apersepsi: "Ekonomi Islam menjamin keadilan dan tolong-menolong (taawun) antarsesama dalam setiap akad.",
      pemantik: "Apa perbedaan mendasar prinsip bagi hasil syariah dengan bunga pinjaman konvensional?",
      dnaPoin: "[\"Bebas Riba, Gharar & Maysir\",\"Prinsip Taawun\",\"Akad Jelas & Berkeadilan\",\"Keberkahan Harta\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      slideUrl: "",
      pdfUrl: "",
      bukuUrl: "https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview",
      lkpdUrl: "",
      studiKasus: "Banyak remaja tergoda pinjaman online ilegal demi gaya hidup. Bagaimana literasi keuangan syariah melindungi generasi muda?",
      nilaiKbc: "Kejujuran transaksi dan solidaritas ekonomi berbasis taawun.",
      aktif: true
    },
    {
      id: "MAT-X-05",
      jenjang: "X",
      semester: "1",
      bab: 5,
      judul: "Meneladani Peran Ulama Penyebar Ajaran Islam di Indonesia",
      elemen: "Sejarah Peradaban Islam",
      ringkasan: "Menelaah jalur dan teori masuknya Islam ke Nusantara (Makkah, Gujarat, Persia, Cina), saluran dakwah damai, serta peran kesultanan dan ulama perintis di Indonesia.",
      apersepsi: "Islam menyapa Nusantara lewat perdagangan jujur, pernikahan, pesantren, dan tasawuf yang menyejukkan.",
      pemantik: "Mengapa dakwah melalui perdagangan jujur dan kesenian lokal membuat masyarakat tertarik memeluk Islam secara sukarela?",
      dnaPoin: "[\"Dakwah Damai Tanpa Paksaan\",\"Kejujuran Dagang\",\"Menghargai Kearifan Lokal\",\"Pendidikan Pesantren\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      slideUrl: "",
      pdfUrl: "",
      bukuUrl: "https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview",
      lkpdUrl: "",
      studiKasus: "Bagaimana para mubalig Muslim abad ke-13 membangun kepercayaan sosial hingga terbentuk komunitas Samudra Pasai yang rukun?",
      nilaiKbc: "Islam Rahmatan lil Alamin: menyebarkan kasih sayang dan kesantunan.",
      aktif: true
    },
    {
      id: "MAT-X-06",
      jenjang: "X",
      semester: "2",
      bab: 6,
      judul: "Menjauhi Pergaulan Bebas dan Perbuatan Zina",
      elemen: "Al-Qur'an & Hadis",
      ringkasan: "Melindungi harkat dan martabat manusia dengan menjaga pergaulan sehat, adab interaksi, serta menjauhi hal yang mendekati zina (QS. Al-Isra/17: 32).",
      apersepsi: "Islam memuliakan cinta dengan menempatkannya dalam ikatan suci yang menjaga kehormatan diri.",
      pemantik: "Bagaimana cara menetapkan batasan sehat dalam pergaulan daring maupun luring di sekolah?",
      dnaPoin: "[\"Menjaga Pandangan & Kehormatan\",\"Pergaulan Sehat\",\"Menghindari Pintu Fitnah\",\"Menyalurkan Energi pada Prestasi\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      slideUrl: "",
      pdfUrl: "",
      bukuUrl: "https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview",
      lkpdUrl: "",
      studiKasus: "Bagaimana peran komunitas teman sebaya dan literasi digital Islami dalam mencegah pergaulan bebas di kalangan pelajar SMA?",
      nilaiKbc: "Memuliakan martabat manusia dalam koridor akhlak mulia.",
      aktif: true
    },
    {
      id: "MAT-X-07",
      jenjang: "X",
      semester: "2",
      bab: 7,
      judul: "Hakikat Mencintai Allah Swt., Khauf, Raja’, dan Tawakal Kepada-Nya",
      elemen: "Akidah",
      ringkasan: "Memahami hubungan iman, Islam, dan ihsan serta menyeimbangkan mahabbah, rasa takut melanggar larangan Allah (khauf), harapan rahmat (raja’), dan tawakal setelah ikhtiar.",
      apersepsi: "Seorang mukmin terbang dengan dua sayap: rasa takut (khauf) agar menjauhi maksiat dan harapan (raja’) agar selalu optimis.",
      pemantik: "Mengapa tawakal baru sah apabila didahului oleh ikhtiar dan doa yang sungguh-sungguh?",
      dnaPoin: "[\"Mahabbah Kepada Allah\",\"Khauf Waspada Dosa\",\"Raja’ Penuh Harapan\",\"Ikhtiar Maksimal & Tawakal\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      slideUrl: "",
      pdfUrl: "",
      bukuUrl: "https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview",
      lkpdUrl: "",
      studiKasus: "Analisislah kesalahan siswa yang putus asa sebelum ujian serta siswa yang tidak belajar dengan alasan tawakal ditinjau dari keseimbangan khauf, raja’, dan tawakal!",
      nilaiKbc: "Cinta ilahiyah yang menghadirkan ketenangan jiwa dan optimisme belajar.",
      aktif: true
    },
    {
      id: "MAT-X-08",
      jenjang: "X",
      semester: "2",
      bab: 8,
      judul: "Menghindari Akhlak Madzmumah dan Membiasakan Akhlak Mahmudah Agar Hidup Nyaman dan Berkah",
      elemen: "Akhlak",
      ringkasan: "Mengelola sifat temperamental/marah (ghadhab), membiasakan pengendalian diri (mujahadah an-nafs), dan keberanian membela kebenaran (syaja‘ah).",
      apersepsi: "Orang kuat sejati ialah yang sanggup menahan amarah ketika hatinya sedang membara.",
      pemantik: "Apa langkah praktis Rasulullah Saw. untuk meredakan amarah sesaat dan membedakan syaja‘ah dengan sikap nekat?",
      dnaPoin: "[\"Mengelola Ghadhab dengan Ta‘awudz & Wudhu\",\"Mujahadah an-Nafs\",\"Syaja‘ah Santun\",\"Pergaulan Damai\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      slideUrl: "",
      pdfUrl: "",
      bukuUrl: "https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview",
      lkpdUrl: "",
      studiKasus: "Bagaimana penerapan mujahadah an-nafs dan syaja‘ah dapat menyelesaikan perbedaan pendapat tajam di kelas tanpa melukai perasaan?",
      nilaiKbc: "Kelembutan akhlak, pemaafan, dan keberanian moral berbasis kasih sayang.",
      aktif: true
    },
    {
      id: "MAT-X-09",
      jenjang: "X",
      semester: "2",
      bab: 9,
      judul: "Menerapkan Al-Kulliyatu Al-Khamsah dalam Kehidupan Sehari-hari",
      elemen: "Fikih",
      ringkasan: "Menganalisis lima prinsip pokok Maqashid Syariah: menjaga agama (hifdzud-din), jiwa (hifdzun-nafs), akal (hifdzul-‘aql), keturunan (hifdzun-nasl), dan harta (hifdzul-mal).",
      apersepsi: "Syariat Islam adalah benteng perlindungan bagi lima nilai paling berharga dalam hidup manusia.",
      pemantik: "Bagaimana penerapan Al-Kulliyatu Al-Khamsah pada penggunaan gawai, keselamatan lalu lintas, dan pengelolaan uang saku?",
      dnaPoin: "[\"Hifdzud-Din\",\"Hifdzun-Nafs & Hifdzul-‘Aql\",\"Hifdzun-Nasl\",\"Hifdzul-Mal & Anti-Korupsi\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      slideUrl: "",
      pdfUrl: "",
      bukuUrl: "https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview",
      lkpdUrl: "",
      studiKasus: "Analisislah pelanggaran pelajar yang berkendara ugal-ugalan dan menyalahgunakan uang SPP untuk judi daring menurut prinsip Al-Kulliyatu Al-Khamsah!",
      nilaiKbc: "Perlindungan menyeluruh atas martabat kemanusiaan.",
      aktif: true
    },
    {
      id: "MAT-X-10",
      jenjang: "X",
      semester: "2",
      bab: 10,
      judul: "Peran Tokoh Ulama dalam Penyebaran Islam di Indonesia: Metode Dakwah Wali Songo",
      elemen: "Sejarah Peradaban Islam",
      ringkasan: "Meneladani dakwah damai, bijaksana, dan kultural para ulama serta Walisongo dalam membangun peradaban Islam Nusantara.",
      apersepsi: "Islam masuk ke Nusantara melalui keteladanan akhlak, perdagangan jujur, dan pendekatan budaya penuh cinta.",
      pemantik: "Strategi dakwah kultural Walisongo mana yang relevan ditiru untuk berdakwah ramah di era digital?",
      dnaPoin: "[\"Dakwah Damai Bil Hikmah\",\"Menghargai Kearifan Lokal\",\"Keteladanan Akhlak\",\"Cinta Tanah Air\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      slideUrl: "",
      pdfUrl: "",
      bukuUrl: "https://drive.google.com/file/d/1STRKboiV1aINBq68xeQivWo1LHtlpfVn/preview",
      lkpdUrl: "",
      studiKasus: "Mengapa metode dakwah merangkul budaya setempat lebih cepat diterima masyarakat dibandingkan pendekatan konfrontatif?",
      nilaiKbc: "Dakwah menyejukkan, toleran, dan menghargai keberagaman.",
      aktif: true
    },
    {
      id: "MAT-XI-01",
      jenjang: "XI",
      semester: "1",
      bab: 1,
      judul: "Membiasakan Berpikir Kritis dan Semangat Mencintai IPTEK",
      elemen: "Al-Qur'an & Hadis",
      ringkasan: "Mengkaji QS. Ali Imran/3: 190–191 dan QS. Ar-Rahman/55: 33 untuk membangun nalar ulul albab: zikir, pikir kritis, dan penguasaan IPTEK.",
      apersepsi: "Pelajar Muslim tidak mudah menelan hoaks, melainkan memverifikasi informasi (tabayyun) dan berkarya dengan IPTEK.",
      pemantik: "Apa ciri utama generasi ulul albab dan bagaimana etika pemanfaatan AI serta media digital?",
      dnaPoin: "[\"Tafakur Alam Semesta\",\"Tabayyun Info\",\"Sinergi Zikir & Pikir\",\"Inovasi IPTEK Maslahat\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "OarXrVcaIko",
      youtubeIdTambahan: "",
      youtubeQuery: "PAI Kelas XI Bab 1 Berpikir Kritis dan Mencintai IPTEK Kurikulum Merdeka",
      slideUrl: "https://docs.google.com/presentation/d/1wzF3TmIOfhtEhDh5lw8f88_B2AWaRwj7/embed?slide=id.p1",
      pdfUrl: "https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview",
      bukuUrl: "https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview",
      lkpdUrl: "https://drive.google.com/file/d/12Lmq9rXxVCD3ler7NVT5SJqKPgfaOCtE/preview",
      dalilUtama: "{\"arab\":\"إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ وَاخْتِلَافِ اللَّيْلِ وَالنَّهَارِ لَآيَاتٍ لِّأُولِي الْأَلْبَابِ\",\"latin\":\"Inna fii khalqis-samaawaati wal-ardhi wakhtilaafil-laili wan-nahaari la-aayaatil li-ulil albaab.\",\"sumber\":\"QS. Ali ‘Imran/3: 190\",\"arti\":\"Sesungguhnya dalam penciptaan langit dan bumi serta pergantian malam dan siang terdapat tanda-tanda kebesaran Allah bagi orang-orang yang berakal (ulul albab).\"}",
      materiPokok: "[\"Tilawah & hukum bacaan tajwid pada QS. Ali ‘Imran/3: 190–191 dan QS. Ar-Rahman/55: 33.\",\"Karakteristik Ulul Albab: memadukan zikir dalam setiap keadaan dan tafakur kritis terhadap alam semesta.\",\"Konsep “Sulthan” (ilmu pengetahuan & teknologi) pada QS. Ar-Rahman/55: 33 untuk menembus penjuru langit dan bumi.\",\"Etika berpikir kritis di era AI dan disinformasi: tabayyun, verifikasi fakta, dan objektivitas ilmiah.\",\"Kontribusi ilmuwan Muslim klasik hingga inovasi teknologi ramah manusia masa kini.\"]",
      berdiferensiasi: "{\"kesiapan\":\"Asesmen diagnostik awal bacaan tajwid QS. Ali ‘Imran: 190–191 dan literasi cek fakta berita digital.\",\"visual\":\"Membuat peta konsep grafis atau infografis 7 ciri Ulul Albab & hubungan sains dengan Al-Qur’an.\",\"auditori\":\"Menyimak bacaan Qari Mu‘allim serta diskusi kelompok/siniar singkat tentang etika AI dalam Islam.\",\"kinestetik\":\"Praktik riset mini “Detektif Hoaks Sekolah”: mengaudit 2 informasi viral dan menyusun panduan verifikasi.\",\"produk\":\"Bebas memilih produk E-LKPD: poster digital, rekaman audio refleksi 2 menit, atau laporan audit fakta HOTS.\"}",
      studiKasus: "Beredar kabar viral di grup pesan singkat yang memicu kepanikan dan prasangka antarwarga sekolah tanpa sumber jelas. Terapkan langkah berpikir kritis ulul albab dan prinsip tabayyun untuk menyikapi situasi ini!",
      nilaiKbc: "Kejernihan berpikir disertai kasih sayang agar teknologi menyatukan, bukan memecah belah.",
      aktif: true
    },
    {
      id: "MAT-XI-02",
      jenjang: "XI",
      semester: "1",
      bab: 2,
      judul: "Bukti Beriman: Memenuhi Janji, Mensyukuri Nikmat, Memelihara Lisan, Menutupi Aib",
      elemen: "Akidah",
      ringkasan: "Membuktikan keimanan lewat integritas menepati janji, bersyukur, menjaga ucapan & ketikan jari, serta menjaga aib sesama.",
      apersepsi: "Di zaman digital, lisan juga berarti jempol yang mengetik komentar.",
      pemantik: "Mengapa menyebarkan aib orang lain melalui tangkapan layar bertentangan dengan bukti keimanan?",
      dnaPoin: "[\"Amanah & Tepati Janji\",\"Syukur Ucapan & Aksi\",\"Menjaga Lisan Digital\",\"Menutup Aib Saudara\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "xbiScpFK3gs",
      youtubeIdTambahan: "",
      youtubeQuery: "PAI Kelas XI Bab 2 Bukti Beriman Memenuhi Janji Syukur Lisan Menutupi Aib Kurikulum Merdeka",
      slideUrl: "https://docs.google.com/presentation/d/1sOLMBT5Kc_iOF4XlIGmRcDEZ8veHj4_a/embed?slide=id.p1",
      pdfUrl: "https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview",
      bukuUrl: "https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview",
      lkpdUrl: "docs/lkpd.html?id=MAT-XI-02",
      dalilUtama: "{\"arab\":\"وَأَوْفُوا بِالْعَهْدِ ۖ إِنَّ الْعَهْدَ كَانَ مَسْئُولًا\",\"latin\":\"Wa aufuu bil-‘ahdi innal-‘ahda kaana mas-uulaa.\",\"sumber\":\"QS. Al-Isra’/17: 34\",\"arti\":\"Dan penuhilah janji; sesungguhnya janji itu pasti dimintai pertanggungjawaban.\"}",
      materiPokok: "[\"Cabang iman praktis (Syu‘abul Iman): integritas memenuhi janji kepada Allah dan sesama manusia (QS. Al-Isra’: 34).\",\"Hakikat syukur nikmat: mengakui dengan hati (qalbu), memuji dengan lisan, dan mendayagunakan nikmat dalam ketaatan (QS. Ibrahim: 7).\",\"Bahaya tergelincirnya lisan & jari digital (ghibah, namimah, fitnah, body shaming) serta pencegahannya.\",\"Keutamaan menutup aib orang lain dan batasan syar‘i kapan pengungkapan diperlukan (jalur hukum/bimbingan konseling).\",\"Dampak psikologis dan sosial budaya saling menjaga kehormatan di lingkungan sekolah.\"]",
      berdiferensiasi: "{\"kesiapan\":\"Refleksi awal kebiasaan komunikasi harian (tatap muka & chat grup kelas) menggunakan kartu cek empati.\",\"visual\":\"Merancang komik strip / poster kampanye “Think Before You Screenshot & Post”.\",\"auditori\":\"Bedah kisah teladan kesetiaan janji dan diskusi studi kasus dilema rahasia sahabat.\",\"kinestetik\":\"Simulasi role-play mediasi antarteman untuk menyelesaikan kesalahpahaman tanpa menyebar aib.\",\"produk\":\"Pilihan tugas: komik digital/poster anti-ghibah, rekaman dialog santun, atau jurnal 7 hari jaga janji & syukur.\"}",
      studiKasus: "Seorang teman melakukan kesalahan pribadi dan videonya hendak disebarkan agar viral. Bagaimana sikap seorang pelajar beriman berdasarkan prinsip memelihara lisan dan menutupi aib orang lain?",
      nilaiKbc: "Menjaga kehormatan sesama dengan empati, kelembutan tutur kata, dan kasih sayang.",
      aktif: true
    },
    {
      id: "MAT-XI-03",
      jenjang: "XI",
      semester: "1",
      bab: 3,
      judul: "Menghindari Perkelahian Pelajar, Minuman Keras, dan Narkoba",
      elemen: "Akhlak",
      ringkasan: "Memahami bahaya sosial, hukum Islam, dan dampak merusak kekerasan antarpelajar, khamr, serta narkotika.",
      apersepsi: "Kekuatan sejati pemuda terletak pada kemampuannya mengendalikan amarah dan menjaga akal sehat.",
      pemantik: "Langkah nyata apa yang bisa membangun budaya sekolah anti-tawuran dan anti-narkoba?",
      dnaPoin: "[\"Mengendalikan Amarah\",\"Hifdzul Aql\",\"Menolak Miras & Narkoba\",\"Persaudaraan Damai\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      youtubeQuery: "PAI Kelas XI Bab 3 Menghindari Perkelahian Pelajar Minuman Keras Narkoba Kurikulum Merdeka",
      slideUrl: "docs/slide.html?id=MAT-XI-03",
      pdfUrl: "https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview",
      bukuUrl: "https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview",
      lkpdUrl: "docs/lkpd.html?id=MAT-XI-03",
      dalilUtama: "{\"arab\":\"يَا أَيُّهَا الَّذِينَ آمَنُوا إِنَّمَا الْخَمْرُ وَالْمَيْسِرُ وَالْأَنصَابُ وَالْأَزْلَامُ رِجْسٌ مِّنْ عَمَلِ الشَّيْطَانِ فَاجْتَنِبُوهُ لَعَلَّكُمْ تُفْلِحُونَ\",\"latin\":\"Yaa ayyuhalladziina aamanuu innamal-khamru wal-maisiru wal-anshaabu wal-azlaamu rijsum-min ‘amalisy-syaithaani fajtanibuuhu la‘allakum tuflihuun.\",\"sumber\":\"QS. Al-Maidah/5: 90\",\"arti\":\"Wahai orang-orang yang beriman, sesungguhnya minuman keras, berjudi, berkorban untuk berhala, dan mengundi nasib adalah perbuatan keji (rijs) termasuk perbuatan setan, maka jauhilah agar kamu beruntung.\"}",
      materiPokok: "[\"Definisi, faktor pemicu psikologis-sosial, dan dampak hukum perkelahian antarpelajar/tawuran.\",\"Pengharaman khamr dan narkoba melalui pendekatan Maqashid Syariah: Hifdzun Nafs (jiwa) dan Hifdzul ‘Aql (akal).\",\"Kaidah ushul tentang zat memabukkan (kullu muskirin khamrun) serta konsekuensi fisik-mental adiksi zat adiktif.\",\"Strategi preventif: memilih pergaulan sehat, penyaluran bakat positif (olahraga/karya), dan manajemen emosi (ghadhab).\",\"Peran duta perdamaian pelajar dalam meredam provokasi solidaritas semu dan cyberbullying.\"]",
      berdiferensiasi: "{\"kesiapan\":\"Pemetaan pemahaman siswa tentang jenis zat adiktif dan teknik mengendalikan emosi sesaat.\",\"visual\":\"Menyusun infografis dampak medis-sosial khamr & narkoba serta alur manajemen amarah Islami.\",\"auditori\":\"Menyimak studi kesaksian pemulihan penyalahgunaan dan diskusi panel solusi resolusi konflik.\",\"kinestetik\":\"Bermain peran (role-play) teknik de-eskalasi provokasi tawuran & merancang deklarasi kelas damai.\",\"produk\":\"Pilihan output E-LKPD: poster bahaya narkoba, skrip konseling teman sebaya, atau video kampanye anti-tawuran.\"}",
      studiKasus: "Sebuah akun provokatif menyebarkan ejekan di media sosial hingga memicu rencana bentrokan antarkelompok pelajar setelah jam pulang sekolah. Analisislah akar masalah solidaritas semu tersebut berdasarkan prinsip menjaga jiwa (hifdzun nafs), kendali amarah, dan langkah mediasi damai berbasis Kurikulum Berbasis Cinta!",
      nilaiKbc: "Menghormati kesucian jiwa (hifdzun nafs), menjaga kejernihan akal (hifdzul aql), dan membangun persahabatan penuh kasih sayang.",
      aktif: true
    },
    {
      id: "MAT-XI-04",
      jenjang: "XI",
      semester: "1",
      bab: 4,
      judul: "Menebarkan Islam dengan Santun dan Damai Melalui Dakwah, Khutbah, dan Tablig",
      elemen: "Fikih",
      ringkasan: "Memahami ketentuan, rukun, dan etika dakwah, khutbah Jumat, serta tablig yang menyejukkan umat.",
      apersepsi: "Pesan kebaikan menyentuh hati apabila disampaikan santun dan bebas ujaran kebencian.",
      pemantik: "Apa perbedaan mendasar antara khutbah, tablig, dan dakwah dalam keseharian pelajar?",
      dnaPoin: "[\"Ketentuan Khutbah & Dakwah\",\"Bil Hikmah & Santun\",\"Bebas Ujaran Kebencian\",\"Keteladanan Dai Muda\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      youtubeQuery: "PAI Kelas XI Bab 4 Dakwah Khutbah dan Tabligh Kurikulum Merdeka",
      slideUrl: "docs/slide.html?id=MAT-XI-04",
      pdfUrl: "docs/modul.html?id=MAT-XI-04",
      bukuUrl: "https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview",
      lkpdUrl: "docs/lkpd.html?id=MAT-XI-04",
      dalilUtama: "{\"arab\":\"ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ ۖ وَجَادِلْهُم بِالَّتِي هِيَ أَحْسَنُ\",\"latin\":\"Ud‘u ilaa sabiili rabbika bil-hikmati wal-mau‘izhatil-hasanati wa jaadilhum billatii hiya ahsan.\",\"sumber\":\"QS. An-Nahl/16: 125\",\"arti\":\"Serulah (manusia) ke jalan Tuhanmu dengan hikmah dan pengajaran yang baik, serta berdebatlah dengan mereka menggunakan cara yang terbaik.\"}",
      materiPokok: "[\"Perbedaan definisi, waktu, syarat, dan tata cara khutbah (terikat rukun ibadah), tablig (penyampaian terbuka), dan dakwah (ajakan menyeluruh).\",\"Syarat khatib dan lima rukun dua khutbah Jumat yang sah menurut fikih.\",\"Tiga metode dakwah Qur’ani dalam QS. An-Nahl/16: 125: bil-hikmah, mau‘izhah hasanah, dan mujadalah bil-lati hiya ahsan.\",\"Etika dai dan mubalig di ruang publik maupun media digital: santun, jujur rujukan, tidak mengkafirkan atau menghina.\",\"Praktik menyusun naskah khutbah Jumat singkat atau kultum remaja yang relevan.\"]",
      berdiferensiasi: "{\"kesiapan\":\"Identifikasi pemahaman siswa mengenai rukun khutbah Jumat vs praktik kultum/dakwah kreatif.\",\"visual\":\"Membuat bagan perbandingan Fikih antara Khutbah, Tablig, dan Dakwah lengkap dengan syarat & rukunnya.\",\"auditori\":\"Latihan intonasi, retorika santun, dan menyusun kerangka khutbah/kultum 3 menit.\",\"kinestetik\":\"Simulasi langsung praktik penyampaian khutbah/kultum atau membuat konten video dakwah mikro beradab.\",\"produk\":\"Pilihan produk: teks naskah khutbah/kultum, infografis rukun khutbah, atau audio/video dakwah 2–3 menit.\"}",
      studiKasus: "Di era media sosial banyak penceramah dadakan menyampaikan ceramah dengan nada merendahkan kelompok lain demi viralitas. Analisislah fenomena tersebut berdasarkan prinsip QS. An-Nahl/16: 125 lalu rancang kerangka kultum 3 menit bertema \"Cinta Lingkungan & Anti-Bullying di Sekolah\" yang memikat hati!",
      nilaiKbc: "Menyampaikan kebenaran dengan kelembutan hati, hikmah, dan rasa hormat terhadap sesama.",
      aktif: true
    },
    {
      id: "MAT-XI-05",
      jenjang: "XI",
      semester: "1",
      bab: 5,
      judul: "Meneladani Jejak Langkah Ulama Indonesia yang Mendunia",
      elemen: "Sejarah Peradaban Islam",
      ringkasan: "Menggali kiprah keilmuan Syekh Nawawi al-Bantani, Syekh Ahmad Khatib al-Minangkabawi, KH Hasyim Asyari, dan KH Ahmad Dahlan.",
      apersepsi: "Ulama Indonesia menulis karya rujukan internasional hingga Masjidil Haram Makkah.",
      pemantik: "Ketekunan belajar ulama Nusantara mana yang paling menginspirasimu untuk berkarya?",
      dnaPoin: "[\"Semangat Literasi & Menulis\",\"Rihlah Ilmiah\",\"Moderasi & Cinta Tanah Air\",\"Pengabdian Umat\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      youtubeQuery: "PAI Kelas XI Bab 5 Meneladani Jejak Langkah Ulama Indonesia yang Mendunia Kurikulum Merdeka",
      slideUrl: "docs/slide.html?id=MAT-XI-05",
      pdfUrl: "docs/modul.html?id=MAT-XI-05",
      bukuUrl: "https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview",
      lkpdUrl: "docs/lkpd.html?id=MAT-XI-05",
      dalilUtama: "{\"arab\":\"يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ\",\"latin\":\"Yarfa‘illaahulladziina aamanuu minkum walladziina uutul-‘ilma darajaat.\",\"sumber\":\"QS. Al-Mujadilah/58: 11\",\"arti\":\"Allah akan mengangkat derajat orang-orang yang beriman di antaramu dan orang-orang yang diberi ilmu pengetahuan beberapa derajat.\"}",
      materiPokok: "[\"Jaringan intelektual ulama Nusantara–Haramain abad ke-17 hingga ke-20 (rihlah ilmiah & sanad keilmuan).\",\"Biografi, pemikiran, dan karya Syekh Abdus Samad al-Palimbani (*Hidayatus Salikin*) dan Syekh Nuruddin ar-Raniri.\",\"Syekh Nawawi al-Bantani (*Sayyidul Hijaz*, penulis 115+ kitab seperti *Tafsir al-Munir*) & Syekh Ahmad Khatib al-Minangkabawi (Imam & Khatib Masjidil Haram).\",\"Perjuangan pendidikan & kebangsaan KH Hasyim Asy’ari (*Adabul ‘Alim wal Muta‘allim*), KH Ahmad Dahlan, dan Buya HAMKA (*Tafsir al-Azhar*).\",\"Nilai keteladanan: gemar menulis, memadukan iman dan keilmuan, serta kecintaan pada kemerdekaan bangsa.\"]",
      berdiferensiasi: "{\"kesiapan\":\"Identifikasi pengetahuan awal tokoh ulama Nusantara dari berbagai daerah di Indonesia.\",\"visual\":\"Membuat lini masa (timeline) interaktif atau peta biografi tokoh ulama Indonesia & karya monumentalnya.\",\"auditori\":\"Mendengarkan kisah perjalanan rihlah ilmiah ulama dan menceritakan ulang ibrah karakter utamanya.\",\"kinestetik\":\"Mencari & meresensi 1 kutipan hikmah karya ulama Nusantara serta menyusun target karya tulis pelajar.\",\"produk\":\"Pilihan output: biografi visual (poster/kartu tokoh), esai inspiratif, atau presentasi jejak keilmuan ulama.\"}",
      studiKasus: "Banyak pelajar zaman sekarang pandai mengonsumsi konten singkat tetapi enggan membaca buku mendalam maupun menulis gagasan ilmiah. Bagaimana ketekunan Syekh Nawawi al-Bantani (menulis lebih dari 100 kitab) dan Buya HAMKA menginspirasi gerakan literasi pelajar PAI yang beradab dan cinta tanah air?",
      nilaiKbc: "Kecintaan terhadap ilmu pengetahuan, adab kepada guru, dan pengabdian tulus kepada umat serta tanah air.",
      aktif: true
    },
    {
      id: "MAT-XI-06",
      jenjang: "XI",
      semester: "2",
      bab: 6,
      judul: "Toleransi dan Memelihara Kehidupan Manusia",
      elemen: "Al-Qur'an & Hadis",
      ringkasan: "Menganalisis QS. Yunus/10: 40–41 dan QS. Al-Maidah/5: 32 tentang tasamuh, menghargai perbedaan, dan memelihara jiwa manusia.",
      apersepsi: "Toleransi berarti saling menghormati dalam kemanusiaan tanpa mengorbankan prinsip akidah.",
      pemantik: "Mengapa QS. Al-Maidah: 32 menyamakan penyelamatan satu nyawa dengan seluruh umat manusia?",
      dnaPoin: "[\"Tasamuh Aktif\",\"Menghargai Keberagaman\",\"Anti-Kekerasan\",\"Moderasi Beragama\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      youtubeQuery: "PAI Kelas XI Bab 6 Toleransi dan Memelihara Kehidupan Manusia Kurikulum Merdeka",
      slideUrl: "docs/slide.html?id=MAT-XI-06",
      pdfUrl: "docs/modul.html?id=MAT-XI-06",
      bukuUrl: "https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview",
      lkpdUrl: "docs/lkpd.html?id=MAT-XI-06",
      dalilUtama: "{\"arab\":\"وَمَنْ أَحْيَاهَا فَكَأَنَّمَا أَحْيَا النَّاسَ جَمِيعًا\",\"latin\":\"Wa man ahyaahaa faka-annamaa ahyan-naasa jamii‘aa.\",\"sumber\":\"QS. Al-Maidah/5: 32\",\"arti\":\"Dan barangsiapa memelihara kehidupan seorang manusia, maka seakan-akan dia telah memelihara kehidupan semua manusia.\"}",
      materiPokok: "[\"Kajian tajwid, mufradat, dan asbabun nuzul QS. Yunus/10: 40–41 serta QS. Al-Maidah/5: 32.\",\"Batas toleransi dalam Islam: rukun dan bekerja sama dalam aspek sosial-kemanusiaan, tetap teguh menjaga akidah dan ibadah masing-masing.\",\"Prinsip larangan membunuh, perundungan berat, dan kekerasan atas nama apa pun.\",\"Penerapan moderasi beragama (wasathiyah), dialog damai, dan empati kemanusiaan di masyarakat majemuk Indonesia.\"]",
      berdiferensiasi: "{\"kesiapan\":\"Survei sikap dan pemahaman siswa terhadap perbedaan batas akidah dan toleransi sosial.\",\"visual\":\"Merancang poster atau skema perbandingan “Toleransi Muamalah vs Kemurnian Akidah”.\",\"auditori\":\"Menyimak pelafalan tartil QS. Yunus: 40–41 & Al-Maidah: 32 serta debat konstruktif kerukunan sekolah.\",\"kinestetik\":\"Menyusun protokol kelas inklusif dan aksi sosial kemanusiaan lintas latar belakang.\",\"produk\":\"Pilihan tugas: poster moderasi beragama, skrip drama kerukunan siswa, atau kajian analisis HOTS QS. Al-Maidah: 32.\"}",
      studiKasus: "Di sebuah kelas majemuk muncul ketegangan saat menyusun jadwal kegiatan bakti sosial sekolah karena bertepatan dengan waktu ibadah siswa agama lain, sekaligus muncul komentar merendahkan di media sosial. Bagaimana penerapan pesan QS. Yunus/10: 40–41, QS. Al-Maidah/5: 32, dan moderasi beragama menyelesaikan situasi ini dengan penuh kasih sayang?",
      nilaiKbc: "Pilar utama Kurikulum Berbasis Cinta: kasih sayang universal lintas perbedaan, anti-kekerasan, dan menjaga martabat kemanusiaan.",
      aktif: true
    },
    {
      id: "MAT-XI-07",
      jenjang: "XI",
      semester: "2",
      bab: 7,
      judul: "Menguatkan Iman dengan Menjaga Kehormatan, Ikhlas, Malu, dan Zuhud",
      elemen: "Akidah",
      ringkasan: "Membiasakan cabang keimanan: menjaga kehormatan (‘iffah & muru’ah), ikhlas, malu berbuat dosa (al-haya’), serta zuhud proporsional.",
      apersepsi: "Zuhud berarti meletakkan harta di tangan, bukan menguasai hati hingga melalaikan akhirat.",
      pemantik: "Bagaimana pelajar modern mempraktikkan ‘iffah dan zuhud di tengah tren pamer media sosial?",
      dnaPoin: "[\"‘Iffah & Muru’ah\",\"Ikhlas Tanpa Pamrih\",\"Al-Haya’ Malu Maksiat\",\"Zuhud Proporsional\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      youtubeQuery: "PAI Kelas XI Bab 7 Menjaga Kehormatan Ikhlas Malu dan Zuhud Kurikulum Merdeka",
      slideUrl: "docs/slide.html?id=MAT-XI-07",
      pdfUrl: "docs/modul.html?id=MAT-XI-07",
      bukuUrl: "https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview",
      lkpdUrl: "docs/lkpd.html?id=MAT-XI-07",
      dalilUtama: "{\"arab\":\"وَمَا أُمِرُوا إِلَّا لِيَعْبُدُوا اللَّهَ مُخْلِصِينَ لَهُ الدِّينَ حُنَفَاءَ\",\"latin\":\"Wa maa umiruu illaa liya‘budullaaha mukhlishiina lahud-diina hunafaa’.\",\"sumber\":\"QS. Al-Bayyinah/98: 5\",\"arti\":\"Padahal mereka hanya diperintah menyembah Allah dengan ikhlas menaati-Nya semata-mata karena menjalankan agama yang lurus.\"}",
      materiPokok: "[\"Pengertian dan keutamaan menjaga kehormatan diri (‘iffah/muru’ah) dari perbuatan rendah dan mengemis validasi.\",\"Hakikat ikhlas sebagai pemurni niat amal dari riya’, ‘ujub, dan sum‘ah (QS. Al-Bayyinah: 5).\",\"Makna sifat malu positif (al-haya’): malu bermaksiat dan bermalas-malasan, tetap berani bertanya & belajar kebenaran.\",\"Pelurusan makna zuhud: bekerja keras dan berprestasi sambil tetap menjaga hati tidak diperbudak gemerlap dunia.\",\"Keterkaitan keempat sifat terhadap ketenangan batin dan integritas pelajar.\"]",
      berdiferensiasi: "{\"kesiapan\":\"Identifikasi miskonsepsi umum tentang zuhud (malas vs hati merdeka) dan sifat malu (minder vs malu berbuat dosa).\",\"visual\":\"Membuat mind-map hubungan empat pilar karakter: ‘Iffah, Ikhlas, Malu, dan Zuhud beserta contoh perilaku.\",\"auditori\":\"Refleksi kisah teladan sahabat zuhud (Abdurrahman bin Auf / Abu Dzar) dalam format diskusi terpimpin.\",\"kinestetik\":\"Tantangan “Detoks Flexing 7 Hari”: mencatat tindakan baik tanpa dipamerkan di media sosial.\",\"produk\":\"Pilihan output: mind-map karakter, catatan refleksi audio/tertulis bebas riya’, atau studi kasus konsumerisme remaja.\"}",
      studiKasus: "Seorang siswa aktif berorganisasi ingin mengunggah konten gaya hidup mewah demi meraih pengikut media sosial, padahal harus berutang untuk membelinya. Bagaimana nilai menjaga kehormatan (‘iffah), malu, ikhlas, dan zuhud menjadi jalan keluar terbaik?",
      nilaiKbc: "Kesucian hati, kerendahan diri yang mulia, dan kebebasan dari diperbudak materi.",
      aktif: true
    },
    {
      id: "MAT-XI-08",
      jenjang: "XI",
      semester: "2",
      bab: 8,
      judul: "Adab Menggunakan Media Sosial dalam Islam",
      elemen: "Akhlak",
      ringkasan: "Menerapkan etika digital Islami: tabayyun sebelum berbagi, santun berkomentar, menjaga privasi, serta menyebarkan konten maslahat.",
      apersepsi: "Jadikan setiap unggahan dan komentar kita sebagai jejak amal jariyah.",
      pemantik: "Buatlah 3 prinsip pribadi sebelum menekan tombol Bagikan di media sosial!",
      dnaPoin: "[\"Saring Sebelum Sharing\",\"Anti-Hate Speech\",\"Menjaga Privasi\",\"Konten Kreatif Maslahat\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      youtubeQuery: "PAI Kelas XI Bab 8 Adab Menggunakan Media Sosial dalam Islam Kurikulum Merdeka",
      slideUrl: "docs/slide.html?id=MAT-XI-08",
      pdfUrl: "docs/modul.html?id=MAT-XI-08",
      bukuUrl: "https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview",
      lkpdUrl: "docs/lkpd.html?id=MAT-XI-08",
      dalilUtama: "{\"arab\":\"يَا أَيُّهَا الَّذِينَ آمَنُوا إِن جَاءَكُمْ فَاسِقٌ بِنَبَإٍ فَتَبَيَّنُوا أَن تُصِيبُوا قَوْمًا بِجَهَالَةٍ\",\"latin\":\"Yaa ayyuhalladziina aamanuu in jaa-akum faasiqun binaba-in fatabayyanuu an tushiibuu qauman bijahaalah.\",\"sumber\":\"QS. Al-Hujurat/49: 6\",\"arti\":\"Wahai orang-orang yang beriman, jika seseorang yang fasik datang kepadamu membawa suatu berita, maka telitilah kebenarannya (tabayyun) agar kamu tidak mencelakakan suatu kaum karena kebodohan.\"}",
      materiPokok: "[\"Pengertian adab bermedia sosial dalam pandangan Islam dan tantangan ruang digital (FOMO, hoaks, perundungan siber).\",\"Prinsip utama etika digital: niat baik, tabayyun (verifikasi sumber & konteks), menghindari ghibah/ujaran kebencian/body shaming.\",\"Menjaga aurat, privasi pribadi, serta hak kekayaan intelektual (anti-plagiarisme karya orang lain).\",\"Memanfaatkan algoritma dan kreativitas media sosial sebagai sarana dakwah sejuk dan literasi bermanfaat.\"]",
      berdiferensiasi: "{\"kesiapan\":\"Audit singkat waktu layar harian dan jenis komentar yang biasa ditemui siswa di media sosial.\",\"visual\":\"Mendesain kartu panduan/infografis “Piagam Netizen Muslim Berakhlak Mulia” untuk kelas.\",\"auditori\":\"Podcast mini atau diskusi studi kasus cyberbullying & etika menanggapi kolom komentar.\",\"kinestetik\":\"Membuat 1 draf konten mikro positif (caption, carousel edukasi, atau poster dakwah kreatif) yang terverifikasi.\",\"produk\":\"Pilihan output: poster piagam netizen, skrip edukasi digital 60 detik, atau analisis etika konten viral.\"}",
      studiKasus: "Ketika sebuah akun anonim menghina temanmu di kolom komentar hingga temanmu enggan masuk sekolah, lalu sebagian teman lain malah membalas dengan komentar caci maki balik terhadap akun lain yang belum tentu bersalah, langkah digital dan moral apa yang paling tepat secara Islam untuk menghentikan rantai cyberbullying tersebut?",
      nilaiKbc: "Empati tulus di ruang digital, santun dalam tutur kata, dan merawat ekosistem internet yang ramah serta penuh kasih sayang.",
      aktif: true
    },
    {
      id: "MAT-XI-09",
      jenjang: "XI",
      semester: "2",
      bab: 9,
      judul: "Ketentuan Pernikahan dalam Islam",
      elemen: "Fikih",
      ringkasan: "Memahami hukum, rukun, syarat, hak-kewajiban suami istri, hingga pencegahan pernikahan dini demi keluarga sakinah mawaddah wa rahmah.",
      apersepsi: "Keluarga sehat berawal dari kesiapan mental, tanggung jawab, dan pemahaman syariat yang matang.",
      pemantik: "Mengapa kesiapan ilmu dan kedewasaan emosi menjadi kunci membangun keluarga sakinah?",
      dnaPoin: "[\"Sakinah Mawaddah Rahmah\",\"Syarat & Rukun Nikah\",\"Kesetaraan & Kasih Sayang\",\"Cegah Nikah Dini\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      youtubeQuery: "PAI Kelas XI Bab 9 Ketentuan Pernikahan dalam Islam Munakahat Kurikulum Merdeka",
      slideUrl: "docs/slide.html?id=MAT-XI-09",
      pdfUrl: "docs/modul.html?id=MAT-XI-09",
      bukuUrl: "https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview",
      lkpdUrl: "docs/lkpd.html?id=MAT-XI-09",
      dalilUtama: "{\"arab\":\"وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً\",\"latin\":\"Wa min aayaatihii an khalaqa lakum min anfusikum azwaajan litaskunuu ilaihaa wa ja‘ala bainakum mawaddataw wa rahmah.\",\"sumber\":\"QS. Ar-Rum/30: 21\",\"arti\":\"Di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri agar kamu cenderung dan merasa tenteram kepadanya, serta Dia menjadikan di antaramu rasa kasih dan sayang.\"}",
      materiPokok: "[\"Pengertian dan 5 hukum nikah dalam Islam (wajib, sunnah, mubah, makruh, haram) sesuai kondisi pelakunya.\",\"Lima rukun nikah (calon suami, calon istri, wali nikah, dua saksi adil, shighat ijab qabul) & urutan wali nasab serta wali hakim.\",\"Perempuan yang haram dinikahi (mahram karena nasab, persusuan/radha‘ah, dan pernikahan/mushaharah).\",\"Ketentuan sah pernikahan menurut UU No. 16 Tahun 2019 (batas usia minimal 19 tahun & pencatatan KUA) demi kemaslahatan.\",\"Konsep mu‘asyarah bil ma‘ruf, musyawarah keluarga, pencegahan KDRT, dan tujuan keluarga sakinah mawaddah wa rahmah.\"]",
      berdiferensiasi: "{\"kesiapan\":\"Identifikasi pemahaman awal siswa seputar rukun nikah, mahar, dan kesiapan usia membangun rumah tangga.\",\"visual\":\"Membuat bagan alur urutan wali nikah & diagram hak-kewajiban seimbang suami istri dalam keluarga sakinah.\",\"auditori\":\"Diskusi panel interaktif mengenai dampak kesiapan mental/ekonomi dan bahaya pernikahan usia anak.\",\"kinestetik\":\"Menyusun simulasi susunan rukun & prosesi ijab qabul yang sah sekaligus membedah kasus fikih munakahat.\",\"produk\":\"Pilihan output: bagan fikih munakahat, esai edukasi pencegahan nikah dini, atau analisis studi kasus mu‘asyarah bil ma‘ruf.\"}",
      studiKasus: "Sebuah pasangan muda berencana menikah di bawah batas usia undang-undang secara siri tanpa wali nasab yang berhak dan tanpa pencatatan KUA agar cepat selesai. Analisislah keabsahan syariat beserta dampak hukum, sosial, dan psikologisnya dalam bingkai tujuan maqashid pernikahan (hifdzun nasl) dan kasih sayang keluarga!",
      nilaiKbc: "Cinta kasih yang suci, adil, dan bertanggung jawab dalam bingkai sakinah, mawaddah, wa rahmah.",
      aktif: true
    },
    {
      id: "MAT-XI-10",
      jenjang: "XI",
      semester: "2",
      bab: 10,
      judul: "Peradaban Islam pada Masa Modern",
      elemen: "Sejarah Peradaban Islam",
      ringkasan: "Menganalisis kebangkitan dan gerakan tajdid Islam sejak 1800 M (Muhammad Ali Pasya, Jamaluddin al-Afghani, Muhammad Abduh, Rasyid Ridha) hingga Indonesia.",
      apersepsi: "Kebangkitan modern membuktikan integrasi iman, ijtihad, dan sains merupakan kunci kemajuan umat.",
      pemantik: "Gagasan pembaruan tokoh modern mana yang paling relevan memajukan pendidikan Indonesia masa kini?",
      dnaPoin: "[\"Kesadaran Tajdid\",\"Menolak Taklid Buta\",\"Integrasi Iman & Sains\",\"Persatuan Melawan Penjajahan\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      youtubeQuery: "PAI Kelas XI Bab 10 Peradaban Islam pada Masa Modern Kurikulum Merdeka",
      slideUrl: "docs/slide.html?id=MAT-XI-10",
      pdfUrl: "docs/modul.html?id=MAT-XI-10",
      bukuUrl: "https://drive.google.com/file/d/1Q9AR9EehLoZnYl0GyqPbKsVKOJ_5lxol/preview",
      lkpdUrl: "docs/lkpd.html?id=MAT-XI-10",
      dalilUtama: "{\"arab\":\"إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ\",\"latin\":\"Innallaaha laa yughayyiru maa biqaumin hattaa yughayyiruu maa bi-anfusihim.\",\"sumber\":\"QS. Ar-Ra‘d/13: 11\",\"arti\":\"Sesungguhnya Allah tidak akan mengubah keadaan suatu kaum sebelum mereka mengubah keadaan yang ada pada diri mereka sendiri.\"}",
      materiPokok: "[\"Periodisasi sejarah Islam menurut Harun Nasution: Klasik (650–1250 M), Pertengahan (1250–1800 M), Modern (1800 M–sekarang).\",\"Faktor pemicu kesadaran pembaruan (tajdid): stagnasi intelektual, taklid buta, dan kolonialisme Barat atas dunia Islam.\",\"Gagasan tokoh pembaharu: Muhammad Ali Pasya & Rifa‘ah al-Tahtawi (pendidikan sains-teknologi Mesir), Jamaluddin al-Afghani (Pan-Islamisme & anti-penjajahan).\",\"Muhammad Abduh & Rasyid Ridha (reformasi kurikulum Al-Azhar, tafsir rasional *Al-Manar*), serta Sir Sayyid Ahmad Khan & Muhammad Iqbal (India/Pakistan).\",\"Jejak pengaruh pembaruan Islam di Nusantara: munculnya sekolah modern, pers Islam, dan kebangkitan nasional.\"]",
      berdiferensiasi: "{\"kesiapan\":\"Identifikasi pemahaman siswa mengenai perbedaan masa kejayaan klasik dan kemunduran sebelum 1800 M.\",\"visual\":\"Membuat tabel perbandingan atau kartu profil 6 tokoh pembaru Islam modern beserta gagasan utamanya.\",\"auditori\":\"Diskusi telaah dampak gagasan Muhammad Abduh dan Jamaluddin al-Afghani terhadap sekolah/madrasah Indonesia.\",\"kinestetik\":\"Misi simulasi perancangan sekolah/madrasah masa depan yang memadukan iman, teknologi digital, dan budaya damai.\",\"produk\":\"Pilihan output: matriks tokoh pembaru modern, peta alur pengaruh ke Indonesia, atau esai HOTS pembaruan pendidikan.\"}",
      studiKasus: "Beberapa pelajar masih menganggap ilmu pengetahuan modern terpisah dari nilai agama. Bagaimana pelajaran sejarah pembaruan Islam masa modern membuktikan bahwa Islam mendorong kemajuan sains dan peradaban?",
      nilaiKbc: "Keterbukaan pemikiran penuh hikmah demi kemajuan ilmu dan kemaslahatan umat.",
      aktif: true
    },
    {
      id: "MAT-XII-01",
      jenjang: "XII",
      semester: "1",
      bab: 1,
      judul: "Sabar dalam Menghadapi Musibah dan Ujian",
      elemen: "Al-Qur'an & Hadis",
      ringkasan: "Mengkaji QS. Al-Baqarah/2: 155–156 dan QS. Ibrahim/14: 9 tentang ketangguhan mental, kesabaran aktif, dan husnuzan kepada Allah saat diuji.",
      apersepsi: "Sabar bukan pasrah tanpa usaha, melainkan keteguhan hati mencari solusi di tengah ujian.",
      pemantik: "Bagaimana membedakan sikap sabar produktif dengan menyerah pada keadaan?",
      dnaPoin: "[\"Sabar dalam Ketaatan\",\"Sabar Menahan Maksiat\",\"Istirja Saat Musibah\",\"Ikhtiar & Tawakal Positif\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      youtubeQuery: "PAI Kelas XII Bab 1 Sabar Menghadapi Musibah dan Ujian Kurikulum Merdeka",
      slideUrl: "docs/slide.html?id=MAT-XII-01",
      pdfUrl: "docs/modul.html?id=MAT-XII-01",
      bukuUrl: "https://smartpai.kemenag.go.id",
      lkpdUrl: "docs/lkpd.html?id=MAT-XII-01",
      dalilUtama: "{\"arab\":\"وَبَشِّرِ الصَّابِرِينَ ۝ الَّذِينَ إِذَا أَصَابَتْهُم مُّصِيبَةٌ قَالُوا إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ\",\"latin\":\"Wa basysyirish-shaabiriin. Alladziina idzaa ashaabathum mushiibatun qaaluu innaa lillaahi wa innaa ilaihi raaji‘uun.\",\"sumber\":\"QS. Al-Baqarah/2: 155–156\",\"arti\":\"Dan sampaikanlah kabar gembira kepada orang-orang yang sabar, yaitu orang-orang yang apabila ditimpa musibah, mereka mengucapkan “Inna lillaahi wa inna ilaihi raaji‘uun” (sesungguhnya kami milik Allah dan kepada-Nya kami kembali).\"}",
      materiPokok: "[\"Tilawah, tajwid (ghunnah, mad thabi‘i, qalqalah, idgham), dan kandungan QS. Al-Baqarah/2: 155–156 serta QS. Ibrahim/14: 9.\",\"Lima macam ujian dalam QS. Al-Baqarah: 155: rasa takut (khauf), kelaparan, kekurangan harta, kehilangan jiwa, dan kekurangan buah-buahan/hasil karya.\",\"Tiga pembagian sabar menurut ulama akhlak: sabar dalam ketaatan, sabar menjauhi maksiat, dan sabar menghadapi takdir musibah.\",\"Makna filosofis kalimat istirja‘ (*Inna lillahi wa inna ilaihi raji‘un*) sebagai penguat ketahanan psikologis dan husnuzan kepada Allah Swt.\",\"Kisah keteguhan umat terdahulu pada QS. Ibrahim/14: 9 serta strategi coping stres Islami pelajar tingkat akhir.\"]",
      berdiferensiasi: "{\"kesiapan\":\"Identifikasi tantangan/kecemasan pelajar kelas XII (ujian, SNBP/SNBT, keluarga) dan tingkat kefasihan tajwid.\",\"visual\":\"Membuat peta konsep “3 Pilar Sabar Aktif & Peta Solusi Keluar dari Ujian” atau kartu afirmasi Qur’ani.\",\"auditori\":\"Menyimak tartil QS. Al-Baqarah: 155–156 dan berbagi cerita pengalaman bangkit dari kegagalan dalam kelompok kecil.\",\"kinestetik\":\"Menyusun rencana aksi darurat manajemen stres & penguatan teman sebaya (*peer support* kelas XII).\",\"produk\":\"Pilihan tugas: jurnal ketangguhan 5 langkah ikhtiar+tawakal, infografis 3 macam sabar, atau audio refleksi istirja‘.\"}",
      studiKasus: "Seorang siswa kelas XII gagal lolos seleksi jalur awal perguruan tinggi impiannya dan mulai putus asa hingga enggan belajar untuk seleksi berikutnya. Bagaimana bimbingan konsep sabar aktif (taat, tahan maksiat, sabar musibah), kalimat istirja‘, dan husnuzan memulihkan semangat ikhtiarnya?",
      nilaiKbc: "Kasih sayang terhadap diri sendiri (*self-compassion*), empati menguatkan teman sebaya, dan prasangka baik penuh cinta kepada Allah Swt.",
      aktif: true
    },
    {
      id: "MAT-XII-02",
      jenjang: "XII",
      semester: "1",
      bab: 2,
      judul: "Indahnya Kehidupan Bermakna",
      elemen: "Akidah",
      ringkasan: "Menelaah pilar Iman, Islam, dan Ihsan berdasarkan Hadis Jibril untuk membangun makna hidup, rasa syukur, dan muraqabah.",
      apersepsi: "Kesuksesan sejati lahir dari hidup penuh syukur, muraqabah (ihsan), dan kebermanfaatan bagi sesama.",
      pemantik: "Bagaimana Hadis Jibril merangkum keterkaitan iman, Islam, dan ihsan dalam aktivitas pelajar kelas XII?",
      dnaPoin: "[\"Integrasi Iman Islam Ihsan\",\"Muraqabah (Diawasi Allah)\",\"Hidup Penuh Syukur\",\"Istiqamah Kebaikan\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      youtubeQuery: "PAI Kelas XII Bab 2 Indahnya Kehidupan Bermakna Iman Islam Ihsan Kurikulum Merdeka",
      slideUrl: "docs/slide.html?id=MAT-XII-02",
      pdfUrl: "docs/modul.html?id=MAT-XII-02",
      bukuUrl: "https://smartpai.kemenag.go.id",
      lkpdUrl: "docs/lkpd.html?id=MAT-XII-02",
      dalilUtama: "{\"arab\":\"قَالَ فَأَخْبِرْنِي عَنِ الْإِحْسَانِ، قَالَ: أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ، فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ\",\"latin\":\"Qaala fa-akhbirnii ‘anil-ihsaan, qaala: an ta‘budallaaha ka-annaka taraahu, fa-in lam takun taraahu fa-innahuu yaraak.\",\"sumber\":\"HR. Muslim (Hadis Jibril dari ‘Umar bin Khattab ra.)\",\"arti\":\"Dia bertanya, “Kabarkan kepadaku tentang ihsan.” Nabi menjawab, “Engkau menyembah Allah seakan-akan melihat-Nya; jika engkau tidak mampu melihat-Nya, maka sesungguhnya Dia melihatmu.”\"}",
      materiPokok: "[\"Trilogi ajaran Islam dalam Hadis Jibril: Islam (syariat/lahiriah), Iman (akidah/keyakinan batin), dan Ihsan (kualitas puncak/akhlak).\",\"Dua tingkatan Ihsan: *Muqarrabin* (seakan melihat Allah — cinta tinggi) dan *Muraqabah* (merasa selalu dilihat Allah — disiplin jujur).\",\"Mewujudkan ihsan dalam ibadah ritual, ihsan dalam belajar/karya profesional, ihsan kepada orang tua, sesama manusia, dan alam.\",\"Membangun *purpose of life* (makna hidup bermartabat) pelajar SMA menuju fase dewasa yang syukur dan bermanfaat.\"]",
      berdiferensiasi: "{\"kesiapan\":\"Refleksi awal: membedakan aktivitas hidup yang sekadar sibuk vs aktivitas yang bermakna (*meaningful*).\",\"visual\":\"Membuat diagram konsentris hubungan Islam, Iman, dan Ihsan serta peta jalan hidup bermakna 5 tahun ke depan.\",\"auditori\":\"Menelaah matan Hadis Jibril (HR. Muslim) & diskusi kelompok mengenai contoh nyata sikap muraqabah saat ujian.\",\"kinestetik\":\"Menjalankan “Proyek Ihsan Kecil Hari Ini” (berbakti pada orang tua/membantu teman/kebersihan sekolah) tanpa pamrih.\",\"produk\":\"Pilihan output: peta jalan hidup bermakna (infografis/tulisan), laporan aksi ihsan, atau rekaman refleksi makna hidup.\"}",
      studiKasus: "Menjelang kelulusan SMA, sebagian pelajar merasa hidupnya hampa meskipun aktif di media sosial, atau sebaliknya rela melakukan kecurangan ujian demi nilai semata. Bagaimana penerapan konsep Iman, Islam, dan Ihsan (muraqabah) menghadirkan ketenangan batin, integritas, dan makna hidup yang tangguh?",
      nilaiKbc: "Cinta kepada Allah (mahabbatullah) yang memancarkan keteduhan akhlak, kejujuran batin, dan kasih sayang kepada semesta.",
      aktif: true
    },
    {
      id: "MAT-XII-03",
      jenjang: "XII",
      semester: "1",
      bab: 3,
      judul: "Munafik dan Keras Hati Tak Akan Pernah Maju",
      elemen: "Akhlak",
      ringkasan: "Mengidentifikasi bahaya nifaq amali (dusta, ingkar janji, khianat), keras hati (qaswatul qalbi), serta cara melunakkan hati dalam Islam.",
      apersepsi: "Hati yang keras menolak nasihat ibarat batu karang yang gagal menyerap hujan hikmah.",
      pemantik: "Apa penyebab hati menjadi keras (QS. Al-Hadid: 16) dan amalan apa yang dianjurkan untuk melunakkannya?",
      dnaPoin: "[\"Kejujuran Anti-Nifaq\",\"Lapang Dada Terima Nasihat\",\"Dzikir & Tadabbur Qur’an\",\"Sayangi Yatim & Dhuafa\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      youtubeQuery: "PAI Kelas XII Bab 3 Munafik dan Keras Hati Tak Akan Pernah Maju Kurikulum Merdeka",
      slideUrl: "docs/slide.html?id=MAT-XII-03",
      pdfUrl: "docs/modul.html?id=MAT-XII-03",
      bukuUrl: "https://smartpai.kemenag.go.id",
      lkpdUrl: "docs/lkpd.html?id=MAT-XII-03",
      dalilUtama: "{\"arab\":\"أَلَمْ يَأْنِ لِلَّذِينَ آمَنُوا أَن تَخْشَعَ قُلُوبُهُمْ لِذِكْرِ اللَّهِ وَمَا نَزَلَ مِنَ الْحَقِّ وَلَا يَكُونُوا كَالَّذِينَ أُوتُوا الْكِتَابَ مِن قَبْلُ فَطَالَ عَلَيْهِمُ الْأَمَدُ فَقَسَتْ قُلُوبُهُمْ\",\"latin\":\"Alam ya’ni lilladziina aamanuu an takhsya‘a quluubuhum lidzikrillaahi wa maa nazala minal-haqqi... faqasat quluubuhum.\",\"sumber\":\"QS. Al-Hadid/57: 16\",\"arti\":\"Belumkah tiba waktunya bagi orang-orang yang beriman untuk tunduk hati mereka mengingat Allah dan kebenaran yang turun, serta tidak menjadi seperti kaum terdahulu yang berlalu masa panjang hingga hati mereka menjadi keras?\"}",
      materiPokok: "[\"Pengertian Nifaq I‘tiqadi (kemunafikan akidah) dan Nifaq ‘Amali (tiga ciri dalam hadis: dusta, ingkar janji, khianat amanah + fujur saat berselisih).\",\"Bahaya sifat keras hati (*qaswatul qalbi*) dan keras kepala (*ta‘ashshub*/defensif menolak kebenaran ilmiah & nasihat baik).\",\"Penyebab membatunya hati: lalai dzikir berkepanjangan, dosa menumpuk, cinta dunia berlebihan, dan memutus kasih sayang.\",\"Terapi Qur’ani & Nabawi melembutkan hati: membaca Al-Qur’an dengan tadabbur, shalat malam, menyantuni yatim-dhuafa (mengusap kepala yatim & memberi makan orang miskin), serta berteman dengan orang shalih.\"]",
      berdiferensiasi: "{\"kesiapan\":\"Inventori refleksi pribadi tertutup mengenai kebiasaan menepati janji tim dan sikap saat dikritik.\",\"visual\":\"Membuat poster komparasi “Ciri Hati yang Mati/Keras vs Terapi Pelunak Hati dalam Islam”.\",\"auditori\":\"Diskusi kelompok membedah dampak nifaq amali terhadap runtuhnya kepercayaan organisasi/persahabatan.\",\"kinestetik\":\"Merancang program sedekah/santunan kelas bagi anak yatim/teman membutuhkan sebagai praktik melunakkan hati.\",\"produk\":\"Pilihan output: infografis terapi hati, rencana proyek empati yatim/dhuafa, atau esai analisis HOTS nifaq & organisasi.\"}",
      studiKasus: "Seorang pengurus kegiatan sering mengingkari kesepakatan tim dan selalu bersikap defensif ketika diberi masukan konstruktif. Analisislah dampak sifat nifaq amali dan keras hati tersebut terhadap kemajuan tim!",
      nilaiKbc: "Ketulusan batin, kerendahan hati menerima masukan, dan empati kepada yang lemah.",
      aktif: true
    },
    {
      id: "MAT-XII-04",
      jenjang: "XII",
      semester: "1",
      bab: 4,
      judul: "Kewarisan dalam Islam: Berbagi dalam Kearifan dan Keadilan",
      elemen: "Fikih",
      ringkasan: "Memahami ilmu faraid (ahli waris, dzawil furudh, ashabah, hijab) sebagai wujud keadilan sosial dan penjagaan kerukunan keluarga.",
      apersepsi: "Aturan waris Islam rinci agar pembagian harta adil dan menjaga tali silaturahmi keluarga.",
      pemantik: "Mengapa hak waris dalam Islam selaras dengan besarnya tanggung jawab nafkah keluarga?",
      dnaPoin: "[\"Rukun & Sebab Mewarisi\",\"Dzawil Furudh\",\"Keadilan Proporsional\",\"Silaturahmi Keluarga\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      youtubeQuery: "PAI Kelas XII Bab 4 Kewarisan dalam Islam Ilmu Faraid Mawaris Kurikulum Merdeka",
      slideUrl: "docs/slide.html?id=MAT-XII-04",
      pdfUrl: "docs/modul.html?id=MAT-XII-04",
      bukuUrl: "https://smartpai.kemenag.go.id",
      lkpdUrl: "docs/lkpd.html?id=MAT-XII-04",
      dalilUtama: "{\"arab\":\"يُوصِيكُمُ اللَّهُ فِي أَوْلَادِكُمْ ۖ لِلذَّكَرِ مِثْلُ حَظِّ الْأُنثَيَيْنِ\",\"latin\":\"Yuushiikumullaahu fii aulaadikum lidz-dzakari mitslu hazhzhil-untsayain.\",\"sumber\":\"QS. An-Nisa’/4: 11\",\"arti\":\"Allah mensyariatkan bagimu tentang pembagian pusaka untuk anak-anakmu: bagian seorang anak laki-laki sama dengan bagian dua orang anak perempuan.\"}",
      materiPokok: "[\"Dasar hukum mawaris (QS. An-Nisa’: 7, 11, 12, 176) dan empat kewajiban sebelum pembagian (tajhiz jenazah, pelunasan utang, pelaksanaan wasiat maks. 1/3, lalu waris).\",\"Rukun waris (pewaris/muwarrits, ahli waris/warits, harta bersih/tirkah), sebab mewarisi (nasab, perkawinan, wala’), dan penghalang waris (pembunuhan, beda agama, perbudakan).\",\"Ketentuan enam pecahan Dzawil Furudh (1/2, 1/4, 1/8, 2/3, 1/3, 1/6) untuk suami, istri, ayah, ibu, anak perempuan, dan saudara.\",\"Konsep Ashabah (bi nafsihi, bil ghair 2:1, ma‘al ghair) dan Hijab (penghalangan penuh/hirman & pengurangan/nuqshan).\",\"Hikmah keadilan proporsional waris Islam & penerapannya pada Kompilasi Hukum Islam (KHI) di Indonesia.\"]",
      berdiferensiasi: "{\"kesiapan\":\"Asesmen kemampuan berhitung pecahan dasar & identifikasi hubungan kekerabatan keluarga inti.\",\"visual\":\"Membuat bagan silsilah keluarga lengkap dengan kotak porsi pecahan Dzawil Furudh & aturan Hijab.\",\"auditori\":\"Penjelasan bertahap alur penyelesaian kasus faraid dari Harta Kotor (Bruto) $\\\\rightarrow$ Tirkah $\\\\rightarrow$ Nominal Rupiah.\",\"kinestetik\":\"Simulasi interaktif menggunakan fitur **Lab Tantangan Faraid** di Arena Game untuk menguji variasi komposisi ahli waris.\",\"produk\":\"Pilihan output: lembar penyelesaian kasus faraid step-by-step, infografis ketentuan dzawil furudh, atau simulasi kasus keluarga.\"}",
      studiKasus: "Seorang wafat meninggalkan harta total Rp260.000.000 dengan biaya pemakaman Rp5.000.000 dan utang resmi Rp15.000.000 (sisa tirkah Rp240.000.000), meninggalkan seorang istri, 1 anak laki-laki, dan 1 anak perempuan. Hitunglah bagian masing-masing ahli waris lengkap dengan dalil pecahannya dan jelaskan bagaimana cara bermusyawarah penuh kasih agar kerukunan keluarga tetap terjaga!",
      nilaiKbc: "Menjaga keutuhan kasih sayang keluarga dan persaudaraan melalui keadilan serta transparansi pembagian hak.",
      aktif: true
    },
    {
      id: "MAT-XII-05",
      jenjang: "XII",
      semester: "1",
      bab: 5,
      judul: "Perkembangan Peradaban Islam di Dunia",
      elemen: "Sejarah Peradaban Islam",
      ringkasan: "Menelusuri penyebaran dan bukti sejarah Islam lintas benua (Asia, Afrika, Eropa, Amerika, hingga Australia-Pasifik) beserta ibrahnya.",
      apersepsi: "Peradaban Islam melintasi batas benua dari Cordoba hingga komunitas Muslim global masa kini.",
      pemantik: "Faktor apa yang membuat pusat ilmu Islam klasik unggul dan pelajaran apa agar kemunduran tidak terulang?",
      dnaPoin: "[\"Keterbukaan Riset Ilmiah\",\"Dakwah Lintas Benua\",\"Dialog Budaya Hikmah\",\"Jaga Persatuan Umat\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      youtubeQuery: "PAI Kelas XII Bab 5 Perkembangan Peradaban Islam di Dunia Kurikulum Merdeka",
      slideUrl: "docs/slide.html?id=MAT-XII-05",
      pdfUrl: "docs/modul.html?id=MAT-XII-05",
      bukuUrl: "https://smartpai.kemenag.go.id",
      lkpdUrl: "docs/lkpd.html?id=MAT-XII-05",
      dalilUtama: "{\"arab\":\"وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ\",\"latin\":\"Wa maa arsalnaaka illaa rahmatal lil-‘aalamiin.\",\"sumber\":\"QS. Al-Anbiya’/21: 107\",\"arti\":\"Dan Kami tidak mengutus engkau (Muhammad), melainkan untuk menjadi rahmat bagi seluruh alam.\"}",
      materiPokok: "[\"Perkembangan Islam di Benua Asia (Timur Tengah, India/Mughal, Tiongkok/Cheng Ho, Asia Tenggara) & Benua Afrika (Mesir/Al-Azhar, Universitas Sankore Timbuktu Mali).\",\"Peradaban Islam di Benua Eropa: kejayaan Andalusia (Cordoba, Granada, Alhambra) & pengaruh keilmuan terhadap Renaisans Eropa.\",\"Perkembangan komunitas Muslim di Benua Amerika dan Benua Australia (jejak pelaut Makassar di Australia Utara & penunggang unta Afghan membangun Masjid Adelaide 1888).\",\"Faktor kunci kemajuan peradaban (etos ilmu, keterbukaan, toleransi) & sebab kemunduran (konflik kekuasaan, dekadensi moral, jumud).\"]",
      berdiferensiasi: "{\"kesiapan\":\"Pemetaan awal pengetahuan letak geografis pusat peradaban Islam klasik dan modern lintas 5 benua.\",\"visual\":\"Membuat peta dunia beranotasi 5 benua berisi jejak masjid/pusat ilmu Islam monumental.\",\"auditori\":\"Presentasi naratif sejarah pertemuan budaya (seperti jejak pelaut Makassar–Aborigin Australia & ilmuwan Cordoba).\",\"kinestetik\":\"Misi penjelajahan sejarah pada Arena Game **Ekspedisi Peradaban & Ulama** + menyusun kartu profil pusat ilmu dunia.\",\"produk\":\"Pilihan output: infografis Islam di 5 benua, esai faktor kemajuan-kemunduran peradaban, atau ulasan jejak diaspora Muslim.\"}",
      studiKasus: "Pelajari jejak masjid dan komunitas Muslim di Australia yang berinteraksi harmonis melalui kegiatan sosial kemanusiaan. Strategi dakwah global apa yang paling efektif memperkenalkan Islam damai di negara minoritas Muslim?",
      nilaiKbc: "Persaudaraan kemanusiaan universal lintas benua yang damai dan berkemajuan.",
      aktif: true
    },
    {
      id: "MAT-XII-06",
      jenjang: "XII",
      semester: "2",
      bab: 6,
      judul: "Cinta Tanah Air dan Moderasi Beragama",
      elemen: "Al-Qur'an & Hadis",
      ringkasan: "Mengkaji QS. Al-Qashash/28: 85 dan QS. Al-Baqarah/2: 143 (Ummatan Wasathan) tentang keterpaduan hubbul wathan dan moderasi beragama merawat NKRI.",
      apersepsi: "Cinta agama dan cinta tanah air saling menguatkan membangun Indonesia yang damai dan bermartabat.",
      pemantik: "Bagaimana wujud nyata sikap Ummatan Wasathan (QS. Al-Baqarah: 143) dalam pergaulan masyarakat majemuk?",
      dnaPoin: "[\"Hubbul Wathan Minal Iman\",\"Ummatan Wasathan\",\"Anti-Radikalisme\",\"Kolaborasi Kebaikan NKRI\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      youtubeQuery: "PAI Kelas XII Bab 6 Cinta Tanah Air dan Moderasi Beragama Kurikulum Merdeka",
      slideUrl: "docs/slide.html?id=MAT-XII-06",
      pdfUrl: "docs/modul.html?id=MAT-XII-06",
      bukuUrl: "https://smartpai.kemenag.go.id",
      lkpdUrl: "docs/lkpd.html?id=MAT-XII-06",
      dalilUtama: "{\"arab\":\"وَكَذَٰلِكَ جَعَلْنَاكُمْ أُمَّةً وَسَطًا لِّتَكُونُوا شُهَدَاءَ عَلَى النَّاسِ\",\"latin\":\"Wa kadzaalika ja‘alnaakum ummataw wasathal litakuunuu syuhadaa-a ‘alan-naas.\",\"sumber\":\"QS. Al-Baqarah/2: 143 & QS. Al-Qashash/28: 85\",\"arti\":\"Dan demikian pula Kami telah menjadikan kamu umat pertengahan (moderat, adil, dan pilihan) agar kamu menjadi saksi teladan atas umat manusia.\"}",
      materiPokok: "[\"Bacaan tartil, kaidah tajwid (ghunnah musyaddadah, idgham bighunnah, mad), dan tafsir QS. Al-Qashash/28: 85 & QS. Al-Baqarah/2: 143.\",\"Makna Ummatan Wasathan (moderat, adil, seimbang, menjauhi sikap ekstrem kiri maupun ekstrem kanan dalam beragama).\",\"Empat indikator moderasi beragama Kemenag RI: komitmen kebangsaan, toleransi, anti-kekerasan, dan ramah terhadap budaya lokal.\",\"Harmoni agama dan Pancasila serta aksi nyata merawat persatuan pelajar dalam kebinekaan Indonesia.\"]",
      berdiferensiasi: "{\"kesiapan\":\"Identifikasi pemahaman siswa mengenai keterkaitan antara nilai ajaran Islam dan wawasan kebangsaan NKRI.\",\"visual\":\"Mendesain infografis “4 Pilar Moderasi Beragama & Wujud Cinta Tanah Air Pelajar”.\",\"auditori\":\"Bedah ayat QS. Al-Baqarah: 143 & Al-Qashash: 85 disertai diskusi skenario pencegahan polarisasi SARA.\",\"kinestetik\":\"Menyusun ikrar/proyek bakti sekolah lintas kelas bertema “Merawat Indonesia Damai dari Kelas XII”.\",\"produk\":\"Pilihan tugas: infografis moderasi beragama, naskah orasi kebangsaan santun, atau analisis HOTS konflik identitas.\"}",
      studiKasus: "Bagaimana peran pelajar Muslim ketika muncul perbedaan pandangan keagamaan maupun isu kebangsaan di ruang publik agar tetap menjunjung adab, toleransi, dan persatuan nasional?",
      nilaiKbc: "Islam Rahmatan lil Alamin: mencintai tanah air dan sesama warga bangsa dengan tulus tanpa diskriminasi.",
      aktif: true
    },
    {
      id: "MAT-XII-07",
      jenjang: "XII",
      semester: "2",
      bab: 7,
      judul: "Ilmu Kalam",
      elemen: "Akidah",
      ringkasan: "Memahami pengertian, ruang lingkup (Ilahiyah, Nubuwat, Ruhaniyah, Sam‘iyyat), sejarah, pengenalan aliran utama, serta adab menyikapi perbedaan akidah furu‘iyah.",
      apersepsi: "Ilmu kalam memadukan argumentasi rasional (burhani) dan dalil wahyu (naqli) untuk menjaga akidah secara ilmiah.",
      pemantik: "Mengapa mempelajari sejarah aliran kalam menumbuhkan sikap arif serta menghindari mudah mengkafirkan sesama?",
      dnaPoin: "[\"Sinergi Dalil Naqli & Akal\",\"4 Ruang Lingkup Kalam\",\"Hargai Khazanah Ulama\",\"Anti-Takfir Sembarangan\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      youtubeQuery: "PAI Kelas XII Bab 7 Ilmu Kalam Kurikulum Merdeka",
      slideUrl: "docs/slide.html?id=MAT-XII-07",
      pdfUrl: "docs/modul.html?id=MAT-XII-07",
      bukuUrl: "https://smartpai.kemenag.go.id",
      lkpdUrl: "docs/lkpd.html?id=MAT-XII-07",
      dalilUtama: "{\"arab\":\"لَيْسَ كَمِثْلِهِ شَيْءٌ ۖ وَهُوَ السَّمِيعُ الْبَصِيرُ\",\"latin\":\"Laisa kamitslihii syai-uw wa huwas-samii‘ul bashiir.\",\"sumber\":\"QS. Asy-Syura/42: 11\",\"arti\":\"Tidak ada sesuatu pun yang serupa dengan Dia. Dan Dia Yang Maha Mendengar lagi Maha Melihat.\"}",
      materiPokok: "[\"Definisi, nama lain (Ilmu Tauhid, Ushuluddin, Aqa’id), fungsi, serta empat objek kajian Ilmu Kalam (Ilahiyah, Nubuwat, Ruhaniyah, Sam‘iyyat).\",\"Latar sejarah kemunculan pemikiran kalam pasca peristiwa Tahkim serta isu klasik dosa besar, qada-qadar, dan akal vs wahyu.\",\"Pemetaan objektif pemikiran aliran klasik (Khawarij, Murji’ah, Qadariyah, Jabariyah, Mu‘tazilah) serta posisi jalan tengah Ahlussunnah wal Jamaah (Asy‘ariyah & Maturidiyah).\",\"Sikap dewasa pelajar menghadapi perbedaan furu‘iyah kalam: memperkuat dalil naqli-aqli dan menghindari sikap mudah mengkafirkan (takfiri).\"]",
      berdiferensiasi: "{\"kesiapan\":\"Identifikasi perbedaan masalah pokok akidah (ushul) yang wajib disepakati vs persoalan cabang pemahaman kalam.\",\"visual\":\"Membuat tabel matriks perbandingan pemikiran aliran kalam beserta posisi jalan tengah Asy‘ariyah & Maturidiyah.\",\"auditori\":\"Diskusi telaah argumentasi rasional-naqli tentang hubungan usaha manusia (ikhtiar) dan takdir Allah Swt.\",\"kinestetik\":\"Bermain studi kasus mediasi teologis di Arena Game (*Dilema Etika Dialog Kalam*) untuk menyikapi perdebatan akidah online.\",\"produk\":\"Pilihan output: matriks 4 bidang & aliran kalam, esai sikap anti-takfiri, atau rangkuman dialog ilmiah beradab.\"}",
      studiKasus: "Di media sosial kerap muncul perdebatan keras antarwarganet terkait isu teologi klasik hingga saling mencela. Bagaimana pendekatan moderat Ilmu Kalam melatih nalar kritis dan etika berdialog?",
      nilaiKbc: "Kedewasaan iman, ketenangan nalar, dan penghormatan terhadap ukhuwah Islamiyah.",
      aktif: true
    },
    {
      id: "MAT-XII-08",
      jenjang: "XII",
      semester: "2",
      bab: 8,
      judul: "Sikap Inovatif dan Etika dalam Berorganisasi",
      elemen: "Akhlak",
      ringkasan: "Menerapkan etos kreatif-inovatif berlandaskan QS. At-Taubah/9: 105 dan QS. Al-Qashash/28: 77 serta adab musyawarah (syura) dan amanah organisasi.",
      apersepsi: "Organisasi adalah tempat melatih kepemimpinan melayani, kreativitas solutif, musyawarah, dan amanah.",
      pemantik: "Bagaimana etika menyampaikan kritik dan mengambil keputusan mufakat dalam OSIS atau Rohis?",
      dnaPoin: "[\"Inovatif & Solutif\",\"Musyawarah Lapang Dada\",\"Amanah & Transparansi\",\"Komunikasi Santun\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      youtubeQuery: "PAI Kelas XII Bab 8 Sikap Inovatif dan Etika dalam Berorganisasi Kurikulum Merdeka",
      slideUrl: "docs/slide.html?id=MAT-XII-08",
      pdfUrl: "docs/modul.html?id=MAT-XII-08",
      bukuUrl: "https://smartpai.kemenag.go.id",
      lkpdUrl: "docs/lkpd.html?id=MAT-XII-08",
      dalilUtama: "{\"arab\":\"فَبِمَا رَحْمَةٍ مِّنَ اللَّهِ لِنتَ لَهُمْ ۖ وَلَوْ كُنتَ فَظًّا غَلِيظَ الْقَلْبِ لَانفَضُّوا مِنْ حَوْلِكَ ۖ فَاعْفُ عَنْهُمْ وَاسْتَغْفِرْ لَهُمْ وَشَاوِرْهُمْ فِي الْأَمْرِ\",\"latin\":\"Fabimaa rahmatim-minallaahi linta lahum... fa‘fu ‘anhum wastaghfir lahum wa syaawirhum fil-amr.\",\"sumber\":\"QS. Ali ‘Imran/3: 159\",\"arti\":\"Maka berkat rahmat Allah engkau berlaku lemah lembut terhadap mereka; sekiranya engkau bersikap keras dan berhati kasar tentulah mereka menjauhkan diri darimu; maafkanlah, mohonkanlah ampunan, dan bermusyawarahlah dengan mereka dalam urusan itu.\"}",
      materiPokok: "[\"Makna sikap inovatif dalam Islam: kreatif melahirkan solusi kebaikan tanpa melanggar batasan syariat (muamalah).\",\"Landasan kepemimpinan santun & musyawarah (syura) pada QS. Ali ‘Imran/3: 159 dan keseimbangan dunia-akhirat pada QS. Al-Qashash/28: 77.\",\"Etika berorganisasi Islami: amanah jabatan, transparansi keuangan kegiatan, menghargai pemimpin & anggota, serta menerima keputusan musyawarah dengan lapang dada.\",\"Strategi menyelesaikan konflik internal organisasi secara adil dan membangun budaya kerja tim produktif.\"]",
      berdiferensiasi: "{\"kesiapan\":\"Identifikasi peran peserta didik di organisasi sekolah (OSIS/MPK/Rohis/Pramuka/ekstrakurikuler) dan tantangan koordinasi.\",\"visual\":\"Membuat bagan alur penyelesaian konflik rapat & kode etik pengurus OSIS/Rohis berlandaskan QS. Ali ‘Imran: 159.\",\"auditori\":\"Simulasi rapat koordinasi organisasi dengan praktik penyampaian kritik konstruktif secara santun.\",\"kinestetik\":\"Merancang 1 proposal mini inovasi kegiatan sekolah (ramah lingkungan/sosial/literasi digital) lengkap dengan pembagian amanah.\",\"produk\":\"Pilihan output: kode etik organisasi Islami, proposal mini program inovatif, atau analisis HOTS kebuntuan rapat tim.\"}",
      studiKasus: "Sebuah rapat panitia kegiatan sekolah menemui jalan buntu karena dua kubu bertahan pada usulannya masing-masing. Terapkan prinsip musyawarah, inovasi kolaboratif, dan etika berorganisasi Islami untuk mencapai mufakat!",
      nilaiKbc: "Kepemimpinan yang melayani dengan kasih sayang, keadilan, dan kreativitas.",
      aktif: true
    },
    {
      id: "MAT-XII-09",
      jenjang: "XII",
      semester: "2",
      bab: 9,
      judul: "Ijtihad",
      elemen: "Fikih",
      ringkasan: "Memahami pengertian, dasar hukum, syarat mujtahid, metode ijtihad (Ijma‘, Qiyas, Maslahah Mursalah, ‘Urf), serta urgensi ijtihad kolektif era modern.",
      apersepsi: "Melalui ijtihad para ulama yang memenuhi syarat keilmuan, ajaran Islam tetap relevan menjawab isu transaksi digital hingga bioetika.",
      pemantik: "Mengapa penetapan fatwa hukum Islam menuntut syarat keilmuan mendalam, tidak boleh serampangan tanpa ilmu?",
      dnaPoin: "[\"Hormati Ulama Mujtahid\",\"Ijma‘, Qiyas & Maslahah\",\"Kritis Atas Fatwa Tanpa Ilmu\",\"Toleran Khilafiyah Furu‘\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      youtubeQuery: "PAI Kelas XII Bab 9 Ijtihad Fikih Kontemporer Kurikulum Merdeka",
      slideUrl: "docs/slide.html?id=MAT-XII-09",
      pdfUrl: "docs/modul.html?id=MAT-XII-09",
      bukuUrl: "https://smartpai.kemenag.go.id",
      lkpdUrl: "docs/lkpd.html?id=MAT-XII-09",
      dalilUtama: "{\"arab\":\"إِذَا حَكَمَ الْحَاكِمُ فَاجْتَهَدَ ثُمَّ أَصَابَ فَلَهُ أَجْرَانِ، وَإِذَا حَكَمَ فَاجْتَهَدَ ثُمَّ أَخْطَأَ فَلَهُ أَجْرٌ\",\"latin\":\"Idzaa hakamal-haakimu fajtahada tsumma ashaaba falahuu ajraani, wa idzaa hakama fajtahada tsumma akhtha-a falahuu ajr.\",\"sumber\":\"HR. Bukhari & Muslim\",\"arti\":\"Apabila seorang hakim berijtihad lalu keputusannya benar maka baginya dua pahala, dan apabila ia berijtihad lalu keliru maka baginya satu pahala.\"}",
      materiPokok: "[\"Pengertian ijtihad secara bahasa dan istilah fikih, kedudukan sebagai sumber hukum Islam setelah Al-Qur’an dan Hadis (kisah Mu‘adz bin Jabal ra.).\",\"Syarat ketat seorang mujtahid (penguasaan bahasa Arab, Al-Qur’an, As-Sunnah, Ijma‘, Qiyas, Maqashid Syariah, serta integritas moral).\",\"Tingkatan ijtihad serta metode penetapan hukum: Ijma‘ (kesepakatan ulama), Qiyas (analogi), Istihsan, Maslahah Mursalah, Saddu Dzari‘ah, dan ‘Urf.\",\"Urgensi ijtihad kolektif (ijtihad jama‘i) oleh lembaga fatwa (MUI, Bahsul Masail NU, Majelis Tarjih Muhammadiyah) pada masalah modern & adab menyikapi ikhtilaf.\"]",
      berdiferensiasi: "{\"kesiapan\":\"Identifikasi pemahaman siswa mengenai urutan dalil Al-Qur’an $\\\\rightarrow$ Hadis $\\\\rightarrow$ Ijtihad.\",\"visual\":\"Membuat bagan alur metode ijtihad (Ijma‘, Qiyas, Maslahah Mursalah, ‘Urf) beserta 1 contoh kasus kekinian tiap metode.\",\"auditori\":\"Membahas kasus dialog Mu‘adz bin Jabal ra. serta diskusi kenapa fatwa butuh riset keilmuan kolektif.\",\"kinestetik\":\"Menyusun urutan hierarki rujukan hukum Islam dan menganalisis kasus hukum dompet digital/transaksi modern di Arena Game Fikih.\",\"produk\":\"Pilihan output: bagan metode ijtihad, ringkasan 1 fatwa lembaga ulama di Indonesia, atau analisis studi kasus fatwa medsos.\"}",
      studiKasus: "Banyak konten kreator non-ulama di media sosial dengan mudah mengeluarkan label halal-haram tanpa dasar ilmu ushul fikih. Bagaimana pelajar menyikapi persoalan fikih kontemporer seperti dompet digital atau transplantasi medis menurut prinsip ijtihad jama‘i ulama?",
      nilaiKbc: "Kehati-hatian ilmiah, rendah hati atas ilmu, dan rahmat dalam beragama.",
      aktif: true
    },
    {
      id: "MAT-XII-10",
      jenjang: "XII",
      semester: "2",
      bab: 10,
      judul: "Peran Organisasi Islam di Indonesia",
      elemen: "Sejarah Peradaban Islam",
      ringkasan: "Mempelajari kiprah organisasi kemasyarakatan Islam & pesantren (SDI, Muhammadiyah, Nahdlatul Ulama, Persis, Perti, Al-Washliyah, NW) dari masa kemerdekaan hingga pembangunan.",
      apersepsi: "Organisasi Islam dan pesantren menanam benih kecerdasan bangsa lewat sekolah, klinik, sosial kemanusiaan, dan perjuangan kemerdekaan.",
      pemantik: "Bagaimana sinergi ormas Islam dan pesantren memperkokoh persatuan Indonesia hingga era milenial?",
      dnaPoin: "[\"Khidmat Pendidikan & Sosial\",\"Peran Dalam Kemerdekaan\",\"Ukhuwah Antarormas\",\"Kontribusi Pascasma\"]",
      coverImage: "",
      infografisUrl: "",
      galeriGambar: "[]",
      youtubeId: "",
      youtubeIdTambahan: "",
      youtubeQuery: "PAI Kelas XII Bab 10 Peran Organisasi Islam di Indonesia Kurikulum Merdeka",
      slideUrl: "docs/slide.html?id=MAT-XII-10",
      pdfUrl: "docs/modul.html?id=MAT-XII-10",
      bukuUrl: "https://smartpai.kemenag.go.id",
      lkpdUrl: "docs/lkpd.html?id=MAT-XII-10",
      dalilUtama: "{\"arab\":\"وَاعْتَصِمُوا بِحَبْلِ اللَّهِ جَمِيعًا وَلَا تَفَرَّقُوا\",\"latin\":\"Wa‘tashimuu bihablillaahi jamii‘aw wa laa tafarraquu.\",\"sumber\":\"QS. Ali ‘Imran/3: 103\",\"arti\":\"Dan berpegangteguhlah kamu semuanya pada tali (agama) Allah, dan janganlah kamu bercerai-berai.\"}",
      materiPokok: "[\"Munculnya kesadaran berorganisasi modern di Nusantara sejak awal abad ke-20 (Sarekat Dagang Islam/SI oleh H. Samanhudi & HOS Tjokroaminoto).\",\"Profil, tokoh pendiri, dan fokus dakwah Muhammadiyah (1912 - KH Ahmad Dahlan: pendidikan modern, rumah sakit, panti asuhan) & Al-Irsyad (1914).\",\"Profil, tokoh pendiri, dan fokus dakwah Nahdlatul Ulama (1926 - KH Hasyim Asy’ari & KH Wahab Hasbullah: jejaring pesantren, Resolusi Jihad, Islam Nusantara).\",\"Kontribusi ormas regional & nasional lainnya: Persis (1923), Perti (1928), Al-Washliyah (1930), Nahdlatul Wathan (1953) dalam kemerdekaan serta ketahanan bangsa.\",\"Prinsip ukhuwah Islamiyah dan ukhuwah wathaniyah antarormas demi kemajuan Indonesia masa depan.\"]",
      berdiferensiasi: "{\"kesiapan\":\"Identifikasi ragam amal usaha pendidikan/kesehatan ormas Islam yang dikenal siswa di lingkungan sekitar.\",\"visual\":\"Membuat lini masa atau infografis kontribusi lintas ormas Islam dari 1905 hingga pembangunan Indonesia modern.\",\"auditori\":\"Presentasi kelompok membandingkan keunikan strategi dakwah sosial Muhammadiyah, NU, Persis, dan ormas daerah.\",\"kinestetik\":\"Misi penelusuran ormas & tokoh di Arena Game **Ekspedisi Ulama** + merancang peta kolaborasi amal sosial pelajar.\",\"produk\":\"Pilihan output: poster sejarah ormas Islam, esai refleksi ukhuwah wathaniyah pasca-SMA, atau laporan wawancara/observasi lembaga sosial Islam sekitar.\"}",
      studiKasus: "Di daerah tempat tinggal Anda terdapat amal usaha pendidikan milik ormas Islam yang berbeda corak tradisi ibadahnya. Bagaimana sikap generasi muda Muslim agar perbedaan ormas tetap menjadi rahmat kolaborasi bagi kemajuan bangsa?",
      nilaiKbc: "Persaudaraan kebangsaan (ukhuwah wathaniyah) yang rukun dan saling menguatkan.",
      aktif: true
    }
  ];
  const existingMateriRows = readSheetObjects_(matSheet);
  const existingMateriById = {};
  existingMateriRows.forEach((m) => {
    if (m && m.id) existingMateriById[String(m.id)] = m;
  });
  if (matSheet.getLastRow() <= 1) {
    starterMateri.forEach((m) => appendObjectRow_(matSheet, SHEET_SCHEMAS.Materi, m));
  } else {
    // Non-destructive backfill: tambah bab baru yang belum ada & migrasi aman MAT-XII-08 lama (Moderasi) -> MAT-XII-06
    const oldXii08 = existingMateriById['MAT-XII-08'];
    const hadUntouchedOldXii08 =
      oldXii08 &&
      String(oldXii08.judul || '').indexOf('Menerapkan Sikap Toleransi, Cinta Tanah Air') === 0 &&
      !existingMateriById['MAT-XII-06'];
    starterMateri.forEach((sm) => {
      if (!existingMateriById[sm.id]) {
        appendObjectRow_(matSheet, SHEET_SCHEMAS.Materi, sm);
      } else if (sm.id === 'MAT-XII-08' && hadUntouchedOldXii08) {
        upsertObjectRow_(matSheet, SHEET_SCHEMAS.Materi, sm, 'id');
      }
    });
  }

  const tjSheet = ss.getSheetByName('Tajwid');
  const starterTajwid = [
    { id: 'TJW-01', materiId: 'MAT-X-01', lafalArab: 'لِكُلٍّ جَعَلْنَا', transliterasi: "Likullin ja'alnaa", sumberAyat: 'QS. Al-Maidah: 48', hukum: 'Ikhfa Haqiqi', alasan: 'Kasrah tanwin bertemu huruf jim (ج).', caraBaca: 'Dibaca samar berdengung 2 harakat.' },
    { id: 'TJW-02', materiId: 'MAT-X-01', lafalArab: 'فَاسْتَبِقُوا الْخَيْرَاتِ', transliterasi: 'Fastabiqul khairaat', sumberAyat: 'QS. Al-Maidah: 48', hukum: 'Alif Lam Qamariyah & Mad Arid Lissukun', alasan: 'Alif lam bertemu kha dan mad sebelum waqaf.', caraBaca: 'Lam dibaca jelas; akhir ayat dipanjangkan 2/4/6 harakat.' },
    { id: 'TJW-03', materiId: 'MAT-X-01', lafalArab: 'فَسَيَرَى اللَّهُ', transliterasi: 'Fasayarallaahu', sumberAyat: 'QS. At-Taubah: 105', hukum: 'Tafkhim pada Lam Jalalah', alasan: 'Lafadz Jalalah didahului fathah.', caraBaca: 'Huruf lam dibaca tebal (tafkhim).' },
    { id: 'TJW-04', materiId: 'MAT-X-01', lafalArab: 'عَمَلَكُمْ وَرَسُولُهُ', transliterasi: "'Amalakum wa rasuuluhuu", sumberAyat: 'QS. At-Taubah: 105', hukum: 'Idzhar Syafawi', alasan: 'Mim sukun bertemu wawu.', caraBaca: 'Huruf mim mati dibaca jelas di bibir tanpa dengung.' },
    { id: 'TJW-05', materiId: 'MAT-X-01', lafalArab: 'كُنتُمْ تَعْمَلُونَ', transliterasi: "Kuntum ta'maluun", sumberAyat: 'QS. At-Taubah: 105', hukum: 'Ikhfa Haqiqi & Idzhar Syafawi', alasan: 'Nun mati bertemu ta (ikhfa) dan mim mati bertemu ta (idzhar syafawi).', caraBaca: 'Kun disamarkan 2 harakat, tum dibaca jelas.' },
    { id: 'TJW-06', materiId: 'MAT-XI-01', lafalArab: 'لِأُولِي الْأَلْبَابِ', transliterasi: 'Li-ulil albaab', sumberAyat: 'QS. Ali Imran: 190', hukum: 'Alif Lam Qamariyah & Qalqalah Kubra', alasan: 'Alif lam bertemu hamzah dan ba mati waqaf.', caraBaca: 'Lam jelas, huruf ba akhir dipantulkan kuat saat waqaf.' },
    { id: 'TJW-09', materiId: 'MAT-X-06', lafalArab: 'وَلَا تَقْرَبُوا الزِّنَا', transliterasi: 'Wa laa taqrabuz-zinaa', sumberAyat: 'QS. Al-Isra: 32', hukum: 'Qalqalah Sughra & Alif Lam Syamsiyah', alasan: 'Qaf mati asli di tengah kalimat serta alif lam bertemu zai.', caraBaca: 'Qaf dipantulkan ringan lalu langsung masuk ke huruf zai.' },
    { id: 'TJW-10', materiId: 'MAT-XII-06', lafalArab: 'أُمَّةً وَسَطًا', transliterasi: 'Ummataw-wasathaa', sumberAyat: 'QS. Al-Baqarah: 143', hukum: 'Ghunnah Musyaddadah & Idgham Bighunnah', alasan: 'Mim tasydid dan tanwin bertemu huruf wawu.', caraBaca: 'Tahan dengung pada um-ma lalu leburkan tanwin ke wawu.' }
  ];
  const existingTjRows = readSheetObjects_(tjSheet);
  if (tjSheet.getLastRow() <= 1) {
    starterTajwid.forEach((t) => appendObjectRow_(tjSheet, SHEET_SCHEMAS.Tajwid, t));
  } else if (existingTjRows.length <= 2) {
    const tjIds = existingTjRows.map((x) => String(x.id || ''));
    starterTajwid.forEach((st) => {
      if (tjIds.indexOf(st.id) === -1) appendObjectRow_(tjSheet, SHEET_SCHEMAS.Tajwid, st);
    });
  }

  const soalSheet = ss.getSheetByName('BankSoal');
  const starterSoal = [
    {
      id: 'SOAL-01',
      kelas: 'X M1',
      jenjang: 'X',
      semester: '1',
      bab: 1,
      materiId: 'MAT-X-01',
      materiJudul: 'Bab 1: Meraih Kesuksesan dengan Kompetisi dalam Kebaikan dan Etos Kerja',
      pertanyaan: 'Sikap pelajar SMA yang paling mencerminkan fastabiqul khairat (QS. Al-Maidah: 48) adalah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Menunda tugas kelompok hingga tenggat akhir',
        'Aktif berprestasi, membantu teman belajar, dan disiplin menyelesaikan amanah',
        'Menyalahkan teman saat proyek gagal',
        'Hanya bekerja jika ada nilai tambahan',
        'Menyembunyikan sumber belajar agar menang sendiri'
      ]),
      kunci: 1,
      pembahasan: 'Fastabiqul khairat bermakna berlomba dalam kebaikan secara sehat dan kolaboratif.',
      level: 'HOTS (C4)'
    },
    {
      id: 'SOAL-02',
      kelas: 'X M1',
      jenjang: 'X',
      semester: '1',
      bab: 1,
      materiId: 'MAT-X-01',
      materiJudul: 'Bab 1: Meraih Kesuksesan dengan Kompetisi dalam Kebaikan dan Etos Kerja',
      pertanyaan: 'Perhatikan potongan ayat berikut: لِكُلٍّ جَعَلْنَا (QS. Al-Maidah: 48). Hukum bacaan tajwid pada kasrah tanwin bertemu huruf jim adalah...',
      gambarUrl: '',
      opsi: JSON.stringify(['Idzhar Halqi', 'Idgham Bighunnah', 'Ikhfa Haqiqi', 'Iqlab', 'Idzhar Syafawi']),
      kunci: 2,
      pembahasan: 'Huruf jim (ج) termasuk 15 huruf Ikhfa Haqiqi sehingga tanwin dibaca samar disertai dengung 2 harakat.',
      level: 'Mudah (C2)'
    },
    {
      id: 'SOAL-03',
      kelas: 'X M1',
      jenjang: 'X',
      semester: '1',
      bab: 1,
      materiId: 'MAT-X-01',
      materiJudul: 'Bab 1: Meraih Kesuksesan dengan Kompetisi dalam Kebaikan dan Etos Kerja',
      pertanyaan: 'Berdasarkan QS. At-Taubah/9: 105, Allah Swt. dan Rasul-Nya melihat amal perbuatan manusia. Implikasi terkuat bagi etos kerja pelajar di era digital adalah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Mengerjakan ujian dengan jujur meskipun pengawas sedang tidak berada di ruangan',
        'Membuat dokumentasi foto setiap membantu orang tua demi pujian warganet',
        'Menyalin jawaban AI secara mentah tanpa memahaminya',
        'Menunggu perintah berulang sebelum piket',
        'Mengutamakan hasil instan melanggar aturan'
      ]),
      kunci: 0,
      pembahasan: 'Kesadaran muraqabah (diawasi Allah) melahirkan integritas tinggi dan kerja profesional.',
      level: 'HOTS (C5)'
    },
    {
      id: 'SOAL-04',
      kelas: 'X M1',
      jenjang: 'X',
      semester: '1',
      bab: 1,
      materiId: 'MAT-X-01',
      materiJudul: 'Bab 1: Meraih Kesuksesan dengan Kompetisi dalam Kebaikan dan Etos Kerja',
      pertanyaan: 'Lafadz فَسَيَرَى اللَّهُ pada QS. At-Taubah: 105 memiliki hukum bacaan Lam Jalalah yang dibaca...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Tarqiq (tipis) karena huruf sebelumnya berharakat kasrah',
        'Tafkhim (tebal) karena didahului huruf berharakat fathah',
        'Qalqalah karena berada di tengah kalimat',
        'Idgham Bilaghunnah tanpa dengung',
        'Mad Wajib Muttashil selama 5 harakat'
      ]),
      kunci: 1,
      pembahasan: 'Lam Jalalah pada lafadz Allah dibaca tafkhim (tebal) apabila didahului fathah atau dhammah.',
      level: 'Sedang (C3)'
    },
    {
      id: 'SOAL-05',
      kelas: 'X M1',
      jenjang: 'X',
      semester: '1',
      bab: 1,
      materiId: 'MAT-X-01',
      materiJudul: 'Bab 1: Meraih Kesuksesan dengan Kompetisi dalam Kebaikan dan Etos Kerja',
      pertanyaan: 'Pada potongan ayat عَمَلَكُمْ وَرَسُولُهُ hukum bacaan mim sukun bertemu wawu adalah...',
      gambarUrl: '',
      opsi: JSON.stringify(['Ikhfa Syafawi', 'Idgham Mimi', 'Idzhar Syafawi', 'Mad Thabi‘i', 'Ghunnah Musyaddadah']),
      kunci: 2,
      pembahasan: 'Mim sukun bertemu huruf selain mim dan ba disebut Idzhar Syafawi dan harus dibaca jelas di bibir.',
      level: 'Mudah (C2)'
    },
    {
      id: 'SOAL-06',
      kelas: 'XI M1',
      jenjang: 'XI',
      semester: '1',
      bab: 1,
      materiId: 'MAT-XI-01',
      materiJudul: 'Bab 1: Membiasakan Berpikir Kritis dan Semangat Mencintai IPTEK',
      pertanyaan: 'Menurut QS. Ali Imran/3: 190–191, ciri utama Ulul Albab dalam merespons fenomena alam dan perkembangan IPTEK adalah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Mengutamakan riset rasional sambil mengabaikan nilai ketuhanan',
        'Mengingat Allah (zikir) sekaligus memikirkan ciptaan-Nya secara kritis (pikir)',
        'Menghindari teknologi modern',
        'Menerima semua berita viral tanpa verifikasi',
        'Fokus menghafal teori tanpa aksi nyata'
      ]),
      kunci: 1,
      pembahasan: 'Ulul Albab memadukan zikir dan tafakur/pikir kritis agar IPTEK membawa kemaslahatan.',
      level: 'HOTS (C4)'
    },
    {
      id: 'SOAL-07',
      kelas: 'XI M1',
      jenjang: 'XI',
      semester: '1',
      bab: 1,
      materiId: 'MAT-XI-01',
      materiJudul: 'Bab 1: Membiasakan Berpikir Kritis dan Semangat Mencintai IPTEK',
      pertanyaan: 'Ketika menerima pesan berantai yang menyudutkan pihak tertentu tanpa bukti valid, langkah pertama berpikir kritis Islami adalah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Langsung meneruskan ke grup lain',
        'Memberi komentar emosional sebelum cek sumber',
        'Melakukan tabayyun (klarifikasi fakta dan sumber) sebelum membagikan',
        'Menghapus akun media sosial semua anggota',
        'Memercayainya jika sudah viral'
      ]),
      kunci: 2,
      pembahasan: 'Tabayyun merupakan pilar berpikir kritis dalam Islam (QS. Al-Hujurat: 6).',
      level: 'HOTS (C4)'
    },
    {
      id: 'SOAL-08',
      kelas: 'XI M1',
      jenjang: 'XI',
      semester: '1',
      bab: 2,
      materiId: 'MAT-XI-02',
      materiJudul: 'Bab 2: Bukti Beriman — Memenuhi Janji, Mensyukuri Nikmat, Memelihara Lisan, Menutupi Aib',
      pertanyaan: 'Tindakan yang paling mencerminkan sikap memelihara lisan dan menutupi aib sesama di ruang digital ialah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Membagikan tangkapan layar percakapan pribadi teman sebagai lelucon',
        'Menasihati rekan secara empat mata dengan santun tanpa mempermalukannya di media sosial',
        'Membuat unggahan sindiran terbuka di grup',
        'Membatalkan janji sepihak tanpa pemberitahuan',
        'Menganggap ejekan di kolom publik hal wajar'
      ]),
      kunci: 1,
      pembahasan: 'Menjaga kehormatan saudara melalui nasihat pribadi mencerminkan iman dan nilai KBC.',
      level: 'HOTS (C5)'
    },
    {
      id: 'SOAL-09',
      kelas: 'XII M1',
      jenjang: 'XII',
      semester: '1',
      bab: 1,
      materiId: 'MAT-XII-01',
      materiJudul: 'Bab 1: Sabar dalam Menghadapi Musibah dan Ujian',
      pertanyaan: 'Makna sabar yang tepat ketika pelajar mengalami kegagalan ujian atau seleksi menurut PAI adalah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Berhenti berusaha dan menyalahkan lingkungan',
        'Menahan keluh kesah berlebihan, mengevaluasi diri, dan terus berikhtiar dengan husnuzan',
        'Melampiaskan amarah di media sosial',
        'Menghindari seluruh kesempatan belajar baru',
        'Merasa rendah diri berkepanjangan'
      ]),
      kunci: 1,
      pembahasan: 'Kesabaran dalam Islam bersifat aktif, reflektif, dan disertai ikhtiar terbaik.',
      level: 'HOTS (C4)'
    },
    {
      id: 'SOAL-10',
      kelas: 'XII M1',
      jenjang: 'XII',
      semester: '1',
      bab: 4,
      materiId: 'MAT-XII-04',
      materiJudul: 'Bab 4: Kewarisan dalam Islam — Berbagi dalam Kearifan dan Keadilan',
      pertanyaan: 'Seseorang wafat meninggalkan istri dan seorang anak laki-laki dengan harta waris bersih Rp160.000.000. Berapakah bagian istri menurut ilmu faraid?',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Rp40.000.000 (1/4 karena ada anak)',
        'Rp20.000.000 (1/8 karena ada anak)',
        'Rp80.000.000 (1/2 dari harta)',
        'Rp53.333.000 (1/3 dari harta)',
        'Rp140.000.000 sebagai ashabah'
      ]),
      kunci: 1,
      pembahasan: 'QS. An-Nisa: 12 menetapkan bagian istri 1/8 bila ada anak (1/8 x Rp160.000.000 = Rp20.000.000).',
      level: 'Sedang (C3)'
    },
    {
      id: 'SOAL-11',
      kelas: 'X M1',
      jenjang: 'X',
      semester: '1',
      bab: 2,
      materiId: 'MAT-X-02',
      materiJudul: "Bab 2: Memahami Hakikat dan Mewujudkan Ketauhidan dengan Syu'abul Iman",
      pertanyaan: 'Dalam konsep Syu‘abul Iman (77 cabang keimanan), iman dikelompokkan ke dalam tiga ranah utama yaitu...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Keyakinan hati (tashdiq bil qalbi), ucapan lisan (iqrar bil lisan), dan perbuatan nyata (amal bil arkan)',
        'Kekuasaan jabatan, kecerdasan logika, dan banyaknya harta benda',
        'Hafalan sejarah masa lalu dan penguasaan retorika semata',
        'Ritual pribadi tanpa kepedulian terhadap lingkungan',
        'Sekadar mengikuti tradisi keluarga tanpa kesadaran'
      ]),
      kunci: 0,
      pembahasan: 'Imam Al-Baihaqi mengelompokkan cabang iman menjadi keyakinan hati, pengakuan lisan, dan amal perbuatan.',
      level: 'Mudah (C2)'
    },
    {
      id: 'SOAL-12',
      kelas: 'X M1',
      jenjang: 'X',
      semester: '1',
      bab: 2,
      materiId: 'MAT-X-02',
      materiJudul: "Bab 2: Memahami Hakikat dan Mewujudkan Ketauhidan dengan Syu'abul Iman",
      pertanyaan: 'Cabang iman paling utama adalah mengucapkan kalimat Laa ilaaha illallaah, sedangkan cabang paling rendah dalam hadis riwayat Muslim adalah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Mengumpulkan barang mewah setiap pekan',
        'Menyingkirkan duri atau gangguan yang membahayakan di jalan',
        'Berdebat di kolom komentar media sosial',
        'Memamerkan aktivitas sosial',
        'Mengabaikan keselamatan umum'
      ]),
      kunci: 1,
      pembahasan: 'Kepedulian terhadap keselamatan sesama di jalan umum merupakan bagian nyata cabang iman.',
      level: 'Mudah (C1)'
    },
    {
      id: 'SOAL-13',
      kelas: 'X M1',
      jenjang: 'X',
      semester: '1',
      bab: 3,
      materiId: 'MAT-X-03',
      materiJudul: "Bab 3: Menghindari Berfoya-foya, Riya', Sum'ah, Takabur, dan Hasad",
      pertanyaan: 'Pelajar yang sengaja menceritakan amal sedekahnya di kelas agar didengar dan dipuji teman-teman telah terjangkit penyakit hati...',
      gambarUrl: '',
      opsi: JSON.stringify(['Tawadhu‘', 'Qana‘ah', 'Sum‘ah', 'Husnuzan', 'Wara‘']),
      kunci: 2,
      pembahasan: 'Sum‘ah bermakna menceritakan kebaikan agar didengar orang lain demi pujian.',
      level: 'Mudah (C2)'
    },
    {
      id: 'SOAL-14',
      kelas: 'X M1',
      jenjang: 'X',
      semester: '1',
      bab: 4,
      materiId: 'MAT-X-04',
      materiJudul: 'Bab 4: Asuransi, Bank, dan Koperasi Syariah untuk Perekonomian Umat',
      pertanyaan: 'Koperasi Syariah membeli barang seharga Rp10.000.000 lalu menjual ke anggota seharga Rp11.500.000 dicicil transparan sejak awal akad. Akad tersebut adalah...',
      gambarUrl: '',
      opsi: JSON.stringify(['Riba Qardh', 'Murabahah', 'Gharar', 'Maysir', 'Riba Nasi‘ah']),
      kunci: 1,
      pembahasan: 'Murabahah ialah jual beli berbasis transparansi harga perolehan ditambah margin keuntungan yang disepakati.',
      level: 'Sedang (C3)'
    },
    {
      id: 'SOAL-15',
      kelas: 'X M1',
      jenjang: 'X',
      semester: '2',
      bab: 6,
      materiId: 'MAT-X-06',
      materiJudul: 'Bab 6: Menjauhi Pergaulan Bebas dan Perbuatan Zina',
      pertanyaan: 'Langkah preventif pelajar yang selaras dengan perintah "Wa laa taqrabuz-zinaa" (QS. Al-Isra’: 32) ialah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Menjaga batas pergaulan sehat, menjaga pandangan, serta menghindari interaksi berdua yang berisiko',
        'Menganggap interaksi bebas di dunia maya tidak berdampak apa pun',
        'Menjauhi seluruh kegiatan belajar kelompok di sekolah',
        'Mengikuti gaya hidup bebas demi popularitas',
        'Menunda pembelajaran akhlak hingga dewasa'
      ]),
      kunci: 0,
      pembahasan: 'Prinsip saddudz-dzari‘ah melindungi kehormatan generasi muda sebelum terjerumus perbuatan zina.',
      level: 'Sedang (C3)'
    },
    {
      id: 'SOAL-16',
      kelas: 'X M1',
      jenjang: 'X',
      semester: '2',
      bab: 10,
      materiId: 'MAT-X-10',
      materiJudul: 'Bab 10: Peran Tokoh Ulama dalam Penyebaran Islam di Indonesia',
      pertanyaan: 'Faktor utama keberhasilan penyebaran Islam oleh Walisongo di Nusantara ialah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Pendekatan kultural yang santun, keteladanan akhlak, dan dakwah damai tanpa paksaan',
        'Penerapan pajak berat terhadap penduduk',
        'Penghapusan paksa seluruh seni budaya lokal',
        'Ekspansi militer antarkerajaan',
        'Mengisolasi diri dari kehidupan masyarakat'
      ]),
      kunci: 0,
      pembahasan: 'Walisongo menggunakan seni, perdagangan jujur, dan hikmah yang ramah terhadap budaya lokal.',
      level: 'Mudah (C2)'
    },
    {
      id: 'SOAL-17',
      kelas: 'XI M1',
      jenjang: 'XI',
      semester: '1',
      bab: 1,
      materiId: 'MAT-XI-01',
      materiJudul: 'Bab 1: Membiasakan Berpikir Kritis dan Semangat Mencintai IPTEK',
      pertanyaan: 'Pada ayat إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ, hukum tajwid kata إِنَّ dan السَّمَاوَاتِ secara berurutan adalah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Idzhar Halqi dan Alif Lam Qamariyah',
        'Ghunnah Musyaddadah dan Alif Lam Syamsiyah',
        'Ikhfa Haqiqi dan Mad Wajib Muttashil',
        'Iqlab dan Qalqalah Kubra',
        'Idgham Bilaghunnah dan Idzhar Syafawi'
      ]),
      kunci: 1,
      pembahasan: 'Nun bertasydid adalah Ghunnah Musyaddadah, sedangkan Alif Lam bertemu Sin (س) adalah Alif Lam Syamsiyah.',
      level: 'Sedang (C3)'
    },
    {
      id: 'SOAL-18',
      kelas: 'XI M1',
      jenjang: 'XI',
      semester: '1',
      bab: 3,
      materiId: 'MAT-XI-03',
      materiJudul: 'Bab 3: Menghindari Perkelahian Pelajar, Minuman Keras, dan Narkoba',
      pertanyaan: 'Larangan perkelahian pelajar, khamr, dan narkoba dalam Islam bertujuan memelihara maqashid syariah utama berupa...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Popularitas kelompok pergaulan',
        'Keselamatan jiwa (hifdzun nafs) dan kejernihan akal (hifdzul aql)',
        'Kebebasan berekspresi tanpa aturan',
        'Kesenangan sesaat remaja',
        'Persaingan antarorganisasi pelajar'
      ]),
      kunci: 1,
      pembahasan: 'Menjaga jiwa dari kekerasan serta menjaga akal dari khamr/narkoba termasuk prioritas utama syariat.',
      level: 'Sedang (C3)'
    },
    {
      id: 'SOAL-19',
      kelas: 'XI M1',
      jenjang: 'XI',
      semester: '1',
      bab: 4,
      materiId: 'MAT-XI-04',
      materiJudul: 'Bab 4: Menebarkan Islam dengan Santun Melalui Dakwah, Khutbah, dan Tablig',
      pertanyaan: 'Jika khatib Shalat Jumat lupa membaca satu ayat suci Al-Qur’an serta lupa mendoakan kaum mukminin di khutbah kedua, status khutbahnya adalah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Tetap sah karena isi nasihat sudah bagus',
        'Makruh saja dan diganti tasbih',
        'Tidak sah karena membaca ayat Al-Qur’an dan doa mukminin termasuk Rukun Khutbah',
        'Sah apabila suhu ruangan panas',
        'Hanya batal bagi jamaah di saf belakang'
      ]),
      kunci: 2,
      pembahasan: 'Kelima rukun khutbah Jumat wajib dipenuhi secara lengkap agar shalat Jumat sah.',
      level: 'HOTS (C4)'
    },
    {
      id: 'SOAL-20',
      kelas: 'XI M1',
      jenjang: 'XI',
      semester: '1',
      bab: 5,
      materiId: 'MAT-XI-05',
      materiJudul: 'Bab 5: Meneladani Jejak Langkah Ulama Indonesia yang Mendunia',
      pertanyaan: 'Keteladanan Syekh Nawawi Al-Bantani sebagai ulama besar Nusantara yang menulis ratusan kitab di Makkah relevan diterapkan pelajar masa kini lewat...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Kesungguhan menuntut ilmu, tradisi literasi, dan menghasilkan karya tulis bermanfaat',
        'Belajar hanya apabila memperoleh hadiah uang',
        'Menolak mempelajari literatur bahasa asing',
        'Menyembunyikan catatan ilmu dari sesama',
        'Menghindari diskusi ilmiah bersama guru'
      ]),
      kunci: 0,
      pembahasan: 'Semangat rihlah ilmiah, keikhlasan, dan produktivitas karya tulis membawa kontribusi luas bagi peradaban.',
      level: 'HOTS (C4)'
    },
    {
      id: 'SOAL-21',
      kelas: 'XI M1',
      jenjang: 'XI',
      semester: '2',
      bab: 6,
      materiId: 'MAT-XI-06',
      materiJudul: 'Bab 6: Toleransi dan Memelihara Kehidupan Manusia',
      pertanyaan: 'QS. Al-Maidah/5: 32 menyamakan penyelamatan satu jiwa manusia dengan memelihara kehidupan seluruh manusia. Pesan KBC utama ayat ini adalah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Penghargaan atas kemanusiaan universal, anti-kekerasan, dan toleransi',
        'Membatasi kepedulian hanya untuk kerabat dekat',
        'Mengabaikan keselamatan warga berbeda latar belakang',
        'Membenarkan perundungan di ruang publik',
        'Menilai harkat manusia berdasarkan harta'
      ]),
      kunci: 0,
      pembahasan: 'Ayat ini menegaskan nilai luhur penjagaan jiwa manusia dan persaudaraan kemanusiaan.',
      level: 'Sedang (C3)'
    },
    {
      id: 'SOAL-22',
      kelas: 'XI M1',
      jenjang: 'XI',
      semester: '2',
      bab: 8,
      materiId: 'MAT-XI-08',
      materiJudul: 'Bab 8: Adab Menggunakan Media Sosial dalam Islam',
      pertanyaan: 'Saat beredar informasi pengumuman sekolah tanpa sumber jelas di grup WhatsApp, tindakan yang sesuai etika digital Islami adalah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Langsung meneruskan ke seluruh kontak keluarga',
        'Melakukan tabayyun kepada wali kelas atau saluran resmi sekolah sebelum membagikan',
        'Berkomentar marah sebelum membaca penuh',
        'Menyebarkan ulang dengan judul provokatif',
        'Menganggapnya pasti benar karena ramai diteruskan'
      ]),
      kunci: 1,
      pembahasan: 'Tabayyun menjaga kejujuran informasi serta mencegah keresahan akibat berita palsu.',
      level: 'HOTS (C4)'
    },
    {
      id: 'SOAL-23',
      kelas: 'XI M1',
      jenjang: 'XI',
      semester: '2',
      bab: 9,
      materiId: 'MAT-XI-09',
      materiJudul: 'Bab 9: Ketentuan Pernikahan dalam Islam',
      pertanyaan: 'Berikut ini yang TIDAK termasuk lima rukun pernikahan dalam Islam adalah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Calon suami dan calon istri yang memenuhi syarat syar‘i',
        'Wali nikah yang sah',
        'Dua orang saksi yang adil',
        'Pesta resepsi mewah di gedung hotel berbintang',
        'Ijab dan qabul dalam satu majelis'
      ]),
      kunci: 3,
      pembahasan: 'Lima rukun nikah ialah calon suami, calon istri, wali, dua saksi adil, serta ijab qabul.',
      level: 'Mudah (C2)'
    },
    {
      id: 'SOAL-24',
      kelas: 'XII M1',
      jenjang: 'XII',
      semester: '1',
      bab: 1,
      materiId: 'MAT-XII-01',
      materiJudul: 'Bab 1: Sabar dalam Menghadapi Musibah dan Ujian',
      pertanyaan: 'Ketika membaca berhenti (waqaf) pada ujung QS. Al-Baqarah: 155 (وَبَشِّرِ الصَّابِرِيْنَ), hukum mad yang berlaku ialah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Mad Arid Lissukun dengan panjang konsisten 2, 4, atau 6 harakat',
        'Mad Thabi‘i 1 harakat saja',
        'Mad Lazim Harfi 8 harakat',
        'Ikhfa Syafawi dengan dengung',
        'Qalqalah Sughra pada Nun mati'
      ]),
      kunci: 0,
      pembahasan: 'Huruf mad sebelum huruf akhir yang disukunkan karena waqaf disebut Mad Arid Lissukun.',
      level: 'Sedang (C3)'
    },
    {
      id: 'SOAL-25',
      kelas: 'XII M1',
      jenjang: 'XII',
      semester: '1',
      bab: 4,
      materiId: 'MAT-XII-04',
      materiJudul: 'Bab 4: Kewarisan dalam Islam — Berbagi dalam Kearifan dan Keadilan',
      pertanyaan: 'Pewaris wafat meninggalkan harta bersih Rp240.000.000 kepada istri, ibu, seorang anak laki-laki, dan seorang saudara laki-laki kandung. Bagian saudara laki-laki kandung adalah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        '1/6 sebesar Rp40.000.000',
        '1/4 sebesar Rp60.000.000',
        'Mahjub (terhalang penuh / Rp0) karena terdapat anak laki-laki',
        'Berbagi rata bersama ibu kandung',
        'Mengambil seluruh sisa harta'
      ]),
      kunci: 2,
      pembahasan: 'Keberadaan anak laki-laki menghijab saudara laki-laki kandung secara penuh (Hijab Hirman).',
      level: 'HOTS (C5)'
    },
    {
      id: 'SOAL-26',
      kelas: 'XII M1',
      jenjang: 'XII',
      semester: '2',
      bab: 6,
      materiId: 'MAT-XII-06',
      materiJudul: 'Bab 6: Cinta Tanah Air dan Moderasi Beragama',
      pertanyaan: 'Sikap pelajar Muslim yang tepat dalam menerapkan moderasi beragama (wasathiyah) di lingkungan masyarakat majemuk ialah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Menolak bekerja sama sosial dengan rekan berbeda keyakinan',
        'Mengikuti tata cara ibadah ritual agama lain',
        'Berkolaborasi adil dalam urusan kemanusiaan serta menjaga keutuhan bangsa tanpa mencampuradukkan akidah',
        'Memaksakan pendapat kelompoknya saat musyawarah',
        'Menghindari kegiatan sosial kebangsaan'
      ]),
      kunci: 2,
      pembahasan: 'Moderasi beragama menjaga teguhnya akidah internal sekaligus merawat persaudaraan kebangsaan dan toleransi.',
      level: 'HOTS (C5)'
    },
    {
      id: 'SOAL-27',
      kelas: 'X M1',
      jenjang: 'X',
      semester: '1',
      bab: 5,
      materiId: 'MAT-X-05',
      materiJudul: 'Bab 5: Meneladani Peran Ulama Penyebar Ajaran Islam di Indonesia',
      pertanyaan: 'Faktor tercepat Islam diterima masyarakat pesisir Nusantara pada masa awal masuknya Islam adalah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Kejujuran pedagang Muslim, perkawinan, tasawuf, pendidikan, dan dakwah damai',
        'Paksaan pajak tinggi terhadap kerajaan lokal',
        'Penghapusan seluruh adat sopan santun secara keras',
        'Isolasi total kaum pendatang',
        'Syarat masuk Islam yang mahal'
      ]),
      kunci: 0,
      pembahasan: 'Saluran Islamisasi di Indonesia berlangsung damai melalui perdagangan jujur, pernikahan, tasawuf, dan pendidikan.',
      level: 'Mudah (C2)'
    },
    {
      id: 'SOAL-28',
      kelas: 'X M1',
      jenjang: 'X',
      semester: '2',
      bab: 7,
      materiId: 'MAT-X-07',
      materiJudul: 'Bab 7: Hakikat Mencintai Allah Swt., Khauf, Raja’, dan Tawakal Kepada-Nya',
      pertanyaan: 'Pelajar yang menjauhi kecurangan ujian karena takut kepada Allah (khauf) sekaligus belajar sungguh-sungguh penuh harap pertolongan-Nya (raja’) mencerminkan...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Putus asa terhadap hasil belajar',
        'Keseimbangan khauf dan raja’ yang melahirkan ikhtiar optimal serta tawakal',
        'Takabur merasa pasti lulus tanpa belajar',
        'Sum‘ah mencari pujian pengawas',
        'Pasrah tanpa usaha'
      ]),
      kunci: 1,
      pembahasan: 'Khauf mencegah maksiat sedangkan raja’ menjaga optimisme ikhtiar dan tawakal.',
      level: 'Sedang (C3)'
    },
    {
      id: 'SOAL-29',
      kelas: 'X M1',
      jenjang: 'X',
      semester: '2',
      bab: 8,
      materiId: 'MAT-X-08',
      materiJudul: 'Bab 8: Menghindari Akhlak Madzmumah dan Membiasakan Akhlak Mahmudah',
      pertanyaan: 'Langkah meredam kemarahan (ghadhab) yang diajarkan Nabi Muhammad Saw. ketika diprovokasi emosi di kelas adalah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Membalas dengan teriakan lebih keras',
        'Membaca ta‘awudz, diam, mengubah posisi atau berwudhu, serta memaafkan secara santun',
        'Menyimpan dendam lalu menyebar aib di media sosial',
        'Mengajak perkelahian di luar sekolah',
        'Memutus silaturahmi kelas'
      ]),
      kunci: 1,
      pembahasan: 'Terapi ta‘awudz, menahan lisan, mengubah posisi, dan berwudhu menenangkan gejolak ghadhab.',
      level: 'Sedang (C3)'
    },
    {
      id: 'SOAL-30',
      kelas: 'X M1',
      jenjang: 'X',
      semester: '2',
      bab: 9,
      materiId: 'MAT-X-09',
      materiJudul: 'Bab 9: Menerapkan Al-Kulliyatu Al-Khamsah dalam Kehidupan Sehari-hari',
      pertanyaan: 'Larangan tegas terhadap narkoba dan judi online dalam Islam berorientasi memelihara prinsip Al-Kulliyatu Al-Khamsah berupa...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Popularitas semata',
        'Menjaga akal sehat (hifdzul-‘aql), harta (hifdzul-mal), dan jiwa (hifdzun-nafs)',
        'Kebebasan gaya hidup',
        'Persaingan hiburan remaja',
        'Tradisi kelompok tertentu'
      ]),
      kunci: 1,
      pembahasan: 'Al-Kulliyatu Al-Khamsah melindungi agama, jiwa, akal, keturunan, dan harta manusia.',
      level: 'HOTS (C4)'
    },
    {
      id: 'SOAL-31',
      kelas: 'XI M1',
      jenjang: 'XI',
      semester: '2',
      bab: 7,
      materiId: 'MAT-XI-07',
      materiJudul: 'Bab 7: Menguatkan Iman dengan Menjaga Kehormatan, Ikhlas, Malu, dan Zuhud',
      pertanyaan: 'Pelajar yang gigih berprestasi dan hemat, namun hatinya tidak diperbudak ambisi pamer kemewahan mengamalkan sikap...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Zuhud dan menjaga kehormatan (‘iffah)',
        'Israf',
        'Riya’',
        'Hasad',
        'Malas bekerja'
      ]),
      kunci: 0,
      pembahasan: 'Zuhud memosisikan harta di tangan, bukan menguasai hati sehingga hidup tetap dermawan dan sederhana.',
      level: 'Sedang (C3)'
    },
    {
      id: 'SOAL-32',
      kelas: 'XI M1',
      jenjang: 'XI',
      semester: '2',
      bab: 10,
      materiId: 'MAT-XI-10',
      materiJudul: 'Bab 10: Peradaban Islam pada Masa Modern',
      pertanyaan: 'Gagasan pembaruan Islam masa modern oleh Muhammad Abduh maupun KH. Ahmad Dahlan yang relevan untuk sekolah SMA adalah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Memisahkan agama dari kemajuan sains',
        'Mengintegrasikan iman yang kokoh dengan sains modern, nalar kritis, dan amal sosial',
        'Menolak sekolah formal modern',
        'Mengutamakan taklid buta tanpa riset',
        'Menutup akses literatur internasional'
      ]),
      kunci: 1,
      pembahasan: 'Pembaruan Islam modern mendorong kebangkitan pendidikan integratif iman dan sains.',
      level: 'HOTS (C4)'
    },
    {
      id: 'SOAL-33',
      kelas: 'XII M1',
      jenjang: 'XII',
      semester: '1',
      bab: 2,
      materiId: 'MAT-XII-02',
      materiJudul: 'Bab 2: Indahnya Kehidupan Bermakna',
      pertanyaan: 'Hakikat "Ihsan" menurut Hadis Jibril melahirkan perilaku pelajar berupa...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Belajar hanya jika diawasi guru',
        'Ketulusan dan kejujuran karya karena kesadaran muraqabah (merasa diawasi Allah)',
        'Menyalin tugas rekan secara diam-diam',
        'Beribadah tanpa kekhusyukan',
        'Menunda seluruh amanah'
      ]),
      kunci: 1,
      pembahasan: 'Ihsan membentuk kesadaran batin selalu diawasi Allah Swt. sehingga hidup lebih bermakna.',
      level: 'HOTS (C4)'
    },
    {
      id: 'SOAL-34',
      kelas: 'XII M1',
      jenjang: 'XII',
      semester: '1',
      bab: 3,
      materiId: 'MAT-XII-03',
      materiJudul: 'Bab 3: Munafik dan Keras Hati Tak Akan Pernah Maju',
      pertanyaan: 'Salah satu dari tiga tanda orang munafik dalam perbuatan (nifaq amali) menurut hadis sahih adalah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Berkata jujur dalam keadaan sulit',
        'Apabila diberi amanah, ia berkhianat',
        'Selalu menepati janji',
        'Menyayangi fakir miskin',
        'Menerima nasihat baik dengan lapang dada'
      ]),
      kunci: 1,
      pembahasan: 'Tiga ciri nifaq amali: berkata dusta, mengingkari janji, dan berkhianat amanah.',
      level: 'Mudah (C2)'
    },
    {
      id: 'SOAL-35',
      kelas: 'XII M1',
      jenjang: 'XII',
      semester: '1',
      bab: 5,
      materiId: 'MAT-XII-05',
      materiJudul: 'Bab 5: Perkembangan Peradaban Islam di Dunia',
      pertanyaan: 'Pelajaran terbesar dari kemajuan pusat ilmu Islam klasik di Cordoba dan Baghdad ialah kemajuan umat dicapai saat...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Penerjemahan buku sains dilarang',
        'Tradisi riset ilmiah, perpustakaan terbuka, dan persatuan umat didukung bersama',
        'Konflik antardinasti terus berkepanjangan',
        'Etika keilmuan ditinggalkan',
        'Sekolah ditutup bagi masyarakat'
      ]),
      kunci: 1,
      pembahasan: 'Semangat riset, dukungan literasi, dan ukhuwah menjadi kunci kemajuan peradaban Islam dunia.',
      level: 'Sedang (C3)'
    },
    {
      id: 'SOAL-36',
      kelas: 'XII M1',
      jenjang: 'XII',
      semester: '2',
      bab: 7,
      materiId: 'MAT-XII-07',
      materiJudul: 'Bab 7: Ilmu Kalam',
      pertanyaan: 'Empat ruang lingkup bahasan pokok dalam Ilmu Kalam ialah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Ilahiyah, Nubuwat, Ruhaniyah, dan Sam‘iyyat',
        'Muamalah, Jinayah, Siyasah, dan Munakahat',
        'Idzhar, Idgham, Iqlab, dan Ikhfa’',
        'Wajib, Sunnah, Mubah, dan Makruh',
        'Zakat, Infak, Sedekah, dan Wakaf'
      ]),
      kunci: 0,
      pembahasan: 'Ilmu Kalam mengkaji ketuhanan (Ilahiyah), kenabian (Nubuwat), makhluk rohani (Ruhaniyah), dan akhirat (Sam‘iyyat).',
      level: 'Mudah (C2)'
    },
    {
      id: 'SOAL-37',
      kelas: 'XII M1',
      jenjang: 'XII',
      semester: '2',
      bab: 8,
      materiId: 'MAT-XII-08',
      materiJudul: 'Bab 8: Sikap Inovatif dan Etika dalam Berorganisasi',
      pertanyaan: 'Saat rapat OSIS menemui perbedaan pendapat tajam antara dua divisi, sikap beretika sesuai QS. Ali Imran: 159 adalah...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Memutuskan sepihak tanpa musyawarah',
        'Bermusyawarah dengan lembut mencari solusi inovatif maslahat lalu bertawakal bersama menjalankan mufakat',
        'Menyebar kekurangan rekan di grup chat',
        'Membubarkan panitia',
        'Menghindari tanggung jawab bersama'
      ]),
      kunci: 1,
      pembahasan: 'QS. Ali Imran: 159 menekankan sikap lemah lembut, musyawarah, serta komitmen tawakal bersama.',
      level: 'HOTS (C4)'
    },
    {
      id: 'SOAL-38',
      kelas: 'XII M1',
      jenjang: 'XII',
      semester: '2',
      bab: 9,
      materiId: 'MAT-XII-09',
      materiJudul: 'Bab 9: Ijtihad',
      pertanyaan: 'Metode ijtihad yang menyamakan hukum masalah kontemporer dengan hukum nash karena kesamaan sebab hukum (‘illat) disebut...',
      gambarUrl: '',
      opsi: JSON.stringify(['Ijma‘', 'Qiyas', '‘Urf', 'Taqlid', 'Istihsan']),
      kunci: 1,
      pembahasan: 'Qiyas menghubungkan persoalan baru dengan hukum nash berdasarkan kesamaan ‘illat hukum.',
      level: 'Sedang (C3)'
    },
    {
      id: 'SOAL-39',
      kelas: 'XII M1',
      jenjang: 'XII',
      semester: '2',
      bab: 10,
      materiId: 'MAT-XII-10',
      materiJudul: 'Bab 10: Peran Organisasi Islam di Indonesia',
      pertanyaan: 'Kontribusi nyata organisasi Islam dan pondok pesantren di Indonesia sejak masa prakemerdekaan hingga kini tampak terutama pada bidang...',
      gambarUrl: '',
      opsi: JSON.stringify([
        'Monopoli perdagangan pribadi',
        'Pendidikan umat, pelayanan sosial-kesehatan, perjuangan kemerdekaan, serta merawat persatuan NKRI',
        'Penolakan kerja sama sosial daerah',
        'Pembatasan sekolah umum',
        'Penghapusan kegiatan pemberdayaan ekonomi'
      ]),
      kunci: 1,
      pembahasan: 'Ormas Islam (SDI, Muhammadiyah, NU, Persis, Perti, Al-Washliyah, NW) dan pesantren berperan besar di pendidikan, sosial, dan kemerdekaan.',
      level: 'Sedang (C3)'
    }
  ];
  const existingSoalRows = readSheetObjects_(soalSheet);
  const existingSoalById = {};
  existingSoalRows.forEach((s) => {
    if (s && s.id) existingSoalById[String(s.id)] = s;
  });
  if (soalSheet.getLastRow() <= 1) {
    starterSoal.forEach((s) => appendObjectRow_(soalSheet, SHEET_SCHEMAS.BankSoal, s));
  } else if (existingSoalRows.length <= 26 && existingSoalById['SOAL-01']) {
    starterSoal.forEach((ssItem) => {
      if (!existingSoalById[ssItem.id]) {
        appendObjectRow_(soalSheet, SHEET_SCHEMAS.BankSoal, ssItem);
      } else if (
        ssItem.id === 'SOAL-26' &&
        String(existingSoalById['SOAL-26'].materiId || '') === 'MAT-XII-08'
      ) {
        upsertObjectRow_(soalSheet, SHEET_SCHEMAS.BankSoal, ssItem, 'id');
      }
    });
  }

  const abCfgSheet = ss.getSheetByName('AyoBelajarConfig');
  if (abCfgSheet && abCfgSheet.getLastRow() <= 1) {
    const nowIso = new Date().toISOString();
    const starterBelajar = [
      { id: 'thaharah-wudhu', kategoriId: 'thaharah', judul: 'Praktikum Wudhu Lengkap', youtubeId: '' },
      { id: 'thaharah-tayamum', kategoriId: 'thaharah', judul: 'Praktikum Tayamum', youtubeId: '' },
      { id: 'thaharah-mandi', kategoriId: 'thaharah', judul: 'Praktikum Mandi Wajib (Janabah/Haid)', youtubeId: '' },
      { id: 'shalat-fardhu', kategoriId: 'shalat', judul: 'Shalat Fardhu 5 Waktu', youtubeId: '' },
      { id: 'shalat-jumat', kategoriId: 'shalat', judul: 'Shalat Jumat & Dua Khutbah', youtubeId: '' },
      { id: 'shalat-dhuha', kategoriId: 'shalat', judul: 'Shalat Dhuha', youtubeId: '' },
      { id: 'shalat-tahajud', kategoriId: 'shalat', judul: 'Shalat Tahajud & Witir', youtubeId: '' },
      { id: 'shalat-tarawih', kategoriId: 'shalat', judul: 'Shalat Tarawih & Witir', youtubeId: '' },
      { id: 'shalat-hajat-istikharah', kategoriId: 'shalat', judul: 'Shalat Hajat & Istikharah', youtubeId: '' },
      { id: 'shalat-id-gerhana', kategoriId: 'shalat', judul: 'Shalat Idul Fitri/Adha & Gerhana', youtubeId: '' },
      { id: 'shalat-jama-qashar', kategoriId: 'shalat', judul: "Shalat Jama' & Qashar", youtubeId: '' },
      { id: 'jenazah-mandi', kategoriId: 'jenazah', judul: '1. Memandikan Jenazah', youtubeId: 'EUy787UM6Sr' },
      { id: 'jenazah-kafan', kategoriId: 'jenazah', judul: '2. Mengkafani Jenazah', youtubeId: 'EUy787UM6Sr' },
      { id: 'jenazah-shalat', kategoriId: 'jenazah', judul: '3. Menyalatkan Jenazah', youtubeId: 'QH6QfzK6aYM' },
      { id: 'jenazah-kubur', kategoriId: 'jenazah', judul: '4. Menguburkan Jenazah', youtubeId: 'QH6QfzK6aYM' },
      { id: 'zakat-fitrah', kategoriId: 'zakat', judul: '1. Praktikum Zakat Fitrah', youtubeId: 'FhvxhoAAYiX' },
      { id: 'zakat-maal', kategoriId: 'zakat', judul: '2. Zakat Maal (Emas, Tabungan & Pertanian)', youtubeId: 'GqRjM-3eZF_4' },
      { id: 'zakat-profesi', kategoriId: 'zakat', judul: '3. Zakat Profesi & 8 Golongan Asnaf', youtubeId: 'GqRjM-3eZF_4' },
      { id: 'zakat-simulasi', kategoriId: 'zakat', judul: '4. Simulasi & Hitungan Zakat Interaktif', youtubeId: 'FhvxhoAAYiX' },
      { id: 'haji-syarat-rukun', kategoriId: 'haji', judul: '1. Rukun, Wajib, & Jenis Pelaksanaan Haji', youtubeId: 'dYKstMQiKW0' },
      { id: 'haji-ihram-miqat', kategoriId: 'haji', judul: '2. Praktikum Ihram, Miqat & Talbiyah', youtubeId: 'NGnqYq16t6c' },
      { id: 'haji-thawaf-sai', kategoriId: 'haji', judul: "3. Praktikum Thawaf, Sa'i & Tahallul", youtubeId: 'Q8s-Xw83MKA' },
      { id: 'haji-wukuf-jumrah', kategoriId: 'haji', judul: '4. Wukuf Arafah, Mabit & Lempar Jumrah', youtubeId: 'yXaoKUYeKjo' },
      { id: 'tajwid-makhraj', kategoriId: 'tajwid', judul: '1. Makharijul Huruf (5 Tempat Keluar Huruf)', youtubeId: 'QFYwyvI7fdH' },
      { id: 'tajwid-nun', kategoriId: 'tajwid', judul: '2. Hukum Nun Sukun & Tanwin', youtubeId: 'HaOkAPB7xHH' },
      { id: 'tajwid-mim', kategoriId: 'tajwid', judul: '3. Hukum Mim Sukun & Ghunnah', youtubeId: 'HaOkAPB7xHH' },
      { id: 'tajwid-mad-qalqalah', kategoriId: 'tajwid', judul: '4. Hukum Mad (Panjang) & Qalqalah', youtubeId: 'QFYwyvI7fdH' },
      { id: 'tajwid-lam-waqaf', kategoriId: 'tajwid', judul: "5. Lam Ta'rif (Al-) & Tanda-Tanda Waqaf", youtubeId: 'g0v2K_X9SyA' }
    ];
    const abRows = starterBelajar.map((item) => [
      item.id,
      item.kategoriId,
      item.judul,
      item.youtubeId,
      '',
      '',
      'true',
      nowIso
    ]);
    abCfgSheet.getRange(2, 1, abRows.length, SHEET_SCHEMAS.AyoBelajarConfig.length).setNumberFormat('@');
    abCfgSheet.getRange(2, 1, abRows.length, SHEET_SCHEMAS.AyoBelajarConfig.length).setValues(abRows);
  }

  const rwtSheet = ss.getSheetByName('ProfilGuruRiwayat');
  if (rwtSheet && rwtSheet.getLastRow() <= 1) {
    const starterRiwayat = [
      {
        id: 'RWT-01',
        kategori: 'Mengajar',
        periode: '2021 – Sekarang',
        judul: 'Guru Mata Pelajaran PAI & Budi Pekerti',
        instansi: 'SMAN 20 Tebo, Provinsi Jambi',
        keterangan: 'Mengampu pembelajaran PAI-BP Kelas X, XI, XII serta pembinaan karakter peserta didik.',
        urutan: 1
      },
      {
        id: 'RWT-02',
        kategori: 'Pendidikan',
        periode: 'Lulus S1 & PPG',
        judul: 'S1 Pendidikan Agama Islam (PAI) & PPG Dalam Jabatan (Gr.)',
        instansi: 'UIN / LPTK Kementerian Agama RI',
        keterangan: 'Kualifikasi akademik S1 Pendidikan Agama Islam bersertifikat pendidik profesional.',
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
        keterangan: 'Peningkatan kompetensi pedagogik, pemanfaatan AI edukatif, dan literasi digital PAI.',
        urutan: 4
      }
    ];
    starterRiwayat.forEach((r) => appendObjectRow_(rwtSheet, SHEET_SCHEMAS.ProfilGuruRiwayat, r));
  }

  seedArenaGamesData_(ss, false);
}

function seedArenaGamesData_(ss, forceMergeMissing) {
  const agSheet = ss.getSheetByName('ArenaGames');
  const agiSheet = ss.getSheetByName('ArenaGameItems');
  let insertedGames = 0;
  let insertedItems = 0;
  const starterArenaGames = [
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
  ];
  const starterArenaGameItems = [
      {
          "id": "tj-c1",
          "gameId": "tajwid",
          "modeKey": "bedah",
          "jenjang": "X",
          "bab": 1,
          "materiId": "MAT-X-01",
          "title": "Ikhfa Haqiqi — QS. Al-Maidah [5]: 48",
          "dataJson": "{\"surah\":5,\"ayah\":48,\"localAudioUrl\":\"audio/tajwid/tj-c1.mp3\",\"sumber\":\"QS. Al-Maidah [5]: 48\",\"lafalArab\":\"لِكُلٍّ جَعَلْنَا مِنْكُمْ شِرْعَةً وَمِنْهَاجًا\",\"fokusKata\":\"لِكُلٍّ جَعَلْنَا\",\"transliterasi\":\"Likullin ja‘alnā minkum syir‘ataw-wa minhājā\",\"hukum\":\"Ikhfa Haqiqi\",\"opsi\":[\"Ikhfa Haqiqi\",\"Idzhar Halqi\",\"Idgham Bighunnah\",\"Iqlab\"],\"alasan\":\"Kasrah tanwin (ـٍ) pada lafal لِكُلٍّ bertemu huruf Jim (ج) sehingga dibaca samar disertai dengung 2 harakat.\",\"caraBaca\":\"Tahan dengung samar di pangkal hidung mengarah ke makhraj Jim sebelum melafalkan \\\"ja‘alnā\\\".\"}",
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
          "dataJson": "{\"surah\":9,\"ayah\":105,\"localAudioUrl\":\"audio/tajwid/tj-c2.mp3\",\"sumber\":\"QS. At-Taubah [9]: 105\",\"lafalArab\":\"فَسَيَرَى اللّٰهُ عَمَلَكُمْ وَرَسُوْلُهُ وَالْمُؤْمِنُوْنَ\",\"fokusKata\":\"عَمَلَكُمْ وَرَسُوْلُهُ\",\"transliterasi\":\"Fasayarallāhu ‘amalakum wa rasūluhū wal-mu’minūn\",\"hukum\":\"Idzhar Syafawi\",\"opsi\":[\"Idzhar Syafawi\",\"Ikhfa Syafawi\",\"Idgham Mitslain\",\"Ghunnah Musyaddadah\"],\"alasan\":\"Mim sukun (مْ) bertemu huruf Wawu (و) dibaca terang dan jelas di bibir tanpa dengung panjang.\",\"caraBaca\":\"Rapatkan kedua bibir mantap saat mengucap \\\"-kum\\\", lalu segera ucapkan \\\"wa rasūluhū\\\" dengan jelas.\"}",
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
          "dataJson": "{\"surah\":5,\"ayah\":48,\"localAudioUrl\":\"audio/tajwid/tj-c3.mp3\",\"sumber\":\"QS. Al-Maidah [5]: 48\",\"lafalArab\":\"وَلَوْ شَاءَ اللّٰهُ لَجَعَلَكُمْ أُمَّةً وَاحِدَةً\",\"fokusKata\":\"شَاءَ\",\"transliterasi\":\"Walau syā’allāhu laja‘alakum ummataw-wāhidah\",\"hukum\":\"Mad Wajib Muttashil\",\"opsi\":[\"Mad Wajib Muttashil\",\"Mad Jaiz Munfashil\",\"Mad Thabi‘i\",\"Mad Tamkin\"],\"alasan\":\"Huruf Mad Alif bertemu Hamzah (ء) berada dalam satu kata yang sama (شَاءَ).\",\"caraBaca\":\"Wajib dipanjangkan sepanjang 4 hingga 5 harakat secara konsisten sebelum mengucapkan hamzah.\"}",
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
          "dataJson": "{\"surah\":3,\"ayah\":190,\"localAudioUrl\":\"audio/tajwid/tj-c4.mp3\",\"sumber\":\"QS. Ali ‘Imran [3]: 190\",\"lafalArab\":\"إِنَّ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ\",\"fokusKata\":\"إِنَّ\",\"transliterasi\":\"Inna fī khalqis-samāwāti wal-ardh\",\"hukum\":\"Ghunnah Musyaddadah\",\"opsi\":[\"Ghunnah Musyaddadah\",\"Idzhar Halqi\",\"Qalqalah Sughra\",\"Mad Iwadh\"],\"alasan\":\"Huruf Nun bertasydid (نّ) wajib dibaca berdengung sempurna ke rongga hidung (Al-Khaisyum).\",\"caraBaca\":\"Tahan dengung 2 harakat di rongga hidung pada bunyi \\\"In-na\\\".\"}",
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
          "dataJson": "{\"surah\":3,\"ayah\":191,\"localAudioUrl\":\"audio/tajwid/tj-c5.mp3\",\"sumber\":\"QS. Ali ‘Imran [3]: 191\",\"lafalArab\":\"وَيَتَفَكَّرُوْنَ فِيْ خَلْقِ السَّمَاوَاتِ\",\"fokusKata\":\"السَّمَاوَاتِ\",\"transliterasi\":\"Wa yatafakkarūna fī khalqis-samāwāti\",\"hukum\":\"Alif Lam Syamsiyah\",\"opsi\":[\"Alif Lam Syamsiyah\",\"Alif Lam Qamariyah\",\"Idgham Mutamatsilain\",\"Mad Arid Lissukun\"],\"alasan\":\"Alif Lam (ال) bertemu huruf Sin (س) sehingga bunyi Lam melebur masuk ke tasydid Sin.\",\"caraBaca\":\"Bunyikan langsung \\\"khalqis-samāwāti\\\" tanpa melafalkan huruf Lam.\"}",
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
          "dataJson": "{\"surah\":10,\"ayah\":40,\"localAudioUrl\":\"audio/tajwid/tj-c6.mp3\",\"sumber\":\"QS. Yunus [10]: 40\",\"lafalArab\":\"وَمِنْهُمْ مَنْ يُؤْمِنُ بِهِ\",\"fokusKata\":\"مَنْ يُؤْمِنُ\",\"transliterasi\":\"Wa minhum may-yu’minu bih\",\"hukum\":\"Idgham Bighunnah\",\"opsi\":[\"Idgham Bighunnah\",\"Idgham Bilaghunnah\",\"Ikhfa Haqiqi\",\"Idzhar Halqi\"],\"alasan\":\"Nun sukun (نْ) bertemu huruf Ya (ي) melebur ke huruf Ya disertai dengung 2 harakat.\",\"caraBaca\":\"Leburkan bunyi \\\"man yu\\\" menjadi \\\"may-yu\\\" dengan dengung lembut di pangkal hidung.\"}",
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
          "dataJson": "{\"surah\":17,\"ayah\":32,\"localAudioUrl\":\"audio/tajwid/tj-c7.mp3\",\"sumber\":\"QS. Al-Isra’ [17]: 32\",\"lafalArab\":\"وَلَا تَقْرَبُوا الزِّنَا ۖ إِنَّهُ كَانَ فَاحِشَةً\",\"fokusKata\":\"تَقْرَبُوا\",\"transliterasi\":\"Wa lā taqrabuz-zinā innahū kāna fāhisyah\",\"hukum\":\"Qalqalah Sughra\",\"opsi\":[\"Qalqalah Sughra\",\"Qalqalah Kubra\",\"Ikhfa Syafawi\",\"Idgham Bilaghunnah\"],\"alasan\":\"Huruf Qaf (قْ) bertanda sukun asli di tengah kalimat termasuk huruf Qalqalah (ق ط ب ج د).\",\"caraBaca\":\"Pantulkan bunyi huruf Qaf secara ringan tanpa memutus aliran bacaan kalimat.\"}",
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
          "dataJson": "{\"surah\":2,\"ayah\":155,\"localAudioUrl\":\"audio/tajwid/tj-c8.mp3\",\"sumber\":\"QS. Al-Baqarah [2]: 155\",\"lafalArab\":\"وَبَشِّرِ الصَّابِرِيْنَ\",\"fokusKata\":\"الصَّابِرِيْنَ (Waqaf)\",\"transliterasi\":\"Wa basysyirish-shābirīn\",\"hukum\":\"Mad Arid Lissukun\",\"opsi\":[\"Mad Arid Lissukun\",\"Mad Wajib Muttashil\",\"Mad Jaiz Munfashil\",\"Mad Badal\"],\"alasan\":\"Mad Thabi‘i (يْ) berada tepat sebelum huruf terakhir (ن) yang disukunkan karena berhenti (waqaf).\",\"caraBaca\":\"Panjangkan 2, 4, atau 6 harakat secara konsisten sebelum menutup bacaan pada huruf Nun.\"}",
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
          "dataJson": "{\"surah\":2,\"ayah\":156,\"localAudioUrl\":\"audio/tajwid/tj-c9.mp3\",\"sumber\":\"QS. Al-Baqarah [2]: 156\",\"lafalArab\":\"الَّذِيْنَ إِذَا أَصَابَتْهُمْ مُصِيْبَةٌ\",\"fokusKata\":\"إِذَا أَصَابَتْهُمْ\",\"transliterasi\":\"Alladzīna idzā ashābathum mushībah\",\"hukum\":\"Mad Jaiz Munfashil\",\"opsi\":[\"Mad Jaiz Munfashil\",\"Mad Wajib Muttashil\",\"Mad Shilah Qashirah\",\"Idgham Mitslain\"],\"alasan\":\"Mad Thabi‘i di akhir kata (إِذَا) bertemu huruf Hamzah pada awal kata berikutnya (أَصَابَتْهُمْ).\",\"caraBaca\":\"Dipanjangkan 4–5 harakat (atau 2 harakat menurut riwayat Qashr) secara jelas dan tenang.\"}",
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
          "dataJson": "{\"surah\":108,\"ayah\":2,\"localAudioUrl\":\"audio/tajwid/tj-c10.mp3\",\"sumber\":\"QS. Al-Kautsar [108]: 2\",\"lafalArab\":\"فَصَلِّ لِرَبِّكَ وَانْحَرْ\",\"fokusKata\":\"وَانْحَرْ\",\"transliterasi\":\"Fashalli lirabbika wan-har\",\"hukum\":\"Idzhar Halqi\",\"opsi\":[\"Idzhar Halqi\",\"Ikhfa Haqiqi\",\"Iqlab\",\"Idgham Bighunnah\"],\"alasan\":\"Nun sukun (نْ) bertemu huruf Ha pedas (ح) dari tenggorokan tengah dibaca terang tanpa dengung.\",\"caraBaca\":\"Ucapkan huruf Nun dengan jelas lalu langsung lanjut ke makhraj Ha tenggorokan bersih.\"}",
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
          "dataJson": "{\"surah\":2,\"ayah\":143,\"localAudioUrl\":\"audio/tajwid/tj-c11.mp3\",\"sumber\":\"QS. Al-Baqarah [2]: 143\",\"lafalArab\":\"وَكَذَٰلِكَ جَعَلْنَاكُمْ أُمَّةً وَسَطًا\",\"fokusKata\":\"أُمَّةً وَسَطًا\",\"transliterasi\":\"Wa kadzālika ja‘alnākum ummataw-wasathā\",\"hukum\":\"Idgham Bighunnah\",\"opsi\":[\"Idgham Bighunnah\",\"Idgham Bilaghunnah\",\"Ikhfa Haqiqi\",\"Idzhar Halqi\"],\"alasan\":\"Fathah tanwin pada huruf Ta Marbuthah (ةً) bertemu huruf Wawu (و) melebur disertai dengung 2 harakat.\",\"caraBaca\":\"Leburkan bunyi tanwin masuk ke Wawu dengan dengung 2 ketukan (\\\"ummataw-wasathā\\\").\"}",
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
          "dataJson": "{\"surah\":28,\"ayah\":85,\"localAudioUrl\":\"audio/tajwid/tj-c12.mp3\",\"sumber\":\"QS. Al-Qashash [28]: 85\",\"lafalArab\":\"إِنَّ الَّذِي فَرَضَ عَلَيْكَ الْقُرْآنَ\",\"fokusKata\":\"الْقُرْآنَ\",\"transliterasi\":\"Innalladzī faradha ‘alaikal-Qur’ān\",\"hukum\":\"Alif Lam Qamariyah & Mad Badal\",\"opsi\":[\"Alif Lam Qamariyah & Mad Badal\",\"Alif Lam Syamsiyah\",\"Iqlab\",\"Qalqalah Kubra\"],\"alasan\":\"Alif Lam (ال) bertemu Qaf (ق) dibaca terang \\\"Al-\\\", sedangkan pemanjangan Hamzah fathah berdiri (آ) pada القرآن adalah Mad Badal 2 harakat.\",\"caraBaca\":\"Baca jelas \\\"al-Qur’ān\\\" dengan panjang Mad Badal 2 ketukan sebelum berhenti pada akhir bacaan.\"}",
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
          "dataJson": "{\"surah\":11,\"ayah\":49,\"wbwWord\":5,\"localAudioUrl\":\"audio/tajwid/hc-1.mp3\",\"sumber\":\"QS. Hud [11]: 49 (Kata ke-5)\",\"lafal\":\"نُوْحِيْهَا (نُوْ)\",\"hukum\":\"Mad Thabi‘i (Asli)\",\"targetBeats\":2,\"minOk\":2,\"maxOk\":2,\"petunjuk\":\"Mad Thabi‘i (dhammah diikuti wawu sukun tanpa hamzah/sukun sesudahnya) selalu dibaca tepat 2 harakat.\"}",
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
          "dataJson": "{\"surah\":78,\"ayah\":1,\"localAudioUrl\":\"audio/tajwid/hc-2.mp3\",\"sumber\":\"QS. An-Naba’ [78]: 1\",\"lafal\":\"عَمَّ يَتَسَاءَلُوْنَ (مَّ)\",\"hukum\":\"Ghunnah Musyaddadah\",\"targetBeats\":2,\"minOk\":2,\"maxOk\":3,\"petunjuk\":\"Mim atau Nun bertasydid ditahan dengungnya di pangkal hidung (Al-Khaisyum) sekitar 2–3 ketukan.\"}",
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
          "dataJson": "{\"surah\":1,\"ayah\":7,\"localAudioUrl\":\"audio/tajwid/hc-3.mp3\",\"sumber\":\"QS. Al-Fatihah [1]: 7\",\"lafal\":\"وَلَا الضَّالِّيْنَ (الضَّا)\",\"hukum\":\"Mad Lazim Mutsaqqal Kilmi\",\"targetBeats\":6,\"minOk\":5,\"maxOk\":6,\"petunjuk\":\"Mad bertemu huruf bertasydid dalam satu kata wajib dipanjangkan penuh 6 harakat (3 alif) sebelum menekan tasydid.\"}",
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
          "dataJson": "{\"surah\":110,\"ayah\":1,\"localAudioUrl\":\"audio/tajwid/hc-4.mp3\",\"sumber\":\"QS. An-Nashr [110]: 1\",\"lafal\":\"إِذَا جَاءَ نَصْرُ اللّٰهِ (جَاءَ)\",\"hukum\":\"Mad Wajib Muttashil\",\"targetBeats\":4,\"minOk\":4,\"maxOk\":5,\"petunjuk\":\"Mad bertemu Hamzah dalam satu kata wajib dipanjangkan 4 hingga 5 harakat.\"}",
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
          "dataJson": "{\"surah\":107,\"ayah\":4,\"localAudioUrl\":\"audio/tajwid/hc-5.mp3\",\"sumber\":\"QS. Al-Ma‘un [107]: 4\",\"lafal\":\"فَوَيْلٌ لِّلْمُصَلِّيْنَ (ـٌ لّ)\",\"hukum\":\"Idgham Bilaghunnah\",\"targetBeats\":1,\"minOk\":1,\"maxOk\":1,\"petunjuk\":\"Tanwin bertemu huruf Lam (ل) melebur langsung ke Lam bertasydid TANPA dengung panjang (1 ketukan tegas).\"}",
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
          "dataJson": "{\"title\":\"Dilema Grup WhatsApp: Tangkapan Layar Aib Teman\",\"materiIds\":[\"MAT-XI-08\",\"MAT-XI-02\"],\"babLabel\":\"Kelas XI • Bab 8 (Adab Media Sosial) & Bab 2 (Menutupi Aib)\",\"intro\":\"Pada sore hari, grup percakapan WhatsApp kelas menjadi ramai karena seorang peserta didik mengunggah foto memalukan milik rekan sekelasnya, disertai komentar ejekan.\",\"dalil\":\"QS. Al-Hujurat [49]: 6 dan 12 — Perintah melakukan tabayyun saat menerima berita serta larangan mengolok-olok dan mencari-cari kesalahan orang lain.\",\"steps\":[{\"id\":\"s1\",\"scene\":\"Babak 1 — Sikap Pertama Saat Melihat Unggahan\",\"narasi\":\"Pemberitahuan grup terus berdatangan. Beberapa rekan ikut menertawakan unggahan tersebut dan menyebut nama Anda agar turut berkomentar.\",\"choices\":[{\"label\":\"A. Turut mengirimkan stiker tawa agar tetap dianggap akrab oleh teman pergaulan di grup.\",\"delta\":{\"tabayyun\":-10,\"mahabbah\":-15,\"prinsip\":-15},\"feedback\":\"Ikut menertawakan memperparah perundungan digital serta mengabaikan adab menjaga kehormatan sesama.\",\"nextStep\":1},{\"label\":\"B. Menahan diri dari komentar publik, memeriksa konteks kejadian secara tenang, lalu menegur pengunggah lewat pesan pribadi secara santun.\",\"delta\":{\"tabayyun\":25,\"mahabbah\":20,\"prinsip\":20},\"feedback\":\"Langkah yang tepat. Menasihati melalui pesan pribadi menjaga martabat pengunggah sekaligus melindungi korban dari rasa malu di ruang terbuka.\",\"nextStep\":1},{\"label\":\"C. Memarahi pengunggah menggunakan kata-kata keras di dalam grup kelas agar merasa jera.\",\"delta\":{\"tabayyun\":5,\"mahabbah\":-5,\"prinsip\":15},\"feedback\":\"Niat membela kebenaran sudah baik, tetapi kemarahan di ruang publik sering memicu pertikaian baru. Amar ma’ruf tetap memerlukan hikmah.\",\"nextStep\":1}]},{\"id\":\"s2\",\"scene\":\"Babak 2 — Penanganan Lanjutan di Grup Percakapan\",\"narasi\":\"Pengunggah mengakui bahwa perbuatannya hanyalah candaan yang keliru, tetapi foto tersebut telanjur diteruskan ke grup percakapan lain.\",\"choices\":[{\"label\":\"A. Mengajak pengelola grup segera menghapus pesan itu, memfasilitasi permohonan maaf kepada korban, serta mengingatkan etika bermedia sosial.\",\"delta\":{\"tabayyun\":20,\"mahabbah\":25,\"prinsip\":20},\"feedback\":\"Sangat baik. Sikap ini mencerminkan Kurikulum Berbasis Cinta (KBC): tegas menolak perbuatan salah, tetapi tetap merangkul pelakunya agar memperbaiki diri.\",\"nextStep\":2},{\"label\":\"B. Membiarkan persoalan tersebut berlalu begitu saja karena menganggapnya bukan tanggung jawab Anda.\",\"delta\":{\"tabayyun\":0,\"mahabbah\":-5,\"prinsip\":-10},\"feedback\":\"Pembiaran secara terus-menerus menjadikan perundungan digital dianggap sebagai kebiasaan wajar di lingkungan sekolah.\",\"nextStep\":2}]},{\"id\":\"s3\",\"scene\":\"Babak 3 — Pendampingan Moral Terhadap Korban\",\"narasi\":\"Rekan yang fotonya tersebar merasa sangat malu dan berencana tidak menghadiri kegiatan belajar di sekolah keesokan harinya.\",\"choices\":[{\"label\":\"A. Menghubungi rekan tersebut dengan penuh empati, menguatkan semangatnya, dan memastikan suasana kelas esok hari tetap mendukungnya secara positif.\",\"delta\":{\"tabayyun\":15,\"mahabbah\":25,\"prinsip\":20},\"feedback\":\"Persaudaraan (ukhuwah) yang tulus tercermin saat kita hadir menenangkan dan menguatkan rekan yang sedang tertimpa kesulitan.\"},{\"label\":\"B. Menunggu keadaan mereda dengan sendirinya tanpa memberikan perhatian kepada korban.\",\"delta\":{\"tabayyun\":5,\"mahabbah\":-5,\"prinsip\":0},\"feedback\":\"Korban perundungan sangat membutuhkan dukungan moral secepatnya agar tidak mengalami tekanan mental berkepanjangan.\"}]}]}",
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
          "dataJson": "{\"title\":\"Tantangan Panitia Bakti Sosial & Godaan Riya’\",\"materiIds\":[\"MAT-X-01\",\"MAT-X-02\",\"MAT-X-03\"],\"babLabel\":\"Kelas X • Bab 1 (Etos Kerja), Bab 2 (Syu‘abul Iman) & Bab 3 (Menghindari Riya’)\",\"intro\":\"Anda dipercaya menjadi koordinator penggalangan donasi Jumat Berkah di kelas. Dua anggota tim mulai kendur karena kelelahan, sementara seorang rekan menyarankan agar Anda mengunggah nominal donasi pribadi ke media sosial.\",\"dalil\":\"QS. Al-Maidah [5]: 48 & HR. Muslim — Fastabiqul khairat dilandasi keikhlasan semata karena Allah Swt., menjauhi riya’ serta sum‘ah.\",\"steps\":[{\"id\":\"s1\",\"scene\":\"Babak 1 — Mengelola Semangat Kerja Tim\",\"narasi\":\"Menjelang batas waktu pengumpulan paket bantuan sosial, penyelesaian tugas tim baru mencapai 40 persen.\",\"choices\":[{\"label\":\"A. Mengeluh dan menyindir anggota tim di grup percakapan karena merasa bekerja paling keras.\",\"delta\":{\"tabayyun\":0,\"mahabbah\":-15,\"prinsip\":-5},\"feedback\":\"Sindiran justru melemahkan kerja sama tim dan menumbuhkan sifat ujub maupun takabur.\",\"nextStep\":1},{\"label\":\"B. Membagi tugas yang terukur secara adil, memberi keteladanan kerja dengan tulus, dan menyemangati rekan satu tim.\",\"delta\":{\"tabayyun\":15,\"mahabbah\":25,\"prinsip\":25},\"feedback\":\"Etos kerja Islami yang terpuji. Pemimpin yang amanah menggerakkan tim melalui keteladanan nyata (uswah hasanah).\",\"nextStep\":1}]},{\"id\":\"s2\",\"scene\":\"Babak 2 — Menghadapi Godaan Riya’ dan Sum‘ah\",\"narasi\":\"Seorang teman menyarankan agar Anda mengunggah bukti transfer sedekah pribadi di status media sosial supaya dinilai dermawan.\",\"choices\":[{\"label\":\"A. Menolak memamerkan nominal pribadi; hanya mempublikasikan laporan keuangan kas panitia secara transparan sebagai bentuk amanah.\",\"delta\":{\"tabayyun\":25,\"mahabbah\":20,\"prinsip\":25},\"feedback\":\"Keputusan yang bijaksana. Akuntabilitas laporan panitia tetap terjaga, sedangkan keikhlasan amal pribadi tetap terpelihara.\",\"nextStep\":2},{\"label\":\"B. Mengunggah nominal sumbangan pribadi disertai keterangan pujian diri agar memperoleh banyak simpati.\",\"delta\":{\"tabayyun\":-10,\"mahabbah\":-10,\"prinsip\":-20},\"feedback\":\"Sikap riya’ dapat menghapus nilai pahala amal dan menumbuhkan ketergantungan pada pujian manusia.\",\"nextStep\":2}]},{\"id\":\"s3\",\"scene\":\"Babak 3 — Mengendalikan Hasad Saat Kelas Lain Lebih Unggul\",\"narasi\":\"Panitia dari kelas lain berhasil menghimpun donasi lebih besar dan mendapatkan apresiasi dari pimpinan sekolah.\",\"choices\":[{\"label\":\"A. Menyampaikan ucapan selamat secara tulus dan mempelajari strategi baik mereka untuk perbaikan kegiatan berikutnya.\",\"delta\":{\"tabayyun\":20,\"mahabbah\":25,\"prinsip\":20},\"feedback\":\"Makna fastabiqul khairat ialah turut berbahagia menyaksikan kebaikan berkembang serta termotivasi meningkatkan kualitas diri.\"},{\"label\":\"B. Menyebarkan desas-desus bahwa capaian kelas lain pasti tidak murni.\",\"delta\":{\"tabayyun\":-15,\"mahabbah\":-20,\"prinsip\":-15},\"feedback\":\"Sifat hasad merusak ukhuwah pelajar dan menghilangkan ketenteraman hati.\"}]}]}",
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
          "dataJson": "{\"title\":\"Tekanan Pergaulan di Luar Jam Sekolah\",\"materiIds\":[\"MAT-X-06\",\"MAT-XI-03\"],\"babLabel\":\"Kelas X Bab 6 (Menjauhi Pergaulan Bebas) & Kelas XI Bab 3 (Anti Kekerasan/Narkoba)\",\"intro\":\"Sepulang sekolah, seorang sahabat dekat mengajak Anda berkumpul di lokasi sepi bersama kelompok yang membawa minuman terlarang serta berencana melakukan perkelahian pelajar.\",\"dalil\":\"QS. Al-Isra’ [17]: 32 & QS. Al-Maidah [5]: 90 — Perintah menjauhi segala jalan yang mendekati kemaksiatan, khamr, dan kekerasan.\",\"steps\":[{\"id\":\"s1\",\"scene\":\"Babak 1 — Menjaga Prinsip di Hadapan Teman Sebaya\",\"narasi\":\"Sahabat Anda berkata, \\\"Jika tidak ikut berkumpul, berarti kesetiaan persahabatan kita perlu dipertanyakan.\\\"\",\"choices\":[{\"label\":\"A. Menolak dengan tenang tetapi tegas bahwa Anda tetap bersahabat, namun tidak dapat mengikuti perbuatan yang melanggar ajaran agama dan hukum.\",\"delta\":{\"tabayyun\":20,\"mahabbah\":20,\"prinsip\":30},\"feedback\":\"Keteguhan prinsip yang patut dicontoh. Menolak ajakan negatif secara santun mencerminkan kemandirian karakter pelajar Muslim.\",\"nextStep\":1},{\"label\":\"B. Mengikuti ajakan tersebut sejenak demi menjaga perasaan sahabat meskipun tidak berniat ikut melanggar.\",\"delta\":{\"tabayyun\":-5,\"mahabbah\":0,\"prinsip\":-25},\"feedback\":\"Memasuki lingkungan berisiko tinggi sangat rentan menyeret seseorang pada pelanggaran norma, hukum, dan pergaulan bebas.\",\"nextStep\":1}]},{\"id\":\"s2\",\"scene\":\"Babak 2 — Mencegah Terjadinya Kekerasan\",\"narasi\":\"Anda mengetahui rencana bentrokan antarpelajar benar-benar akan berlangsung pada sore hari.\",\"choices\":[{\"label\":\"A. Segera melaporkan informasi tersebut secara rahasia kepada Guru BK atau Pembina Kesiswaan guna mencegah jatuhnya korban.\",\"delta\":{\"tabayyun\":25,\"mahabbah\":25,\"prinsip\":25},\"feedback\":\"Langkah pencegahan yang menyelamatkan keselamatan jiwa sahabat maupun pihak lain dari bahaya serius.\",\"nextStep\":2},{\"label\":\"B. Memilih diam karena khawatir disebut sebagai pengadu oleh rekan sejawat.\",\"delta\":{\"tabayyun\":0,\"mahabbah\":-15,\"prinsip\":-15},\"feedback\":\"Membiarkan bahaya fisik menimpa sahabat bukanlah bentuk kesetiaan, melainkan kelalaian menjaga keselamatan sesama.\"}]},{\"id\":\"s3\",\"scene\":\"Babak 3 — Mengajak pada Kegiatan Positif\",\"narasi\":\"Keesokan harinya ketegangan berhasil diredam oleh pihak sekolah, dan sahabat Anda tampak cemas.\",\"choices\":[{\"label\":\"A. Mengajaknya bergabung dalam kegiatan positif seperti olahraga sekolah, organisasi kerohanian, atau kelompok belajar.\",\"delta\":{\"tabayyun\":15,\"mahabbah\":25,\"prinsip\":15},\"feedback\":\"Dakwah melalui keteladanan nyata memberi alternatif lingkungan sehat bagi rekan sebaya.\"},{\"label\":\"B. Memutus seluruh komunikasi dan menjauhinya secara permanen.\",\"delta\":{\"tabayyun\":0,\"mahabbah\":-15,\"prinsip\":5},\"feedback\":\"Ajaran Islam membimbing kita menjauhi perbuatan buruknya, seraya tetap membuka jalan kebaikan bagi pelakunya.\"}]}]}",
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
          "dataJson": "{\"title\":\"Toleransi Kerja Kelompok dan Jadwal Ibadah\",\"materiIds\":[\"MAT-XII-06\",\"MAT-XI-06\"],\"babLabel\":\"Kelas XII Bab 6 (Moderasi Beragama) & Kelas XI Bab 6 (Toleransi)\",\"intro\":\"Kelompok proyek Anda beranggotakan peserta didik Muslim dan non-Muslim. Penentuan jadwal diskusi kelompok bersinggungan dengan waktu shalat Ashar serta agenda peribadatan rekan yang berbeda keyakinan.\",\"dalil\":\"QS. Al-Kafirun [109]: 6 & QS. Al-Mumtahanah [60]: 8 — Berlaku adil, santun, dan menghormati keyakinan sesama tanpa mencampuradukkan akidah.\",\"steps\":[{\"id\":\"s1\",\"scene\":\"Babak 1 — Menyusun Jadwal Diskusi yang Adil\",\"narasi\":\"Rekan non-Muslim memohon agar pertemuan akhir pekan dimulai setelah jadwal ibadah paginya selesai.\",\"choices\":[{\"label\":\"A. Menyepakati jadwal musyawarah yang memberi kesempatan ibadah bagi setiap anggota (termasuk jeda waktu shalat).\",\"delta\":{\"tabayyun\":20,\"mahabbah\":25,\"prinsip\":25},\"feedback\":\"Keadilan sosial dan penghormatan terhadap hak beribadah merupakan wujud nyata Islam Rahmatan lil ‘Alamin.\",\"nextStep\":1},{\"label\":\"B. Menetapkan jadwal sepihak sesuai kepentingan mayoritas kelompok tanpa memberi ruang penyesuaian.\",\"delta\":{\"tabayyun\":0,\"mahabbah\":-20,\"prinsip\":-10},\"feedback\":\"Mengabaikan hak ibadah rekan lain tidak selaras dengan prinsip keadilan dan toleransi dalam Islam.\",\"nextStep\":1}]},{\"id\":\"s2\",\"scene\":\"Babak 2 — Batas Akidah dan Toleransi Muamalah\",\"narasi\":\"Dalam rangkaian kegiatan sekolah lintas budaya, muncul gagasan pembacaan doa bersama dengan mencampurkan tata cara ritual agama yang berbeda.\",\"choices\":[{\"label\":\"A. Menyampaikan secara santun prinsip \\\"Lakum dīnukum wa liya dīn\\\": tetap menghormati kebersamaan sosial, namun berdoa sesuai ajaran agama masing-masing.\",\"delta\":{\"tabayyun\":25,\"mahabbah\":20,\"prinsip\":30},\"feedback\":\"Sangat tepat. Moderasi beragama memelihara kemurnian akidah sekaligus menjaga kerukunan hidup bermasyarakat.\",\"nextStep\":2},{\"label\":\"B. Membatalkan kerja kelompok secara sepihak dengan nada menuduh.\",\"delta\":{\"tabayyun\":-10,\"mahabbah\":-20,\"prinsip\":5},\"feedback\":\"Pendekatan yang kaku dan keras dapat merusak harmoni padahal dialog yang santun sangat memungkinkan.\"}]},{\"id\":\"s3\",\"scene\":\"Babak 3 — Kolaborasi Karya Terbaik\",\"narasi\":\"Proyek berhasil diselesaikan tepat waktu dengan hasil yang memuaskan seluruh anggota tim.\",\"choices\":[{\"label\":\"A. Memberikan apresiasi yang objektif atas kontribusi setiap anggota kelompok.\",\"delta\":{\"tabayyun\":20,\"mahabbah\":25,\"prinsip\":15},\"feedback\":\"Sikap amanah, adil, dan menghargai sesama warga bangsa adalah karakter utama pelajar Pancasila dan KBC.\"},{\"label\":\"B. Mengakui seluruh hasil kerja kelompok sebagai prestasi pribadi semata.\",\"delta\":{\"tabayyun\":-15,\"mahabbah\":-15,\"prinsip\":-15},\"feedback\":\"Menghilangkan kontribusi orang lain bertentangan dengan nilai kejujuran.\"}]}]}",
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
          "dataJson": "{\"title\":\"6 Fardhu (Rukun) Wudhu Secara Tertib\",\"animType\":\"wudhu\",\"audioUrl\":\"audio/niat-wudhu.mp3\",\"audioLabel\":\"Putar Niat Wudhu (Tempo Tenang 0.78× + Kaidah Tajwid)\",\"info\":\"Ketuk langkah secara berurutan dari nomor 1 hingga 6 dan perhatikan animasi peragaan orang berwudhu. Panduan Tajwid Niat: Mad Wajib Muttashil 4–5 harakat pada الْوُضُوْءَ • Idgham Bilaghunnah pada فَرْضًا لِلّٰهِ (dibaca fardhal-lillāhi, tanpa bunyi \\\"n\\\") • Lam Jalalah Tarqiq tipis pada لِلّٰهِ.\",\"steps\":[\"Niat berwudhu di dalam hati bersamaan membasuh muka\",\"Membasuh seluruh wajah (dari batas rambut dahi ke dagu dan antar telinga)\",\"Membasuh kedua tangan hingga melewati siku\",\"Mengusap sebagian kepala dengan air suci\",\"Membasuh kedua kaki hingga di atas mata kaki\",\"Tertib (melaksanakan seluruh rukun secara berurutan tanpa tertukar)\"]}",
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
          "dataJson": "{\"title\":\"Urutan 8 Tahap Inti Pelaksanaan Shalat Fardhu\",\"animType\":\"shalat\",\"audioUrl\":\"audio/niat-shalat-dzuhur.mp3\",\"audioLabel\":\"Putar Niat Shalat Wajib (Audio Arab Faseh)\",\"info\":\"Susun gerakan rukun shalat dari berdiri hingga salam sambil melihat animasi gerakannya.\",\"steps\":[\"Berdiri tegak menghadap kiblat dan berniat shalat di dalam hati\",\"Takbiratul Ihram dengan mengangkat kedua tangan mengucap \\\"Allāhu Akbar\\\"\",\"Bersedekap dan membaca Surah Al-Fatihah dengan tartil\",\"Rukuk membungkuk 90° dengan thuma’ninah (kedua tangan menggenggam lutut)\",\"I‘tidal bangun berdiri tegak kembali setelah rukuk dengan tenang\",\"Sujud dua kali dengan menempelkan dahi, hidung, tangan, lutut, dan ujung jari kaki\",\"Duduk Tasyahud Akhir serta membaca shalawat kepada Nabi Muhammad Saw.\",\"Mengucapkan Salam dengan menoleh ke kanan dan ke kiri\"]}",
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
          "dataJson": "{\"title\":\"4 Tahap Kewajiban Pengurusan Jenazah Muslim\",\"animType\":\"jenazah\",\"audioUrl\":\"audio/niat-shalat-jenazah.mp3\",\"audioLabel\":\"Putar Niat Shalat Jenazah (Audio Arab Faseh)\",\"info\":\"Susun urutan fardhu kifayah pengurusan jenazah muslim serta amati animasi posisi imam.\",\"steps\":[\"Memandikan jenazah dengan air suci serta menutup auratnya\",\"Mengkafani jenazah (3 helai untuk laki-laki atau 5 helai untuk perempuan)\",\"Menyalatkan jenazah (4 kali takbir tanpa rukuk dan tanpa sujud)\",\"Menguburkan jenazah di liang lahat dengan posisi menghadap kiblat\"]}",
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
          "dataJson": "{\"title\":\"5 Rukun Dua Khutbah Jumat\",\"animType\":\"khutbah\",\"audioUrl\":\"audio/niat-shalat-jumat.mp3\",\"audioLabel\":\"Putar Niat Shalat Jumat (Audio Arab Faseh)\",\"info\":\"Susunlah 5 rukun khutbah Jumat yang wajib dipenuhi khatib agar shalat Jumat sah.\",\"steps\":[\"Membaca hamdalah (pujian kepada Allah Swt.) pada kedua khutbah\",\"Membaca shalawat kepada Nabi Muhammad Saw. pada kedua khutbah\",\"Berwasiat ketakwaan kepada jamaah pada kedua khutbah\",\"Membaca satu ayat suci Al-Qur’an pada salah satu khutbah\",\"Membaca doa bagi kaum mukminin pada khutbah kedua\"]}",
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
          "dataJson": "{\"title\":\"5 Rukun Sah Pernikahan Menurut Islam\",\"animType\":\"nikah\",\"audioUrl\":\"\",\"audioLabel\":\"\",\"info\":\"Susunlah 5 rukun wajib dalam pelaksanaan akad nikah sesuai tuntunan syariat Islam.\",\"steps\":[\"Calon suami (muslim, memenuhi syarat syar‘i, dan bukan mahram)\",\"Calon istri (memenuhi syarat syar‘i dan tidak dalam masa iddah)\",\"Wali nikah (wali nasab yang sah dari pihak mempelai perempuan)\",\"Dua orang saksi yang adil (muslim, baligh, dan berakal sehat)\",\"Ijab dan Qabul (ucapan serah terima akad nikah dalam satu majelis)\"]}",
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
          "dataJson": "{\"animType\":\"wudhu\",\"kasus\":\"Ahmad kehabisan air bersih lalu berwudhu menggunakan air teh hangat manis sebelum melaksanakan shalat Dzuhur.\",\"opsi\":[\"Sah Wudhunya\",\"Tidak Sah (Wajib Mengulang)\",\"Makruh tetapi Sah\",\"Sunnah Dilakukan\"],\"correctIdx\":1,\"alasan\":\"Tidak Sah. Syarat sah wudhu adalah menggunakan air mutlak (suci dan menyucikan). Air teh telah berubah sifat sehingga tidak lagi menyucikan.\"}",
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
          "dataJson": "{\"animType\":\"jenazah\",\"kasus\":\"Saat menyalatkan jenazah perempuan, imam berdiri lurus di bagian kepala jenazah sama seperti jenazah laki-laki.\",\"opsi\":[\"Tetap Sah namun Kurang Sesuai Sunnah Posisi\",\"Otomatis Batal Shalatnya\",\"Haram Dilakukan\",\"Wajib Sujud Sahwi\"],\"correctIdx\":0,\"alasan\":\"Shalat tetap sah, namun menurut tuntunan sunnah Kemenag RI, posisi imam jenazah perempuan berada sejajar pinggang/perut, sedangkan jenazah laki-laki sejajar kepala.\"}",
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
          "dataJson": "{\"animType\":\"khutbah\",\"kasus\":\"Pada Khutbah Jumat, khatib menyampaikan ceramah selama 15 menit, tetapi lupa membaca satu ayat Al-Qur’an dan doa kaum mukminin di khutbah kedua.\",\"opsi\":[\"Sah Khutbahnya\",\"Tidak Sah Khutbahnya\",\"Makruh Saja\",\"Cukup Diganti Istighfar\"],\"correctIdx\":1,\"alasan\":\"Tidak Sah karena membaca ayat Al-Qur’an serta doa untuk kaum mukminin pada khutbah kedua merupakan Rukun Khutbah.\"}",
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
          "dataJson": "{\"animType\":\"tayamum\",\"kasus\":\"Ketika sakit berat dan dilarang dokter menyentuh air, Budi bertayamum memakai debu suci pada wajah serta kedua tangan.\",\"opsi\":[\"Batal karena wajib menunggu air\",\"Sah sebagai Rukhsah Syariat\",\"Makruh berat\",\"Hanya berlaku saat safar\"],\"correctIdx\":1,\"alasan\":\"Sah sebagai rukhsah (keringanan syariat) bagi orang sakit yang berisiko membahayakan kesehatannya bila terkena air.\"}",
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
          "dataJson": "{\"animType\":\"nikah\",\"kasus\":\"Acara akad nikah tetap dilaksanakan dengan ayah kandung sebagai wali, namun hanya dihadiri seorang saksi karena saksi kedua tidak hadir.\",\"opsi\":[\"Sah bila didokumentasikan video\",\"Tidak Sah karena kurang rukun dua saksi\",\"Sah bersyarat\",\"Boleh disusulkan esok hari\"],\"correctIdx\":1,\"alasan\":\"Tidak Sah. Rukun nikah mensyaratkan kehadiran minimal dua orang saksi yang adil pada saat pengucapan ijab qabul.\"}",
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
          "dataJson": "{\"animType\":\"shalat\",\"kasus\":\"Dalam shalat Dzuhur, seseorang melakukan gerakan rukuk terlalu cepat tanpa berhenti sejenak (tanpa thuma’ninah).\",\"opsi\":[\"Tetap Sah\",\"Tidak Sah (Kurang Rukun Thuma’ninah)\",\"Sunnah Diulangi\",\"Cukup Beristighfar\"],\"correctIdx\":1,\"alasan\":\"Tidak Sah karena thuma’ninah (tenang sejenak seukuran membaca subhanallah) termasuk rukun pada rukuk, i‘tidal, sujud, dan duduk di antara dua sujud.\"}",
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
          "dataJson": "{\"title\":\"Kasus 1 (Dasar): Istri, 1 Anak Laki-laki & 1 Anak Perempuan\",\"cerita\":\"Bapak Fulan wafat meninggalkan harta Rp 200.000.000, biaya pemakaman Rp 10.000.000, dan utang Rp 30.000.000. Ahli waris terdiri atas Istri, 1 Anak Laki-laki, dan 1 Anak Perempuan.\",\"totalHarta\":200000000,\"biayaTajhiz\":10000000,\"hutang\":30000000,\"wasiat\":0,\"dalil\":\"QS. An-Nisa’ [4]: 12 (Istri memperoleh 1/8 karena ada keturunan) & QS. An-Nisa’ [4]: 11 (Anak laki-laki dan perempuan menerima sisa Ashabah dengan perbandingan 2 : 1).\",\"heirs\":[{\"id\":\"istri\",\"label\":\"Istri\",\"correctShare\":\"1/8\",\"numFraction\":0.125,\"role\":\"furudh\",\"explain\":\"Mendapat bagian pasti 1/8 karena pewaris memiliki anak.\"},{\"id\":\"anak_lk\",\"label\":\"1 Anak Laki-laki\",\"correctShare\":\"Ashabah 2:1\",\"isAshabah\":true,\"weight\":2,\"role\":\"ashabah\",\"explain\":\"Menerima sisa harta bersama anak perempuan dengan rasio 2 bagian.\"},{\"id\":\"anak_pr\",\"label\":\"1 Anak Perempuan\",\"correctShare\":\"Ashabah 2:1\",\"isAshabah\":true,\"weight\":1,\"role\":\"ashabah\",\"explain\":\"Menjadi Ashabah bil Ghair bersama saudara laki-laki (1 bagian).\"}]}",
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
          "dataJson": "{\"title\":\"Kasus 2: Suami & 1 Anak Perempuan Tunggal\",\"cerita\":\"Ibu Fulanah wafat meninggalkan harta bersih Rp 120.000.000 tanpa utang dan wasiat. Ahli waris yang ada ialah Suami dan 1 Anak Perempuan tunggal.\",\"totalHarta\":120000000,\"biayaTajhiz\":0,\"hutang\":0,\"wasiat\":0,\"dalil\":\"QS. An-Nisa’ [4]: 12 (Suami 1/4 karena ada anak) & QS. An-Nisa’ [4]: 11 (1 Anak Perempuan tunggal mendapat 1/2).\",\"heirs\":[{\"id\":\"suami\",\"label\":\"Suami\",\"correctShare\":\"1/4\",\"numFraction\":0.25,\"role\":\"furudh\",\"explain\":\"Suami memperoleh 1/4 karena pewaris memiliki keturunan.\"},{\"id\":\"anak_pr\",\"label\":\"1 Anak Perempuan\",\"correctShare\":\"1/2\",\"numFraction\":0.5,\"role\":\"furudh\",\"explain\":\"Anak perempuan tunggal (tanpa saudara laki-laki) memperoleh bagian pasti 1/2.\"}]}",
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
          "dataJson": "{\"title\":\"Kasus 3 (Uji Hijab): Istri, Ibu, 1 Anak Laki-laki & Saudara Laki-laki Kandung\",\"cerita\":\"Pewaris wafat meninggalkan harta bersih Rp 240.000.000. Ahli waris terdiri atas Istri, Ibu, 1 Anak Laki-laki, dan 1 Saudara Laki-laki Kandung.\",\"totalHarta\":240000000,\"biayaTajhiz\":0,\"hutang\":0,\"wasiat\":0,\"dalil\":\"Keberadaan Anak Laki-laki menghijab (menghalangi) Saudara Laki-laki Kandung secara penuh (Hijab Hirman), sedangkan Ibu mendapat 1/6 dan Istri 1/8.\",\"heirs\":[{\"id\":\"istri\",\"label\":\"Istri\",\"correctShare\":\"1/8\",\"numFraction\":0.125,\"role\":\"furudh\",\"explain\":\"Istri mendapat 1/8 karena pewaris memiliki anak.\"},{\"id\":\"ibu\",\"label\":\"Ibu Kandung\",\"correctShare\":\"1/6\",\"numFraction\":0.16666666666666666,\"role\":\"furudh\",\"explain\":\"Ibu mendapat 1/6 karena pewaris meninggalkan anak.\"},{\"id\":\"anak_lk\",\"label\":\"1 Anak Laki-laki\",\"correctShare\":\"Ashabah\",\"isAshabah\":true,\"weight\":1,\"role\":\"ashabah\",\"explain\":\"Mengambil seluruh sisa harta sesudah bagian pasti 1/8 dan 1/6.\"},{\"id\":\"sdr_lk\",\"label\":\"Saudara Laki-laki Kandung\",\"correctShare\":\"Mahjub (Terhalang)\",\"numFraction\":0,\"role\":\"mahjub\",\"explain\":\"Terhalang penuh (Mahjub) karena adanya Anak Laki-laki kandung.\"}]}",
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
          "dataJson": "{\"title\":\"Kasus 4: Suami & 2 Anak Perempuan (Tanpa Anak Laki-laki)\",\"cerita\":\"Ibu Rina wafat meninggalkan harta Rp 150.000.000, biaya pemakaman Rp 6.000.000, serta utang Rp 24.000.000 (harta bersih Rp 120.000.000). Ahli waris: Suami dan 2 Anak Perempuan.\",\"totalHarta\":150000000,\"biayaTajhiz\":6000000,\"hutang\":24000000,\"wasiat\":0,\"dalil\":\"QS. An-Nisa’ [4]: 11–12 — Suami mendapat 1/4, dan dua orang anak perempuan atau lebih mendapat bagian bersama 2/3.\",\"heirs\":[{\"id\":\"suami\",\"label\":\"Suami\",\"correctShare\":\"1/4\",\"numFraction\":0.25,\"role\":\"furudh\",\"explain\":\"Suami memperoleh 1/4 karena terdapat keturunan.\"},{\"id\":\"2_anak_pr\",\"label\":\"2 Anak Perempuan (Bersama)\",\"correctShare\":\"2/3\",\"numFraction\":0.6666666666666666,\"role\":\"furudh\",\"explain\":\"Dua anak perempuan tanpa saudara laki-laki memperoleh total 2/3.\"}]}",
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
          "dataJson": "{\"transaksi\":\"Nasabah menitipkan dana pada Bank Syariah melalui rekening tabungan murni tanpa mempersyaratkan imbalan di muka.\",\"correct\":\"Wadi’ah\",\"explain\":\"Wadi‘ah adalah akad penitipan dana/barang di mana bank menjaga amanah serta diperkenankan memberi bonus sukarela.\"}",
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
          "dataJson": "{\"transaksi\":\"Anggota Koperasi Syariah membeli kendaraan melalui pembiayaan: harga perolehan Rp20.000.000 dijual Rp23.000.000 secara angsuran dengan margin transparan.\",\"correct\":\"Murabahah\",\"explain\":\"Murabahah ialah akad jual beli dengan menyampaikan harga pokok ditambah margin keuntungan yang disepakati bersama sejak awal.\"}",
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
          "dataJson": "{\"transaksi\":\"Bank Syariah menyalurkan modal usaha 100% kepada pelaku UMKM, sementara pengelola menyumbangkan keahliannya dengan nisbah bagi hasil 60:40.\",\"correct\":\"Mudharabah\",\"explain\":\"Mudharabah ialah kerja sama usaha di mana pemilik dana menanggung 100% modal dan pengelola menjalankan operasional usaha.\"}",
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
          "dataJson": "{\"transaksi\":\"Dua mitra usaha bersama Bank Syariah masing-masing menyertakan modal patungan untuk membangun perumahan syariah dengan bagi hasil sesuai porsi modal.\",\"correct\":\"Musyarakah\",\"explain\":\"Musyarakah merupakan perkongsian dua pihak atau lebih yang bersama-sama menyertakan modal dan mengelola usaha.\"}",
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
          "dataJson": "{\"transaksi\":\"Pinjaman dana tunai Rp5.000.000 yang mewajibkan pengembalian Rp6.000.000 disertai denda bunga harian apabila terlambat melunasi.\",\"correct\":\"Riba / Terlarang\",\"explain\":\"Riba Nasi’ah — tambahan nilai yang dipersyaratkan pada pinjaman uang tunai tanpa transaksi riil dilarang tegas dalam syariat Islam.\"}",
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
          "dataJson": "{\"transaksi\":\"Asuransi Syariah mengumpulkan iuran peserta sebagai dana tolong-menolong (tabarru’) guna membantu peserta lain yang tertimpa musibah.\",\"correct\":\"Takaful / Tabarru’\",\"explain\":\"Prinsip Asuransi Syariah ialah saling menanggung risiko antarpeserta lewat akad tabarru’ (hibah tolong-menolong) yang bebas riba.\"}",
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
          "dataJson": "{\"wilayah\":\"Pulau Jawa (Demak & Tuban)\",\"era\":\"Abad ke-15–16 M (Kelas X Bab 10)\",\"tokoh\":\"Sunan Kalijaga (Raden Said)\",\"strategi\":\"Dakwah kultural melalui pertunjukan wayang, tembang Ilir-ilir, serta akulturasi budaya lokal tanpa pemaksaan.\",\"karya\":\"Media seni wayang bernilai tauhid & tembang suluk Nusantara\"}",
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
          "dataJson": "{\"wilayah\":\"Kesultanan Aceh Darussalam\",\"era\":\"Abad ke-17 M (Kelas X Bab 10)\",\"tokoh\":\"Syekh Abdurrauf As-Singkili\",\"strategi\":\"Mufti kesultanan yang mendamaikan perbedaan paham keagamaan secara santun dan menerjemahkan tafsir Al-Qur’an.\",\"karya\":\"Tafsir Tarjuman al-Mustafid (tafsir Melayu-Jawi pertama lengkap 30 juz)\"}",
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
          "dataJson": "{\"wilayah\":\"Kalimantan Selatan (Banjar)\",\"era\":\"Abad ke-18 M (Kelas XI Bab 5)\",\"tokoh\":\"Syekh Muhammad Arsyad Al-Banjari\",\"strategi\":\"Pengajaran fikih secara sistematis dan pembenahan sistem peradilan syariat Islam di Kesultanan Banjar.\",\"karya\":\"Kitab Sabilal Muhtadin (rujukan fikih mazhab Syafi‘i di Asia Tenggara)\"}",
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
          "dataJson": "{\"wilayah\":\"Banten & Haramain (Makkah)\",\"era\":\"Abad ke-19 M (Kelas XI Bab 5)\",\"tokoh\":\"Syekh Nawawi Al-Bantani\",\"strategi\":\"Mahaguru Masjidil Haram asal Banten yang mendidik ulama-ulama besar Nusantara serta melahirkan ratusan karya ilmiah.\",\"karya\":\"Tafsir Marah Labid (Al-Munir), Nihayatuz Zain, dan lebih dari 100 kitab Arab\"}",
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
          "dataJson": "{\"wilayah\":\"Jawa Timur (Jombang)\",\"era\":\"Awal Abad ke-20 M (Kelas XI Bab 5)\",\"tokoh\":\"KH. Hasyim Asy‘ari\",\"strategi\":\"Penguatan jaringan pesantren, adab menuntut ilmu, serta Resolusi Jihad membela kemerdekaan tanah air.\",\"karya\":\"Kitab Adabul ‘Alim wal Muta‘allim & pendiri Nahdlatul Ulama (1926)\"}",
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
          "dataJson": "{\"wilayah\":\"Yogyakarta (Kauman)\",\"era\":\"Awal Abad ke-20 M (Kelas XI Bab 5)\",\"tokoh\":\"KH. Ahmad Dahlan\",\"strategi\":\"Pembaruan pendidikan Islam modern (sekolah, rumah sakit, teologi Al-Ma‘un aksi sosial nyata).\",\"karya\":\"Gerakan Islam Berkemajuan & pendiri Muhammadiyah (1912)\"}",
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
          "dataJson": "{\"q\":\"Makna istilah \\\"Fastabiqul Khairat\\\" dalam QS. Al-Maidah [5]: 48 adalah...\",\"opsi\":[\"Berlomba-lomba dalam berbuat kebaikan\",\"Menunggu rekan lain berhasil dahulu\",\"Memamerkan amal di media sosial\",\"Menunda pekerjaan hingga tenggat waktu\"],\"ans\":0,\"info\":\"Fastabiqul khairat berarti berlomba dalam kebaikan dengan etos kerja bersungguh-sungguh.\"}",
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
          "dataJson": "{\"q\":\"Dalam konsep Syu‘abul Iman, iman terwujud pada tiga dimensi utama yaitu...\",\"opsi\":[\"Keyakinan hati, ucapan lisan, dan perbuatan nyata\",\"Hafalan teori tanpa pengamalan\",\"Kekayaan materi semata\",\"Status sosial masyarakat\"],\"ans\":0,\"info\":\"Iman yang sempurna memadukan tashdiq bil qalbi, iqrar bil lisan, dan amal bil arkan.\"}",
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
          "dataJson": "{\"q\":\"Menceritakan amal kebaikan agar didengar dan dipuji sesama disebut penyakit hati...\",\"opsi\":[\"Sum‘ah\",\"Qana‘ah\",\"Tawadhu‘\",\"Tawakal\"],\"ans\":0,\"info\":\"Riya’ memperlihatkan amal agar dilihat, sedangkan Sum‘ah menceritakan amal agar didengar orang lain.\"}",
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
          "dataJson": "{\"q\":\"Akad jual beli pada perbankan syariah dengan menyebutkan harga pokok beserta margin keuntungan di awal disebut...\",\"opsi\":[\"Murabahah\",\"Riba Fadhl\",\"Maisir\",\"Gharar\"],\"ans\":0,\"info\":\"Murabahah berlandaskan kejujuran harga pokok ditambah margin keuntungan yang disepakati.\"}",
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
          "dataJson": "{\"q\":\"Firman Allah Swt. \\\"Wa lā taqrabuz-zinā\\\" (QS. Al-Isra’: 32) mengandung hikmah...\",\"opsi\":[\"Menutup seluruh pintu yang mengarah pada pergaulan bebas & zina\",\"Membatasi kegiatan belajar kelompok\",\"Melarang keikutsertaan organisasi sekolah\",\"Menolak interaksi sosial yang sehat\"],\"ans\":0,\"info\":\"Syariat mencegah sebelum kerusakan terjadi melalui penjagaan pandangan dan adab pergaulan.\"}",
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
          "dataJson": "{\"q\":\"Strategi dakwah damai Walisongo yang paling menonjol di Pulau Jawa ialah...\",\"opsi\":[\"Pendekatan kultural melalui seni budaya dan keteladanan akhlak\",\"Ekspansi militer antarkerajaan\",\"Penghapusan seluruh adat sopan santun\",\"Pemaksaan keyakinan kepada penduduk\"],\"ans\":0,\"info\":\"Walisongo memadukan dakwah bil hikmah dengan kearifan budaya setempat secara ramah.\"}",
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
          "dataJson": "{\"q\":\"Ciri golongan \\\"Ulul Albab\\\" menurut QS. Ali ‘Imran [3]: 190–191 adalah memadukan...\",\"opsi\":[\"Zikir mengingat Allah & pikir kritis terhadap alam/IPTEK\",\"Hafalan tanpa penalaran sebab akibat\",\"Kekayaan tanpa kepedulian sosial\",\"Debat tanpa bukti ilmiah\"],\"ans\":0,\"info\":\"Ulul Albab mengintegrasikan spiritualitas zikir dan tafakur ilmiah bagi kemaslahatan.\"}",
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
          "dataJson": "{\"q\":\"Memenuhi janji serta menjaga rahasia aib sesama pelajar mencerminkan sifat...\",\"opsi\":[\"Amanah dan Wafa’ bil ‘Ahd\",\"Takabur\",\"Hasad\",\"Israf\"],\"ans\":0,\"info\":\"Menepati janji merupakan bukti nyata keimanan yang dimintai pertanggungjawaban kelak (QS. Al-Isra’: 34).\"}",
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
          "dataJson": "{\"q\":\"Tujuan utama syariat Islam melarang perkelahian pelajar, khamr, serta narkoba adalah menjaga...\",\"opsi\":[\"Keselamatan jiwa (hifdzun nafs) & kejernihan akal (hifdzul aql)\",\"Popularitas pergaulan\",\"Kebebasan tanpa aturan\",\"Persaingan fisik antarsekolah\"],\"ans\":0,\"info\":\"Menjaga jiwa dan akal termasuk pokok kemaslahatan utama (maqashid syariah) bagi generasi muda.\"}",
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
          "dataJson": "{\"q\":\"Manakah yang BUKAN termasuk rukun dua khutbah Jumat?\",\"opsi\":[\"Membaca pantun hiburan selama dua puluh menit\",\"Membaca hamdalah di kedua khutbah\",\"Bershalawat kepada Nabi Muhammad Saw.\",\"Berwasiat takwa serta membaca ayat Al-Qur’an\"],\"ans\":0,\"info\":\"Lima rukun khutbah Jumat meliputi hamdalah, shalawat, wasiat takwa, membaca ayat Al-Qur’an, dan doa mukminin.\"}",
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
          "dataJson": "{\"q\":\"Ulama asal Banten abad ke-19 M yang menjadi pengajar besar di Masjidil Haram dan menulis lebih dari 100 kitab Arab adalah...\",\"opsi\":[\"Syekh Nawawi Al-Bantani\",\"Sunan Giri\",\"Sultan Agung\",\"Raden Fatah\"],\"ans\":0,\"info\":\"Syekh Nawawi Al-Bantani mendapat gelar Sayyid Ulama al-Hijaz atas kontribusi keilmuannya di kancah dunia.\"}",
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
          "dataJson": "{\"q\":\"Menurut QS. Al-Maidah [5]: 32, memelihara satu kehidupan manusia tanpa hak bernilai seperti...\",\"opsi\":[\"Memelihara kehidupan seluruh manusia\",\"Sekadar tugas petugas keamanan\",\"Tindakan yang biasa saja\",\"Kewajiban bagi pejabat daerah\"],\"ans\":0,\"info\":\"Islam menjunjung tinggi martabat setiap nyawa manusia dan melarang keras segala bentuk kekerasan.\"}",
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
          "dataJson": "{\"q\":\"Sikap utama seorang pelajar Muslim saat menerima informasi viral di grup WhatsApp adalah...\",\"opsi\":[\"Melakukan tabayyun terhadap sumber & kebenarannya sebelum membagikan\",\"Langsung meneruskan agar menjadi yang tercepat\",\"Menambahkan komentar sindiran tanpa bukti\",\"Mengunggah ulang tanpa membaca isi berita\"],\"ans\":0,\"info\":\"QS. Al-Hujurat: 6 mewajibkan tabayyun agar kita tidak menimpakan mudarat kepada pihak lain.\"}",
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
          "dataJson": "{\"q\":\"Dalam ketentuan pernikahan Islam, rukun nikah berjumlah lima. Siapakah wali utama mempelai perempuan?\",\"opsi\":[\"Ayah kandung (wali nasab yang sah sesuai urutan syariat)\",\"Ketua lingkungan meski ayah masih hidup\",\"Teman akrab sekolah\",\"Salah seorang tamu undangan\"],\"ans\":0,\"info\":\"Wali nasab terdekat yang sah ialah ayah kandung; wali hakim hanya berlaku apabila wali nasab berhalangan syar‘i.\"}",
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
          "dataJson": "{\"q\":\"Kalimat istirja’ (\\\"Innā lillāhi wa innā ilaihi rāji‘ūn\\\") saat menghadapi musibah mencerminkan sikap...\",\"opsi\":[\"Kesabaran aktif dan pengakuan bahwa segala sesuatu milik Allah Swt.\",\"Putus asa dari rahmat Allah Swt.\",\"Kemarahan terhadap keadaan\",\"Menyalahkan orang lain atas musibah\"],\"ans\":0,\"info\":\"QS. Al-Baqarah [2]: 156 menegaskan ciri orang sabar yang mengembalikan setiap ujian dengan husnuzan kepada Allah Swt.\"}",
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
          "dataJson": "{\"q\":\"Apabila pewaris wafat meninggalkan seorang istri dan seorang anak laki-laki, bagian pasti (furudh) istri adalah...\",\"opsi\":[\"1/8 dari harta waris bersih\",\"1/2 dari harta waris bersih\",\"1/4 dari harta waris bersih\",\"2/3 dari harta waris bersih\"],\"ans\":0,\"info\":\"QS. An-Nisa’ [4]: 12: istri memperoleh 1/8 apabila pewaris meninggalkan anak, dan 1/4 apabila tidak ada anak.\"}",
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
          "dataJson": "{\"q\":\"Ahli waris yang terhalang hak warisnya karena keberadaan ahli waris yang lebih dekat disebut...\",\"opsi\":[\"Mahjub\",\"Ashabah\",\"Dzawil Furudh\",\"Kalalah\"],\"ans\":0,\"info\":\"Contohnya saudara laki-laki kandung menjadi Mahjub apabila pewaris memiliki anak laki-laki.\"}",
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
          "dataJson": "{\"q\":\"Menjaga keseimbangan antara komitmen kebangsaan, toleransi, anti-kekerasan, serta penghargaan budaya lokal disebut...\",\"opsi\":[\"Moderasi Beragama (Wasathiyah)\",\"Ekstremisme (Ghuluw)\",\"Sekularisme\",\"Fanatisme sempit\"],\"ans\":0,\"info\":\"Wasathiyah ialah sikap beragama jalan tengah yang adil, santun, dan merawat persatuan Indonesia.\"}",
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
          "dataJson": "{\"q\":\"Berikut merupakan saluran damai penyebaran Islam awal di Nusantara, KECUALI...\",\"opsi\":[\"Penaklukan paksa disertai perampasan hak penduduk\",\"Perdagangan jujur di pelabuhan pesisir\",\"Perkawinan dan pembentukan keluarga Muslim\",\"Pendidikan pesantren serta pendekatan seni budaya\"],\"ans\":0,\"info\":\"Islam masuk ke Indonesia melalui dakwah damai perdagangan, perkawinan, tasawuf, pendidikan, dan seni budaya.\"}",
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
          "dataJson": "{\"q\":\"Perasaan takut melanggar larangan Allah Swt. yang seimbang dengan harapan akan rahmat-Nya dikenal sebagai...\",\"opsi\":[\"Khauf dan Raja’\",\"Riya’ dan Sum‘ah\",\"Hasad dan Ghadhab\",\"Israf dan Tabdzir\"],\"ans\":0,\"info\":\"Khauf mencegah kemaksiatan, sedangkan raja’ menjaga optimisme berikhtiar dan berdoa.\"}",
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
          "dataJson": "{\"q\":\"Langkah tuntunan Rasulullah Saw. untuk meredam kemarahan (ghadhab) yang memuncak adalah...\",\"opsi\":[\"Mengucapkan ta‘awudz, menahan ucapan, mengubah posisi/duduk, lalu berwudhu\",\"Memukul meja agar diperhatikan teman\",\"Melampiaskan amarah lewat media sosial\",\"Menyimpan dendam berkepanjangan\"],\"ans\":0,\"info\":\"Mujahadah an-nafs menenangkan emosi sesaat dengan dzikir, perubahan posisi tubuh, dan air wudhu.\"}",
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
          "dataJson": "{\"q\":\"Dalam Al-Kulliyatu Al-Khamsah (Maqashid Syariah), kewajiban melindungi akal sehat dari khamr dan narkotika disebut...\",\"opsi\":[\"Hifdzul-‘Aql\",\"Hifdzul-Mal\",\"Hifdzud-Din\",\"Hifdzun-Nasl\"],\"ans\":0,\"info\":\"Lima prinsip dasar syariat meliputi Hifdzud-Din (agama), Hifdzun-Nafs (jiwa), Hifdzul-‘Aql (akal), Hifdzun-Nasl (keturunan), dan Hifdzul-Mal (harta).\"}",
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
          "dataJson": "{\"q\":\"Menjaga kesucian kehormatan diri dari perbuatan tercela meski ada peluang melakukannya disebut...\",\"opsi\":[\"‘Iffah\",\"Ghibah\",\"Takabur\",\"Sum‘ah\"],\"ans\":0,\"info\":\"‘Iffah dan muru’ah menjaga martabat seorang mukmin tetap luhur dalam pergaulan maupun kesendirian.\"}",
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
          "dataJson": "{\"q\":\"Tokoh pembaru Islam masa modern di Mesir yang menegaskan keselarasan wahyu Islam dengan akal dan sains adalah...\",\"opsi\":[\"Syekh Muhammad Abduh\",\"Sultan Agung\",\"Sunan Bonang\",\"Raden Patah\"],\"ans\":0,\"info\":\"Muhammad Abduh dan Rasyid Ridha menyerukan kebangkitan pendidikan Islam yang membuka pintu ijtihad dan menguasai IPTEK.\"}",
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
          "dataJson": "{\"q\":\"Tingkatan tertinggi pengamalan agama berupa kesadaran beribadah seolah melihat Allah Swt. (muraqabah) adalah...\",\"opsi\":[\"Ihsan\",\"Nifaq\",\"Taqlid\",\"Riya’\"],\"ans\":0,\"info\":\"Dalam Hadis Jibril, Ihsan memadukan keyakinan iman dan amal Islam sehingga hidup penuh kebermaknaan.\"}",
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
          "dataJson": "{\"q\":\"Manakah yang termasuk salah satu tanda sifat munafik amali menurut sabda Nabi Saw.?\",\"opsi\":[\"Apabila diberi amanah ia berkhianat\",\"Selalu menepati janji rapat\",\"Jujur mengakui kesalahan\",\"Gemar menyantuni anak yatim\"],\"ans\":0,\"info\":\"Dusta saat bicara, ingkar janji, dan khianat amanah adalah tiga tanda nifaq amali yang melemahkan kemajuan pribadi dan tim.\"}",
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
          "dataJson": "{\"q\":\"Kota pusat keilmuan dan perpustakaan peradaban Islam klasik yang termasyhur di Eropa Selatan (Andalusia) adalah...\",\"opsi\":[\"Cordoba\",\"Baghdad\",\"Makkah\",\"Pasai\"],\"ans\":0,\"info\":\"Cordoba menjadi mercusuar ilmu kedokteran, astronomi, dan filsafat yang memicu kebangkitan ilmu pengetahuan di Eropa.\"}",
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
          "dataJson": "{\"q\":\"Kajian ketuhanan dan kenabian dalam ruang lingkup Ilmu Kalam masing-masing dikenal sebagai...\",\"opsi\":[\"Ilahiyah dan Nubuwat\",\"Ruhaniyah dan Sam‘iyyat\",\"Muamalah dan Jinayah\",\"Thaharah dan Munakahat\"],\"ans\":0,\"info\":\"Ruang lingkup Ilmu Kalam terdiri atas Ilahiyah, Nubuwat, Ruhaniyah, dan Sam‘iyyat.\"}",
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
          "dataJson": "{\"q\":\"Prinsip pengambilan keputusan bersama dalam organisasi OSIS/Rohis yang selaras dengan QS. Ali ‘Imran: 159 adalah...\",\"opsi\":[\"Musyawarah (Syura) secara lembut dan bertanggung jawab\",\"Otoriter sepihak ketua umum\",\"Boikot apabila pendapat ditolak\",\"Membiarkan rapat tanpa notulensi\"],\"ans\":0,\"info\":\"Etika berorganisasi menuntut kelembutan sikap, musyawarah, inovasi maslahat, dan tawakal.\"}",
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
          "dataJson": "{\"q\":\"Sumber rujukan hukum ketiga yang ditegaskan Mu‘adz bin Jabal ra. setelah Al-Qur’an dan Sunnah saat diutus ke Yaman adalah...\",\"opsi\":[\"Berijtihad dengan sungguh-sungguh (Ijtihad bil Ra’yi)\",\"Mengikuti rumor masyarakat\",\"Memilih hukum yang paling menguntungkan pribadi\",\"Mengabaikan konteks masalah\"],\"ans\":0,\"info\":\"Hadis dialog Nabi Saw. dan Mu‘adz bin Jabal menjadi landasan penting keabsahan ijtihad ulama.\"}",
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
          "dataJson": "{\"q\":\"Dua organisasi massa Islam besar di Indonesia yang berjasa luas membangun ribuan sekolah, pesantren, dan layanan sosial adalah...\",\"opsi\":[\"Muhammadiyah (1912) dan Nahdlatul Ulama (1926)\",\"VOC dan Kongsi Dagang Asing\",\"Serikat Pekerja Kolonial\",\"Lembaga Ekonomi Konvensional\"],\"ans\":0,\"info\":\"Organisasi Islam dan pesantren berperan besar mencerdaskan kehidupan bangsa sejak era pergerakan hingga kini.\"}",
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
          "dataJson": "{\"surah\":17,\"ayah\":32,\"sumber\":\"QS. Al-Isra’ [17]: 32\",\"lafal\":\"وَلَا تَقْرَبُوا الزِّنَآ إِنَّهُ\",\"hukum\":\"Mad Jaiz Munfashil\",\"targetBeats\":4,\"minOk\":4,\"maxOk\":5,\"petunjuk\":\"Mad Thabi‘i bertemu Hamzah pada kata terpisah (الزِّنَآ إِنَّهُ) dibaca panjang 4–5 harakat.\"}",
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
          "dataJson": "{\"surah\":5,\"ayah\":32,\"sumber\":\"QS. Al-Maidah [5]: 32\",\"lafal\":\"فَكَأَنَّمَآ أَحْيَا / جَآءَتْهُمْ\",\"hukum\":\"Mad Wajib Muttashil\",\"targetBeats\":5,\"minOk\":4,\"maxOk\":5,\"petunjuk\":\"Huruf Mad bertemu Hamzah dalam satu kata wajib dipanjangkan 4–5 ketukan secara konsisten.\"}",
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
          "dataJson": "{\"surah\":2,\"ayah\":143,\"sumber\":\"QS. Al-Baqarah [2]: 143\",\"lafal\":\"أُمَّةً وَسَطًا (مَّ)\",\"hukum\":\"Ghunnah Musyaddadah\",\"targetBeats\":2,\"minOk\":2,\"maxOk\":3,\"petunjuk\":\"Huruf Mim bertasydid pada 'ummah' ditahan dengungnya jelas sekitar 2–3 harakat sebelum Idgham Bighunnah.\"}",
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
          "dataJson": "{\"title\":\"Mencintai Allah: Menyeimbangkan Khauf, Raja’, & Tawakal Menjelang Ujian\",\"materiIds\":[\"MAT-X-07\"],\"babLabel\":\"Kelas X • Bab 7 (Mahabbah, Khauf, Raja’ & Tawakal)\",\"intro\":\"Pekan Penilaian Akhir Semester semakin dekat. Dua temanmu bersikap berlawanan: satu menyerah belajar karena takut nilai jeblok, satu lagi mengabaikan persiapan dengan alasan sudah bertawakal penuh.\",\"dalil\":\"QS. Ali ‘Imran [3]: 159 & QS. Al-Mu’minun: 60 — Cinta kepada Allah memadukan kesungguhan ikhtiar, rasa takut berbuat kecurangan (khauf), optimisme rahmat-Nya (raja’), dan tawakal.\",\"steps\":[{\"id\":\"s1\",\"scene\":\"Babak 1 — Mengelola Kecemasan & Optimisme Belajar\",\"narasi\":\"Anda sendiri merasa materi ujian cukup padat dan hanya tersisa lima hari efektif untuk belajar.\",\"choices\":[{\"label\":\"A. Menyusun jadwal belajar bertahap penuh ikhtiar sambil berdoa memohon pertolongan dan ketenangan hati kepada Allah Swt.\",\"delta\":{\"tabayyun\":20,\"mahabbah\":25,\"prinsip\":25},\"feedback\":\"Tepat sekali! Keseimbangan ikhtiar sungguh-sungguh dan harapan optimis kepada Allah (raja’) adalah wujud cinta yang sehat.\",\"nextStep\":1},{\"label\":\"B. Pasrah total tanpa membaca catatan karena meyakini nilai akhir sudah ditentukan takdir sepenuhnya.\",\"delta\":{\"tabayyun\":-5,\"mahabbah\":-10,\"prinsip\":-20},\"feedback\":\"Membiarkan diri tanpa usaha bukanlah tawakal, melainkan sikap menyerah yang keliru memahami takdir.\",\"nextStep\":1}]},{\"id\":\"s2\",\"scene\":\"Babak 2 — Ujian Kejujuran di Ruang Kelas (Khauf)\",\"narasi\":\"Saat mengerjakan soal tersulit, pengawas keluar ruangan sebentar dan teman di sebelah menyodorkan catatan contekan.\",\"choices\":[{\"label\":\"A. Menolak dengan santun karena takut kepada pengawasan Allah (khauf & muraqabah) lebih utama daripada sekadar angka rapor.\",\"delta\":{\"tabayyun\":25,\"mahabbah\":20,\"prinsip\":30},\"feedback\":\"Luar biasa! Rasa khauf membentengi jiwa dari kecurangan meski tidak ada manusia yang melihat.\",\"nextStep\":2},{\"label\":\"B. Melihat sejenak catatan teman demi mengejar peringkat kelas lalu berencana bertaubat sesudahnya.\",\"delta\":{\"tabayyun\":-15,\"mahabbah\":-15,\"prinsip\":-25},\"feedback\":\"Mengganti kejujuran dengan hasil instan merusak makna tawakal dan mengikis keberkahan ilmu.\",\"nextStep\":2}]},{\"id\":\"s3\",\"scene\":\"Babak 3 — Menyikapi Hasil Akhir dengan Hati Lapang\",\"narasi\":\"Hasil ujian diumumkan: nilaimu tuntas melampaui KKTP, namun ada seorang teman yang masih di bawah target dan bersedih.\",\"choices\":[{\"label\":\"A. Bersyukur atas hasil ikhtiar dengan rendah hati dan mengajak teman belajar bersama menghadapi perbaikan dengan penuh semangat.\",\"delta\":{\"tabayyun\":15,\"mahabbah\":30,\"prinsip\":20},\"feedback\":\"Sempurna! Tawakal melahirkan syukur, kerendahan hati, serta kasih sayang (KBC) menguatkan sahabat.\"},{\"label\":\"B. Memamerkan nilai kepada kelas dan membiarkan teman berjuang sendirian.\",\"delta\":{\"tabayyun\":0,\"mahabbah\":-20,\"prinsip\":-10},\"feedback\":\"Sikap abai dan ujub mengurangi nilai syukur atas nikmat kecerdasan yang Allah anugerahkan.\"}]}]}",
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
          "dataJson": "{\"title\":\"Menjinakkan Amarah (Ghadhab) & Berani Jujur Secara Santun (Syaja‘ah)\",\"materiIds\":[\"MAT-X-08\"],\"babLabel\":\"Kelas X • Bab 8 (Akhlak Mahmudah: Mujahadah an-Nafs & Syaja‘ah)\",\"intro\":\"Saat diskusi kelompok berlangsung, seorang rekan memotong pembicaraanmu dengan nada sinis lalu meremehkan idemu di depan kelas.\",\"dalil\":\"HR. Bukhari & Muslim — \\\"Orang kuat bukanlah yang pandai bergulat, melainkan yang mampu mengendalikan dirinya ketika marah.\\\"\",\"steps\":[{\"id\":\"s1\",\"scene\":\"Babak 1 — Menahan Emosi Sesaat (Mujahadah an-Nafs)\",\"narasi\":\"Detak jantungmu cepat dan rasa kesal memuncak mendengar ejekan teman di hadapan teman-teman lain.\",\"choices\":[{\"label\":\"A. Mengucapkan ta‘awudz dalam hati, menarik napas tenang, duduk sejenak, lalu menunggu giliran bicara dengan kepala dingin.\",\"delta\":{\"tabayyun\":25,\"mahabbah\":25,\"prinsip\":20},\"feedback\":\"Inilah tuntunan Nabi Saw. untuk meredam ghadhab dengan kontrol diri sebelum berkata.\",\"nextStep\":1},{\"label\":\"B. Memukul meja dan membalas ucapan kasar agar wibawa tidak jatuh di depan kelas.\",\"delta\":{\"tabayyun\":-10,\"mahabbah\":-25,\"prinsip\":-15},\"feedback\":\"Reaksi meledak-ledak justru menunjukkan kekalahan diri terhadap amarah dan memperkeruh suasana.\",\"nextStep\":1}]},{\"id\":\"s2\",\"scene\":\"Babak 2 — Keberanian Menyampaikan Fakta (Syaja‘ah)\",\"narasi\":\"Setelah suasana tenang, kamu melihat ada kekeliruan data pada draf presentasi kelompok yang dapat menyesatkan isi tugas.\",\"choices\":[{\"label\":\"A. Menyampaikan koreksi data dengan bahasa santun, objektif, dan berfokus pada perbaikan karya bersama.\",\"delta\":{\"tabayyun\":25,\"mahabbah\":20,\"prinsip\":25},\"feedback\":\"Syaja‘ah adalah keberanian moral membela kebenaran dengan cara yang tetap menjaga kehormatan sesama.\",\"nextStep\":2},{\"label\":\"B. Memilih diam saja meskipun salah karena takut kembali berdebat dengan teman tadi.\",\"delta\":{\"tabayyun\":0,\"mahabbah\":5,\"prinsip\":-20},\"feedback\":\"Takut menyampaikan kebenaran saat diperlukan mengurangi tanggung jawab keilmuan.\"}]},{\"id\":\"s3\",\"scene\":\"Babak 3 — Mengulurkan Maaf Usai Diskusi\",\"narasi\":\"Usai pelajaran berakhir, teman yang sempat menyindir tampak canggung dan mulai menyadari kekeliruannya.\",\"choices\":[{\"label\":\"A. Menyapa ramah lebih dahulu, memaafkan dengan tulus, dan mengajak merampungkan revisi presentasi bersama.\",\"delta\":{\"tabayyun\":15,\"mahabbah\":30,\"prinsip\":20},\"feedback\":\"Akhlak mahmudah memuliakan pelakunya: pemaafan tulus menyembuhkan retaknya ukhuwah.\"},{\"label\":\"B. Memasang wajah dingin dan memutus komunikasi sampai teman tersebut meminta maaf sambil menunduk.\",\"delta\":{\"tabayyun\":0,\"mahabbah\":-20,\"prinsip\":-10},\"feedback\":\"Menyimpan dendam menghalangi ketenangan hati serta merusak kenyamanan belajar bersama.\"}]}]}",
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
          "dataJson": "{\"title\":\"Dilema Gaya Hidup: Menjaga Kehormatan (‘Iffah), Ikhlas, Malu, & Zuhud\",\"materiIds\":[\"MAT-XI-07\"],\"babLabel\":\"Kelas XI • Bab 7 (‘Iffah, Ikhlas, Malu/Al-Haya’ & Zuhud)\",\"intro\":\"Lingkaran pertemananmu sering nongkrong di kafe mahal untuk pamer foto media sosial. Di sisi lain, tabunganmu disiapkan untuk membeli buku referensi dan membantu kebutuhan adik.\",\"dalil\":\"QS. Al-Bayyinah [98]: 5 & HR. Bukhari — \\\"Al-haya’ (rasa malu) sebagian dari iman dan selalu mendatangkan kebaikan.\\\"\",\"steps\":[{\"id\":\"s1\",\"scene\":\"Babak 1 — Menjaga Kehormatan dari Godaan Utang Demi Validasi\",\"narasi\":\"Sebagian teman menyarankan menggunakan layanan paylater/utang agar tetap terlihat mengikuti tren gaya hidup.\",\"choices\":[{\"label\":\"A. Menjaga ‘iffah dengan bersikap jujur pada kemampuan diri dan memilih kegiatan kumpul positif yang hemat tanpa berutang.\",\"delta\":{\"tabayyun\":20,\"mahabbah\":20,\"prinsip\":30},\"feedback\":\"Zuhud dan ‘iffah membebaskan diri dari perbudakan gaya hidup dan menjaga martabat keluarga.\",\"nextStep\":1},{\"label\":\"B. Mengambil pinjaman konsumtif agar tidak ketinggalan tren konten harian.\",\"delta\":{\"tabayyun\":-10,\"mahabbah\":-10,\"prinsip\":-25},\"feedback\":\"Membebani diri demi pujian manusia melemahkan ketenangan batin dan melanggar hidup bersahaja.\",\"nextStep\":1}]},{\"id\":\"s2\",\"scene\":\"Babak 2 — Ujian Ikhlas Membantu Teman Tanpa Sorotan\",\"narasi\":\"Ada teman sekelas kesulitan biaya alat praktikum dan hanya kamu yang mengetahuinya secara diam-diam.\",\"choices\":[{\"label\":\"A. Membantu diam-diam dengan sebagian uang tabungan tanpa menyebut nama atau mengunggahnya ke media sosial.\",\"delta\":{\"tabayyun\":20,\"mahabbah\":30,\"prinsip\":25},\"feedback\":\"MasyaAllah! Inilah amal ikhlas penuh kasih sayang yang menjaga kehormatan penerima bantuan.\",\"nextStep\":2},{\"label\":\"B. Membantu dengan syarat diizinkan merekam video serah terima untuk konten media sosial pribadi.\",\"delta\":{\"tabayyun\":-10,\"mahabbah\":-20,\"prinsip\":-15},\"feedback\":\"Mengekspos kesulitan orang lain demi citra diri melukai perasaan saudara dan merusak keikhlasan.\",\"nextStep\":2}]},{\"id\":\"s3\",\"scene\":\"Babak 3 — Memaknai Malu (Al-Haya’) Secara Produktif\",\"narasi\":\"Saat diskusi pelajaran PAI terdapat istilah yang belum kamu pahami, sementara teman yang lain tampak diam.\",\"choices\":[{\"label\":\"A. Berani bertanya dengan sopan; malu yang benar adalah malu berbuat dosa dan malas belajar, bukan malu mencari ilmu.\",\"delta\":{\"tabayyun\":25,\"mahabbah\":20,\"prinsip\":25},\"feedback\":\"Sempurna! Pelajar berilmu memahami batas positif sifat al-haya’.\"},{\"label\":\"B. Memilih diam karena malu dianggap belum mengerti pelajaran.\",\"delta\":{\"tabayyun\":-5,\"mahabbah\":0,\"prinsip\":-15},\"feedback\":\"Minder bertanya menghambat pertumbuhan ilmu yang bermanfaat.\"}]}]}",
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
          "dataJson": "{\"title\":\"Ujian Gagal Seleksi & Sabar Aktif Pelajar Kelas XII\",\"materiIds\":[\"MAT-XII-01\"],\"babLabel\":\"Kelas XII • Bab 1 (Sabar Menghadapi Musibah & Ujian)\",\"intro\":\"Pengumuman seleksi masuk perguruan tinggi baru saja dirilis. Namamu belum tercantum sebagai peserta lolos, sementara beberapa teman sudah merayakannya.\",\"dalil\":\"QS. Al-Baqarah [2]: 155–156 — Sabar aktif diawali ucapan istirja‘, husnuzan kepada Allah, lalu bangkit merapikan ikhtiar berikutnya.\",\"steps\":[{\"id\":\"s1\",\"scene\":\"Babak 1 — Reaksi Pertama Hati (Shabr ‘indash-Shadmah al-Ula)\",\"narasi\":\"Kesedihan mendalam muncul dan sejenak terlintas pikiran untuk berhenti berusaha menghadapi jalur ujian tulis.\",\"choices\":[{\"label\":\"A. Mengucapkan \\\"Inna lillahi wa inna ilaihi raji‘un\\\", menerima takdir dengan lapang, dan mengevaluasi kekeliruan strategi belajar.\",\"delta\":{\"tabayyun\":25,\"mahabbah\":25,\"prinsip\":25},\"feedback\":\"Kesabaran sejati teruji di benturan pertama, memadukan keikhlasan istirja‘ dan evaluasi diri rasional.\",\"nextStep\":1},{\"label\":\"B. Menyalahkan sekolah maupun orang tua dan mengurung diri menolak membuka buku belajar.\",\"delta\":{\"tabayyun\":-10,\"mahabbah\":-15,\"prinsip\":-20},\"feedback\":\"Menyalahkan keadaan hanya menguras energi dan menjauhkan kita dari solusi ikhtiar berikutnya.\",\"nextStep\":1}]},{\"id\":\"s2\",\"scene\":\"Babak 2 — Sabar Menahan Diri dari Jalan Pintas (Sabar dari Maksiat)\",\"narasi\":\"Seorang kenalan menawarkan kunci bocoran/joki seleksi berbayar agar pasti lolos pada kesempatan kedua.\",\"choices\":[{\"label\":\"A. Menolak tegas kecurangan; keberkahan masa depan hanya lahir dari proses halal dan usaha jujur.\",\"delta\":{\"tabayyun\":20,\"mahabbah\":20,\"prinsip\":30},\"feedback\":\"MasyaAllah! Kesabaran menahan diri dari godaan jalan pintas haram menjaga kehormatan diri seumur hidup.\",\"nextStep\":2},{\"label\":\"B. Mencobanya diam-diam karena merasa sudah terlanjur kecewa gagal di tahap pertama.\",\"delta\":{\"tabayyun\":-20,\"mahabbah\":-15,\"prinsip\":-30},\"feedback\":\"Kecurangan merusak integritas akademik dan menjauhkan pertolongan Allah Swt.\",\"nextStep\":2}]},{\"id\":\"s3\",\"scene\":\"Babak 3 — Menguatkan Teman Sesama Pejuang\",\"narasi\":\"Teman karibmu juga belum lolos dan merasa sangat terpukul secara emosional.\",\"choices\":[{\"label\":\"A. Mengajak membentuk kelompok belajar saling menguatkan dan tetap mengucapkan selamat tulus bagi teman yang lolos.\",\"delta\":{\"tabayyun\":15,\"mahabbah\":30,\"prinsip\":20},\"feedback\":\"Husnuzan dan empati KBC mengubah ujian pribadi menjadi energi kebersamaan yang tangguh.\"},{\"label\":\"B. Menjauhi teman yang lolos karena merasa iri atas keberhasilannya.\",\"delta\":{\"tabayyun\":0,\"mahabbah\":-20,\"prinsip\":-10},\"feedback\":\"Iri hati melukai kebersihan batin; setiap orang memiliki waktu terbaik yang diatur Allah Swt.\"}]}]}",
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
          "dataJson": "{\"title\":\"Menghadirkan Ihsan & Muraqabah untuk Kehidupan Bermakna\",\"materiIds\":[\"MAT-XII-02\"],\"babLabel\":\"Kelas XII • Bab 2 (Indahnya Kehidupan Bermakna: Iman, Islam, Ihsan)\",\"intro\":\"Sebagai siswa tingkat akhir, kesibukan persiapan kelulusan sering terasa melelahkan dan hampa apabila hanya mengejar nilai angka semata.\",\"dalil\":\"HR. Muslim (Hadis Jibril) — \\\"Ihsan adalah beribadah kepada Allah seakan melihat-Nya, dan bila tidak mampu, yakinlah Dia selalu melihatmu.\\\"\",\"steps\":[{\"id\":\"s1\",\"scene\":\"Babak 1 — Menata Niat & Makna Belajar\",\"narasi\":\"Setiap hari jadwal les dan tugas sekolah padat sehingga rasa bosan mulai muncul.\",\"choices\":[{\"label\":\"A. Memperbarui niat bahwa menuntut ilmu adalah ibadah (Ihsan) untuk memberi manfaat luas bagi keluarga dan masyarakat.\",\"delta\":{\"tabayyun\":20,\"mahabbah\":25,\"prinsip\":25},\"feedback\":\"Kesadaran makna (purpose) mengangkat rutinitas belajar biasa menjadi amal ibadah bernilai tinggi.\",\"nextStep\":1},{\"label\":\"B. Belajar asal selesai syarat presensi karena menganggap tugas sekolah sekadar beban.\",\"delta\":{\"tabayyun\":0,\"mahabbah\":-15,\"prinsip\":-15},\"feedback\":\"Kehilangan orientasi ihsan membuat aktivitas terasa kosong dan cepat melelahkan.\"}]},{\"id\":\"s2\",\"scene\":\"Babak 2 — Ujian Muraqabah Saat Tidak Diawasi\",\"narasi\":\"Anda mengerjakan asesmen daring dari rumah tanpa pengawasan kamera dan memiliki peluang membuka jawaban instan dari luar.\",\"choices\":[{\"label\":\"A. Mengerjakan murni kemampuan pribadi dengan keyakinan penuh bahwa Allah Maha Melihat (Muraqabah).\",\"delta\":{\"tabayyun\":25,\"mahabbah\":25,\"prinsip\":30},\"feedback\":\"Ihsan sejati tercermin ketika kesendirian tetap terjaga sama jujurnya dengan saat berada di keramaian.\",\"nextStep\":2},{\"label\":\"B. Mencari jalan pintas karena beranggapan semua orang juga mungkin melakukannya.\",\"delta\":{\"tabayyun\":-15,\"mahabbah\":-15,\"prinsip\":-25},\"feedback\":\"Menjadikan kebiasaan buruk orang lain sebagai pembenaran mengikis cahaya keimanan di hati.\"}]},{\"id\":\"s3\",\"scene\":\"Babak 3 — Mengubah Kesuksesan Menjadi Manfaat Sosial\",\"narasi\":\"Akhir pekan tiba; ada waktu luang selama dua jam sebelum sore.\",\"choices\":[{\"label\":\"A. Meluangkan waktu membantu orang tua di rumah serta berbagi catatan ringkas dengan teman sekelas.\",\"delta\":{\"tabayyun\":15,\"mahabbah\":30,\"prinsip\":20},\"feedback\":\"Indahnya hidup bermakna terletak pada ibadah yang khusyuk berpadu dengan bakti tulus kepada sesama.\"},{\"label\":\"B. Menghabiskan seluruh waktu bergulir di media sosial tanpa jeda dan mengabaikan panggilan orang tua.\",\"delta\":{\"tabayyun\":-5,\"mahabbah\":-20,\"prinsip\":-10},\"feedback\":\"Menelantarkan amanah kecil di rumah menjauhkan keberkahan ilmu dan makna hidup.\"}]}]}",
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
          "dataJson": "{\"title\":\"Menjauhi Nifaq ‘Amali & Terapi Melunakkan Hati yang Keras\",\"materiIds\":[\"MAT-XII-03\"],\"babLabel\":\"Kelas XII • Bab 3 (Munafik & Keras Hati Tak Akan Maju)\",\"intro\":\"Anda melihat anggota inti kepanitiaan kelas sering berjanji hadir namun ingkar tanpa kabar, lalu marah ketika diberi saran perbaikan.\",\"dalil\":\"QS. Al-Hadid [57]: 16 & HR. Bukhari — Dusta, ingkar janji, dan khianat adalah tanda nifaq; hati dilunakkan lewat dzikir dan menyayangi kaum lemah.\",\"steps\":[{\"id\":\"s1\",\"scene\":\"Babak 1 — Menjaga Integritas Janji & Ucapan\",\"narasi\":\"Anda sendiri sedang diberi amanah memegang dana kas kegiatan kelas sekaligus harus mengabarkan progres tepat waktu.\",\"choices\":[{\"label\":\"A. Menyampaikan kondisi apa adanya secara jujur bila ada kendala, tidak menjanjikan hal di luar kesanggupan.\",\"delta\":{\"tabayyun\":25,\"mahabbah\":20,\"prinsip\":30},\"feedback\":\"Konsistensi ucapan dan perbuatan menjadi tameng utama dari sifat munafik.\",\"nextStep\":1},{\"label\":\"B. Mengarang alasan terlambat agar terkesan selalu siap di hadapan pembina.\",\"delta\":{\"tabayyun\":-20,\"mahabbah\":-10,\"prinsip\":-25},\"feedback\":\"Dusta kecil demi pencitraan meruntuhkan kepercayaan jangka panjang dalam organisasi.\",\"nextStep\":1}]},{\"id\":\"s2\",\"scene\":\"Babak 2 — Sikap Saat Menerima Kritik Tajam\",\"narasi\":\"Dalam evaluasi, pekerjaanmu dikritik oleh seorang anggota karena dinilai kurang teliti bagian publikasinya.\",\"choices\":[{\"label\":\"A. Mendengarkan dengan lapang dada, berterima kasih atas masukan, dan langsung memperbaiki bagian yang kurang tepat.\",\"delta\":{\"tabayyun\":25,\"mahabbah\":25,\"prinsip\":20},\"feedback\":\"Hati yang lembut siap menerima kebenaran dari siapa pun dan berkembang lebih cepat.\",\"nextStep\":2},{\"label\":\"B. Bersikap defensif dan membalas mencari-cari kesalahan pengkritik di masa lalu.\",\"delta\":{\"tabayyun\":-15,\"mahabbah\":-20,\"prinsip\":-15},\"feedback\":\"Keras hati menutup peluang kemajuan diri dan memperpanjang konflik tim.\"}]},{\"id\":\"s3\",\"scene\":\"Babak 3 — Amalan Pelunak Hati dalam Keseharian\",\"narasi\":\"Pembina mengajak kelas mengadakan kegiatan penutup semester yang menumbuhkan kelembutan nurani.\",\"choices\":[{\"label\":\"A. Menginisiasi tadabbur Al-Qur’an bersama dilanjutkan aksi nyata santunan yatim/dhuafa sekitar sekolah.\",\"delta\":{\"tabayyun\":15,\"mahabbah\":30,\"prinsip\":20},\"feedback\":\"Tepat sekali! Dzikir, tadabbur Al-Qur’an, dan menyayangi anak yatim adalah terapi Nabi Saw. melembutkan hati.\"},{\"label\":\"B. Mengadakan pesta hura-hura tanpa agenda refleksi maupun kepedulian sosial.\",\"delta\":{\"tabayyun\":0,\"mahabbah\":-15,\"prinsip\":-10},\"feedback\":\"Hiburan berlebihan tanpa kepekaan sosial berisiko mengeraskan kepekaan hati.\"}]}]}",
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
          "dataJson": "{\"title\":\"Adab Dialog Ilmu Kalam & Musyawarah Inovatif Berorganisasi\",\"materiIds\":[\"MAT-XII-07\",\"MAT-XII-08\"],\"babLabel\":\"Kelas XII • Bab 7 (Ilmu Kalam) & Bab 8 (Inovatif & Etika Berorganisasi)\",\"intro\":\"Rapat pengurus OSIS/Rohis terbelah dua kubu mengenai tema kajian keagamaan serta anggaran program inovasi literasi digital sekolah.\",\"dalil\":\"QS. Ali ‘Imran [3]: 159 — Kelembutan hati dan musyawarah (syura) mengikat persaudaraan dalam perbedaan pemikiran maupun organisasi.\",\"steps\":[{\"id\":\"s1\",\"scene\":\"Babak 1 — Menyikapi Perbedaan Paham Keagamaan Furu‘iyah\",\"narasi\":\"Di kolom diskusi anggota muncul perdebatan sengit mengenai pendapat ulama kalam klasik hingga ada yang mudah melabeli sesat.\",\"choices\":[{\"label\":\"A. Menengahi secara santun bahwa khazanah Ahlussunnah wal Jamaah mengutamakan dalil, hormat pada ulama, dan dilarang bermudah takfir.\",\"delta\":{\"tabayyun\":30,\"mahabbah\":25,\"prinsip\":25},\"feedback\":\"Dewasa dalam beragama: memahami perbedaan pemikiran kalam secara ilmiah sambil merawat ukhuwah.\",\"nextStep\":1},{\"label\":\"B. Memihak debat panas dengan komentar mengejek demi memenangkan kubu tertentu.\",\"delta\":{\"tabayyun\":-15,\"mahabbah\":-25,\"prinsip\":-10},\"feedback\":\"Fanatisme tak beradab memecah ukhuwah Islamiyah dan menjauhi esensi tauhid.\"}]},{\"id\":\"s2\",\"scene\":\"Babak 2 — Memecah Kebuntuan Rapat dengan Musyawarah (Syura)\",\"narasi\":\"Dua tim mengajukan konsep kegiatan yang sama-sama bagus tetapi dana sekolah hanya mencukupi satu program besar.\",\"choices\":[{\"label\":\"A. Mengajak kedua tim berinovasi menggabungkan kekuatan kedua gagasan agar lebih hemat biaya dan berdampak bagi seluruh siswa.\",\"delta\":{\"tabayyun\":20,\"mahabbah\":25,\"prinsip\":25},\"feedback\":\"Sikap inovatif dan syura melahirkan kolaborasi menang-menang (*win-win*) penuh kemaslahatan.\",\"nextStep\":2},{\"label\":\"B. Memaksakan voting cepat dengan memboikot usulan kubu seberang.\",\"delta\":{\"tabayyun\":-5,\"mahabbah\":-20,\"prinsip\":-15},\"feedback\":\"Pemaksaan kehendak melemahkan rasa memiliki tim terhadap keputusan bersama.\"}]},{\"id\":\"s3\",\"scene\":\"Babak 3 — Amanah & Transparansi Laporan Usai Acara\",\"narasi\":\"Kegiatan inovasi literasi sukses terlaksana. Masih tersisa sisa anggaran panitia sebesar Rp250.000.\",\"choices\":[{\"label\":\"A. Melaporkan seluruh nota belanja secara terbuka kepada anggota serta mengembalikan sisa dana ke kas organisasi sesuai aturan.\",\"delta\":{\"tabayyun\":25,\"mahabbah\":20,\"prinsip\":30},\"feedback\":\"Amanah transparansi menjaga kepercayaan seluruh warga sekolah terhadap generasi pemimpin muda.\"},{\"label\":\"B. Membagi diam-diam sisa kas untuk jajan tim inti tanpa dicatat dalam laporan.\",\"delta\":{\"tabayyun\":-20,\"mahabbah\":-15,\"prinsip\":-30},\"feedback\":\"Menyalahgunakan sisa amanah organisasi merusak integritas pribadi maupun nama baik lembaga.\"}]}]}",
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
          "dataJson": "{\"title\":\"Urutan Prioritas 5 Prinsip Al-Kulliyatu Al-Khamsah (Maqashid Syariah)\",\"animType\":\"faraid\",\"info\":\"Susun urutan 5 pokok perlindungan syariat Islam dari prioritas paling tinggi (Agama hingga Harta) menurut Imam Al-Ghazali dan Asy-Syathibi (Kelas X Bab 9).\",\"steps\":[\"Hifdzud-Din (Menjaga Kesucian Agama & Kebebasan Akidah)\",\"Hifdzun-Nafs (Menjaga Keselamatan Jiwa & Raga Manusia)\",\"Hifdzul-‘Aql (Menjaga Akal Sehat dari Khamr, Narkoba & Hoaks)\",\"Hifdzun-Nasl (Menjaga Keturunan & Kehormatan Diri)\",\"Hifdzul-Mal (Menjaga Harta Halal, Amanah & Bebas Riba)\"]}",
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
          "dataJson": "{\"title\":\"Hierarki Rujukan Hukum & Metode Ijtihad (Hadis Mu‘adz bin Jabal ra.)\",\"animType\":\"ulama\",\"info\":\"Susun tahapan rujukan penetapan hukum Islam yang beradab dan ilmiah saat menjawab masalah kontemporer (Kelas XII Bab 9).\",\"steps\":[\"Al-Qur’anul Karim (Sumber Wahyu Utama & Mutlak)\",\"As-Sunnah / Hadis Shahih Nabi Muhammad Saw.\",\"Ijma‘ (Kesepakatan Ulama Mujtahid Secara Kolektif)\",\"Qiyas (Menganalogikan Hukum Masalah Baru karena Kesamaan ‘Illat)\",\"Maslahah Mursalah & ‘Urf Baik (Kemaslahatan Umum yang Tidak Bertentangan Dalil)\"]}",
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
          "dataJson": "{\"animType\":\"shalat\",\"kasus\":\"[Kelas X Bab 9 • Al-Kulliyatu Al-Khamsah] Seorang pelajar berkendara motor tanpa helm sambil balapan di jalan umum demi konten media sosial. Prinsip Maqashid Syariah manakah yang paling dilanggar langsung?\",\"opsi\":[\"Hifdzun-Nafs (Kewajiban menjaga keselamatan jiwa)\",\"Hifdzul-Mal semata (pengeluaran bensin)\",\"Sunnah Muakkad tanpa dampak hukum\",\"Boleh selama belum terjadi kecelakaan\"],\"correctIdx\":0,\"alasan\":\"Membahayakan keselamatan diri dan pengguna jalan lain melanggar prinsip Hifdzun-Nafs (perlindungan jiwa) dalam Al-Kulliyatu Al-Khamsah.\"}",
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
          "dataJson": "{\"animType\":\"faraid\",\"kasus\":\"[Kelas X Bab 9 • Al-Kulliyatu Al-Khamsah] Seorang pelajar menyalahgunakan uang pembayaran SPP dari orang tua untuk ikut taruhan judi daring (maysir). Bagaimanakah statusnya menurut Maqashid Syariah?\",\"opsi\":[\"Haram — Melanggar Hifdzul-Mal (harta) & amanah orang tua\",\"Mubah apabila berharap menang untuk membayar SPP\",\"Makruh ringan tanpa konsekuensi dosa\",\"Sah sebagai ikhtiar keuangan mandiri\"],\"correctIdx\":0,\"alasan\":\"Judi daring haram tegas dan melanggar Hifdzul-Mal serta mengkhianati amanah orang tua sekaligus merusak akal serta kehormatan keluarga.\"}",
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
          "dataJson": "{\"animType\":\"ulama\",\"kasus\":\"[Kelas XII Bab 9 • Ijtihad] Seseorang di media sosial yang tidak menguasai bahasa Arab, tafsir, hadis, maupun ushul fikih merasa berhak berijtihad sendiri melabeli produk dan golongan lain haram/sesat. Bagaimana kedudukan ijtihadnya?\",\"opsi\":[\"Tidak Sah sebagai Ijtihad (Menyalahi Syarat Mujtahid & Adab Ilmu)\",\"Sah karena bebas berpendapat di era digital\",\"Wajib diikuti selama pengikutnya ratusan ribu\",\"Mendapat dua pahala mutlak seperti imam mujtahid\"],\"correctIdx\":0,\"alasan\":\"Berijtihad mensyaratkan keahlian bahasa Arab, Al-Qur’an, Sunnah, Ijma‘, Qiyas, dan Maqashid Syariah; masalah kontemporer sepatutnya merujuk ijtihad jama‘i lembaga ulama.\"}",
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
          "dataJson": "{\"animType\":\"faraid\",\"kasus\":\"[Kelas XII Bab 9 • Ijtihad Jama‘i] Para ulama lintas keahlian bersidang menetapkan ketentuan zakat profesi (dianalogikan ke zakat hasil panen/emas) serta kebolehan dompet digital syariah bebas riba demi kemaslahatan umat. Metode apakah yang digunakan?\",\"opsi\":[\"Ijtihad Jama‘i melalui Qiyas & Maslahah Mursalah\",\"Mengada-ada hukum baru tanpa dalil\",\"Taklid buta menolak transaksi modern\",\"Bid‘ah terlarang dalam semua bentuk muamalah\"],\"correctIdx\":0,\"alasan\":\"Dalam muamalah kontemporer, lembaga ulama menerapkan Ijtihad Jama‘i menggunakan metode Qiyas (kesamaan ‘illat) dan Maslahah Mursalah selaras Al-Qur’an & Sunnah.\"}",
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
          "dataJson": "{\"wilayah\":\"Samudra Pasai (Pesisir Aceh)\",\"era\":\"Abad ke-13 M (Kelas X Bab 5)\",\"tokoh\":\"Sultan Malik Al-Saleh (Merah Silu)\",\"strategi\":\"Membangun kerajaan maritim Islam pertama di Nusantara yang mengutamakan kejujuran dagang internasional dan pusat kajian ulama.\",\"karya\":\"Kesultanan Samudra Pasai & mata uang Dirham emas pertama Nusantara\"}",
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
          "dataJson": "{\"wilayah\":\"Pesisir Utara Jawa (Gresik)\",\"era\":\"Awal Abad ke-15 M (Kelas X Bab 5)\",\"tokoh\":\"Maulana Malik Ibrahim (Sunan Gresik)\",\"strategi\":\"Berdakwah penuh kasih sayang melalui pengobatan gratis, pengajaran teknik pengairan pertanian, serta perdagangan adil tanpa diskriminasi kasta.\",\"karya\":\"Perintis pesantren & dakwah kemasyarakatan awal di Pulau Jawa\"}",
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
          "dataJson": "{\"wilayah\":\"Afganistan, Iran, India, Mesir & Paris\",\"era\":\"Abad ke-19 M (Kelas XI Bab 10)\",\"tokoh\":\"Sayyid Jamaluddin Al-Afghani\",\"strategi\":\"Menggerakkan solidaritas Pan-Islamisme melawan kolonialisme Barat sekaligus membangkitkan kembali nalar ilmiah dan keberanian ijtihad umat.\",\"karya\":\"Jurnal Al-‘Urwah al-Wutsqa & gagasan kemerdekaan umat Islam modern\"}",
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
          "dataJson": "{\"wilayah\":\"Kairo (Universitas Al-Azhar, Mesir)\",\"era\":\"Abad ke-19–20 M (Kelas XI Bab 10)\",\"tokoh\":\"Syekh Muhammad Abduh & Rasyid Ridha\",\"strategi\":\"Memodernisasi kurikulum pendidikan Islam agar selaras dengan sains rasional dan wahyu serta memberantas taklid buta.\",\"karya\":\"Tafsir Al-Manar, Risalah at-Tauhid & pembaruan Al-Azhar Kairo\"}",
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
          "dataJson": "{\"wilayah\":\"Cordoba & Granada (Andalusia, Eropa)\",\"era\":\"Abad ke-8–15 M (Kelas XII Bab 5)\",\"tokoh\":\"Ibnu Rusyd, Az-Zahrawi & Peradaban Cordoba\",\"strategi\":\"Membangun perpustakaan ratusan ribu kitab, penerjemahan karya sains, toleransi antarumat di Andalusia hingga memicu Renaisans Eropa.\",\"karya\":\"Masjid Agung Cordoba, Kitab At-Tashrif (Bedah) & Istana Alhambra\"}",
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
          "dataJson": "{\"wilayah\":\"Australia Utara & Adelaide (Australia Selatan)\",\"era\":\"Abad ke-18–19 M (Kelas XII Bab 5)\",\"tokoh\":\"Pelaut Makassar & Penunggang Unta Muslim (Afghan)\",\"strategi\":\"Menjalin persahabatan budaya damai dengan suku Aborigin serta berjasa membuka jalur transportasi pedalaman Australia.\",\"karya\":\"Masjid Sentral Adelaide (1888) — salah satu masjid tertua di Australia\"}",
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
          "dataJson": "{\"wilayah\":\"Surakarta & Surabaya (Pergerakan Nasional)\",\"era\":\"Awal Abad ke-20 M (1905–1920-an) (Kelas XII Bab 10)\",\"tokoh\":\"H. Samanhudi & HOS Tjokroaminoto (Sarekat Islam)\",\"strategi\":\"Menghimpun kekuatan ekonomi pedagang pribumi dan mencetak kader pemimpin bangsa dari berbagai kalangan.\",\"karya\":\"Kebangkitan ekonomi pribumi & organisasi massa nasional pertama di Hindia Belanda\"}",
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
          "dataJson": "{\"wilayah\":\"Bandung (Jawa Barat)\",\"era\":\"1923–Kemerdekaan (Kelas XII Bab 10)\",\"tokoh\":\"KH. Zamzam & Ahmad Hassan (PERSIS)\",\"strategi\":\"Penguatan pemikiran Islam berbasis Al-Qur’an & Hadis shahih melalui diskusi ilmiah, pesantren, serta penerbitan majalah dakwah.\",\"karya\":\"Majalah Pembela Islam, Tafsir Al-Furqan & kaderisasi intelektual bangsa\"}",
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
          "dataJson": "{\"wilayah\":\"Sumatra Barat, Sumatra Utara & Nusa Tenggara Barat\",\"era\":\"1928–1953 Hingga Kini (Kelas XII Bab 10)\",\"tokoh\":\"Syekh Sulaiman Ar-Rasuli, H. Abdurrahman Syihab & TGKH Zainuddin Abdul Madjid\",\"strategi\":\"Mendirikan ribuan madrasah, pesantren, layanan sosial, dan memupuk semangat cinta tanah air dalam bingkai NKRI.\",\"karya\":\"Jaringan madrasah-pesantren Nusantara penopang ukhuwah wathaniyah\"}",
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
          "dataJson": "{\"q\":\"Pelajar yang sungguh-sungguh menyelesaikan proyek sosial meski tidak diliput media mencerminkan QS. At-Taubah: 105 karena...\",\"opsi\":[\"Allah Swt., Rasul-Nya, dan orang beriman kelak menyaksikan kesungguhan amal ikhlasnya\",\"Hanya manusia yang memberi penilaian akhir\",\"Ketulusan kerja tidak berpengaruh terhadap hasil\",\"Amal baru sah apabila diunggah ke media sosial\"],\"ans\":0,\"info\":\"Etos kerja Islami berorientasi pada kualitas terbaik dan keikhlasan di hadapan Allah Swt. (Meaningful Learning).\"}",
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
          "dataJson": "{\"q\":\"Menurut QS. Al-Maidah [5]: 48, sikap paling bijak menyikapi perbedaan di masyarakat ialah...\",\"opsi\":[\"Menghindari pertengkaran sia-sia dan berlomba membuktikan karya kebaikan nyata (fastabiqul khairat)\",\"Saling meremehkan sampai pihak lain menyerah\",\"Menghentikan kerja sama sosial lintas kelompok\",\"Menunggu perintah tanpa berinisiatif\"],\"ans\":0,\"info\":\"Fastabiqul khairat mendorong energi kompetisi sehat menuju manfaat bersama.\"}",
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
          "dataJson": "{\"q\":\"Dalam kitab Syu‘abul Iman karya Imam Al-Baihaqi, cabang-cabang keimanan yang dirangkum dari hadis Nabi Saw. berjumlah...\",\"opsi\":[\"77 cabang iman (hati, lisan, dan anggota badan)\",\"12 cabang iman semata\",\"25 cabang yang khusus bagi ulama\",\"3 cabang lisan saja\"],\"ans\":0,\"info\":\"Syu‘abul Iman mengajarkan keutuhan akidah dari cabang tertinggi (tauhid) hingga terendah (menyingkirkan gangguan di jalan).\"}",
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
          "dataJson": "{\"q\":\"Menyingkirkan pecahan kaca dari jalan sekolah agar warga sekolah selamat termasuk wujud Syu‘abul Iman ranah...\",\"opsi\":[\"Amal bil Arkan (perbuatan nyata anggota badan penuh kasih sayang)\",\"Tashdiq bil Qalbi tanpa tindakan\",\"Pencitraan sosial semata\",\"Sekadar kewajiban petugas kebersihan\"],\"ans\":0,\"info\":\"Kepedulian terhadap keselamatan dan kenyamanan sesama adalah bukti iman yang nyata (KBC).\"}",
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
          "dataJson": "{\"q\":\"Menghamburkan harta untuk hal tidak perlu demi pamer (flexing) agar dipuji mewah termasuk sifat tercela...\",\"opsi\":[\"Israf / Tabdzir dan Takabur\",\"Qana‘ah dan Syukur\",\"Zuhud dan Tawadhu‘\",\"Tawakal dan Amanah\"],\"ans\":0,\"info\":\"Islam menganjurkan gaya hidup sederhana, bersyukur, dan mengalihkan kelebihan harta untuk kemanfaatan.\"}",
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
          "dataJson": "{\"q\":\"Sikap hati paling tepat ketika melihat teman berprestasi agar selamat dari hasad (dengki) ialah...\",\"opsi\":[\"Mendoakan keberkahan untuknya dan menjadikan capaian tersebut motivasi kebaikan (ghibthah)\",\"Mencari-cari kekurangannya di belakang\",\"Menyebar isu negatif atas keberhasilannya\",\"Berhenti berteman dengannya\"],\"ans\":0,\"info\":\"Ghibthah yang sehat memicu semangat berprestasi tanpa mengharapkan nikmat orang lain hilang.\"}",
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
          "dataJson": "{\"q\":\"Mengapa pinjaman uang dengan bunga berbunga (riba nasi’ah) berlipat ganda sangat membahayakan menurut syariat?\",\"opsi\":[\"Menimbulkan kezaliman ekonomi yang menindas pihak membutuhkan dan mengandung riba haram\",\"Memperkuat solidaritas tolong-menolong\",\"Membagi risiko usaha secara adil\",\"Meringankan beban pengembalian peminjam\"],\"ans\":0,\"info\":\"Ekonomi syariah hadir membawa keadilan transaksi berbasis kerja sama (ta‘awun) tanpa penindasan riba.\"}",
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
          "dataJson": "{\"q\":\"Dalam sistem asuransi syariah (takaful), dana iuran peserta dihimpun dengan akad...\",\"opsi\":[\"Tabarru‘ (hibah dana tolong-menolong antarsesama peserta)\",\"Judi (maysir) spekulasi musibah\",\"Bunga pinjaman tetap\",\"Transaksi gharar tidak transparan\"],\"ans\":0,\"info\":\"Takaful mengubah hubungan jual-beli risiko menjadi solidaritas tolong-menolong penuh kasih sayang.\"}",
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
          "dataJson": "{\"q\":\"Kesultanan Islam awal di pesisir Aceh abad ke-13 M yang dikenal melalui makam Sultan Malik Al-Saleh ialah...\",\"opsi\":[\"Kesultanan Samudra Pasai\",\"Kesultanan Ternate\",\"Kesultanan Gowa-Tallo\",\"Kesultanan Banjar\"],\"ans\":0,\"info\":\"Samudra Pasai membuktikan penyebaran Islam di Nusantara berlangsung damai lewat jalur pelabuhan dagang.\"}",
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
          "dataJson": "{\"q\":\"Mengapa kejujuran para pedagang Muslim awal di pelabuhan Nusantara cepat menarik simpati masyarakat lokal?\",\"opsi\":[\"Keteladanan amanah, keadilan timbangan, dan keramahan mereka langsung dirasakan manfaatnya dalam kehidupan sehari-hari\",\"Karena memaksakan pajak tinggi bagi penduduk\",\"Karena menutup pelabuhan dari bangsa lain\",\"Karena hanya berdagang dengan kalangan bangsawan\"],\"ans\":0,\"info\":\"Dakwah bil hal (keteladanan akhlak nyata) lebih menyentuh hati dibandingkan retorika semata.\"}",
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
          "dataJson": "{\"q\":\"Contoh menjaga batas pergaulan sehat di era digital demi menghindari perbuatan mendekati zina (QS. Al-Isra’: 32) ialah...\",\"opsi\":[\"Menjaga pandangan, menutup aurat, menghindari khalwat (berduaan), dan berkomunikasi seperlunya secara sopan\",\"Memutus seluruh kerja sama kelompok pembelajaran di kelas\",\"Mengirim pesan pribadi larut malam tanpa keperluan jelas\",\"Mengikuti tren pacaran agar dianggap modern\"],\"ans\":0,\"info\":\"Islam memuliakan kehormatan laki-laki dan perempuan dengan mengatur pergaulan yang aman dari fitnah.\"}",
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
          "dataJson": "{\"q\":\"Dampak besar perbuatan zina terhadap tatanan keluarga dan kemasyarakatan yang dicegah keras oleh syariat ialah...\",\"opsi\":[\"Rusaknya garis keturunan (nasab), menyebarnya penyakit menular seksual, serta hilangnya kehormatan keluarga\",\"Menguatnya ikatan pernikahan resmi\",\"Meningkatnya kesejahteraan sosial\",\"Terjaganya kejelasan ahli waris\"],\"ans\":0,\"info\":\"Menjaga Hifdzun-Nasl (keturunan yang sah dan terhormat) melindungi masa depan anak serta keluarga.\"}",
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
          "dataJson": "{\"q\":\"Dalam QS. Ali ‘Imran [3]: 31, tanda nyata seseorang benar-benar mencintai Allah Swt. ialah...\",\"opsi\":[\"Mengikuti teladan akhlak dan ajaran Rasulullah Saw. dalam kehidupan sehari-hari\",\"Sekadar mengaku cinta tanpa menjalankan perintah agama\",\"Mengisolasi diri dari tanggung jawab belajar\",\"Menghakimi orang lain yang berbeda\"],\"ans\":0,\"info\":\"Cinta sejati kepada Allah dibuktikan dengan keteladanan mengikuti sunnah Rasul yang penuh rahmat.\"}",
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
          "dataJson": "{\"q\":\"Dalam tuntunan hadis Nabi Saw. kepada pemilik unta (\\\"Ikatlah untamu lalu bertawakallah\\\"), tawakal bermakna...\",\"opsi\":[\"Menyerahkan hasil kepada Allah Swt. setelah mencurahkan seluruh ikhtiar dan doa terbaik\",\"Membiarkan urusan terbengkalai tanpa rencana\",\"Mengandalkan keberuntungan tanpa usaha belajar\",\"Menolak berobat ketika sakit\"],\"ans\":0,\"info\":\"Ikhtiar adalah sebab lahiriah yang dicintai Allah, sedangkan tawakal menenangkan hati terhadap ketetapan-Nya.\"}",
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
          "dataJson": "{\"q\":\"Manakah perbedaan paling tepat antara keberanian terpuji (syaja‘ah) dan sikap nekat/gegabah (tahawwur)?\",\"opsi\":[\"Syaja‘ah berlandaskan akal sehat, pertimbangan maslahat, dan membela kebenaran secara santun\",\"Syaja‘ah selalu menggunakan kekerasan fisik di jalanan\",\"Gegabah berarti malu bertanya di kelas\",\"Keduanya sama-sama mengutamakan emosi sesaat\"],\"ans\":0,\"info\":\"Keberanian sejati ialah tetap berpegang pada kebenaran dengan kepala dingin dan penuh kasih sayang.\"}",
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
          "dataJson": "{\"q\":\"Bagaimana wujud mujahadah an-nafs (pengendalian diri) ketika terpicu komentar memancing emosi di grup WhatsApp?\",\"opsi\":[\"Menahan diri tidak membalas saat marah, menenangkan hati, lalu mengklarifikasi baik-baik secara pribadi\",\"Langsung mengetik balasan kasar dengan huruf kapital\",\"Membuat status sindiran untuk mempermalukan teman\",\"Keluar dari grup sambil memblokir semua anggota\"],\"ans\":0,\"info\":\"Jihad terbesar pelajar hari ini adalah mengendalikan hawa nafsu jari dan amarah demi menjaga kedamaian.\"}",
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
          "dataJson": "{\"q\":\"Menjaga kelestarian ibadah, akidah, serta menghormati kebebasan beragama termasuk perwujudan prinsip...\",\"opsi\":[\"Hifdzud-Din (Menjaga Agama)\",\"Hifdzul-Mal (Menjaga Harta)\",\"Hifdzun-Nasl (Menjaga Keturunan)\",\"Hifdzul-Bi’ah semata\"],\"ans\":0,\"info\":\"Hifdzud-Din menempati urutan teratas tujuan syariat untuk menuntun seluruh aspek kehidupan manusia.\"}",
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
          "dataJson": "{\"q\":\"Memelihara daya nalar kritis, rajin belajar, dan menjauhi racun pikiran seperti hoaks merupakan realisasi prinsip...\",\"opsi\":[\"Hifdzul-‘Aql (Memelihara Akal Sehat)\",\"Hifdzul-Mal\",\"Hifdzun-Nafs fisik saja\",\"Sikap pasif\"],\"ans\":0,\"info\":\"Akal sehat menjadi syarat pembebanan taklif syariat sekaligus motor lahirnya inovasi kebaikan.\"}",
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
          "dataJson": "{\"q\":\"Siapakah tokoh Walisongo yang meneladankan toleransi budaya tinggi dengan menganjurkan penyembelihan kerbau demi menghormati tradisi setempat di Kudus?\",\"opsi\":[\"Sunan Kudus (Ja‘far Shadiq)\",\"Sunan Muria\",\"Sunan Gresik\",\"Sunan Gunung Jati\"],\"ans\":0,\"info\":\"Keteladanan Sunan Kudus mengajarkan empati, kebijaksanaan kultural, dan dakwah penuh kasih sayang (KBC).\"}",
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
          "dataJson": "{\"q\":\"Tembang macapat & suluk \\\"Ilir-ilir\\\" yang sarat pesan tasawuf pembersihan hati dipopulerkan oleh...\",\"opsi\":[\"Sunan Kalijaga\",\"Sunan Ampel\",\"Sunan Drajat\",\"Maulana Malik Ibrahim\"],\"ans\":0,\"info\":\"Sunan Kalijaga menyentuh hati masyarakat melalui kesenian yang mudah dicerna dan damai.\"}",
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
          "dataJson": "{\"q\":\"Kata \\\"Sulthan\\\" dalam QS. Ar-Rahman [55]: 33 tentang menembus penjuru langit dan bumi dimaknai para mufasir sebagai...\",\"opsi\":[\"Penguasaan ilmu pengetahuan dan teknologi (IPTEK) yang dilandasi iman\",\"Kekuatan senjata perang semata\",\"Kekayaan harta benda tanpa riset\",\"Kesaktian magis di luar nalar\"],\"ans\":0,\"info\":\"Al-Qur’an memotivasi pelajar Muslim meneliti sains antariksa maupun teknologi modern untuk kemaslahatan.\"}",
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
          "dataJson": "{\"q\":\"Etika berpikir kritis Ulul Albab ketika memanfaatkan AI dalam mengerjakan tugas belajar adalah...\",\"opsi\":[\"Memakainya sebagai teman diskusi ide lalu memverifikasi rujukan dengan buku paket serta menyusun analisis orisinal\",\"Menyalin mentah seluruh teks AI tanpa membaca ulang kebenarannya\",\"Menjadikan AI pengganti seluruh aktivitas membaca Al-Qur’an\",\"Menggunakannya untuk mengedit bukti ujian\"],\"ans\":0,\"info\":\"Teknologi harus memperkuat kejujuran ilmiah dan nalar kritis pelajar, bukan menggantikan integritas.\"}",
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
          "dataJson": "{\"q\":\"Agar nikmat Allah Swt. terus bertambah sesuai QS. Ibrahim: 7, wujud syukur lengkap mencakup dimensi...\",\"opsi\":[\"Keyakinan hati, ucapan hamdalah lisan, dan memanfaatkan nikmat pada jalan kebaikan\",\"Ucapan lisan saja tanpa tindakan nyata\",\"Menyimpan nikmat untuk kepentingan pribadi saja\",\"Memamerkan fasilitas hidup kepada teman\"],\"ans\":0,\"info\":\"Syukur terbaik atas nikmat ilmu dan gadget ialah menggunakannya untuk karya bermanfaat dan membantu sesama.\"}",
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
          "dataJson": "{\"q\":\"Ganjaran mulia bagi seorang Muslim yang menjaga kehormatan dan menutupi aib saudaranya ialah...\",\"opsi\":[\"Allah Swt. akan menutupi aibnya di dunia maupun pada hari kiamat\",\"Menjadi populer di media sosial sekolah\",\"Terbebas dari kewajiban menasihati sama sekali\",\"Memperoleh imbalan materi dari teman\"],\"ans\":0,\"info\":\"Menutupi aib berarti menasihati secara empat mata penuh kasih sayang, bukan mempermalukan di publik.\"}",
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
          "dataJson": "{\"q\":\"Hadis \\\"Kullu muskirin khamrun wa kullu khamrin haramun\\\" berarti...\",\"opsi\":[\"Setiap zat yang memabukkan atau merusak kesadaran akal termasuk khamr dan hukumnya haram\",\"Zat adiktif hanya makruh bila sedikit\",\"Narkotika tidak disebut dalam hadis sehingga bebas dicoba\",\"Khamr hanya mencakup minuman anggur kuno\"],\"ans\":0,\"info\":\"Islam menutup rapat pintu konsumsi miras, oplosan, maupun narkotika demi melindungi generasi muda.\"}",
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
          "dataJson": "{\"q\":\"Strategi pencegahan konflik antarsekolah berbasis ukhuwah dan KBC yang paling berdampak ialah...\",\"opsi\":[\"Menggelar kolaborasi OSIS/olahraga/seni lintas sekolah serta edukasi kendali emosi dan tabayyun\",\"Membalas provokasi di media sosial secara kompak\",\"Membawa benda berbahaya sebagai antisipasi\",\"Membiarkan akun provokator terus menyebarkan ejekan\"],\"ans\":0,\"info\":\"Persahabatan aktif dan kegiatan positif lintas sekolah mengubah rivalitas menjadi kolaborasi prestasi.\"}",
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
          "dataJson": "{\"q\":\"Manakah perbedaan tepat antara Khutbah Jumat dan Tablig?\",\"opsi\":[\"Khutbah Jumat terikat waktu Dzuhur hari Jumat, rukun baku, dan menjadi syarat shalat Jumat, sedangkan tablig bersifat fleksibel\",\"Khutbah boleh digantikan kapan saja pada hari Selasa\",\"Tablig wajib diawali duduk di antara dua khutbah\",\"Keduanya tidak memiliki syarat pembeda sama sekali\"],\"ans\":0,\"info\":\"Memahami batas fikih khutbah menjaga kesahan ibadah Jumat sekaligus membuka kreativitas tablig & dakwah.\"}",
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
          "dataJson": "{\"q\":\"Metode dakwah yang tercantum secara berurutan pada QS. An-Nahl [16]: 125 ialah...\",\"opsi\":[\"Al-Hikmah (bijaksana), Mau‘izhah Hasanah (nasihat baik), dan Mujadalah bil-lati hiya ahsan (dialog terbaik)\",\"Paksaan, sindiran keras, dan debat emosional\",\"Menghakimi, mengejek, dan boikot\",\"Diam tanpa menyampaikan kebenaran\"],\"ans\":0,\"info\":\"Dakwah yang penuh kasih sayang dan kebijaksanaan akan dirindukan serta menyatukan hati umat.\"}",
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
          "dataJson": "{\"q\":\"Ulama Indonesia asal Bukittinggi yang menjadi Imam dan Khatib Masjidil Haram serta guru bagi KH Ahmad Dahlan dan KH Hasyim Asy‘ari ialah...\",\"opsi\":[\"Syekh Ahmad Khatib Al-Minangkabawi\",\"Syekh Yusuf Al-Makassari\",\"Sunan Drajat\",\"Sultan Hasanuddin\"],\"ans\":0,\"info\":\"Sanad keilmuan ulama Nusantara bersambung erat melahirkan banyak tokoh pembaru serta pendiri ormas Islam.\"}",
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
          "dataJson": "{\"q\":\"Kitab klasik tentang etika luhur guru dan penuntut ilmu *Adabul ‘Alim wal Muta‘allim* disusun oleh...\",\"opsi\":[\"KH. Hasyim Asy‘ari\",\"Syekh Abdus Samad Al-Palimbani\",\"Buya HAMKA\",\"Syekh Arsyad Al-Banjari\"],\"ans\":0,\"info\":\"Keberkahan ilmu lahir dari kesungguhan belajar disertai adab hormat kepada guru dan sumber ilmu.\"}",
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
          "dataJson": "{\"q\":\"Kalimat \\\"Lii ‘amalii wa lakum ‘amalukum\\\" pada QS. Yunus [10]: 41 mengajarkan sikap sosial...\",\"opsi\":[\"Saling menghormati kebebasan keyakinan tanpa pemaksaan serta bertanggung jawab atas amal masing-masing\",\"Mencampuradukkan tata cara ritual ibadah berbagai agama\",\"Memaksa teman sebangku berpindah keyakinan\",\"Menolak berteman dengan siswa berbeda agama\"],\"ans\":0,\"info\":\"Toleransi Islam menjaga keteguhan akidah sekaligus merawat kerukunan kemanusiaan.\"}",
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
          "dataJson": "{\"q\":\"Memberikan pertolongan medis dan pangan secara tulus kepada korban bencana tanpa memandang agama sejalan dengan prinsip...\",\"opsi\":[\"QS. Al-Maidah [5]: 32 (Memelihara kehidupan) & Islam Rahmatan lil ‘Alamin\",\"Sikap eksklusif sempit\",\"Fanatisme golongan\",\"Pengabaian ukhuwah insaniyah\"],\"ans\":0,\"info\":\"Nilai kemanusiaan dan kasih sayang universal merupakan inti ajaran Kurikulum Berbasis Cinta (KBC).\"}",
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
          "dataJson": "{\"q\":\"Manakah pemahaman yang PALING BENAR mengenai sikap Zuhud bagi pelajar dan pekerja Muslim?\",\"opsi\":[\"Hati tidak diperbudak kecintaan dunia; tetap giat berkarya mencari halal dan ringan berbagi kepada sesama\",\"Menolak sekolah serta membiarkan diri miskin tanpa ikhtiar\",\"Mengharamkan penggunaan teknologi dan fasilitas belajar\",\"Menimbun kekayaan sebanyaknya tanpa sedekah\"],\"ans\":0,\"info\":\"Zuhud sejati ialah menggenggam dunia di tangan untuk maslahat, namun meletakkan Allah semata di dalam hati.\"}",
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
          "dataJson": "{\"q\":\"Malu (al-haya’) yang dipuji dalam hadis Rasulullah Saw. karena selalu mendatangkan kebaikan ialah...\",\"opsi\":[\"Malu berbuat dosa, menyakiti sesama, dan menyia-nyiakan amanah belajar\",\"Malu bertanya saat belum memahami pelajaran\",\"Minder tampil menyampaikan kebenaran\",\"Malu melakukan shalat berjamaah di sekolah\"],\"ans\":0,\"info\":\"Rasa malu yang sehat menjadi penjaga kehormatan (‘iffah) paling ampuh di keramaian maupun kesunyian.\"}",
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
          "dataJson": "{\"q\":\"Mengakui poster atau artikel buatan orang lain sebagai karya pribadi di media sosial melanggar akhlak Islam berupa...\",\"opsi\":[\"Kejujuran ilmiah dan penghargaan atas hak cipta karya orang lain (anti-plagiarisme)\",\"Semangat berbagi konten bebas\",\"Kreativitas kolaboratif\",\"Tabayyun sumber gambar\"],\"ans\":0,\"info\":\"Amanah di dunia maya mencakup kejujuran menyebutkan sumber dan menjaga hak karya penciptanya.\"}",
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
          "dataJson": "{\"q\":\"Apabila menemukan unggahan yang memicu debat panas, komentar beradab pelajar PAI sebaiknya mencerminkan...\",\"opsi\":[\"Qaulan Sadida dan Qaulan Layyina (perkataan jujur, lembut, dan menyejukkan)\",\"Ejekan sarkasme agar terlihat kritis\",\"Penyebaran data pribadi lawan bicara (doxing)\",\"Pembuatan akun anonim untuk menyerang balik\"],\"ans\":0,\"info\":\"Jejak digital beradab menjadi amal jariyah dan menghadirkan ekosistem media sosial yang ramah bagi semua.\"}",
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
          "dataJson": "{\"q\":\"Tiga pilar keharmonisan rumah tangga dalam QS. Ar-Rum [30]: 21 dikenal dengan istilah...\",\"opsi\":[\"Sakinah (tenteram), Mawaddah (cinta kasih), wa Rahmah (rasa sayang mendalam)\",\"Gharar, Maysir, dan Riba\",\"Taqlid, Takabur, dan Hasad\",\"Imsak, Iktikaf, dan Istihsan\"],\"ans\":0,\"info\":\"Tujuan luhur pernikahan adalah melahirkan keluarga penuh kasih sayang dan perlindungan generasi.\"}",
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
          "dataJson": "{\"q\":\"Kewajiban pencatatan resmi di KUA serta kesiapan usia dewasa (19 tahun) mendukung tujuan syariat yakni...\",\"opsi\":[\"Melindungi hak hukum istri-anak, menjamin kesiapan mental-ekonomi, dan mencegah perceraian dini (maslahah)\",\"Mempersulit ibadah tanpa tujuan\",\"Bertentangan dengan rukun nikah\",\"Mengganti fungsi ijab dan qabul\"],\"ans\":0,\"info\":\"Maslahah Mursalah menyelaraskan keabsahan fikih rukun nikah dengan perlindungan hukum negara bagi keluarga.\"}",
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
          "dataJson": "{\"q\":\"Menurut tokoh pembaru seperti Afghani dan Abduh, salah satu akar kemunduran dunia Islam sebelum kebangkitan modern ialah...\",\"opsi\":[\"Sikap taklid buta, tertutupnya ijtihad, serta lemahnya penguasaan sains dan pendidikan\",\"Terlalu giat mendirikan universitas riset\",\"Semangat membaca Al-Qur’an dan Hadis\",\"Terlalu aktif berdagang secara jujur\"],\"ans\":0,\"info\":\"Kebangkitan Islam modern mengajak umat membuka kembali nalar ijtihad, persatuan, dan penguasaan IPTEK.\"}",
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
          "dataJson": "{\"q\":\"Penguasa sekaligus perintis modernisasi militer, administrasi, dan sekolah sains-teknologi modern di Mesir awal abad ke-19 ialah...\",\"opsi\":[\"Muhammad Ali Pasya\",\"Salahuddin Al-Ayyubi\",\"Harun Ar-Rasyid\",\"Sultan Malik Al-Saleh\"],\"ans\":0,\"info\":\"Muhammad Ali Pasya mengirim pelajar ke Eropa (termasuk Rifa‘ah al-Tahtawi) demi kebangkitan sains dunia Islam.\"}",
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
          "dataJson": "{\"q\":\"Para ulama membagi kesabaran menjadi tiga wujud utama, yaitu sabar...\",\"opsi\":[\"Dalam menjalankan ketaatan, menjauhi maksiat, dan menghadapi musibah/ujian takdir\",\"Menunda pekerjaan, diam pasrah, dan menyerah\",\"Marah sesaat, mengeluh, dan membalas\",\"Dalam ibadah shalat Jumat saja\"],\"ans\":0,\"info\":\"Ketiga jenis kesabaran ini membentuk pelajar tangguh yang tetap berprestasi dan istikamah di segala kondisi.\"}",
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
          "dataJson": "{\"q\":\"Salah satu bentuk ujian kehidupan manusia yang tercantum secara langsung dalam QS. Al-Baqarah [2]: 155 ialah...\",\"opsi\":[\"Kekurangan harta, jiwa, dan buah-buahan (hasil karya)\",\"Kemewahan jabatan abadi di dunia\",\"Bebas dari segala tantangan belajar\",\"Tidak pernah mengalami perbedaan pendapat\"],\"ans\":0,\"info\":\"Setiap ujian hadir untuk menguji ketulusan iman serta menempa kematangan akhlak seorang hamba.\"}",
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
          "dataJson": "{\"q\":\"Keterkaitan Iman, Islam, dan Ihsan dalam Hadis Jibril menjadikan kehidupan bermakna karena Ihsan menekankan...\",\"opsi\":[\"Kualitas puncak ketulusan hati dan kesadaran diawasi Allah (muraqabah) saat beribadah dan berbuat baik\",\"Hafalan teori tanpa pengamalan akhlak\",\"Penampilan fisik semata di ruang publik\",\"Mengabaikan syariat wajib\"],\"ans\":0,\"info\":\"Iman menguatkan niat, Islam menertibkan amal, dan Ihsan menghadirkan keteduhan serta makna dalam setiap langkah.\"}",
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
          "dataJson": "{\"q\":\"Bekerja tuntas, jujur, dan peduli lingkungan meski tanpa pengawasan guru mencerminkan penghayatan tingkat Ihsan berupa...\",\"opsi\":[\"Muraqabah (keyakinan bahwa Allah Swt. senantiasa melihat setiap amal)\",\"Riya’ tersembunyi\",\"Taklid formalitas\",\"Nifaq ‘amali\"],\"ans\":0,\"info\":\"Kesadaran muraqabah menjadi kompas integritas pelajar menuju kesuksesan dunia dan akhirat.\"}",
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
          "dataJson": "{\"q\":\"Bahaya utama sifat keras hati (qaswatul qalbi) bagi pengembangan diri pelajar menurut QS. Al-Hadid: 16 ialah...\",\"opsi\":[\"Tertutupnya hati dari nasihat kebenaran, lalai dzikir, dan bersikap defensif terhadap perbaikan\",\"Meningkatnya kepekaan empati kepada teman\",\"Cepat beradaptasi terhadap kritik ilmiah\",\"Semakin lembut sikapnya terhadap kaum dhuafa\"],\"ans\":0,\"info\":\"Melunakkan hati melalui tadabbur Al-Qur’an dan menyantuni kaum lemah membuka pintu kemajuan ilmu dan akhlak.\"}",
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
          "dataJson": "{\"q\":\"Ketika seorang sahabat mengeluhkan hatinya yang keras, amalan yang dianjurkan Nabi Muhammad Saw. antara lain...\",\"opsi\":[\"Memperbanyak dzikir/Al-Qur’an, mengusap kepala anak yatim, dan memberi makan orang miskin\",\"Menyibukkan diri dengan debat tidak penting\",\"Membeli barang mewah agar senang\",\"Menghindar dari seluruh kegiatan sosial\"],\"ans\":0,\"info\":\"Empati kepada yatim dan dhuafa menumbuhkan kasih sayang mendalam yang menghancurkan kekerasan hati (KBC).\"}",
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
          "dataJson": "{\"q\":\"Urutan kewajiban paling awal yang wajib ditunaikan dari harta peninggalan pewaris sebelum pembagian faraid ialah...\",\"opsi\":[\"Biaya pemulasaraan jenazah (tajhiz), pelunasan utang pewaris, lalu pelaksanaan wasiat (maks. 1/3)\",\"Langsung dibagi rata tanpa menghitung utang\",\"Membagikan seluruh harta kepada teman dekat\",\"Menunggu 5 tahun tanpa pencatatan\"],\"ans\":0,\"info\":\"Tertib menyelesaikan tajhiz, utang, dan wasiat menjamin hak pewaris serta menjaga keharmonisan ahli waris.\"}",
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
          "dataJson": "{\"q\":\"Bukti sejarah interaksi damai komunitas Muslim dengan Australia sejak abad ke-18 terjalin oleh...\",\"opsi\":[\"Pelaut Muslim Makassar di pesisir Australia Utara & penunggang unta Muslim pembuka jalur pedalaman Australia\",\"Invasi militer kerajaan Maritim ke Sydney\",\"Pelarangan perdagangan teripang antarpulau\",\"Pertempuran di pedalaman Eropa\"],\"ans\":0,\"info\":\"Sejarah mencatat kontribusi pelaut Nusantara dan komunitas Muslim membangun peradaban Australia yang harmonis.\"}",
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
          "dataJson": "{\"q\":\"Kota kuno di Afrika Barat (Mali) yang terkenal dengan Masjid & Universitas Sankore sebagai pusat manuskrip Islam ialah...\",\"opsi\":[\"Timbuktu\",\"Cordoba\",\"Samarkand\",\"Melbourne\"],\"ans\":0,\"info\":\"Timbuktu menunjukkan kejayaan literasi Islam berkembang pesat pula di Benua Afrika.\"}",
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
          "dataJson": "{\"q\":\"Makna penting dari turunnya QS. Al-Qashash [28]: 85 dalam perjalanan hijrah Rasulullah Saw. ke Madinah adalah...\",\"opsi\":[\"Kecintaan dan kerinduan mendalam terhadap tanah air (Hubbul Wathan) sejalan dengan keimanan\",\"Larangan mencintai tempat kelahiran\",\"Perintah melupakan kampung halaman selamanya\",\"Penolakan terhadap kerukunan warga Madinah\"],\"ans\":0,\"info\":\"Cinta tanah air dan cinta agama berpadu merawat persatuan Indonesia yang adil serta damai.\"}",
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
          "dataJson": "{\"q\":\"Pengamalan sifat \\\"Ummatan Wasathan\\\" (QS. Al-Baqarah [2]: 143) dalam kehidupan berbangsa ditunjukkan dengan sikap...\",\"opsi\":[\"Adil, moderat, menjauhi sikap ekstremis maupun acuh, serta ramah dalam perbedaan budaya\",\"Menyerang kelompok berbeda pendapat di medsos\",\"Menganggap hanya golongannya yang berhak hidup damai\",\"Menolak upacara dan komitmen kebangsaan NKRI\"],\"ans\":0,\"info\":\"Sikap jalan tengah menjaga keseimbangan iman, akal, toleransi, dan cinta tanah air.\"}",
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
          "dataJson": "{\"q\":\"Dua tokoh utama perumus teologi Ahlussunnah wal Jamaah dalam kajian Ilmu Kalam adalah...\",\"opsi\":[\"Imam Abu al-Hasan Al-Asy‘ari dan Imam Abu Manshur Al-Maturidi\",\"Ibnu Sina dan Ibnu Khaldun semata\",\"Al-Farabi dan Ibnu Batutah\",\"Khawarij dan Jabariyah\"],\"ans\":0,\"info\":\"Asy‘ariyah dan Maturidiyah mengambil posisi moderat di tengah berbagai aliran teologi klasik.\"}",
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
          "dataJson": "{\"q\":\"Bidang pembahasan Ilmu Kalam mengenai kabar gaib dari Al-Qur’an dan Hadis (seperti akhirat, mizan, dan shirath) dinamakan...\",\"opsi\":[\"Sam‘iyyat\",\"Ilahiyah\",\"Nubuwat\",\"Muamalah\"],\"ans\":0,\"info\":\"Sam‘iyyat memperkuat ketenangan iman kepada hal gaib berdasarkan berita wahyu yang pasti benar.\"}",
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
          "dataJson": "{\"q\":\"Pesan QS. Al-Qashash [28]: 77 bagi pelajar yang aktif di organisasi OSIS/Rohis ialah...\",\"opsi\":[\"Berinovasi produktif dalam program sekolah secara amanah sekaligus meniatkannya sebagai amal shalih berdampak\",\"Mengejar jabatan ketua dengan segala cara\",\"Menelantarkan tugas sekolah demi acara luar\",\"Membiarkan fasilitas sekolah rusak\"],\"ans\":0,\"info\":\"Keseimbangan kerja kreatif duniawi dan niat akhirat melahirkan pemimpin muda yang amanah dan berdampak.\"}",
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
          "dataJson": "{\"q\":\"Apabila usulanmu belum menjadi keputusan akhir musyawarah OSIS yang sudah disepakati bersama secara sah, sikap etisnya ialah...\",\"opsi\":[\"Lapang dada menerima hasil syura dan ikut mendukung kesuksesan program bersama dengan tulus\",\"Membentuk kubu tandingan di luar forum\",\"Menghasut anggota lain memboikot acara\",\"Menyebar sindiran terhadap pengurus\"],\"ans\":0,\"info\":\"Kedewasaan berorganisasi terlihat dari kesediaan menjalankan keputusan musyawarah penuh amanah.\"}",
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
          "dataJson": "{\"q\":\"Menyamakan hukum minuman memabukkan sintetis modern dengan khamr karena kesamaan ‘illat (memabukkan & merusak akal) disebut metode...\",\"opsi\":[\"Qiyas\",\"‘Urf\",\"Ijma‘\",\"Taklid\"],\"ans\":0,\"info\":\"Qiyas menjaga syariat tetap mampu menjawab persoalan baru berdasar kejelasan alasan hukum (‘illat).\"}",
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
          "dataJson": "{\"q\":\"Keunggulan pendekatan Ijtihad Jama‘i (ijtihad kolektif para ulama bersama pakar sains/ekonomi) menjawab isu modern ialah...\",\"opsi\":[\"Keputusan hukum lebih teliti, multidisipliner, minim kekeliruan pribadi, dan membawa maslahah bersama\",\"Memudahkan sembarang orang berfatwa tanpa syarat\",\"Menghapus rujukan Al-Qur’an dan Hadis\",\"Menyeragamkan semua adat budaya lokal\"],\"ans\":0,\"info\":\"Kehati-hatian ilmiah dalam Ijtihad Jama‘i mencerminkan tanggung jawab moral serta kasih sayang syariat.\"}",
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
          "dataJson": "{\"q\":\"Organisasi Islam di bawah pimpinan KH. Hasyim Asy‘ari yang melahirkan Resolusi Jihad mempertahankan kemerdekaan RI pada 1945 adalah...\",\"opsi\":[\"Nahdlatul Ulama (NU)\",\"Sarekat Dagang Hindia\",\"Perkumpulan Pelajar Kolonial\",\"Kongsi Dagang Timur\"],\"ans\":0,\"info\":\"Semangat Hubbul Wathan Minal Iman menggerakkan ulama dan santri bahu-membahu membela tanah air.\"}",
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
          "dataJson": "{\"q\":\"Wujud nyata ukhuwah wathaniyah & ukhuwah Islamiyah terhadap ragam ormas Islam di Indonesia yang berbeda dalam cabang furu‘iyah ialah...\",\"opsi\":[\"Saling menghormati tradisi masing-masing dan berkolaborasi dalam amal pendidikan, sosial, serta menjaga NKRI\",\"Memperdebatkan perbedaan hingga memutus silaturahmi\",\"Membatasi kerja bakti hanya untuk anggota satu ormas\",\"Menganggap ormas lain bukan bagian dari bangsa\"],\"ans\":0,\"info\":\"Ragam ormas Islam adalah kekayaan sejarah bangsa yang memperkokoh pendidikan, kesehatan, dan persatuan Indonesia.\"}",
          "urutan": 163,
          "aktif": true
      }
  ]

  if (agSheet) {
    ensureSheetColumns_(agSheet, SHEET_SCHEMAS.ArenaGames, 'ArenaGames');
    const existingGames = readSheetObjects_(agSheet);
    const hasGame = {};
    existingGames.forEach((g) => { if (g && g.id) hasGame[String(g.id)] = true; });
    const shouldInsert = agSheet.getLastRow() <= 1 || Boolean(forceMergeMissing);
    const toInsertGames = shouldInsert ? starterArenaGames.filter((g) => !hasGame[String(g.id)]) : [];
    if (toInsertGames.length > 0) {
      const startRow = agSheet.getLastRow() + 1;
      const vals = toInsertGames.map((g) => SHEET_SCHEMAS.ArenaGames.map((h) => (g[h] !== undefined && g[h] !== null ? g[h] : '')));
      agSheet.getRange(startRow, 1, vals.length, SHEET_SCHEMAS.ArenaGames.length).setValues(vals);
      insertedGames = vals.length;
    }
  }

  if (agiSheet) {
    ensureSheetColumns_(agiSheet, SHEET_SCHEMAS.ArenaGameItems, 'ArenaGameItems');
    const existingItems = readSheetObjects_(agiSheet);
    const hasItem = {};
    existingItems.forEach((it) => { if (it && it.id) hasItem[String(it.id)] = true; });
    const shouldInsertItems = agiSheet.getLastRow() <= 1 || Boolean(forceMergeMissing);
    const toInsertItems = shouldInsertItems ? starterArenaGameItems.filter((it) => !hasItem[String(it.id)]) : [];
    if (toInsertItems.length > 0) {
      const startRow = agiSheet.getLastRow() + 1;
      const vals = toInsertItems.map((it) => SHEET_SCHEMAS.ArenaGameItems.map((h) => (it[h] !== undefined && it[h] !== null ? it[h] : '')));
      agiSheet.getRange(startRow, 1, vals.length, SHEET_SCHEMAS.ArenaGameItems.length).setValues(vals);
      insertedItems = vals.length;
    }
  }
  return { insertedGames: insertedGames, insertedItems: insertedItems };
}

function doGet(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    ensureDatabaseReady_(ss, false);

    const action = (e && e.parameter && e.parameter.action) || 'ping';
    if (action === 'ping') {
      return jsonOut_({
        ok: true,
        data: { status: 'Bilik Tarbiyah Digital Apps Script Active (Auto-Database Ready)' }
      });
    }
    if (action === 'getBootstrapData') {
      return jsonOutText_(getCachedPublicBootstrapJson_(ss));
    }
    if (action === 'getLatestJadwal') {
      const jadwalRows = readSheetObjects_(ss.getSheetByName('Jadwal')).reverse();
      return jsonOut_({
        ok: true,
        data: {
          jadwal: jadwalRows,
          fetchedAt: new Date().toISOString()
        }
      });
    }
    return jsonOut_({ ok: false, error: 'Aksi GET tidak dikenali: ' + action });
  } catch (err) {
    return jsonOut_({ ok: false, error: err.message });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  let hasLock = false;
  try {
    lock.waitLock(15000);
    hasLock = true;
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    ensureDatabaseReady_(ss, false);

    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const action = body.action;
    const payload = body.payload || {};
    if (action && action !== 'verifyAdmin' && action !== 'verifyStudent' && action !== 'getAdminDashboard' && action !== 'getStudentPortalData') {
      invalidatePublicCache_();
    }

    if (action === 'logoutSession') {
      revokeSessionToken_(body.token || payload.token);
      revokeSessionToken_(body.studentToken || payload.studentToken);
      return jsonOut_({ ok: true, data: { loggedOut: true } });
    }

    // Authenticated Student Submissions (Wajib Sesi Siswa Terverifikasi atau Admin)
    if (action === 'submitEvaluasi') {
      const verifiedStu = verifySubmissionStudent_(ss, body, payload);
      if (!verifiedStu.ok) return jsonOut_({ ok: false, error: verifiedStu.error });
      const evlSheet = ss.getSheetByName('Evaluasi');
      ensureSheetColumns_(evlSheet, SHEET_SCHEMAS.Evaluasi, 'Evaluasi');
      const evalCfg = getSettingsMap_(ss);
      const reqJenjang = sanitizeSheetText_(payload.jenjang, 16);
      const reqBab = sanitizeSheetText_(payload.bab, 40);
      const reqMateriId = sanitizeSheetText_(payload.materiId, 40);
      const normJ = (v) => String(v || '').trim().replace(/^kelas\s+/i, '').toLowerCase();
      const normK = (v) => String(v || '').trim().replace(/\s+/g, ' ').toLowerCase();

      const priorRows = readSheetObjects_(evlSheet).filter((r) => {
        const rNisn = String(r.nisn || r.nis || '').replace(/^'+/, '').trim();
        return rNisn === verifiedStu.nisn &&
          normJ(r.jenjang) === normJ(reqJenjang) &&
          Number(r.bab) === Number(reqBab);
      });
      const rawMaxAtt = evalCfg.cbtMaxAttempts;
      const maxAttempts = rawMaxAtt !== undefined && String(rawMaxAtt).trim() !== '' ? Math.max(0, Number(rawMaxAtt)) : 2;
      const extraAllowed = priorRows.filter((r) => r.izinUlang === true || String(r.izinUlang).toLowerCase() === 'true').length;
      if (!verifiedStu.isAdmin && maxAttempts > 0 && priorRows.length >= maxAttempts + extraAllowed) {
        return jsonOut_({
          ok: false,
          error: 'Batas percobaan Evaluasi Bab ini (' + maxAttempts + 'x) sudah tercapai. Hubungi Guru PAI untuk membuka akses remidial.'
        });
      }

      const stuKelasNorm = normK(verifiedStu.kelas);
      const reqJNorm = normJ(reqJenjang);
      const allSoalRows = readSheetObjects_(ss.getSheetByName('BankSoal')).map((s) => {
        s.opsi = safeJsonParse_(s.opsi, []);
        s.kunci = Number(s.kunci || 0);
        return s;
      });
      const babPool = allSoalRows.filter((s) => {
        const matchBab = (reqMateriId && String(s.materiId || '').trim() === reqMateriId) ||
          (normJ(s.jenjang) === reqJNorm && Number(s.bab) === Number(reqBab));
        if (!matchBab) return false;
        const sk = normK(s.kelas);
        if (!sk || sk === 'semua' || sk === 'umum' || sk.indexOf('semua ') === 0) return true;
        if (sk === reqJNorm || sk === 'kelas ' + reqJNorm) return true;
        return !stuKelasNorm || sk === stuKelasNorm;
      });

      let evalQuestions = babPool;
      if (Array.isArray(payload.questionIds) && payload.questionIds.length > 0) {
        const poolById = {};
        babPool.forEach((q) => { poolById[String(q.id)] = q; });
        const ordered = [];
        payload.questionIds.forEach((qid) => {
          const hit = poolById[String(qid)];
          if (hit && ordered.indexOf(hit) === -1) ordered.push(hit);
        });
        if (ordered.length > 0) evalQuestions = ordered;
      }

      const answersMap = payload.answers && typeof payload.answers === 'object' ? payload.answers : null;
      let totalSoal = 0;
      let benar = 0;
      let skor = 0;
      let review = [];

      if (answersMap && evalQuestions.length > 0) {
        totalSoal = evalQuestions.length;
        review = evalQuestions.map((q) => {
          const rawPicked = answersMap[String(q.id)];
          const picked = rawPicked !== undefined && rawPicked !== null && String(rawPicked).trim() !== ''
            ? Number(rawPicked)
            : -1;
          const kunci = Number(q.kunci || 0);
          const isRight = picked >= 0 && picked === kunci;
          if (isRight) benar += 1;
          return {
            id: q.id,
            pertanyaan: q.pertanyaan,
            gambarUrl: q.gambarUrl || '',
            opsi: q.opsi || [],
            picked: picked,
            kunci: kunci,
            pembahasan: q.pembahasan || '',
            isRight: isRight
          };
        });
        skor = totalSoal > 0 ? Math.round((benar / totalSoal) * 100) : 0;
      } else if (verifiedStu.isAdmin) {
        totalSoal = Math.max(0, Math.round(Number(payload.totalSoal || 0)));
        const rawBenar = Math.max(0, Math.round(Number(payload.benar || 0)));
        benar = totalSoal > 0 ? Math.min(totalSoal, rawBenar) : rawBenar;
        skor = Math.min(100, Math.max(0, Math.round(Number(payload.skor || 0))));
      } else {
        return jsonOut_({ ok: false, error: 'Jawaban evaluasi wajib dikirim dari formulir Smart Test resmi.' });
      }

      const rec = withTimestampId_({
        nisn: verifiedStu.nisn,
        nama: verifiedStu.nama,
        kelas: verifiedStu.kelas,
        jenjang: reqJenjang,
        bab: reqBab,
        skor: Number.isFinite(skor) ? skor : 0,
        benar: Number.isFinite(benar) ? benar : 0,
        totalSoal: Number.isFinite(totalSoal) ? totalSoal : 0,
        waktuDetik: Math.max(0, Math.round(Number(payload.waktuDetik || 0))),
        catatanGuru: '',
        izinUlang: false
      }, 'EVL');
      appendObjectRow_(evlSheet, SHEET_SCHEMAS.Evaluasi, rec);
      return jsonOut_({ ok: true, data: { record: rec, review: review } });
    }

    if (action === 'submitRuangKritis') {
      const verifiedStu = verifySubmissionStudent_(ss, body, payload);
      if (!verifiedStu.ok) return jsonOut_({ ok: false, error: verifiedStu.error });
      const rec = withTimestampId_({
        nisn: verifiedStu.nisn,
        nama: verifiedStu.nama,
        kelas: verifiedStu.kelas,
        materiId: sanitizeSheetText_(payload.materiId, 40),
        nilaiKbc: sanitizeSheetText_(payload.nilaiKbc, 120),
        analisis: sanitizeMultiLineSheetText_(payload.analisis, 2500),
        dikurasi: false,
        nilai: '',
        catatanGuru: ''
      }, 'KRIT');
      appendObjectRow_(ss.getSheetByName('RuangKritis'), SHEET_SCHEMAS.RuangKritis, rec);
      return jsonOut_({ ok: true, data: rec });
    }

    if (action === 'submitAmaliyah') {
      const verifiedStu = verifySubmissionStudent_(ss, body, payload);
      if (!verifiedStu.ok) return jsonOut_({ ok: false, error: verifiedStu.error });
      const rec = withTimestampId_({
        nisn: verifiedStu.nisn,
        nama: verifiedStu.nama,
        kelas: verifiedStu.kelas,
        bab: sanitizeSheetText_(payload.bab, 40),
        lulusSensorGadget: Boolean(payload.lulusSensorGadget),
        zeroProkrastinasi: Boolean(payload.zeroProkrastinasi),
        petarungFokus: Boolean(payload.petarungFokus),
        pencapaianTerbaik: sanitizeMultiLineSheetText_(payload.pencapaianTerbaik, 1000),
        refleksiKbc: sanitizeMultiLineSheetText_(payload.refleksiKbc, 1000),
        nilai: '',
        catatanGuru: ''
      }, 'AML');
      appendObjectRow_(ss.getSheetByName('Amaliyah'), SHEET_SCHEMAS.Amaliyah, rec);
      return jsonOut_({ ok: true, data: rec });
    }

    if (action === 'submitDiskusi') {
      const verifiedStu = verifySubmissionStudent_(ss, body, payload);
      if (!verifiedStu.ok) return jsonOut_({ ok: false, error: verifiedStu.error });
      const rec = withTimestampId_({
        materiId: sanitizeSheetText_(payload.materiId, 40),
        nisn: verifiedStu.nisn,
        nama: verifiedStu.nama,
        kelas: verifiedStu.kelas,
        pesan: sanitizeMultiLineSheetText_(payload.pesan, 1500)
      }, 'DSK');
      appendObjectRow_(ss.getSheetByName('Diskusi'), SHEET_SCHEMAS.Diskusi, rec);
      return jsonOut_({ ok: true, data: rec });
    }

    if (action === 'submitTugas') {
      const verifiedStu = verifySubmissionStudent_(ss, body, payload);
      if (!verifiedStu.ok) return jsonOut_({ ok: false, error: verifiedStu.error });
      let safeFileUrl = isSafeHttpUrlOrEmpty_(payload.fileUrl) ? String(payload.fileUrl || '').trim() : '';
      if (payload.fileBase64 && payload.fileName) {
        const up = validateDriveUpload_(payload.fileBase64, payload.fileMime, payload.fileName, { allowDocs: true, maxBytes: 10 * 1024 * 1024 });
        if (!up.ok) return jsonOut_({ ok: false, error: up.error });
        safeFileUrl = saveBase64ToDrive_(ss, DRIVE_TUGAS_FOLDER, payload.fileBase64, up.mimeType, up.fileName, false);
      }
      if (!safeFileUrl && payload.fileUrl) {
        return jsonOut_({ ok: false, error: 'Tautan file tugas wajib memakai URL https:// atau http:// yang valid.' });
      }
      const rec = withTimestampId_({
        nisn: verifiedStu.nisn,
        nama: verifiedStu.nama,
        kelas: verifiedStu.kelas,
        materiId: sanitizeSheetText_(payload.materiId, 40),
        bab: sanitizeSheetText_(payload.bab, 120),
        jenisTugas: sanitizeSheetText_(payload.jenisTugas, 120),
        fileUrl: safeFileUrl,
        catatan: sanitizeMultiLineSheetText_(payload.catatan, 800),
        nilai: '',
        catatanGuru: ''
      }, 'TGS');
      appendObjectRow_(ss.getSheetByName('Tugas'), SHEET_SCHEMAS.Tugas, rec);
      return jsonOut_({ ok: true, data: rec });
    }

    if (action === 'submitBelajarKomentar') {
      const komSheet = ss.getSheetByName('AyoBelajarKomentar');
      const cfgSheet = ss.getSheetByName('AyoBelajarConfig');
      ensureSheetColumns_(komSheet, SHEET_SCHEMAS.AyoBelajarKomentar, 'AyoBelajarKomentar');
      ensureSheetColumns_(cfgSheet, SHEET_SCHEMAS.AyoBelajarConfig, 'AyoBelajarConfig');

      const topicId = String(payload.topicId || '').trim();
      const nama = sanitizeSheetText_(payload.nama, 80);
      const instansi = sanitizeSheetText_(payload.instansi, 100);
      const pekerjaan = sanitizeSheetText_(payload.pekerjaan, 60);
      const email = String(payload.email || '').trim().slice(0, 100);
      const noHpRaw = String(payload.noHp || '').replace(/[^\d+]/g, '').slice(0, 20);
      const komentar = sanitizeSheetText_(payload.komentar, 650);

      if (!topicId || nama.length < 2 || instansi.length < 2 || pekerjaan.length < 2 || !komentar || komentar.length < 4) {
        return jsonOut_({ ok: false, error: 'Semua kolom wajib diisi lengkap (Nama, Instansi/Sekolah, Pekerjaan, Email, No. HP, dan Komentar).' });
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        return jsonOut_({ ok: false, error: 'Format alamat Email tidak valid.' });
      }
      if (noHpRaw.replace(/\D/g, '').length < 8) {
        return jsonOut_({ ok: false, error: 'Nomor HP/WhatsApp wajib minimal 8 digit angka.' });
      }

      const cfgRow = readSheetObjects_(cfgSheet).find((c) => String(c.id) === topicId);
      if (cfgRow && (cfgRow.komentarAktif === false || String(cfgRow.komentarAktif).toLowerCase() === 'false')) {
        return jsonOut_({ ok: false, error: 'Kolom komentar untuk praktikum ini sedang dinonaktifkan oleh Guru.' });
      }

      const checkFields = [nama, instansi, pekerjaan, komentar].join(' ');
      if (containsProfanityOrSpam_(checkFields)) {
        return jsonOut_({
          ok: false,
          error: 'Komentar diblokir karena mengandung kata kasar/tidak pantas atau tautan terlarang. Gunakan bahasa yang santun dan sesuai konteks PAI.'
        });
      }

      const rec = withTimestampId_({
        topicId: topicId,
        topicTitle: sanitizeSheetText_(payload.topicTitle || (cfgRow && cfgRow.judul) || topicId, 120),
        kategoriTitle: sanitizeSheetText_(payload.kategoriTitle || '', 80),
        nama: nama,
        instansi: instansi,
        pekerjaan: pekerjaan,
        email: email,
        noHp: noHpRaw,
        komentar: komentar
      }, 'KMNT');
      const nextRow = komSheet.getLastRow() + 1;
      formatNisnColumnsAsText_(komSheet, SHEET_SCHEMAS.AyoBelajarKomentar, nextRow, 1);
      appendObjectRow_(komSheet, SHEET_SCHEMAS.AyoBelajarKomentar, rec);
      invalidatePublicCache_();
      const publicRec = Object.assign({}, rec);
      delete publicRec.email;
      delete publicRec.noHp;
      return jsonOut_({ ok: true, data: publicRec });
    }

    /* ---- Portal Siswa Auth (Username = NISN, Password = Kustom / Standar NISN) ---- */
    if (action === 'verifyStudent') {
      const nisn = String(payload.nisn || '').replace(/^'+/, '').trim();
      const pass = String(payload.password || '').trim();
      const rlKey = 'stu:' + (nisn || 'empty');
      if (isRateLimited_(rlKey)) {
        return jsonOut_({ ok: false, error: 'Terlalu banyak percobaan login gagal. Silakan tunggu 15 menit sebelum mencoba lagi.' });
      }
      const student = findActiveStudentByNisn_(ss, nisn);
      const valid = checkStudentCredential_(student, pass);
      if (!valid) {
        recordAuthFailure_(rlKey);
      } else {
        clearAuthFailures_(rlKey);
        if (student && student.password && String(student.password).trim() !== '' && !isHashedPassword_(student.password)) {
          try {
            const stuSheet = ss.getSheetByName('Siswa');
            upsertSiswaByNisnOrId_(stuSheet, Object.assign({}, student, {
              id: nisn,
              nisn: nisn,
              password: hashPasswordSha256_(pass)
            }));
          } catch (migErr) {}
        }
      }
      const sessionToken = valid ? issueSessionToken_('student', { nisn: nisn }) : '';
      const bundle = valid ? buildStudentPortalBundle_(ss, student, nisn) : {
        myAbsensi: [],
        myRuangKritis: [],
        myEvaluasi: [],
        myAmaliyah: [],
        myTugas: [],
        myDiskusi: [],
        jadwal: []
      };
      return jsonOut_({
        ok: true,
        data: Object.assign({
          valid: valid,
          sessionToken: sessionToken,
          student: valid ? sanitizeStudentForClient_(student, true) : null
        }, bundle)
      });
    }

    if (action === 'getStudentPortalData') {
      const authStu = checkStudentAuthOrToken_(ss, body, payload);
      if (!authStu.ok) {
        return jsonOut_({ ok: false, error: 'Sesi siswa tidak valid. Silakan login kembali.' });
      }
      const bundle = buildStudentPortalBundle_(ss, authStu.student, authStu.nisn);
      return jsonOut_({
        ok: true,
        data: Object.assign({
          student: sanitizeStudentForClient_(authStu.student, true),
          fetchedAt: new Date().toISOString()
        }, bundle)
      });
    }

    if (action === 'submitStudentAbsensi') {
      const authStu = checkStudentAuthOrToken_(ss, body, payload);
      if (!authStu.ok) {
        return jsonOut_({ ok: false, error: 'Autentikasi siswa tidak valid.' });
      }
      const nisn = authStu.nisn;
      const student = authStu.student;
      const jadwalId = String(payload.jadwalId || '').trim();

      const jdw = readSheetObjects_(ss.getSheetByName('Jadwal')).find((j) => String(j.id) === jadwalId);
      if (!jdw) {
        return jsonOut_({ ok: false, error: 'Jadwal pembelajaran tidak ditemukan.' });
      }
      if (String(jdw.kelas) !== String(student.kelas)) {
        return jsonOut_({ ok: false, error: 'Jadwal ini bukan untuk kelas Anda.' });
      }
      if (String(jdw.jenis) !== 'Daring') {
        return jsonOut_({ ok: false, error: 'Presensi mandiri hanya tersedia untuk pembelajaran Daring.' });
      }
      if (String(jdw.status) !== 'Sedang Berlangsung') {
        return jsonOut_({ ok: false, error: 'Presensi ditutup karena pembelajaran sudah Terlaksana atau belum berlangsung.' });
      }

      const absSheet = ss.getSheetByName('Absensi');
      ensureSheetColumns_(absSheet, SHEET_SCHEMAS.Absensi, 'Absensi');
      const absValues = absSheet.getDataRange().getValues();
      const absHeaders = absValues[0].map(String);
      const jIdCol = absHeaders.indexOf('jadwalId');
      const nisnCol = absHeaders.indexOf('nisn');
      const statusCol = absHeaders.indexOf('status');
      let existingRowNum = -1;
      for (let r = 1; r < absValues.length; r++) {
        const rJId = jIdCol !== -1 ? String(absValues[r][jIdCol]).trim() : '';
        const rNisn = nisnCol !== -1 ? String(absValues[r][nisnCol]).replace(/^'+/, '').trim() : '';
        if (rJId === jadwalId && rNisn === nisn) {
          const rStatus = statusCol !== -1 ? String(absValues[r][statusCol] || '').trim().toLowerCase() : '';
          if (rStatus && rStatus !== 'belum absen') {
            return jsonOut_({ ok: false, error: 'Anda sudah mengisi presensi untuk jadwal ini.' });
          }
          existingRowNum = r + 1;
          break;
        }
      }

      const recId = String(payload.recordId || '').trim() || ('ABS-' + new Date().getTime());
      let fotoUrl = isSafeHttpUrlOrEmpty_(payload.fotoUrl) ? String(payload.fotoUrl || '').trim() : '';
      if (payload.fotoBase64) {
        const safeFileName = String(payload.fotoName || formatAbsensiSelfieFileName_(jdw.tanggal, student.kelas, nisn, recId));
        const upSelfie = validateDriveUpload_(payload.fotoBase64, payload.fotoMime || 'image/jpeg', safeFileName, { imagesOnly: true, maxBytes: 5 * 1024 * 1024 });
        if (!upSelfie.ok) return jsonOut_({ ok: false, error: upSelfie.error });
        try {
          fotoUrl = saveBase64ToDrive_(
            ss,
            DRIVE_ABSENSI_FOLDER,
            payload.fotoBase64,
            upSelfie.mimeType,
            upSelfie.fileName,
            true
          );
        } catch (driveErr) {
          const rawMsg = String((driveErr && driveErr.message) || driveErr || '');
          const isPerm = /izin|permission|access denied|akses ditolak|unauthorized|authorization/i.test(rawMsg);
          if (isPerm) {
            return jsonOut_({
              ok: false,
              error: 'Akses ditolak DriveApp (' + rawMsg + '). Solusi untuk Guru: (1) Buka Editor Apps Script -> pilih fungsi "otorisasiDriveAbsensi" -> klik Jalankan (Run) & klik Izinkan/Allow akses Google Drive; (2) Di Deploy -> Kelola Deployment -> Edit -> pastikan "Jalankan sebagai: Saya (pemilik)" & "Yang memiliki akses: Siapa saja" lalu pilih Versi Baru.'
            });
          }
          throw driveErr;
        }
      }

      const rec = {
        id: recId,
        timestamp: new Date().toISOString(),
        jadwalId: jdw.id,
        tanggal: jdw.tanggal,
        jadwal: jdw.jamKe,
        materi: jdw.materiJudul,
        kelas: student.kelas,
        nisn: nisn,
        nama: student.nama,
        status: String(payload.status || 'Hadir'),
        catatan: String(payload.catatan || 'Presensi daring selfie oleh siswa'),
        fotoUrl: fotoUrl
      };
      const rowValues = absHeaders.map((h) => (rec[h] !== undefined && rec[h] !== null ? rec[h] : ''));
      const targetRowNum = existingRowNum > 0 ? existingRowNum : absSheet.getLastRow() + 1;
      formatNisnColumnsAsText_(absSheet, absHeaders, targetRowNum, 1);
      absSheet.getRange(targetRowNum, 1, 1, absHeaders.length).setValues([rowValues]);
      return jsonOut_({ ok: true, data: { record: rec } });
    }

    if (action === 'changeStudentPassword') {
      const authStu = checkStudentAuthOrToken_(ss, body, payload);
      if (!authStu.ok) {
        return jsonOut_({ ok: false, error: 'Sesi akun siswa tidak valid. Silakan login ulang.' });
      }
      const nisn = authStu.nisn;
      const student = authStu.student;
      const newPass = String(payload.newPassword || '').trim();
      const confirmPass = String(payload.confirmPassword || '').trim();
      const siswaSheet = ss.getSheetByName('Siswa');
      ensureSheetColumns_(siswaSheet, SHEET_SCHEMAS.Siswa, 'Siswa');
      if (!newPass || newPass.length < 4 || newPass.length > 64) {
        return jsonOut_({ ok: false, error: 'Password baru harus terdiri dari 4–64 karakter.' });
      }
      if (newPass !== confirmPass) {
        return jsonOut_({ ok: false, error: 'Konfirmasi ulangi password baru tidak cocok.' });
      }
      const storedPass = newPass === nisn ? '' : hashPasswordSha256_(newPass);
      upsertSiswaByNisnOrId_(siswaSheet, Object.assign({}, student, {
        id: nisn,
        nisn: nisn,
        password: storedPass
      }));
      return jsonOut_({
        ok: true,
        data: {
          changed: true,
          nisn: nisn,
          hasCustomPassword: Boolean(storedPass)
        }
      });
    }

    // Admin Username + Password / Session Token Auth
    const cfg = getSettingsMap_(ss);
    const expectedUser = String(cfg.adminUsername || 'admin').trim();
    const expectedPass = String(cfg.adminPassword || 'admin123').trim();
    const reqUser = String(body.username || payload.username || '').trim();
    const reqPass = String(body.password || payload.password || '').trim();

    if (action === 'verifyAdmin') {
      const admRlKey = 'adm:' + (reqUser || 'admin');
      if (isRateLimited_(admRlKey)) {
        return jsonOut_({ ok: false, error: 'Terlalu banyak percobaan login Admin gagal. Silakan tunggu 15 menit sebelum mencoba lagi.' });
      }
      const valid = safeEqualStr_(reqUser, expectedUser) && verifyPasswordSecret_(expectedPass, reqPass);
      if (!valid) {
        recordAuthFailure_(admRlKey);
      } else {
        clearAuthFailures_(admRlKey);
        if (!isHashedPassword_(expectedPass) && reqPass) {
          try {
            const nextCfg = Object.assign({}, cfg, { adminPassword: hashPasswordSha256_(reqPass) });
            saveSettingsMap_(ss, nextCfg);
          } catch (admMigErr) {}
        }
      }
      const sessionToken = valid ? issueSessionToken_('admin', { username: expectedUser }) : '';
      return jsonOut_({
        ok: true,
        data: {
          valid: valid,
          sessionToken: sessionToken,
          dashboard: valid ? buildFullAdminData_(ss) : null
        }
      });
    }

    const tokenAdmin = resolveSessionToken_(body.token || payload.token, 'admin');
    const isAdminValid =
      Boolean(tokenAdmin && safeEqualStr_(tokenAdmin.username, expectedUser)) ||
      (safeEqualStr_(reqUser, expectedUser) && verifyPasswordSecret_(expectedPass, reqPass));
    if (!isAdminValid) {
      return jsonOut_({ ok: false, error: 'Akses ditolak: Sesi atau kredensial Guru tidak valid. Silakan login ulang.' });
    }

    if (action === 'setupDatabase') {
      return jsonOut_({ ok: true, data: setupDatabase() });
    }

    if (action === 'getAdminDashboard') {
      return jsonOut_({ ok: true, data: buildFullAdminData_(ss) });
    }

    if (action === 'uploadMedia') {
      if (!payload.fileBase64 || !payload.fileName) {
        return jsonOut_({ ok: false, error: 'File media tidak ditemukan.' });
      }
      const isAudioUpload = /^audio\//i.test(String(payload.fileMime || '')) || /\.(mp3|wav|m4a|ogg|webm)$/i.test(String(payload.fileName || ''));
      const upMed = validateDriveUpload_(payload.fileBase64, payload.fileMime, payload.fileName, {
        allowDocs: !isAudioUpload,
        allowAudio: isAudioUpload,
        maxBytes: 10 * 1024 * 1024
      });
      if (!upMed.ok) return jsonOut_({ ok: false, error: upMed.error });
      const mediaUrl = saveBase64ToDrive_(
        ss,
        DRIVE_MEDIA_FOLDER,
        payload.fileBase64,
        upMed.mimeType,
        upMed.fileName,
        isAudioUpload ? 'audio' : true
      );
      return jsonOut_({ ok: true, data: { url: mediaUrl } });
    }

    /* ---- Admin: Kelas, Siswa (Wajib NISN), Jadwal, Daftar Hadir ---- */
    if (action === 'saveKelas') {
      upsertObjectRow_(ss.getSheetByName('Kelas'), SHEET_SCHEMAS.Kelas, payload, 'id');
      syncClassesIntoSettings_(ss);
      return jsonOut_({ ok: true, data: payload });
    }

    if (action === 'deleteKelas') {
      deleteById_(ss.getSheetByName('Kelas'), payload.id);
      syncClassesIntoSettings_(ss);
      return jsonOut_({ ok: true, data: { deleted: payload.id } });
    }

    if (action === 'saveSiswa') {
      const nisn = String(payload.nisn || payload.nis || payload.id || '').replace(/^'+/, '').trim();
      if (!/^\d{10}$/.test(nisn)) {
        return jsonOut_({ ok: false, error: 'NISN wajib tepat 10 digit angka (0–9).' });
      }
      const siswaSheet = ss.getSheetByName('Siswa');
      ensureSheetColumns_(siswaSheet, SHEET_SCHEMAS.Siswa, 'Siswa');
      const prevId = String(payload.prevId || '').replace(/^'+/, '').trim();
      const existingAll = readSheetObjects_(siswaSheet);
      const dup = existingAll.find((s) => {
        const sNisn = String(s.nisn || s.id || '').replace(/^'+/, '').trim();
        const sId = String(s.id || '').replace(/^'+/, '').trim();
        if (prevId && (sId === prevId || sNisn === prevId)) return false;
        return sNisn === nisn;
      });
      if (dup) {
        return jsonOut_({ ok: false, error: 'NISN ' + nisn + ' sudah digunakan oleh siswa ' + dup.nama + ' (' + dup.kelas + ').' });
      }
      const item = Object.assign({}, payload, { id: nisn, nisn: nisn });
      if (item.password !== undefined) {
        const rawStuPass = String(item.password || '').trim();
        if (!rawStuPass || rawStuPass === nisn) {
          item.password = '';
        } else if (!isHashedPassword_(rawStuPass)) {
          item.password = hashPasswordSha256_(rawStuPass);
        }
      }
      upsertSiswaByNisnOrId_(siswaSheet, item);
      return jsonOut_({ ok: true, data: sanitizeStudentForClient_(item, true) });
    }

    if (action === 'resetStudentPassword') {
      const targetKey = String(payload.id || payload.nisn || '').replace(/^'+/, '').trim();
      if (!targetKey) {
        return jsonOut_({ ok: false, error: 'NISN siswa yang akan direset tidak valid.' });
      }
      const siswaSheet = ss.getSheetByName('Siswa');
      ensureSheetColumns_(siswaSheet, SHEET_SCHEMAS.Siswa, 'Siswa');
      const student = readSheetObjects_(siswaSheet).find(
        (s) => String(s.nisn || '').replace(/^'+/, '').trim() === targetKey || String(s.id || '').replace(/^'+/, '').trim() === targetKey
      );
      if (!student) {
        return jsonOut_({ ok: false, error: 'Data siswa dengan NISN tersebut tidak ditemukan.' });
      }
      const cleanNisn = String(student.nisn || student.id || targetKey).replace(/^'+/, '').trim();
      upsertSiswaByNisnOrId_(siswaSheet, Object.assign({}, student, {
        id: cleanNisn,
        nisn: cleanNisn,
        password: ''
      }));
      return jsonOut_({
        ok: true,
        data: { reset: true, nisn: cleanNisn, hasCustomPassword: false }
      });
    }

    if (action === 'deleteSiswa') {
      deleteById_(ss.getSheetByName('Siswa'), payload.id);
      return jsonOut_({ ok: true, data: { deleted: payload.id } });
    }

    if (action === 'importSiswaBatch') {
      const rows = Array.isArray(payload.rows) ? payload.rows : [];
      const siswaSheet = ss.getSheetByName('Siswa');
      const existingAll = readSheetObjects_(siswaSheet);
      const seen = {};
      let importedCount = 0;
      let skippedCount = 0;
      rows.forEach((r) => {
        const nisn = String(r.nisn || r.nis || r.id || '').replace(/^'+/, '').trim();
        const nama = String(r.nama || '').trim();
        const kelas = String(r.kelas || '').trim();
        if (!/^\d{10}$/.test(nisn) || !nama || !kelas || seen[nisn]) {
          skippedCount++;
          return;
        }
        const dupOther = existingAll.find(
          (s) => String(s.nisn || s.id || '').trim() === nisn && String(s.nama || '').trim().toLowerCase() !== nama.toLowerCase()
        );
        if (dupOther) {
          skippedCount++;
          return;
        }
        seen[nisn] = true;
        upsertSiswaByNisnOrId_(siswaSheet, Object.assign({}, r, { id: nisn, nisn: nisn, nama: nama, kelas: kelas }));
        importedCount++;
      });
      return jsonOut_({ ok: true, data: { imported: importedCount, skipped: skippedCount } });
    }

    if (action === 'saveJadwal') {
      upsertObjectRow_(ss.getSheetByName('Jadwal'), SHEET_SCHEMAS.Jadwal, payload, 'id');
      return jsonOut_({ ok: true, data: payload });
    }

    if (action === 'deleteJadwal') {
      deleteById_(ss.getSheetByName('Jadwal'), payload.id);
      return jsonOut_({ ok: true, data: { deleted: payload.id } });
    }

    if (action === 'saveAbsensiBatch') {
      const sheet = ss.getSheetByName('Absensi');
      ensureSheetColumns_(sheet, SHEET_SCHEMAS.Absensi, 'Absensi');
      const jadwalId = String(payload.jadwalId || '');
      const tanggal = String(payload.tanggal || '');
      const jadwal = String(payload.jadwal || '');
      const kelas = String(payload.kelas || '');
      const records = Array.isArray(payload.records) ? payload.records : [];

      replaceSessionAbsensi_(sheet, jadwalId, tanggal, jadwal, kelas, records);
      return jsonOut_({ ok: true, data: { saved: records.length } });
    }

    /* ---- Admin: Banner, Materi, Tajwid, Soal, Galeri, Pengaturan ---- */
    if (action === 'saveBanner') {
      upsertObjectRow_(ss.getSheetByName('BannerSlide'), SHEET_SCHEMAS.BannerSlide, payload, 'id');
      return jsonOut_({ ok: true, data: { id: payload.id || '', saved: true } });
    }

    if (action === 'deleteBanner') {
      deleteById_(ss.getSheetByName('BannerSlide'), payload.id);
      return jsonOut_({ ok: true, data: { deleted: payload.id } });
    }

    if (action === 'saveMateri') {
      const materiSheet = ss.getSheetByName('Materi');
      ensureSheetColumns_(materiSheet, SHEET_SCHEMAS.Materi, 'Materi');
      const item = Object.assign({}, payload, {
        dnaPoin: Array.isArray(payload.dnaPoin) ? JSON.stringify(payload.dnaPoin) : String(payload.dnaPoin || '[]'),
        galeriGambar: Array.isArray(payload.galeriGambar) ? JSON.stringify(payload.galeriGambar) : String(payload.galeriGambar || '[]'),
        dalilUtama: (payload.dalilUtama && typeof payload.dalilUtama === 'object') ? JSON.stringify(payload.dalilUtama) : String(payload.dalilUtama || ''),
        materiPokok: Array.isArray(payload.materiPokok) ? JSON.stringify(payload.materiPokok) : String(payload.materiPokok || '[]'),
        berdiferensiasi: (payload.berdiferensiasi && typeof payload.berdiferensiasi === 'object') ? JSON.stringify(payload.berdiferensiasi) : String(payload.berdiferensiasi || '')
      });
      const keys = Object.keys(item);
      for (let i = 0; i < keys.length; i++) {
        const k = keys[i];
        const vStr = item[k] !== undefined && item[k] !== null ? String(item[k]) : '';
        if (vStr.length > 49500) {
          return jsonOut_({
            ok: false,
            error: 'Data kolom "' + k + '" melebihi batas 50.000 karakter Google Sheets (' + vStr.length + ' karakter). Kurangi jumlah gambar atau kompres ulang gambarnya.'
          });
        }
      }
      upsertObjectRow_(materiSheet, SHEET_SCHEMAS.Materi, item, 'id');
      return jsonOut_({ ok: true, data: { id: item.id || '', saved: true } });
    }

    if (action === 'deleteMateri') {
      deleteById_(ss.getSheetByName('Materi'), payload.id);
      return jsonOut_({ ok: true, data: { deleted: payload.id } });
    }

    if (action === 'importMateriBatch') {
      const rows = Array.isArray(payload.rows) ? payload.rows : [];
      const matSheet = ss.getSheetByName('Materi');
      ensureSheetColumns_(matSheet, SHEET_SCHEMAS.Materi, 'Materi');
      const existingData = matSheet.getDataRange().getValues();
      const sheetHeaders = existingData[0].map(String);
      const existingIds = {};
      existingData.slice(1).forEach((row) => {
        if (row[0]) existingIds[String(row[0])] = true;
      });
      const newRows = [];
      let importedCount = 0;

      for (let idx = 0; idx < rows.length; idx++) {
        const r = rows[idx] || {};
        const judul = String(r.judul || '').trim();
        if (!judul) continue;
        const item = Object.assign({}, r, {
          id: r.id || ('MAT-' + new Date().getTime() + '-' + idx),
          dnaPoin: Array.isArray(r.dnaPoin) ? JSON.stringify(r.dnaPoin) : String(r.dnaPoin || '[]'),
          galeriGambar: Array.isArray(r.galeriGambar) ? JSON.stringify(r.galeriGambar) : String(r.galeriGambar || '[]'),
          dalilUtama: (r.dalilUtama && typeof r.dalilUtama === 'object') ? JSON.stringify(r.dalilUtama) : String(r.dalilUtama || ''),
          materiPokok: Array.isArray(r.materiPokok) ? JSON.stringify(r.materiPokok) : String(r.materiPokok || '[]'),
          berdiferensiasi: (r.berdiferensiasi && typeof r.berdiferensiasi === 'object') ? JSON.stringify(r.berdiferensiasi) : String(r.berdiferensiasi || '')
        });
        const keys = Object.keys(item);
        for (let kIdx = 0; kIdx < keys.length; kIdx++) {
          const k = keys[kIdx];
          const vStr = item[k] !== undefined && item[k] !== null ? String(item[k]) : '';
          if (vStr.length > 49500) {
            return jsonOut_({
              ok: false,
              error: 'Baris materi "' + judul + '" kolom "' + k + '" melebihi batas 50.000 karakter Google Sheets.'
            });
          }
        }
        if (existingIds[String(item.id)]) {
          upsertObjectRow_(matSheet, SHEET_SCHEMAS.Materi, item, 'id');
        } else {
          existingIds[String(item.id)] = true;
          newRows.push(sheetHeaders.map((h) => (item[h] !== undefined && item[h] !== null ? item[h] : '')));
        }
        importedCount++;
      }

      if (newRows.length > 0) {
        const startRow = matSheet.getLastRow() + 1;
        matSheet.getRange(startRow, 1, newRows.length, sheetHeaders.length).setValues(newRows);
      }

      return jsonOut_({ ok: true, data: { imported: importedCount } });
    }

    if (action === 'saveTajwid') {
      upsertObjectRow_(ss.getSheetByName('Tajwid'), SHEET_SCHEMAS.Tajwid, payload, 'id');
      return jsonOut_({ ok: true, data: payload });
    }

    if (action === 'deleteTajwid') {
      deleteById_(ss.getSheetByName('Tajwid'), payload.id);
      return jsonOut_({ ok: true, data: { deleted: payload.id } });
    }

    if (action === 'saveSoal') {
      const soalSheet = ss.getSheetByName('BankSoal');
      ensureSheetColumns_(soalSheet, SHEET_SCHEMAS.BankSoal);
      const item = Object.assign({}, payload, {
        opsi: JSON.stringify(payload.opsi || [])
      });
      upsertObjectRow_(soalSheet, SHEET_SCHEMAS.BankSoal, item, 'id');
      return jsonOut_({ ok: true, data: payload });
    }

    if (action === 'deleteSoal') {
      deleteById_(ss.getSheetByName('BankSoal'), payload.id);
      return jsonOut_({ ok: true, data: { deleted: payload.id } });
    }

    if (action === 'importSoalBatch') {
      const rows = Array.isArray(payload.rows) ? payload.rows : [];
      const soalSheet = ss.getSheetByName('BankSoal');
      ensureSheetColumns_(soalSheet, SHEET_SCHEMAS.BankSoal);
      const data = soalSheet.getDataRange().getValues();
      const sheetHeaders = data[0].map(String);
      const newRows = [];
      let importedCount = 0;

      rows.forEach((r, idx) => {
        const pertanyaan = String(r.pertanyaan || '').trim();
        if (!pertanyaan) return;
        const item = Object.assign({}, r, {
          id: r.id || ('SOAL-' + new Date().getTime() + '-' + idx),
          opsi: JSON.stringify(Array.isArray(r.opsi) ? r.opsi : [])
        });
        const existIdx = data.slice(1).findIndex((row) => String(row[0]) === String(item.id));
        if (existIdx >= 0) {
          upsertObjectRow_(soalSheet, sheetHeaders, item, 'id');
        } else {
          newRows.push(sheetHeaders.map((h) => (item[h] !== undefined && item[h] !== null ? item[h] : '')));
        }
        importedCount++;
      });

      if (newRows.length > 0) {
        const startRow = soalSheet.getLastRow() + 1;
        soalSheet.getRange(startRow, 1, newRows.length, sheetHeaders.length).setValues(newRows);
      }

      return jsonOut_({ ok: true, data: { imported: importedCount } });
    }

    if (action === 'saveRuangKritisNilai') {
      return updateGradedSheetRow_(
        ss,
        'RuangKritis',
        SHEET_SCHEMAS.RuangKritis,
        payload,
        'Data Ruang Kritis tidak ditemukan.',
        true
      );
    }

    if (action === 'saveTugasNilai') {
      return updateGradedSheetRow_(
        ss,
        'Tugas',
        SHEET_SCHEMAS.Tugas,
        payload,
        'Data Tugas tidak ditemukan.',
        false
      );
    }

    if (action === 'saveAmaliyahNilai') {
      return updateGradedSheetRow_(
        ss,
        'Amaliyah',
        SHEET_SCHEMAS.Amaliyah,
        payload,
        'Data Jurnal Amaliyah tidak ditemukan.',
        false
      );
    }

    if (action === 'saveEvaluasiNilai') {
      const sheet = ss.getSheetByName('Evaluasi');
      ensureSheetColumns_(sheet, SHEET_SCHEMAS.Evaluasi, 'Evaluasi');
      const id = String(payload.id || '').trim();
      if (!id) {
        return jsonOut_({ ok: false, error: 'ID data evaluasi CBT tidak valid.' });
      }
      const existing = readSheetObjects_(sheet).find((r) => String(r.id) === id);
      if (!existing) {
        return jsonOut_({ ok: false, error: 'Data hasil Evaluasi CBT tidak ditemukan.' });
      }
      const nextSkor = payload.skor !== undefined && String(payload.skor).trim() !== ''
        ? Math.min(100, Math.max(0, Number(payload.skor)))
        : Number(existing.skor || 0);
      if (!Number.isFinite(nextSkor)) {
        return jsonOut_({ ok: false, error: 'Skor Evaluasi harus berupa angka 0–100.' });
      }
      const maxSoal = Math.max(0, Number(existing.totalSoal || 0));
      let nextBenar = existing.benar !== undefined ? Number(existing.benar || 0) : 0;
      if (payload.benar !== undefined && String(payload.benar).trim() !== '') {
        const bVal = Math.max(0, Math.round(Number(payload.benar)));
        if (!Number.isFinite(bVal)) {
          return jsonOut_({ ok: false, error: 'Jumlah jawaban benar tidak valid.' });
        }
        nextBenar = maxSoal > 0 ? Math.min(maxSoal, bVal) : bVal;
      }
      const merged = Object.assign({}, existing, {
        skor: nextSkor,
        benar: nextBenar,
        catatanGuru: payload.catatanGuru !== undefined ? String(payload.catatanGuru) : (existing.catatanGuru || '')
      });
      upsertObjectRow_(sheet, SHEET_SCHEMAS.Evaluasi, merged, 'id');
      return jsonOut_({ ok: true, data: merged });
    }

    if (action === 'allowEvaluasiRemidial') {
      const sheet = ss.getSheetByName('Evaluasi');
      ensureSheetColumns_(sheet, SHEET_SCHEMAS.Evaluasi, 'Evaluasi');
      const id = String(payload.id || '').trim();
      if (!id) {
        return jsonOut_({ ok: false, error: 'ID data evaluasi CBT tidak valid.' });
      }
      const existing = readSheetObjects_(sheet).find((r) => String(r.id) === id);
      if (!existing) {
        return jsonOut_({ ok: false, error: 'Data hasil Evaluasi CBT tidak ditemukan.' });
      }
      const nextAllow = payload.izinUlang === undefined ? true : Boolean(payload.izinUlang);
      const merged = Object.assign({}, existing, { izinUlang: nextAllow });
      upsertObjectRow_(sheet, SHEET_SCHEMAS.Evaluasi, merged, 'id');
      return jsonOut_({ ok: true, data: merged });
    }

    if (action === 'saveGaleri') {
      upsertObjectRow_(ss.getSheetByName('Galeri'), SHEET_SCHEMAS.Galeri, payload, 'id');
      return jsonOut_({ ok: true, data: { id: payload.id || '', saved: true } });
    }

    if (action === 'deleteGaleri') {
      deleteById_(ss.getSheetByName('Galeri'), payload.id);
      return jsonOut_({ ok: true, data: { deleted: payload.id } });
    }

    if (action === 'updatePengaturan') {
      const existingCfg = getSettingsMap_(ss);
      const nextCfg = Object.assign({}, existingCfg, payload);
      delete nextCfg.hasAdminPassword;
      const newAdmPass = payload && payload.adminPassword !== undefined ? String(payload.adminPassword || '').trim() : '';
      if (newAdmPass) {
        nextCfg.adminPassword = isHashedPassword_(newAdmPass) ? newAdmPass : hashPasswordSha256_(newAdmPass);
      } else {
        nextCfg.adminPassword = existingCfg.adminPassword || hashPasswordSha256_('admin123');
      }
      saveSettingsMap_(ss, nextCfg);
      invalidatePublicCache_();
      return jsonOut_({ ok: true, data: { saved: true } });
    }

    if (action === 'saveBelajarConfig') {
      const cfgSheet = ss.getSheetByName('AyoBelajarConfig');
      ensureSheetColumns_(cfgSheet, SHEET_SCHEMAS.AyoBelajarConfig, 'AyoBelajarConfig');
      const topicId = String(payload.id || '').trim();
      if (!topicId) {
        return jsonOut_({ ok: false, error: 'ID topik praktikum tidak valid.' });
      }
      const existing = readSheetObjects_(cfgSheet).find((c) => String(c.id) === topicId) || {};
      let nextCoverImage = existing.coverImage ? String(existing.coverImage) : '';
      if (payload.coverImage !== undefined) {
        const rawImg = String(payload.coverImage || '').trim();
        if (!rawImg) {
          nextCoverImage = '';
        } else if (
          /^data:image\/(?:png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/i.test(rawImg) ||
          /^https?:\/\/\S+$/i.test(rawImg) ||
          /^[a-zA-Z0-9_./-]+$/.test(rawImg)
        ) {
          nextCoverImage = rawImg;
        } else {
          return jsonOut_({ ok: false, error: 'Format gambar cover tidak valid. Gunakan upload crop Base64 atau URL https://' });
        }
      }
      if (nextCoverImage.length > 49500) {
        return jsonOut_({ ok: false, error: 'Ukuran gambar Base64 melebihi batas sel Spreadsheet (49.500 karakter). Silakan potong ulang gambar.' });
      }
      let nextPrayerAudiosStr = existing.prayerAudios ? String(existing.prayerAudios) : '';
      if (payload.prayerAudios !== undefined) {
        const rawMap = typeof payload.prayerAudios === 'string'
          ? safeJsonParse_(payload.prayerAudios, {})
          : (payload.prayerAudios && typeof payload.prayerAudios === 'object' ? payload.prayerAudios : {});
        const cleanMap = {};
        Object.keys(rawMap || {}).forEach((k) => {
          const val = String(rawMap[k] || '').trim();
          if (!val) return;
          if (/^https?:\/\/\S+$/i.test(val) || /^data:audio\/(?:mpeg|mp3|wav|ogg|webm|mp4|aac);base64,[A-Za-z0-9+/=]+$/i.test(val)) {
            cleanMap[String(k).slice(0, 32)] = val;
          }
        });
        nextPrayerAudiosStr = Object.keys(cleanMap).length ? JSON.stringify(cleanMap) : '';
      }
      if (nextPrayerAudiosStr.length > 49500) {
        return jsonOut_({ ok: false, error: 'Ukuran data audio Base64 melebihi batas sel Spreadsheet (49.500 karakter). Gunakan URL/Drive atau file MP3 lebih pendek.' });
      }
      const item = {
        id: topicId,
        kategoriId: String(payload.kategoriId || existing.kategoriId || '').trim(),
        judul: sanitizeSheetText_(payload.judul !== undefined ? payload.judul : existing.judul, 140),
        youtubeId: payload.youtubeId !== undefined ? extractYoutubeId_(payload.youtubeId) : String(existing.youtubeId || ''),
        coverImage: nextCoverImage,
        prayerAudios: nextPrayerAudiosStr,
        komentarAktif:
          payload.komentarAktif !== undefined
            ? (payload.komentarAktif === false || String(payload.komentarAktif).toLowerCase() === 'false' ? 'false' : 'true')
            : (String(existing.komentarAktif || 'true').toLowerCase() === 'false' ? 'false' : 'true'),
        updatedAt: new Date().toISOString()
      };
      upsertObjectRow_(cfgSheet, SHEET_SCHEMAS.AyoBelajarConfig, item, 'id');
      return jsonOut_({ ok: true, data: item });
    }

    if (action === 'deleteBelajarKomentar') {
      deleteById_(ss.getSheetByName('AyoBelajarKomentar'), payload.id);
      invalidatePublicCache_();
      return jsonOut_({ ok: true, data: { deleted: payload.id } });
    }

    if (action === 'saveGuruRiwayat') {
      const rwtSheet = ss.getSheetByName('ProfilGuruRiwayat');
      ensureSheetColumns_(rwtSheet, SHEET_SCHEMAS.ProfilGuruRiwayat, 'ProfilGuruRiwayat');
      const allowedCats = ['Mengajar', 'Pendidikan', 'Penghargaan', 'Diklat'];
      const rawCat = String(payload.kategori || 'Mengajar').trim();
      const kategori = allowedCats.indexOf(rawCat) !== -1 ? rawCat : 'Mengajar';
      const judul = sanitizeSheetText_(payload.judul, 160);
      if (!judul) {
        return jsonOut_({ ok: false, error: 'Judul riwayat guru tidak boleh kosong.' });
      }
      const cleanId = String(payload.id || '').trim() || ('RWT-' + new Date().getTime());
      const item = {
        id: cleanId,
        kategori: kategori,
        periode: sanitizeSheetText_(payload.periode, 60),
        judul: judul,
        instansi: sanitizeSheetText_(payload.instansi, 160),
        keterangan: sanitizeSheetText_(payload.keterangan, 400),
        urutan: Math.max(1, Math.round(Number(payload.urutan) || 1))
      };
      upsertObjectRow_(rwtSheet, SHEET_SCHEMAS.ProfilGuruRiwayat, item, 'id');
      invalidatePublicCache_();
      return jsonOut_({ ok: true, data: item });
    }

    if (action === 'deleteGuruRiwayat') {
      deleteById_(ss.getSheetByName('ProfilGuruRiwayat'), payload.id);
      invalidatePublicCache_();
      return jsonOut_({ ok: true, data: { deleted: payload.id } });
    }

    if (action === 'saveArenaGame') {
      const agSheet = ss.getSheetByName('ArenaGames');
      ensureSheetColumns_(agSheet, SHEET_SCHEMAS.ArenaGames, 'ArenaGames');
      const allowedEngines = ['tajwid', 'akhlak', 'fikih', 'faraid', 'battle'];
      const toneTagMap = {
        'tone-emerald': 'tag-emerald',
        'tone-rose': 'tag-rose',
        'tone-sky': 'tag-sky',
        'tone-gold': 'tag-gold',
        'tone-violet': 'tag-violet'
      };
      const rawEngine = String(payload.engine || 'battle').trim().toLowerCase();
      const engine = allowedEngines.indexOf(rawEngine) !== -1 ? rawEngine : 'battle';
      const title = sanitizeSheetText_(payload.title, 140);
      if (!title) {
        return jsonOut_({ ok: false, error: 'Judul jenis Arena Game tidak boleh kosong.' });
      }
      const tone = toneTagMap[String(payload.tone || '').trim()] ? String(payload.tone).trim() : 'tone-emerald';
      const cleanId = String(payload.id || '').trim().replace(/[^a-zA-Z0-9_-]/g, '') || ('GAME-' + new Date().getTime());
      const cleanJenjangTarget = ['Semua', 'X', 'XI', 'XII', 'Umum'].indexOf(String(payload.jenjangTarget || 'Semua').trim()) !== -1
        ? String(payload.jenjangTarget || 'Semua').trim()
        : 'Semua';
      const item = {
        id: cleanId,
        engine: engine,
        icon: sanitizeSheetText_(payload.icon || '🎮', 16) || '🎮',
        elemen: sanitizeSheetText_(payload.elemen || 'PAI & Budi Pekerti', 80) || 'PAI & Budi Pekerti',
        title: title,
        shortDesc: sanitizeMultiLineSheetText_(payload.shortDesc || '', 320),
        tone: tone,
        tagCls: toneTagMap[tone] || 'tag-emerald',
        jenjangBadge: sanitizeSheetText_(payload.jenjangBadge || 'Semua Kelas', 60) || 'Semua Kelas',
        jenjangTarget: cleanJenjangTarget,
        babFilter: sanitizeSheetText_(payload.babFilter || '', 16),
        urutan: Math.max(1, Math.round(Number(payload.urutan) || 1)),
        aktif: payload.aktif !== false && String(payload.aktif).toLowerCase() !== 'false'
      };
      upsertObjectRow_(agSheet, SHEET_SCHEMAS.ArenaGames, item, 'id');
      invalidatePublicCache_();
      return jsonOut_({ ok: true, data: item });
    }

    if (action === 'deleteArenaGame') {
      const targetId = String(payload.id || '').trim();
      if (!targetId) {
        return jsonOut_({ ok: false, error: 'ID jenis Arena Game tidak valid.' });
      }
      deleteById_(ss.getSheetByName('ArenaGames'), targetId);
      const agiSheet = ss.getSheetByName('ArenaGameItems');
      if (agiSheet && agiSheet.getLastRow() > 1) {
        const vals = agiSheet.getDataRange().getValues();
        const hdrs = vals[0].map(String);
        const gCol = hdrs.indexOf('gameId');
        if (gCol !== -1) {
          for (let r = vals.length - 1; r >= 1; r--) {
            if (String(vals[r][gCol]).trim() === targetId) {
              agiSheet.deleteRow(r + 1);
            }
          }
        }
      }
      invalidatePublicCache_();
      return jsonOut_({ ok: true, data: { deleted: targetId } });
    }

    if (action === 'saveArenaGameItem') {
      const agiSheet = ss.getSheetByName('ArenaGameItems');
      ensureSheetColumns_(agiSheet, SHEET_SCHEMAS.ArenaGameItems, 'ArenaGameItems');
      const gameId = String(payload.gameId || 'battle').trim().replace(/[^a-zA-Z0-9_-]/g, '');
      const allowedModes = ['bedah', 'ketuk', 'dilema', 'susun', 'vonis', 'waris', 'akad', 'spi', 'duel'];
      const rawMode = String(payload.modeKey || 'duel').trim().toLowerCase();
      const modeKey = allowedModes.indexOf(rawMode) !== -1 ? rawMode : 'duel';
      const title = sanitizeSheetText_(payload.title, 200);
      if (!gameId || !title) {
        return jsonOut_({ ok: false, error: 'Jenis game dan judul/ringkasan konten tidak boleh kosong.' });
      }
      const dataObj = payload.data && typeof payload.data === 'object'
        ? payload.data
        : safeJsonParse_(payload.dataJson, {});
      const dataJson = JSON.stringify(dataObj || {});
      if (dataJson.length > 49500) {
        return jsonOut_({ ok: false, error: 'Ukuran data konten game melebihi batas sel Spreadsheet (49.500 karakter).' });
      }
      const cleanId = String(payload.id || '').trim().replace(/[^a-zA-Z0-9_-]/g, '') || ('AGI-' + new Date().getTime());
      const cleanJenjang = ['X', 'XI', 'XII', 'Umum'].indexOf(String(payload.jenjang || 'Umum').trim()) !== -1
        ? String(payload.jenjang || 'Umum').trim()
        : 'Umum';
      const item = {
        id: cleanId,
        gameId: gameId,
        modeKey: modeKey,
        jenjang: cleanJenjang,
        bab: Math.max(0, Math.min(20, Math.round(Number(payload.bab) || 0))),
        materiId: sanitizeSheetText_(payload.materiId || '', 80),
        title: title,
        dataJson: dataJson,
        urutan: Math.max(1, Math.round(Number(payload.urutan) || 1)),
        aktif: payload.aktif !== false && String(payload.aktif).toLowerCase() !== 'false'
      };
      upsertObjectRow_(agiSheet, SHEET_SCHEMAS.ArenaGameItems, item, 'id');
      invalidatePublicCache_();
      return jsonOut_({
        ok: true,
        data: {
          id: item.id,
          gameId: item.gameId,
          modeKey: item.modeKey,
          jenjang: item.jenjang,
          bab: item.bab,
          materiId: item.materiId,
          title: item.title,
          data: dataObj || {},
          urutan: item.urutan,
          aktif: item.aktif
        }
      });
    }

    if (action === 'deleteArenaGameItem') {
      deleteById_(ss.getSheetByName('ArenaGameItems'), payload.id);
      invalidatePublicCache_();
      return jsonOut_({ ok: true, data: { deleted: payload.id } });
    }

    if (action === 'syncArenaGameDefaults') {
      const resSync = seedArenaGamesData_(ss, true);
      invalidatePublicCache_();
      return jsonOut_({
        ok: true,
        data: Object.assign({}, resSync, {
          arenaGames: buildPublicBootstrap_(ss).arenaGames,
          arenaGameItems: buildPublicBootstrap_(ss).arenaGameItems
        })
      });
    }

    return jsonOut_({ ok: false, error: 'Aksi POST tidak dikenali: ' + action });
  } catch (err) {
    return jsonOut_({ ok: false, error: err.message });
  } finally {
    if (hasLock) lock.releaseLock();
  }
}

/* -------------------- Helper Functions -------------------- */

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function jsonOutText_(jsonStr) {
  return ContentService
    .createTextOutput(jsonStr)
    .setMimeType(ContentService.MimeType.JSON);
}

function invalidatePublicCache_() {
  try {
    const cache = CacheService.getScriptCache();
    const keys = [PUBLIC_CACHE_PREFIX + 'meta'];
    for (let i = 0; i < 8; i++) keys.push(PUBLIC_CACHE_PREFIX + i);
    cache.removeAll(keys);
  } catch (e) {
    // Abaikan bila CacheService tidak tersedia
  }
}

function getCachedPublicBootstrapJson_(ss) {
  try {
    const cache = CacheService.getScriptCache();
    const countRaw = cache.get(PUBLIC_CACHE_PREFIX + 'meta');
    if (countRaw) {
      const count = Number(countRaw);
      if (count > 0 && count <= 8) {
        const keys = [];
        for (let i = 0; i < count; i++) keys.push(PUBLIC_CACHE_PREFIX + i);
        const parts = cache.getAll(keys);
        let combined = '';
        let ok = true;
        for (let i = 0; i < count; i++) {
          const piece = parts[PUBLIC_CACHE_PREFIX + i];
          if (!piece) { ok = false; break; }
          combined += piece;
        }
        if (ok && combined) return combined;
      }
    }
    const freshStr = JSON.stringify({ ok: true, data: buildPublicBootstrap_(ss) });
    const chunkLen = 90000;
    const chunks = [];
    for (let p = 0; p < freshStr.length; p += chunkLen) {
      chunks.push(freshStr.slice(p, p + chunkLen));
    }
    if (chunks.length > 0 && chunks.length <= 8) {
      const toPut = {};
      toPut[PUBLIC_CACHE_PREFIX + 'meta'] = String(chunks.length);
      chunks.forEach((c, idx) => { toPut[PUBLIC_CACHE_PREFIX + idx] = c; });
      cache.putAll(toPut, 120);
    }
    return freshStr;
  } catch (e) {
    return JSON.stringify({ ok: true, data: buildPublicBootstrap_(ss) });
  }
}

function withTimestampId_(obj, prefix) {
  return Object.assign({}, obj, {
    id: obj.id || (prefix + '-' + new Date().getTime()),
    timestamp: obj.timestamp || new Date().toISOString()
  });
}

function buildStudentPortalBundle_(ss, student, nisn) {
  const cleanNisn = String(nisn || '').replace(/^'+/, '').trim();
  const matchStudentRow = (row) => {
    const rNisn = String(row.nisn || row.nis || '').replace(/^'+/, '').trim();
    if (rNisn && cleanNisn && rNisn === cleanNisn) return true;
    return !rNisn && row.nama === student.nama && row.kelas === student.kelas;
  };
  return {
    myAbsensi: readSheetObjects_(ss.getSheetByName('Absensi')).filter(matchStudentRow),
    myRuangKritis: readSheetObjects_(ss.getSheetByName('RuangKritis')).filter(matchStudentRow).reverse(),
    myEvaluasi: readSheetObjects_(ss.getSheetByName('Evaluasi')).filter(matchStudentRow).reverse(),
    myAmaliyah: readSheetObjects_(ss.getSheetByName('Amaliyah')).filter(matchStudentRow).reverse(),
    myTugas: readSheetObjects_(ss.getSheetByName('Tugas')).filter(matchStudentRow).reverse(),
    myDiskusi: readSheetObjects_(ss.getSheetByName('Diskusi')).filter(matchStudentRow).reverse(),
    jadwal: readSheetObjects_(ss.getSheetByName('Jadwal')).reverse()
  };
}

function checkStudentCredential_(student, inputPass) {
  const pass = String(inputPass || '').trim();
  if (!student || !pass) return false;
  const custom = String(student.password || '').trim();
  if (custom) return verifyPasswordSecret_(custom, pass);
  const cleanNisn = String(student.nisn || student.id || '').replace(/^'+/, '').trim();
  return Boolean(cleanNisn && safeEqualStr_(cleanNisn, pass));
}

function sanitizeStudentForClient_(student, includeFlags) {
  if (!student) return null;
  const copy = Object.assign({}, student);
  const cleanNisn = String(copy.nisn || copy.id || '').replace(/^'+/, '').trim();
  const rawPass = String(copy.password || '').trim();
  delete copy.password;
  if (includeFlags) {
    copy.hasCustomPassword = Boolean(rawPass && rawPass !== cleanNisn);
  }
  return copy;
}

function updateGradedSheetRow_(ss, sheetName, schema, payload, notFoundMsg, allowCurate) {
  const sheet = ss.getSheetByName(sheetName);
  ensureSheetColumns_(sheet, schema, sheetName);
  const id = String(payload.id || '').trim();
  if (!id) {
    return jsonOut_({ ok: false, error: 'ID data penilaian tidak valid.' });
  }
  const existing = readSheetObjects_(sheet).find((r) => String(r.id) === id);
  if (!existing) {
    return jsonOut_({ ok: false, error: notFoundMsg });
  }
  const patch = {
    nilai: payload.nilai !== undefined ? String(payload.nilai) : (existing.nilai || ''),
    catatanGuru: payload.catatanGuru !== undefined ? String(payload.catatanGuru) : (existing.catatanGuru || '')
  };
  if (allowCurate) {
    patch.dikurasi = payload.dikurasi !== undefined ? Boolean(payload.dikurasi) : existing.dikurasi;
  }
  const merged = Object.assign({}, existing, patch);
  upsertObjectRow_(sheet, schema, merged, 'id');
  return jsonOut_({ ok: true, data: merged });
}

function findActiveStudentByNisn_(ss, nisn) {
  const clean = String(nisn || '').trim();
  if (!clean) return null;
  const rows = readSheetObjects_(ss.getSheetByName('Siswa'));
  return rows.find(
    (s) =>
      String(s.nisn || s.id || '').trim() === clean &&
      (!s.status || String(s.status).toLowerCase() === 'aktif')
  ) || null;
}

function buildPublicBootstrap_(ss) {
  const cfg = getSettingsMap_(ss);
  const kelasRows = readSheetObjects_(ss.getSheetByName('Kelas'));
  if (kelasRows.length) {
    cfg.classes = kelasRows.map((k) => k.namaKelas).filter(Boolean);
  }
  const publicCfg = Object.assign({}, cfg);
  delete publicCfg.adminUsername;
  delete publicCfg.adminPassword;

  // Data statistik agregat siswa tanpa mengekspos NISN ataupun nama lengkap ke publik
  const siswaLookup = readSheetObjects_(ss.getSheetByName('Siswa'))
    .filter((s) => !s.status || String(s.status).toLowerCase() === 'aktif')
    .map((s) => ({
      kelas: s.kelas,
      status: s.status || 'Aktif'
    }));

  // Data rekapan publik (tanpa NISN & tanpa tautan foto selfie demi privasi siswa)
  const publicAbsensiRecap = readSheetObjects_(ss.getSheetByName('Absensi')).map((a) => ({
    id: a.id,
    jadwalId: a.jadwalId,
    tanggal: a.tanggal,
    jadwal: a.jadwal,
    materi: a.materi,
    kelas: a.kelas,
    nama: a.nama,
    status: a.status,
    catatan: a.catatan,
    fotoUrl: ''
  })).reverse();

  return {
    pengaturan: publicCfg,
    kelas: kelasRows,
    siswaLookup: siswaLookup,
    jadwal: readSheetObjects_(ss.getSheetByName('Jadwal')).reverse(),
    banners: readSheetObjects_(ss.getSheetByName('BannerSlide')).map((b) => {
      b.aktif = b.aktif === '' ? true : String(b.aktif) !== 'false' && b.aktif !== false;
      return b;
    }),
    materi: readSheetObjects_(ss.getSheetByName('Materi')).map((m) => {
      m.dnaPoin = safeJsonParse_(m.dnaPoin, []);
      m.galeriGambar = safeJsonParse_(m.galeriGambar, []);
      m.materiPokok = safeJsonParse_(m.materiPokok, []);
      m.dalilUtama = safeJsonParse_(m.dalilUtama, null);
      m.berdiferensiasi = safeJsonParse_(m.berdiferensiasi, null);
      m.aktif = m.aktif === '' ? true : String(m.aktif) !== 'false' && m.aktif !== false;
      return m;
    }),
    tajwid: readSheetObjects_(ss.getSheetByName('Tajwid')),
    // Kunci jawaban & pembahasan TIDAK dikirim ke endpoint publik agar integritas CBT terjaga
    bankSoal: readSheetObjects_(ss.getSheetByName('BankSoal')).map((s) => ({
      id: s.id,
      kelas: s.kelas,
      jenjang: s.jenjang,
      semester: s.semester,
      bab: s.bab,
      materiId: s.materiId,
      materiJudul: s.materiJudul,
      pertanyaan: s.pertanyaan,
      gambarUrl: s.gambarUrl || '',
      opsi: safeJsonParse_(s.opsi, []),
      level: s.level || 'HOTS'
    })),
    diskusi: readSheetObjects_(ss.getSheetByName('Diskusi')).map((d) => ({
      id: d.id,
      timestamp: d.timestamp,
      materiId: d.materiId,
      nama: d.nama,
      kelas: d.kelas,
      pesan: d.pesan
    })).reverse().slice(0, 60),
    galeri: readSheetObjects_(ss.getSheetByName('Galeri')).reverse(),
    ruangKritis: readSheetObjects_(ss.getSheetByName('RuangKritis'))
      .filter((r) => String(r.dikurasi) === 'true' || r.dikurasi === true)
      .map((r) => ({
        id: r.id,
        timestamp: r.timestamp,
        nama: r.nama,
        kelas: r.kelas,
        materiId: r.materiId,
        nilaiKbc: r.nilaiKbc,
        analisis: r.analisis,
        dikurasi: true,
        nilai: r.nilai || '',
        catatanGuru: r.catatanGuru || ''
      }))
      .reverse(),
    absensi: publicAbsensiRecap,
    evaluasi: readSheetObjects_(ss.getSheetByName('Evaluasi')).map((ev) => ({
      id: ev.id,
      timestamp: ev.timestamp,
      kelas: ev.kelas,
      jenjang: ev.jenjang,
      bab: ev.bab,
      skor: ev.skor,
      benar: ev.benar,
      totalSoal: ev.totalSoal,
      waktuDetik: ev.waktuDetik
    })).reverse().slice(0, 30),
    amaliyah: readSheetObjects_(ss.getSheetByName('Amaliyah')).map((am) => ({
      id: am.id,
      timestamp: am.timestamp,
      nama: am.nama,
      kelas: am.kelas,
      bab: am.bab,
      lulusSensorGadget: am.lulusSensorGadget,
      zeroProkrastinasi: am.zeroProkrastinasi,
      petarungFokus: am.petarungFokus,
      pencapaianTerbaik: am.pencapaianTerbaik,
      refleksiKbc: am.refleksiKbc
    })).reverse().slice(0, 30),
    belajarConfig: readSheetObjects_(ss.getSheetByName('AyoBelajarConfig')).map((c) => ({
      id: c.id,
      kategoriId: c.kategoriId,
      judul: c.judul,
      youtubeId: c.youtubeId || '',
      coverImage: c.coverImage || '',
      prayerAudios: c.prayerAudios ? safeJsonParse_(c.prayerAudios, {}) : {},
      komentarAktif: String(c.komentarAktif) !== 'false' && c.komentarAktif !== false,
      updatedAt: c.updatedAt || ''
    })),
    belajarKomentar: readSheetObjects_(ss.getSheetByName('AyoBelajarKomentar'))
      .map((k) => ({
        id: k.id,
        timestamp: k.timestamp,
        topicId: k.topicId,
        topicTitle: k.topicTitle,
        kategoriTitle: k.kategoriTitle,
        nama: k.nama,
        instansi: k.instansi,
        pekerjaan: k.pekerjaan,
        komentar: k.komentar
      }))
      .reverse()
      .slice(0, 200),
    guruRiwayat: (ss.getSheetByName('ProfilGuruRiwayat')
      ? readSheetObjects_(ss.getSheetByName('ProfilGuruRiwayat'))
      : []
    ).sort((a, b) => (Number(a.urutan) || 999) - (Number(b.urutan) || 999)),
    arenaGames: (ss.getSheetByName('ArenaGames')
      ? readSheetObjects_(ss.getSheetByName('ArenaGames'))
      : []
    )
      .map((g) => ({
        id: String(g.id || '').trim(),
        engine: String(g.engine || 'battle').trim().toLowerCase(),
        icon: g.icon || '🎮',
        elemen: g.elemen || 'PAI & Budi Pekerti',
        title: g.title || '',
        shortDesc: g.shortDesc || '',
        tone: g.tone || 'tone-emerald',
        tagCls: g.tagCls || 'tag-emerald',
        jenjangBadge: g.jenjangBadge || 'Semua Kelas',
        jenjangTarget: g.jenjangTarget || 'Semua',
        babFilter: g.babFilter !== undefined && g.babFilter !== null ? String(g.babFilter) : '',
        urutan: Number(g.urutan) || 999,
        aktif: g.aktif === '' ? true : String(g.aktif).toLowerCase() !== 'false' && g.aktif !== false
      }))
      .sort((a, b) => a.urutan - b.urutan),
    arenaGameItems: (ss.getSheetByName('ArenaGameItems')
      ? readSheetObjects_(ss.getSheetByName('ArenaGameItems'))
      : []
    )
      .map((it) => ({
        id: String(it.id || '').trim(),
        gameId: String(it.gameId || 'battle').trim(),
        modeKey: String(it.modeKey || 'duel').trim().toLowerCase(),
        jenjang: it.jenjang || 'Umum',
        bab: Number(it.bab) || 0,
        materiId: it.materiId || '',
        title: it.title || '',
        data: safeJsonParse_(it.dataJson, {}),
        urutan: Number(it.urutan) || 999,
        aktif: it.aktif === '' ? true : String(it.aktif).toLowerCase() !== 'false' && it.aktif !== false
      }))
      .sort((a, b) => a.urutan - b.urutan)
  };
}

function buildFullAdminData_(ss) {
  const base = buildPublicBootstrap_(ss);
  const fullCfg = getSettingsMap_(ss);
  const hasAdmPass = Boolean(String(fullCfg.adminPassword || '').trim());
  delete fullCfg.adminPassword;
  fullCfg.hasAdminPassword = hasAdmPass;
  base.pengaturan = fullCfg;
  base.bankSoal = readSheetObjects_(ss.getSheetByName('BankSoal')).map((s) => {
    s.opsi = safeJsonParse_(s.opsi, []);
    s.kunci = Number(s.kunci || 0);
    return s;
  });
  base.siswa = readSheetObjects_(ss.getSheetByName('Siswa')).map((s) => sanitizeStudentForClient_(s, true));
  base.absensi = readSheetObjects_(ss.getSheetByName('Absensi')).reverse();
  base.evaluasi = readSheetObjects_(ss.getSheetByName('Evaluasi')).reverse();
  base.ruangKritis = readSheetObjects_(ss.getSheetByName('RuangKritis')).reverse();
  base.amaliyah = readSheetObjects_(ss.getSheetByName('Amaliyah')).reverse();
  base.tugas = readSheetObjects_(ss.getSheetByName('Tugas')).reverse();
  base.diskusi = readSheetObjects_(ss.getSheetByName('Diskusi')).reverse();
  base.belajarKomentar = readSheetObjects_(ss.getSheetByName('AyoBelajarKomentar')).reverse();
  return base;
}

function sanitizeSheetText_(raw, maxLen) {
  let clean = String(raw || '').replace(/[\r\n\t]+/g, ' ').replace(/[<>]/g, '').trim();
  if (maxLen && clean.length > maxLen) clean = clean.slice(0, maxLen);
  if (/^[=+\-@]/.test(clean)) clean = "'" + clean;
  return clean;
}

function sanitizeMultiLineSheetText_(raw, maxLen) {
  let clean = String(raw || '').replace(/\r\n/g, '\n').replace(/[<>]/g, '').trim();
  if (maxLen && clean.length > maxLen) clean = clean.slice(0, maxLen);
  if (/^[=+\-@]/.test(clean)) clean = "'" + clean;
  return clean;
}

function isSafeHttpUrlOrEmpty_(raw) {
  const val = String(raw || '').trim();
  if (!val) return true;
  return /^https?:\/\/\S+$/i.test(val);
}

function safeEqualStr_(a, b) {
  const sa = String(a || '');
  const sb = String(b || '');
  let diff = sa.length ^ sb.length;
  const len = Math.max(sa.length, sb.length);
  for (let i = 0; i < len; i++) {
    const ca = i < sa.length ? sa.charCodeAt(i) : 0;
    const cb = i < sb.length ? sb.charCodeAt(i) : 0;
    diff |= (ca ^ cb);
  }
  return diff === 0;
}

function sha256Hex_(inputStr) {
  const digest = Utilities.computeDigest(
    Utilities.DigestAlgorithm.SHA_256,
    String(inputStr || ''),
    Utilities.Charset.UTF_8
  );
  return digest.map((b) => ('0' + ((b + 256) % 256).toString(16)).slice(-2)).join('');
}

function isHashedPassword_(val) {
  return /^sha256\$[a-f0-9]{16,32}\$[a-f0-9]{64}$/i.test(String(val || '').trim());
}

function hashPasswordSha256_(plain) {
  const salt = Utilities.getUuid().replace(/-/g, '').slice(0, 16);
  const hashHex = sha256Hex_(salt + ':' + String(plain || ''));
  return 'sha256$' + salt + '$' + hashHex;
}

function verifyPasswordSecret_(stored, candidate) {
  const st = String(stored || '').trim();
  const cand = String(candidate || '');
  if (!st || !cand) return false;
  if (isHashedPassword_(st)) {
    const parts = st.split('$');
    const computed = sha256Hex_(parts[1] + ':' + cand);
    return safeEqualStr_(computed, parts[2]);
  }
  return safeEqualStr_(st, cand);
}

function isRateLimited_(key) {
  try {
    const raw = CacheService.getScriptCache().get('btd_rl_' + key);
    return Number(raw || 0) >= AUTH_RATE_LIMIT_MAX;
  } catch (e) {
    return false;
  }
}

function recordAuthFailure_(key) {
  try {
    const cache = CacheService.getScriptCache();
    const cur = Number(cache.get('btd_rl_' + key) || 0) + 1;
    cache.put('btd_rl_' + key, String(cur), AUTH_RATE_LIMIT_WINDOW_SEC);
  } catch (e) {}
}

function clearAuthFailures_(key) {
  try {
    CacheService.getScriptCache().remove('btd_rl_' + key);
  } catch (e) {}
}

function issueSessionToken_(role, data) {
  const tok = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '').slice(0, 16);
  try {
    CacheService.getScriptCache().put(
      'btd_tok_' + tok,
      JSON.stringify(Object.assign({ role: role, issuedAt: Date.now() }, data || {})),
      SESSION_TOKEN_TTL_SEC
    );
  } catch (e) {}
  return tok;
}

function resolveSessionToken_(token, expectedRole) {
  const clean = String(token || '').trim();
  if (!clean || clean.length < 24) return null;
  try {
    const raw = CacheService.getScriptCache().get('btd_tok_' + clean);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || (expectedRole && parsed.role !== expectedRole)) return null;
    return parsed;
  } catch (e) {
    return null;
  }
}

function revokeSessionToken_(token) {
  const clean = String(token || '').trim();
  if (!clean) return;
  try {
    CacheService.getScriptCache().remove('btd_tok_' + clean);
  } catch (e) {}
}

function checkStudentAuthOrToken_(ss, body, payload) {
  const tokStr = (body && (body.studentToken || body.token)) || (payload && (payload.studentToken || payload.token)) || '';
  const tokData = resolveSessionToken_(tokStr, 'student');
  const nisn = String((tokData && tokData.nisn) || (payload && payload.nisn) || '').replace(/^'+/, '').trim();
  if (!nisn) return { ok: false };
  const student = findActiveStudentByNisn_(ss, nisn);
  if (!student) return { ok: false };
  if (tokData && String(tokData.nisn) === nisn) {
    return { ok: true, nisn: nisn, student: student };
  }
  const pass = String((payload && (payload.currentPassword || payload.password)) || '').trim();
  if (checkStudentCredential_(student, pass)) {
    return { ok: true, nisn: nisn, student: student };
  }
  return { ok: false };
}

function verifySubmissionStudent_(ss, body, payload) {
  const stuAuth = checkStudentAuthOrToken_(ss, body, payload);
  if (stuAuth.ok) {
    return {
      ok: true,
      isAdmin: false,
      nisn: stuAuth.nisn,
      nama: String(stuAuth.student.nama || payload.nama || '').trim(),
      kelas: String(stuAuth.student.kelas || payload.kelas || '').trim()
    };
  }
  // Juga izinkan jika dikirim melalui sesi Guru Admin yang valid
  const cfg = getSettingsMap_(ss);
  const expectedUser = String(cfg.adminUsername || 'admin').trim();
  const expectedPass = String(cfg.adminPassword || 'admin123').trim();
  const tokAdm = resolveSessionToken_((body && body.token) || (payload && payload.token), 'admin');
  const reqUser = String((body && body.username) || (payload && payload.username) || '').trim();
  const reqPass = String((body && body.password) || (payload && payload.password) || '').trim();
  const isAdmin =
    Boolean(tokAdm && safeEqualStr_(tokAdm.username, expectedUser)) ||
    (safeEqualStr_(reqUser, expectedUser) && verifyPasswordSecret_(expectedPass, reqPass));
  if (isAdmin) {
    const cleanNisn = String((payload && payload.nisn) || '').replace(/^'+/, '').trim();
    const stuRow = cleanNisn ? findActiveStudentByNisn_(ss, cleanNisn) : null;
    return {
      ok: true,
      isAdmin: true,
      nisn: cleanNisn,
      nama: sanitizeSheetText_((stuRow && stuRow.nama) || (payload && payload.nama) || 'Siswa', 100),
      kelas: sanitizeSheetText_((stuRow && stuRow.kelas) || (payload && payload.kelas) || '-', 32)
    };
  }
  return { ok: false, error: 'Akses ditolak: Silakan login dengan akun Siswa (NISN) sebelum mengirim data.' };
}

function validateDriveUpload_(base64Str, mimeType, fileName, opts) {
  const rawB64 = String(base64Str || '').trim();
  const maxBytes = (opts && opts.maxBytes) || 5 * 1024 * 1024;
  if (!rawB64 || rawB64.length * 0.75 > maxBytes) {
    return { ok: false, error: 'Ukuran berkas terlalu besar (maksimal ' + Math.round(maxBytes / (1024 * 1024)) + ' MB).' };
  }
  const cleanName = String(fileName || 'berkas').replace(/[^a-zA-Z0-9._-]+/g, '_').replace(/^[._]+/, '') || 'berkas';
  const extMatch = cleanName.toLowerCase().match(/\.([a-z0-9]{2,5})$/);
  const ext = extMatch ? extMatch[1] : '';
  const imageExts = ['jpg', 'jpeg', 'png', 'webp'];
  const docExts = ['pdf', 'doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx', 'txt'];
  const audioExts = ['mp3', 'wav', 'm4a', 'ogg', 'webm'];
  let allowedExts = imageExts;
  if (opts && opts.allowAudio) allowedExts = audioExts;
  else if (!(opts && opts.imagesOnly)) allowedExts = imageExts.concat(docExts);
  if (!ext || allowedExts.indexOf(ext) === -1) {
    return {
      ok: false,
      error: 'Tipe berkas tidak diizinkan (' + (ext || 'tanpa ekstensi') + '). ' + (opts && opts.allowAudio ? 'Gunakan MP3, WAV, M4A, OGG, atau WebM.' : 'Gunakan JPG/PNG/WebP' + (opts && opts.imagesOnly ? '.' : ' atau PDF/Dokumen Office.'))
    };
  }
  const cleanMime = String(mimeType || '').toLowerCase().split(';')[0].trim();
  if (/svg|html|javascript|ecmascript|php|exe|sh/.test(cleanMime)) {
    return { ok: false, error: 'MIME tipe berkas diblokir demi keamanan.' };
  }
  return { ok: true, fileName: cleanName, mimeType: cleanMime || 'application/octet-stream' };
}

function containsProfanityOrSpam_(raw) {
  const txt = String(raw || '').toLowerCase();
  if (!txt) return false;
  if (/<script|javascript:|on\w+=/i.test(txt)) return true;
  if (/https?:\/\/\S+|www\.\S+/i.test(txt)) return true;
  const badPattern = /\b(anjing|anjg|anjir|asu|babi|bangsat|bgst|bajingan|bego|goblok|tolol|idiot|kontol|memek|ngentot|ngewe|jancok|jancuk|cok|pantek|kimak|pukimak|pepek|jembut|lonte|pelacur|sundal|bencong|banci|tai|taik|kampret|keparat|brengsek|setan|iblis|bangke|bacot|bct|bokep|porno|porn|judol|slot|gacor|togel|fuck|shit|bitch|asshole|bastard|dick|pussy|whore|slut)\b/i;
  return badPattern.test(txt);
}

function extractYoutubeId_(raw) {
  const val = String(raw || '').trim();
  if (!val) return '';
  if (/^[a-zA-Z0-9_-]{11}$/.test(val)) return val;
  const m = val.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/i);
  return m ? m[1] : '';
}

function syncClassesIntoSettings_(ss) {
  const kelasList = readSheetObjects_(ss.getSheetByName('Kelas')).map((k) => k.namaKelas).filter(Boolean);
  const cfg = getSettingsMap_(ss);
  cfg.classes = kelasList;
  saveSettingsMap_(ss, cfg);
}

function formatNisnColumnsAsText_(sheet, headers, startRow, numRows) {
  if (!sheet || !headers || numRows < 1) return;
  ['id', 'nisn', 'password', 'noHp'].forEach((colName) => {
    const idx = headers.indexOf(colName);
    if (idx !== -1) {
      sheet.getRange(startRow, idx + 1, numRows, 1).setNumberFormat('@');
    }
  });
}

function upsertSiswaByNisnOrId_(sheet, obj) {
  ensureSheetColumns_(sheet, SHEET_SCHEMAS.Siswa, 'Siswa');
  const data = sheet.getDataRange().getDisplayValues();
  const headers = data[0].map(String);
  const idIdx = headers.indexOf('id');
  const nisnIdx = headers.indexOf('nisn');
  const passIdx = headers.indexOf('password');

  for (let r = 1; r < data.length; r++) {
    const matchPrev = obj.prevId && String(data[r][idIdx]).trim() === String(obj.prevId).trim();
    const matchId = String(data[r][idIdx]).trim() === String(obj.id).trim();
    const matchNisn = obj.nisn && String(data[r][nisnIdx]).trim() === String(obj.nisn).trim();
    if (matchPrev || matchId || matchNisn) {
      const mergedObj = Object.assign({}, obj);
      if (mergedObj.password === undefined && passIdx !== -1) {
        mergedObj.password = String(data[r][passIdx] || '');
      }
      const rowValues = headers.map((h) => (mergedObj[h] !== undefined && mergedObj[h] !== null ? String(mergedObj[h]) : ''));
      formatNisnColumnsAsText_(sheet, headers, r + 1, 1);
      sheet.getRange(r + 1, 1, 1, headers.length).setValues([rowValues]);
      return;
    }
  }
  const rowValues = headers.map((h) => (obj[h] !== undefined && obj[h] !== null ? String(obj[h]) : ''));
  const nextRow = sheet.getLastRow() + 1;
  formatNisnColumnsAsText_(sheet, headers, nextRow, 1);
  sheet.getRange(nextRow, 1, 1, headers.length).setValues([rowValues]);
}

function replaceSessionAbsensi_(sheet, jadwalId, tanggal, jadwal, kelas, records) {
  const data = sheet.getDataRange().getValues();
  const headers = data[0].map(String);
  const jIdIdx = headers.indexOf('jadwalId');
  const tglIdx = headers.indexOf('tanggal');
  const jdwIdx = headers.indexOf('jadwal');
  const klsIdx = headers.indexOf('kelas');

  for (let r = data.length - 1; r >= 1; r--) {
    const rowJId = jIdIdx !== -1 ? String(data[r][jIdIdx]) : '';
    const rowTgl = data[r][tglIdx] instanceof Date
      ? Utilities.formatDate(data[r][tglIdx], Session.getScriptTimeZone(), 'yyyy-MM-dd')
      : String(data[r][tglIdx]);
    const matchByJadwalId = jadwalId && rowJId === jadwalId;
    const matchByMeta = !jadwalId && rowTgl === tanggal && String(data[r][jdwIdx]) === jadwal && String(data[r][klsIdx]) === kelas;
    if (matchByJadwalId || matchByMeta) {
      sheet.deleteRow(r + 1);
    }
  }

  if (records.length > 0) {
    const rowsToInsert = records.map((obj) =>
      headers.map((h) => (obj[h] !== undefined && obj[h] !== null ? obj[h] : ''))
    );
    const startRow = sheet.getLastRow() + 1;
    formatNisnColumnsAsText_(sheet, headers, startRow, rowsToInsert.length);
    sheet.getRange(startRow, 1, rowsToInsert.length, headers.length).setValues(rowsToInsert);
  }
}

function getSettingsMap_(ss) {
  const rows = readSheetObjects_(ss.getSheetByName('Pengaturan'));
  const map = {};
  rows.forEach((r) => {
    if (r.key === 'classes' || r.key === 'elemenList') {
      map[r.key] = safeJsonParse_(r.value, []);
    } else {
      map[r.key] = r.value;
    }
  });
  return map;
}

function saveSettingsMap_(ss, obj) {
  const sheet = ss.getSheetByName('Pengaturan');
  const keys = Object.keys(obj);
  const rows = keys.map((k) => [
    k,
    Array.isArray(obj[k]) ? JSON.stringify(obj[k]) : String(obj[k] === undefined || obj[k] === null ? '' : obj[k])
  ]);
  sheet.clearContents();
  sheet.getRange(1, 1, 1, 2).setValues([SHEET_SCHEMAS.Pengaturan])
    .setFontWeight('bold')
    .setBackground('#064e3b')
    .setFontColor('#ffffff');
  if (rows.length) {
    sheet.getRange(2, 1, rows.length, 2).setNumberFormat('@');
    sheet.getRange(2, 1, rows.length, 2).setValues(rows);
  }
}

function readSheetObjects_(sheet) {
  if (!sheet || sheet.getLastRow() <= 1) return [];
  const range = sheet.getDataRange();
  const data = range.getValues();
  const headers = data[0];
  const needsDisplay = sheet.getName() === 'Siswa' || headers.indexOf('nisn') !== -1;
  const displays = needsDisplay ? range.getDisplayValues() : null;
  return data.slice(1).map((row, rowIdx) => {
    const obj = {};
    headers.forEach((h, i) => {
      const hStr = String(h);
      if (row[i] instanceof Date && hStr === 'tanggal') {
        obj[h] = Utilities.formatDate(row[i], Session.getScriptTimeZone(), 'yyyy-MM-dd');
      } else if (displays && (hStr === 'nisn' || hStr === 'id')) {
        obj[h] = String(displays[rowIdx + 1][i] || row[i] || '').replace(/^'+/, '').trim();
      } else {
        obj[h] = row[i];
      }
    });
    return obj;
  });
}

function appendObjectRow_(sheet, headers, obj) {
  const row = headers.map((h) => (obj[h] !== undefined && obj[h] !== null ? obj[h] : ''));
  const nextRow = sheet.getLastRow() + 1;
  formatNisnColumnsAsText_(sheet, headers, nextRow, 1);
  sheet.getRange(nextRow, 1, 1, headers.length).setValues([row]);
}

function upsertObjectRow_(sheet, headers, obj, idKey) {
  const data = sheet.getDataRange().getValues();
  const sheetHeaders = data[0].map(String);
  const idIdx = sheetHeaders.indexOf(idKey);
  const rowValues = sheetHeaders.map((h) => (obj[h] !== undefined && obj[h] !== null ? obj[h] : ''));

  for (let r = 1; r < data.length; r++) {
    if (String(data[r][idIdx]) === String(obj[idKey])) {
      formatNisnColumnsAsText_(sheet, sheetHeaders, r + 1, 1);
      sheet.getRange(r + 1, 1, 1, sheetHeaders.length).setValues([rowValues]);
      return;
    }
  }
  const nextRow = sheet.getLastRow() + 1;
  formatNisnColumnsAsText_(sheet, sheetHeaders, nextRow, 1);
  sheet.getRange(nextRow, 1, 1, sheetHeaders.length).setValues([rowValues]);
}

function deleteById_(sheet, id) {
  if (!sheet || sheet.getLastRow() <= 1) return;
  const data = sheet.getDataRange().getValues();
  for (let r = data.length - 1; r >= 1; r--) {
    if (String(data[r][0]) === String(id)) {
      sheet.deleteRow(r + 1);
    }
  }
}

function getSpreadsheetParentFolder_(ss) {
  const spreadsheet = ss || SpreadsheetApp.getActiveSpreadsheet();
  try {
    const ssFile = DriveApp.getFileById(spreadsheet.getId());
    const parents = ssFile.getParents();
    if (parents.hasNext()) {
      return parents.next();
    }
  } catch (e) {
    // Fallback ke Root Drive
  }
  return DriveApp.getRootFolder();
}

function getOrCreateFolder_(folderName, ss) {
  const parentFolder = getSpreadsheetParentFolder_(ss);
  try {
    const folders = parentFolder.getFoldersByName(folderName);
    if (folders.hasNext()) return folders.next();
    return parentFolder.createFolder(folderName);
  } catch (parentErr) {
    const root = DriveApp.getRootFolder();
    const rootFolders = root.getFoldersByName(folderName);
    if (rootFolders.hasNext()) return rootFolders.next();
    return root.createFolder(folderName);
  }
}

function formatAbsensiSelfieFileName_(tanggal, kelas, nisn, recId) {
  let datePart = '';
  const tglStr = String(tanggal || '').trim();
  const m4 = tglStr.match(/^(\d{4})-(\d{2})-(\d{2})/);
  const m2 = tglStr.match(/^(\d{2})-(\d{2})-(\d{2})/);
  if (m4) {
    datePart = m4[1].slice(2) + '-' + m4[2] + '-' + m4[3];
  } else if (m2) {
    datePart = m2[1] + '-' + m2[2] + '-' + m2[3];
  } else {
    const tz = Session.getScriptTimeZone() || 'Asia/Jakarta';
    datePart = Utilities.formatDate(new Date(), tz, 'yy-MM-dd');
  }
  const cleanKelas = String(kelas || 'Kelas').trim().replace(/[^a-zA-Z0-9_-]+/g, '_').replace(/^_+|_+$/g, '') || 'Kelas';
  const cleanNisn = String(nisn || 'NISN').trim().replace(/[^a-zA-Z0-9_-]+/g, '_') || 'NISN';
  const cleanId = String(recId || ('ABS-' + new Date().getTime())).trim().replace(/[^a-zA-Z0-9_-]+/g, '_');
  return datePart + '_Absensi_' + cleanKelas + '_' + cleanNisn + '_' + cleanId + '.jpg';
}

function saveBase64ToDrive_(ss, folderName, base64Data, mimeType, fileName, asImageThumbnail) {
  const folder = getOrCreateFolder_(folderName, ss);
  const bytes = Utilities.base64Decode(base64Data);
  const blob = Utilities.newBlob(bytes, mimeType || 'application/octet-stream', fileName);
  const file = folder.createFile(blob);
  try {
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  } catch (shareErr1) {
    try {
      file.setSharing(DriveApp.Access.DOMAIN_WITH_LINK, DriveApp.Permission.VIEW);
    } catch (shareErr2) {
      // Tetap lanjut meski domain membatasi perubahan izin link publik
    }
  }
  if (asImageThumbnail === 'audio') {
    return 'https://drive.google.com/uc?export=open&id=' + file.getId();
  }
  if (asImageThumbnail) {
    return 'https://drive.google.com/thumbnail?id=' + file.getId() + '&sz=w1600';
  }
  return file.getUrl();
}

function safeJsonParse_(str, fallback) {
  try {
    return typeof str === 'string' ? JSON.parse(str) : (str || fallback);
  } catch (e) {
    return fallback;
  }
}
