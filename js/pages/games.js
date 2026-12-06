/**
 * Halaman Arena Game Edukatif PAI-BP — Bilik Tarbiyah Digital
 * Akses Publik Tanpa Login • Mode Papan Interaktif Digital (PID) Kelas & Smartphone Siswa
 * Terorganisasi Per Kelas (X, XI, XII, Praktikum Umum) dan Per Materi/Bab:
 * - Audio Bacaan Arab Faseh Qari Mu'allim (Syaikh Al-Husary / Alafasy + QuranCDN + MP3 Lokal)
 * - Ilustrasi Figur Orang Beranimasi Halus di Setiap Simulasi Ibadah & Akhlak
 * - Efek Audio Game Ceria (WebAudio Harmonic Fanfare)
 * - Tata Bahasa Baku Sesuai EYD V / KBBI
 */
window.BTD_PAGES = window.BTD_PAGES || {};

window.BTD_PAGES.games = function renderGames(container, routeParams = {}) {
  const { escapeHtml, showToast } = window.BTD_UI;
  const api = window.BTD_API;
  const BEST_KEY = 'btd_games_best_v1';

  const QARI_RECITERS = [
    { id: 'Husary_Muallim_128kbps', label: "Syaikh Al-Husary (Mu'allim Tajwid)" },
    { id: 'Husary_128kbps', label: 'Syaikh Al-Husary (Murattal)' },
    { id: 'Alafasy_128kbps', label: 'Syaikh Mishary Rashid Alafasy' }
  ];

  const FARAID_SHARE_CHOICES = ['1/2', '1/4', '1/8', '1/3', '1/6', '2/3', 'Ashabah', 'Ashabah 2:1', 'Mahjub (Terhalang)'];
  const AKAD_CATEGORIES = ['Wadi’ah', 'Murabahah', 'Mudharabah', 'Musyarakah', 'Takaful / Tabarru’', 'Riba / Terlarang'];

  function getDbArenaGames() {
    if (typeof api.getArenaGamesList === 'function') {
      return api.getArenaGamesList();
    }
    const seedG = (window.BTD_SEED && Array.isArray(window.BTD_SEED.arenaGames)) ? window.BTD_SEED.arenaGames : [];
    return seedG.filter((g) => g && g.aktif !== false).slice().sort((a, b) => (Number(a.urutan) || 999) - (Number(b.urutan) || 999));
  }

  function resolveActiveGameContext() {
    const games = getDbArenaGames();
    if (!state || !state.activeGame || state.activeGame === 'hub') {
      return { engine: 'hub', gameMeta: null, games };
    }
    const hit = games.find((g) => String(g.id) === String(state.activeGame)) || null;
    const eng = hit
      ? String(hit.engine || 'battle').toLowerCase()
      : (['tajwid', 'akhlak', 'fikih', 'faraid', 'battle'].includes(state.activeGame) ? state.activeGame : 'battle');
    return { engine: eng, gameMeta: hit, games };
  }

  function getDbModeItems(modeKey, defaultGameId) {
    const rawItems = typeof api.getArenaGameItemsList === 'function'
      ? api.getArenaGameItemsList()
      : ((window.BTD_SEED && Array.isArray(window.BTD_SEED.arenaGameItems)) ? window.BTD_SEED.arenaGameItems.filter((it) => it && it.aktif !== false) : []);
    const activeId = state && state.activeGame && state.activeGame !== 'hub'
      ? String(state.activeGame)
      : defaultGameId;
    const games = getDbArenaGames();
    const gm = games.find((g) => String(g.id) === activeId);
    const targetGameId = gm ? String(gm.id) : defaultGameId;

    return rawItems
      .filter((it) => it && it.aktif !== false && String(it.modeKey) === String(modeKey) && String(it.gameId) === targetGameId)
      .map((it) => {
        const d = it.data && typeof it.data === 'object' ? it.data : {};
        const matIds = it.materiId
          ? String(it.materiId).split(',').map((s) => s.trim()).filter(Boolean)
          : (Array.isArray(d.materiIds) ? d.materiIds : []);
        return Object.assign({}, d, {
          id: it.id,
          gameId: it.gameId,
          modeKey: it.modeKey,
          jenjang: it.jenjang || d.jenjang || 'Umum',
          bab: Number(it.bab !== undefined ? it.bab : (d.bab || 0)),
          materiId: it.materiId || (matIds[0] || ''),
          materiIds: matIds
        });
      });
  }

  function applyMateriSelectionFilter(list, { includeUmum = false, minCount = 1 } = {}) {
    if (!Array.isArray(list) || !list.length) return [];
    if (state && state.selectedMateriId && state.focusBabOnly !== false) {
      const sel = getMateriById(state.selectedMateriId);
      if (sel) {
        const matched = list.filter((it) => {
          const ids = Array.isArray(it.materiIds) ? it.materiIds : [];
          if (ids.includes(sel.id) || String(it.materiId || '') === String(sel.id)) return true;
          return String(it.jenjang) === String(sel.jenjang) && Number(it.bab) === Number(sel.bab);
        });
        if (matched.length >= minCount) return matched;
        if (includeUmum) {
          const withUmum = list.filter((it) => {
            const ids = Array.isArray(it.materiIds) ? it.materiIds : [];
            const isExact = ids.includes(sel.id) || String(it.materiId || '') === String(sel.id) || (String(it.jenjang) === String(sel.jenjang) && Number(it.bab) === Number(sel.bab));
            return isExact || String(it.jenjang) === 'Umum';
          });
          if (withUmum.length >= minCount) return withUmum;
        }
        const byClass = list.filter((it) => String(it.jenjang) === String(sel.jenjang));
        if (byClass.length >= minCount) return byClass;
      }
    }
    if (state && state.jenjangFilter && state.jenjangFilter !== 'Semua') {
      const byJen = list.filter((it) => String(it.jenjang) === String(state.jenjangFilter) || (includeUmum && String(it.jenjang) === 'Umum'));
      if (byJen.length >= minCount) return byJen;
    }
    return list;
  }

  const getAllHarakatChallenges = () => getDbModeItems('ketuk', 'tajwid');
  const getHarakatChallenges = () => applyMateriSelectionFilter(getAllHarakatChallenges(), { includeUmum: true, minCount: 1 });
  const getAllAkhlakScenarios = () => getDbModeItems('dilema', 'akhlak');
  const getAkhlakScenarios = () => applyMateriSelectionFilter(getAllAkhlakScenarios(), { includeUmum: false, minCount: 1 });
  const getAllOrderPuzzles = () => getDbModeItems('susun', 'fikih');
  const getOrderPuzzles = () => applyMateriSelectionFilter(getAllOrderPuzzles(), { includeUmum: true, minCount: 1 });
  const getAllVonisFikihCases = () => getDbModeItems('vonis', 'fikih');
  const getVonisFikihCases = () => applyMateriSelectionFilter(getAllVonisFikihCases(), { includeUmum: true, minCount: 1 });
  const getFaraidCases = () => getDbModeItems('waris', 'faraid');
  const getAkadCards = () => getDbModeItems('akad', 'faraid');
  const getAllUlamaNodes = () => getDbModeItems('spi', 'battle');
  const getUlamaNodes = () => applyMateriSelectionFilter(getAllUlamaNodes(), { includeUmum: false, minCount: 1 });
  const getArenaQuizBank = () => getDbModeItems('duel', 'battle');

  function getElemenCardClass(elemen) {
    const low = String(elemen || '').toLowerCase();
    if (low.includes('qur') || low.includes('hadis')) return 'el-quran';
    if (low.includes('akidah')) return 'el-akidah';
    if (low.includes('akhlak')) return 'el-akhlak';
    if (low.includes('fikih')) return 'el-fikih';
    if (low.includes('sejarah')) return 'el-spi';
    return 'el-quran';
  }

  function getElemenBadgeMeta(elemen) {
    const cls = getElemenCardClass(elemen);
    if (cls === 'el-quran') return { cls, icon: '📖', shortLabel: "Al-Qur'an" };
    if (cls === 'el-akidah') return { cls, icon: '✨', shortLabel: 'Akidah' };
    if (cls === 'el-akhlak') return { cls, icon: '💎', shortLabel: 'Akhlak' };
    if (cls === 'el-fikih') return { cls, icon: '⚖️', shortLabel: 'Fikih' };
    return { cls: 'el-spi', icon: '🕌', shortLabel: 'SPI' };
  }

  function countGameChallengesForMateri(mat) {
    if (!mat) return 0;
    const rawItems = typeof api.getArenaGameItemsList === 'function'
      ? api.getArenaGameItemsList()
      : ((window.BTD_SEED && Array.isArray(window.BTD_SEED.arenaGameItems)) ? window.BTD_SEED.arenaGameItems : []);
    return rawItems.filter((it) => {
      if (!it || it.aktif === false) return false;
      const mList = String(it.materiId || '').split(',').map((s) => s.trim()).filter(Boolean);
      if (mList.includes(mat.id)) return true;
      return String(it.jenjang) === String(mat.jenjang) && Number(it.bab) === Number(mat.bab);
    }).length;
  }

  /* -------------------- STATE & HELPER AUDIO / PID / MATERI -------------------- */
  function loadBestStats() {
    try {
      const raw = localStorage.getItem(BEST_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  }

  function saveBestScore(key, score) {
    try {
      const cur = loadBestStats();
      const prev = Number(cur[key] || 0);
      if (Number(score) > prev) {
        cur[key] = Number(score);
        localStorage.setItem(BEST_KEY, JSON.stringify(cur));
      }
    } catch (_) {
      /* abaikan bila storage tidak tersedia */
    }
  }

  function shuffleCopy(list) {
    const arr = Array.isArray(list) ? list.slice() : [];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function formatRp(n) {
    return 'Rp ' + Math.round(Math.max(0, Number(n || 0))).toLocaleString('id-ID');
  }

  function pad3(n) {
    return String(Number(n) || 0).padStart(3, '0');
  }

  function parseSurahAyahFromSumber(rawSumber) {
    const s = String(rawSumber || '').toLowerCase();
    const map = [
      { re: /maidah.*48/, surah: 5, ayah: 48 },
      { re: /maidah.*32/, surah: 5, ayah: 32 },
      { re: /taubah.*105/, surah: 9, ayah: 105 },
      { re: /imran.*190/, surah: 3, ayah: 190 },
      { re: /imran.*191/, surah: 3, ayah: 191 },
      { re: /yunus.*40/, surah: 10, ayah: 40 },
      { re: /isra.*32/, surah: 17, ayah: 32 },
      { re: /baqarah.*155/, surah: 2, ayah: 155 },
      { re: /baqarah.*156/, surah: 2, ayah: 156 },
      { re: /baqarah.*143/, surah: 2, ayah: 143 },
      { re: /qash?ash.*85/, surah: 28, ayah: 85 },
      { re: /nisa.*11/, surah: 4, ayah: 11 },
      { re: /nisa.*12/, surah: 4, ayah: 12 },
      { re: /hujurat.*6/, surah: 49, ayah: 6 },
      { re: /rahman.*33/, surah: 55, ayah: 33 },
      { re: /kautsar.*2/, surah: 108, ayah: 2 },
      { re: /ikhlas.*1/, surah: 112, ayah: 1 }
    ];
    const hit = map.find((m) => m.re.test(s));
    return hit ? { surah: hit.surah, ayah: hit.ayah } : { surah: 0, ayah: 0 };
  }

  function mapRouteGameParam(raw) {
    const val = String(raw || '').trim();
    if (!val) return '';
    const dbGames = getDbArenaGames();
    const direct = dbGames.find((g) => String(g.id).toLowerCase() === val.toLowerCase());
    if (direct) return direct.id;
    const low = val.toLowerCase();
    if (['tajwid', 'quran', 'al-quran', 'quranhadis'].includes(low)) return 'tajwid';
    if (['akhlak', 'akidah', 'kbc', 'dilema'].includes(low)) return 'akhlak';
    if (['fikih', 'ibadah', 'susun', 'praktikum'].includes(low)) return 'fikih';
    if (['faraid', 'waris', 'akad', 'syariah', 'muamalah'].includes(low)) return 'faraid';
    if (['battle', 'spi', 'ulama', 'duel', 'pid'].includes(low)) return 'battle';
    return '';
  }

  function getMateriById(id) {
    return (api.state.data.materi || []).find((m) => String(m.id) === String(id)) || null;
  }

  function getGamesForMateri(mat) {
    const activeIds = new Set(getDbArenaGames().map((g) => String(g.id)));
    if (!mat) return ['tajwid', 'akhlak', 'fikih', 'battle'].filter((id) => activeIds.has(id));
    const games = [];
    const el = String(mat.elemen || '').toLowerCase();
    const bab = Number(mat.bab || 0);
    if ((el.includes('qur') || el.includes('hadis')) && activeIds.has('tajwid')) games.push('tajwid');
    if ((el.includes('akidah') || el.includes('akhlak')) && activeIds.has('akhlak')) games.push('akhlak');
    if (el.includes('fikih')) {
      if (((mat.jenjang === 'XII' && bab === 4) || (mat.jenjang === 'X' && bab === 4)) && activeIds.has('faraid')) {
        games.push('faraid');
      } else if (activeIds.has('fikih')) {
        games.push('fikih');
      }
    }
    if (el.includes('sejarah') && activeIds.has('battle')) games.push('battle');
    getDbArenaGames().forEach((g) => {
      if (['tajwid', 'akhlak', 'fikih', 'faraid', 'battle'].includes(g.id)) return;
      const jenOk = !g.jenjangTarget || g.jenjangTarget === 'Semua' || g.jenjangTarget === mat.jenjang;
      const babOk = !g.babFilter || Number(g.babFilter) === bab;
      if (jenOk && babOk && !games.includes(g.id)) games.push(g.id);
    });
    if (activeIds.has('battle') && !games.includes('battle')) games.push('battle');
    if (games.length === 1 && games[0] === 'battle' && activeIds.has('akhlak')) games.unshift('akhlak');
    return games.length ? games : getDbArenaGames().slice(0, 1).map((g) => g.id);
  }

  const requestedMateriId = routeParams.materi ? String(routeParams.materi) : '';
  const requestedMateriObj = requestedMateriId ? getMateriById(requestedMateriId) : null;
  const initialGame = mapRouteGameParam(routeParams.game || routeParams.cat || '');
  const initialHubSection =
    routeParams.section && ['X', 'XI', 'XII', 'umum', 'duel'].includes(String(routeParams.section))
      ? String(routeParams.section)
      : requestedMateriObj && ['X', 'XI', 'XII'].includes(requestedMateriObj.jenjang)
        ? requestedMateriObj.jenjang
        : routeParams.jenjang && ['X', 'XI', 'XII'].includes(routeParams.jenjang)
          ? routeParams.jenjang
          : 'X';

  let initialActiveGame = initialGame || 'hub';
  if (!initialGame && requestedMateriObj) {
    const mappedList = getGamesForMateri(requestedMateriObj);
    initialActiveGame = mappedList[0] || 'battle';
  }

  const state = {
    hubSection: initialHubSection, // 'X' | 'XI' | 'XII' | 'umum' | 'duel'
    hubSmtFilter: 'Semua', // 'Semua' | '1' | '2'
    hubAccOpen: { 1: true, 2: false },
    hubSelectedMateriId: '',
    selectedMateriId: requestedMateriObj ? requestedMateriObj.id : '',
    activeGame: initialActiveGame, // 'hub' | active ArenaGames id
    jenjangFilter: requestedMateriObj
      ? requestedMateriObj.jenjang
      : routeParams.jenjang && ['X', 'XI', 'XII'].includes(routeParams.jenjang)
        ? routeParams.jenjang
        : 'Semua',
    pidFullscreen: false,
    textScale: 0, // 0 = A, 1 = A+, 2 = A++
    sfxEnabled: true,
    selectedQari: 'Husary_Muallim_128kbps',
    selectedRate: 1.0,
    isAudioPlaying: false,
    activeAudioKey: '',
    audioStatusText: '',

    // Game 1: Tajwid
    tjMode: 'bedah',
    tjIndex: 0,
    tjScore: 0,
    tjAnswered: null,
    tjBeats: 0,
    tjBeatChecked: null,
    tjBeatAnimIdx: -1,

    // Game 2: Akhlak Dilema
    akScenarioId: '',
    akStepIdx: 0,
    akMetrics: { tabayyun: 50, mahabbah: 50, prinsip: 50 },
    akLastChoice: null,
    akFinished: false,

    // Game 3: Fikih Susun & Vonis
    fkMode: 'susun',
    fkOrderId: requestedMateriObj && requestedMateriObj.jenjang === 'XI' && Number(requestedMateriObj.bab) === 4
      ? 'ord-khutbah'
      : requestedMateriObj && requestedMateriObj.jenjang === 'XI' && Number(requestedMateriObj.bab) === 9
        ? 'ord-nikah'
        : 'ord-wudhu',
    fkPool: [],
    fkSlots: [],
    fkOrderResult: null,
    fkSimStepIdx: 0,
    fkJenazahGender: 'L',
    fkVonisIdx: 0,
    fkVonisScore: 0,
    fkVonisPicked: null,

    // Game 4: Lab Faraid & Akad
    frMode: requestedMateriObj && requestedMateriObj.jenjang === 'X' && Number(requestedMateriObj.bab) === 4 ? 'akad' : 'waris',
    frCaseIdx: 0,
    frCustomTotal: 200000000,
    frSelections: {},
    frVerified: null,
    akdIdx: 0,
    akdScore: 0,
    akdPicked: null,

    // Game 5: SPI Ekspedisi & Duel 2 Tim PID / Solo
    btMode: routeParams.mode === 'spi' || (requestedMateriObj && String(requestedMateriObj.elemen || '').includes('Sejarah'))
      ? 'spi'
      : 'duel',
    spiSelectedRegion: requestedMateriObj && requestedMateriObj.jenjang === 'XI' ? 'ul-4' : '',
    spiMatchMode: false,
    spiMatchPickedTokoh: null,
    spiMatchedIds: {},
    spiWrongPair: false,

    duelRunning: false,
    duelFinished: false,
    duelTeamLeftName: 'Tim Safa (Kiri)',
    duelTeamRightName: 'Tim Marwah (Kanan)',
    duelLeftScore: 0,
    duelRightScore: 0,
    duelLeftLocked: false,
    duelRightLocked: false,
    duelRoundWinner: '',
    duelRoundIdx: 0,
    duelRounds: [],
    duelTimerLeft: 20,
    duelTimerPerQ: 20,
    duelTotalQ: 8,
    duelSoloMode: false,
    duelBabFilter: requestedMateriObj ? `${requestedMateriObj.jenjang}|${requestedMateriObj.bab}` : 'Semua',
    focusBabOnly: true,
    streak: 0,
    bestStreak: 0,
    sessionXp: 0
  };

  function recordGameOutcome(isCorrect, xpGain = 20) {
    if (isCorrect) {
      state.streak = Number(state.streak || 0) + 1;
      state.bestStreak = Math.max(Number(state.bestStreak || 0), state.streak);
      const bonus = state.streak >= 3 ? 10 : state.streak === 2 ? 5 : 0;
      state.sessionXp = Number(state.sessionXp || 0) + xpGain + bonus;
      playSfx(state.streak >= 2 ? 'combo' : 'ok');
    } else {
      state.streak = 0;
      playSfx('err');
    }
  }

  {
    const initAkList = getAkhlakScenarios();
    const matchedAk = requestedMateriObj
      ? initAkList.find((sc) => (sc.materiIds || []).includes(requestedMateriObj.id) || (sc.jenjang === requestedMateriObj.jenjang && Number(sc.bab) === Number(requestedMateriObj.bab)))
      : null;
    state.akScenarioId = (matchedAk && matchedAk.id) || (initAkList[0] && initAkList[0].id) || '';
    const initOrdList = getOrderPuzzles();
    const matchedOrd = requestedMateriObj
      ? initOrdList.find((p) => (p.materiIds || []).includes(requestedMateriObj.id) || (p.jenjang === requestedMateriObj.jenjang && Number(p.bab) === Number(requestedMateriObj.bab)))
      : null;
    if (matchedOrd) state.fkOrderId = matchedOrd.id;
    else if (!initOrdList.some((p) => p.id === state.fkOrderId) && initOrdList[0]) state.fkOrderId = initOrdList[0].id;
    const initFarList = getFaraidCases();
    if (initFarList[0] && initFarList[0].totalHarta) state.frCustomTotal = initFarList[0].totalHarta;
    const initUlList = getUlamaNodes();
    const matchedUl = requestedMateriObj
      ? initUlList.find((u) => (u.materiIds || []).includes(requestedMateriObj.id) || (u.jenjang === requestedMateriObj.jenjang && Number(u.bab) === Number(requestedMateriObj.bab)))
      : null;
    if (matchedUl) state.spiSelectedRegion = matchedUl.id;
    else if (!initUlList.some((u) => u.id === state.spiSelectedRegion) && initUlList[0]) state.spiSelectedRegion = initUlList[0].id;
  }

  let activeAudioCtx = null;
  let activeAudioEl = null;
  let duelTimerId = null;
  let beatTimers = [];

  function safeDelay(fn, ms) {
    if (typeof setTimeout === 'function') return setTimeout(fn, ms);
    return null;
  }

  function stopPlaybackAudio(skipRender = false) {
    if (activeAudioEl) {
      try {
        activeAudioEl.onended = null;
        activeAudioEl.onerror = null;
        activeAudioEl.onplaying = null;
        activeAudioEl.pause();
        activeAudioEl.src = '';
      } catch (_) {
        /* abaikan */
      }
      activeAudioEl = null;
    }
    try {
      if (typeof window !== 'undefined' && window.speechSynthesis && typeof window.speechSynthesis.cancel === 'function') {
        window.speechSynthesis.cancel();
      }
    } catch (_) {
      /* abaikan */
    }
    const wasPlaying = state.isAudioPlaying || Boolean(state.activeAudioKey);
    state.isAudioPlaying = false;
    state.activeAudioKey = '';
    state.audioStatusText = '';
    if (!skipRender && wasPlaying) {
      render();
    }
  }

  function clearGameTimers() {
    if (duelTimerId) {
      if (typeof clearInterval === 'function') clearInterval(duelTimerId);
      duelTimerId = null;
    }
    if (typeof clearTimeout === 'function') {
      beatTimers.forEach((t) => clearTimeout(t));
    }
    beatTimers = [];
    stopPlaybackAudio(true);
  }

  if (typeof window !== 'undefined' && typeof window.addEventListener === 'function' && !window.__btdGamesCleanupBound) {
    window.__btdGamesCleanupBound = true;
    window.addEventListener('hashchange', () => {
      if (typeof window.__btdClearGamesTimers === 'function') window.__btdClearGamesTimers();
    });
  }
  window.__btdClearGamesTimers = clearGameTimers;

  /* -------------------- EFEK AUDIO GAME CERIA (HARMONIC ARPEGGIO) -------------------- */
  function playTone(freq = 520, dur = 0.14, type = 'sine', vol = 0.08, harmonicFreq = 0) {
    if (!state.sfxEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!activeAudioCtx || activeAudioCtx.state === 'closed') activeAudioCtx = new AudioCtx();
      if (activeAudioCtx.state === 'suspended' && activeAudioCtx.resume) activeAudioCtx.resume();
      const now = activeAudioCtx.currentTime;
      const playVoice = (f, tp, v, d) => {
        const osc = activeAudioCtx.createOscillator();
        const gain = activeAudioCtx.createGain();
        osc.type = tp;
        osc.frequency.setValueAtTime(f, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(v, now + 0.014);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + d);
        osc.connect(gain);
        gain.connect(activeAudioCtx.destination);
        osc.start(now);
        osc.stop(now + d + 0.02);
      };
      playVoice(freq, type, vol, dur);
      if (harmonicFreq > 0) playVoice(harmonicFreq, 'sine', vol * 0.45, dur * 1.05);
    } catch (_) {
      /* WebAudio opsional */
    }
  }

  function playSfx(kind) {
    if (!state.sfxEnabled) return;
    if (kind === 'ok') {
      // Nada game ceria bertingkat (C5 -> E5 -> G5 -> C6 + kilau E6)
      playTone(523.25, 0.11, 'triangle', 0.085, 1046.5);
      safeDelay(() => playTone(659.25, 0.11, 'triangle', 0.09, 1318.51), 70);
      safeDelay(() => playTone(783.99, 0.12, 'triangle', 0.095, 1567.98), 140);
      safeDelay(() => playTone(1046.5, 0.28, 'sine', 0.11, 2093.0), 215);
    } else if (kind === 'win') {
      // Fanfare kemenangan ceria ala game edukatif interaktif
      const notes = [
        [523.25, 0],
        [659.25, 85],
        [783.99, 170],
        [1046.5, 255],
        [783.99, 365],
        [1046.5, 455]
      ];
      notes.forEach(([f, delay], idx) => {
        safeDelay(() => {
          playTone(f, idx === notes.length - 1 ? 0.36 : 0.12, 'triangle', 0.1, f * 2);
        }, delay);
      });
    } else if (kind === 'combo') {
      playTone(587.33, 0.1, 'triangle', 0.09, 1174.66);
      safeDelay(() => playTone(783.99, 0.1, 'triangle', 0.095, 1567.98), 65);
      safeDelay(() => playTone(1046.5, 0.13, 'triangle', 0.1, 2093.0), 130);
      safeDelay(() => playTone(1318.51, 0.28, 'sine', 0.11, 2637.02), 205);
    } else if (kind === 'err') {
      playTone(280, 0.12, 'sine', 0.06);
      safeDelay(() => playTone(215, 0.18, 'sine', 0.06), 110);
    } else if (kind === 'tick') {
      playTone(680, 0.055, 'sine', 0.07, 1360);
    }
  }

  /* -------------------- ENGINE AUDIO BACAAN ARAB FASEH (QARI & MP3 LOKAL) -------------------- */
  function buildQariAudioUrls({ surah, ayah, wbwWord, localAudioUrl, forceFullAyah = false }) {
    const urls = [];
    if (!forceFullAyah && localAudioUrl) {
      urls.push(localAudioUrl);
      return urls;
    }
    if (surah && ayah) {
      const s = pad3(surah);
      const a = pad3(ayah);
      if (wbwWord && !forceFullAyah) {
        const w = pad3(wbwWord);
        urls.push(`https://audio.qurancdn.com/wbw/${s}_${a}_${w}.mp3`);
        urls.push(`https://verses.quran.com/wbw/${s}_${a}_${w}.mp3`);
      }
      const ordered = [...new Set([
        state.selectedQari,
        'Husary_Muallim_128kbps',
        'Husary_128kbps',
        'Alafasy_128kbps'
      ])];
      ordered.forEach((rec) => {
        urls.push(`https://everyayah.com/data/${rec}/${s}${a}.mp3`);
      });
    }
    return urls;
  }

  function speakArabicBackup(textArab) {
    try {
      const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
      const Utter = typeof window !== 'undefined' ? window.SpeechSynthesisUtterance : null;
      if (!synth || !Utter || typeof synth.speak !== 'function') return false;
      const voices = typeof synth.getVoices === 'function' ? synth.getVoices() : [];
      const arVoice = voices.find((v) => /^ar/i.test(String(v.lang || '')));
      if (!arVoice) return false;
      const clean = String(textArab || '').replace(/[^\u0600-\u06FF\s]/g, ' ').trim();
      if (!clean) return false;
      const u = new Utter(clean);
      u.voice = arVoice;
      u.lang = arVoice.lang || 'ar-SA';
      u.rate = state.selectedRate <= 0.85 ? 0.72 : 0.82;
      state.isAudioPlaying = true;
      u.onend = () => stopPlaybackAudio();
      u.onerror = () => stopPlaybackAudio();
      synth.speak(u);
      return true;
    } catch (_) {
      return false;
    }
  }

  function getEffectiveRateForUrl(url) {
    const raw = Number(state.selectedRate || 1.0);
    if (/niat-wudhu\.mp3/i.test(String(url || ''))) {
      // Perlambat tempo Niat Wudhu agar tartil & tidak terburu-buru sambil tetap mempertahankan tinggi nada alami
      return Math.min(raw, 0.78);
    }
    if (/audio\/niat-/i.test(String(url || ''))) {
      return raw >= 1.0 ? 0.88 : raw;
    }
    return raw;
  }

  function playArabicQariAudio({ key, surah = 0, ayah = 0, wbwWord = 0, localAudioUrl = '', forceFullAyah = false, textArab = '', label = '' }) {
    if (state.activeAudioKey === key && state.isAudioPlaying) {
      stopPlaybackAudio();
      return;
    }
    stopPlaybackAudio(true);

    const urls = buildQariAudioUrls({ surah, ayah, wbwWord, localAudioUrl, forceFullAyah });
    if (!urls.length || typeof window === 'undefined' || typeof window.Audio !== 'function') {
      const spoke = speakArabicBackup(textArab);
      if (!spoke && showToast) {
        showToast('Aktifkan koneksi internet untuk streaming audio Qari (atau gunakan audio praktikum lokal).', 'warning');
      } else {
        render();
      }
      return;
    }

    const recMeta = QARI_RECITERS.find((r) => r.id === state.selectedQari);
    const isTajwidClip = !forceFullAyah && /audio\/tajwid\//i.test(String(localAudioUrl || ''));
    const recName = isTajwidClip
      ? 'Potongan Ayat Qari Al-Husary Mu‘allim'
      : localAudioUrl
        ? 'Audio Arab Bawaan (Tempo Tenang)'
        : (recMeta ? recMeta.label : 'Qari Mu‘allim');
    state.activeAudioKey = key;
    state.isAudioPlaying = true;
    state.audioStatusText = label || `Sedang memutar: ${recName}`;
    render();

    let urlIdx = 0;
    const playNext = () => {
      if (state.activeAudioKey !== key) return;
      if (urlIdx >= urls.length) {
        activeAudioEl = null;
        const spoke = speakArabicBackup(textArab);
        if (!spoke) {
          stopPlaybackAudio();
          if (showToast) {
            showToast('Audio Qari online belum termuat — periksa koneksi internet Anda.', 'warning');
          }
        }
        return;
      }
      const url = urls[urlIdx++];
      const effectiveRate = getEffectiveRateForUrl(url);
      const audio = new window.Audio(url);
      audio.preload = 'auto';
      audio.preservesPitch = true;
      audio.playbackRate = effectiveRate;
      activeAudioEl = audio;

      audio.onplaying = () => {
        if (activeAudioEl === audio) {
          audio.preservesPitch = true;
          audio.playbackRate = getEffectiveRateForUrl(url);
        }
      };
      audio.onended = () => {
        if (activeAudioEl === audio) stopPlaybackAudio();
      };
      audio.onerror = () => {
        if (activeAudioEl === audio) playNext();
      };

      try {
        const p = audio.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            if (activeAudioEl === audio && showToast && state.audioStatusText) {
              showToast(`🎙️ ${state.audioStatusText}`);
            }
          }).catch((err) => {
            if (activeAudioEl !== audio) return;
            if (err && err.name === 'AbortError') return;
            playNext();
          });
        }
      } catch (_) {
        if (activeAudioEl === audio) playNext();
      }
    };
    playNext();
  }

  /* -------------------- ILUSTRASI ANIMASI FIGUR ORANG MELAKUKAN PRAKTIK -------------------- */
  function renderAnimatedPracticeScene({ type, stepIdx = 0, label = '', desc = '', audioUrl = '', audioLabel = '', isPlaying = false, jenazahGender = 'L' }) {
    let svgInner = '';

    if (type === 'shalat') {
      // 8 Gerakan Shalat dengan animasi pose tubuh nyata di atas Sajadah
      const poseIdx = Math.max(0, Math.min(7, Number(stepIdx || 0)));
      const poseNames = [
        '1. Berdiri Tegak & Niat',
        '2. Takbiratul Ihram (Tangan Diangkat)',
        '3. Bersedekap & Membaca Al-Fatihah',
        '4. Rukuk Membungkuk 90°',
        '5. I‘tidal (Bangkit Tegak Kembali)',
        '6. Sujud Menempel 7 Anggota Tubuh',
        '7. Duduk Tasyahud (Telunjuk Terangkat)',
        '8. Salam Menoleh Kanan & Kiri'
      ];
      const poseTitle = label || poseNames[poseIdx];

      if (poseIdx === 3) {
        // Rukuk 90 derajat
        svgInner = `
          <rect x="20" y="128" width="180" height="10" rx="5" fill="#0d9488"/>
          <path d="M182 124 L192 128 L182 132 Z" fill="#f59e0b"/>
          <g class="btd-anim-float">
            <rect x="76" y="84" width="12" height="44" rx="5" fill="#1e293b"/>
            <rect x="92" y="84" width="12" height="44" rx="5" fill="#0f172a"/>
            <rect x="74" y="68" width="54" height="22" rx="10" fill="#065f46"/>
            <line x1="118" y1="84" x2="100" y2="108" stroke="#f3ccb0" stroke-width="8" stroke-linecap="round"/>
            <circle cx="138" cy="76" r="14" fill="#f3ccb0"/>
            <path d="M127 66 Q138 58 149 66 Z" fill="#042f24"/>
          </g>
        `;
      } else if (poseIdx === 5) {
        // Sujud 7 Anggota Tubuh di atas sajadah
        svgInner = `
          <rect x="20" y="128" width="180" height="10" rx="5" fill="#0d9488"/>
          <g class="btd-anim-float">
            <path d="M44 126 L76 126 L88 94 L132 106 L146 126" fill="none" stroke="#1e293b" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M84 94 Q108 74 138 100 L132 114 Q104 94 82 108 Z" fill="#065f46"/>
            <circle cx="152" cy="116" r="13" fill="#f3ccb0"/>
            <path d="M141 106 Q152 99 162 108 Z" fill="#042f24"/>
            <line x1="138" y1="124" x2="164" y2="124" stroke="#f3ccb0" stroke-width="7" stroke-linecap="round"/>
          </g>
        `;
      } else if (poseIdx === 6 || poseIdx === 7) {
        // Duduk Tasyahud (6) atau Salam (7)
        const isSalam = poseIdx === 7;
        svgInner = `
          <rect x="20" y="128" width="180" height="10" rx="5" fill="#0d9488"/>
          <g class="btd-anim-float">
            <rect x="78" y="114" width="54" height="14" rx="7" fill="#1e293b"/>
            <rect x="88" y="66" width="32" height="52" rx="12" fill="#065f46"/>
            <circle cx="104" cy="48" r="14" fill="#f3ccb0"/>
            <path d="M90 40 Q104 30 118 40 Z" fill="#042f24"/>
            ${isSalam
            ? `<path d="M126 44 L144 44" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
                 <polygon points="144,39 152,44 144,49" fill="#f59e0b"/>
                 <path d="M82 44 L64 44" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
                 <polygon points="64,39 56,44 64,49" fill="#f59e0b"/>`
            : `<line x1="114" y1="86" x2="132" y2="108" stroke="#f3ccb0" stroke-width="7" stroke-linecap="round"/>
                 <line x1="132" y1="108" x2="144" y2="100" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>`
          }
          </g>
        `;
      } else {
        // Berdiri (0: Niat, 1/4: Takbir / I'tidal Tangan Terangkat, 2: Sedekap)
        const handsUp = poseIdx === 1 || poseIdx === 4;
        const sedekap = poseIdx === 2;
        svgInner = `
          <rect x="20" y="128" width="180" height="10" rx="5" fill="#0d9488"/>
          <g class="btd-anim-float">
            <rect x="92" y="88" width="12" height="40" rx="5" fill="#1e293b"/>
            <rect x="108" y="88" width="12" height="40" rx="5" fill="#0f172a"/>
            <rect x="88" y="46" width="36" height="46" rx="12" fill="#065f46"/>
            <circle cx="106" cy="28" r="14" fill="#f3ccb0"/>
            <path d="M92 20 Q106 10 120 20 Z" fill="#042f24"/>
            ${handsUp
            ? `<g class="btd-anim-hand">
                   <path d="M88 54 L70 36 L76 24" fill="none" stroke="#f3ccb0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
                   <path d="M124 54 L142 36 L136 24" fill="none" stroke="#f3ccb0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
                 </g>`
            : sedekap
              ? `<path d="M88 54 L112 66" stroke="#f3ccb0" stroke-width="7" stroke-linecap="round"/>
                   <path d="M124 54 L98 66" stroke="#f3ccb0" stroke-width="7" stroke-linecap="round"/>`
              : `<line x1="84" y1="54" x2="82" y2="86" stroke="#f3ccb0" stroke-width="7" stroke-linecap="round"/>
                   <line x1="128" y1="54" x2="130" y2="86" stroke="#f3ccb0" stroke-width="7" stroke-linecap="round"/>`
          }
          </g>
        `;
      }
      label = poseTitle;
    } else if (type === 'wudhu' || type === 'tayamum') {
      const sIdx = Number(stepIdx || 0);
      const isTayamum = type === 'tayamum';
      svgInner = `
        <rect x="20" y="130" width="180" height="8" rx="4" fill="${isTayamum ? '#fcd34d' : '#bae6fd'}"/>
        ${isTayamum ? '' : `
          <path d="M40 34 L66 34 L66 48" fill="none" stroke="#64748b" stroke-width="7" stroke-linecap="round"/>
          <circle cx="66" cy="58" r="4" fill="#0284c7" class="btd-anim-drop"/>
          <circle cx="72" cy="72" r="3.5" fill="#38bdf8" class="btd-anim-drop"/>
        `}
        <g class="btd-anim-float">
          <rect x="114" y="88" width="12" height="42" rx="5" fill="#1e293b"/>
          <rect x="130" y="88" width="12" height="42" rx="5" fill="#0f172a"/>
          <rect x="110" y="48" width="36" height="44" rx="12" fill="#0d9488"/>
          <circle cx="128" cy="30" r="14" fill="#f3ccb0"/>
          <path d="M114 22 Q128 12 142 22 Z" fill="#042f24"/>
          <g class="btd-anim-hand">
            ${sIdx === 3
          ? `<path d="M112 52 L96 22 L116 14" fill="none" stroke="#f3ccb0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`
          : sIdx === 4
            ? `<path d="M112 56 L86 112" fill="none" stroke="#f3ccb0" stroke-width="7" stroke-linecap="round"/>`
            : `<path d="M110 56 L82 46 L104 34" fill="none" stroke="#f3ccb0" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`
        }
          </g>
        </g>
      `;
    } else if (type === 'jenazah') {
      const isFemale = jenazahGender === 'P';
      const imamX = isFemale ? 110 : 66;
      svgInner = `
        <rect x="16" y="128" width="188" height="10" rx="5" fill="#0d9488"/>
        <text x="20" y="24" font-size="11" font-weight="bold" fill="#047857">🕋 Kiblat</text>
        <rect x="52" y="102" width="126" height="22" rx="11" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>
        <line x1="78" y1="102" x2="78" y2="124" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="115" y1="102" x2="115" y2="124" stroke="#cbd5e1" stroke-width="2"/>
        <line x1="152" y1="102" x2="152" y2="124" stroke="#cbd5e1" stroke-width="2"/>
        <text x="58" y="117" font-size="9" font-weight="bold" fill="#475569">Kepala</text>
        <text x="100" y="117" font-size="9" font-weight="bold" fill="#475569">Pinggang</text>
        <g class="btd-anim-float">
          <rect x="${imamX - 10}" y="42" width="24" height="48" rx="9" fill="#064e3b"/>
          <circle cx="${imamX + 2}" cy="28" r="11" fill="#f3ccb0"/>
          <path d="M${imamX - 9} 22 Q${imamX + 2} 14 ${imamX + 13} 22 Z" fill="#f59e0b"/>
          <text x="${imamX - 14}" y="98" font-size="9" font-weight="bold" fill="#b45309">Imam</text>
        </g>
      `;
    } else if (type === 'khutbah') {
      svgInner = `
        <rect x="20" y="128" width="180" height="10" rx="5" fill="#0d9488"/>
        <rect x="80" y="68" width="60" height="60" rx="8" fill="#b45309"/>
        <g class="btd-anim-float">
          <rect x="94" y="34" width="32" height="36" rx="10" fill="#064e3b"/>
          <circle cx="110" cy="20" r="12" fill="#f3ccb0"/>
          <path d="M98 14 Q110 6 122 14 Z" fill="#ffffff"/>
          <circle cx="110" cy="24" r="28" fill="none" stroke="#f59e0b" stroke-width="2" class="btd-anim-wave"/>
        </g>
      `;
    } else if (type === 'nikah') {
      svgInner = `
        <rect x="34" y="102" width="152" height="24" rx="8" fill="#cbd5e1"/>
        <g class="btd-anim-float">
          <rect x="46" y="64" width="28" height="38" rx="9" fill="#064e3b"/>
          <circle cx="60" cy="48" r="12" fill="#f3ccb0"/>
          <rect x="96" y="64" width="28" height="38" rx="9" fill="#0d9488"/>
          <circle cx="110" cy="48" r="12" fill="#f3ccb0"/>
          <rect x="148" y="68" width="24" height="34" rx="8" fill="#d97706"/>
          <circle cx="160" cy="54" r="10" fill="#f3ccb0"/>
          <path d="M74 88 L96 88" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>
        </g>
      `;
    } else if (type === 'tajwid') {
      svgInner = `
        <rect x="24" y="128" width="172" height="8" rx="4" fill="#a7f3d0"/>
        <g class="btd-anim-float">
          <rect x="86" y="56" width="48" height="58" rx="14" fill="#064e3b"/>
          <circle cx="110" cy="36" r="15" fill="#f3ccb0"/>
          <path d="M95 28 Q110 17 125 28 Z" fill="#042f24"/>
          <path d="M74 88 L110 96 L146 88 L146 112 L110 120 L74 112 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
          <line x1="110" y1="96" x2="110" y2="120" stroke="#d97706" stroke-width="2"/>
          <circle cx="110" cy="42" r="34" fill="none" stroke="${isPlaying ? '#0d9488' : '#cbd5e1'}" stroke-width="2.5" class="${isPlaying ? 'btd-anim-wave' : ''}"/>
        </g>
      `;
    } else if (type === 'akhlak') {
      svgInner = `
        <rect x="24" y="128" width="172" height="8" rx="4" fill="#ffe4e6"/>
        <g class="btd-anim-float">
          <rect x="78" y="54" width="38" height="62" rx="12" fill="#0f766e"/>
          <circle cx="97" cy="34" r="14" fill="#f3ccb0"/>
          <rect x="122" y="64" width="22" height="36" rx="5" fill="#1e293b"/>
          <rect x="125" y="68" width="16" height="24" rx="2" fill="#e0f2fe"/>
          <circle cx="152" cy="36" r="18" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
          <text x="142" y="42" font-size="16">💡</text>
        </g>
      `;
    } else if (type === 'faraid') {
      svgInner = `
        <rect x="24" y="128" width="172" height="8" rx="4" fill="#fde68a"/>
        <rect x="105" y="44" width="10" height="84" rx="4" fill="#92400e"/>
        <g class="btd-anim-balance">
          <line x1="56" y1="54" x2="164" y2="54" stroke="#b45309" stroke-width="6" stroke-linecap="round"/>
          <path d="M56 54 L42 90 L70 90 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
          <path d="M164 54 L150 90 L178 90 Z" fill="#ecfdf5" stroke="#059669" stroke-width="2.5"/>
        </g>
        <circle cx="110" cy="44" r="7" fill="#f59e0b"/>
      `;
    } else {
      // Ulama Nusantara / SPI
      svgInner = `
        <rect x="24" y="128" width="172" height="8" rx="4" fill="#e0e7ff"/>
        <g class="btd-anim-float">
          <rect x="88" y="54" width="44" height="60" rx="12" fill="#065f46"/>
          <circle cx="110" cy="34" r="14" fill="#f3ccb0"/>
          <path d="M93 26 Q110 10 127 26 Z" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
          <rect x="136" y="66" width="24" height="32" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
        </g>
      `;
    }

    return `
      <div class="game-anim-stage">
        <div class="game-anim-svg-box">
          <svg class="game-anim-svg" viewBox="0 0 220 148" aria-label="${escapeHtml(label || 'Ilustrasi Praktik PAI')}">
            ${svgInner}
          </svg>
        </div>
        <div class="game-anim-caption">
          <span class="tag tag-emerald">🎬 Animasi Peragaan Praktik</span>
          <h4>${escapeHtml(label || 'Simulasi Praktik PAI')}</h4>
          <p>${escapeHtml(desc || 'Amati peragaan visual gerakan dan langkah praktik secara tertib.')}</p>
          ${audioUrl
        ? `<button type="button" class="btn btn-sm ${isPlaying ? 'btn-danger' : 'btn-gold'}" data-play-local-audio="${escapeHtml(audioUrl)}">
                 ${isPlaying ? '⏹ Hentikan Bacaan' : `🔊 ${escapeHtml(audioLabel || 'Putar Bacaan Arab Faseh')}`}
               </button>`
        : ''
      }
        </div>
      </div>
    `;
  }

  /* -------------------- BUILD TAJWID DECK PER MATERI/KELAS -------------------- */
  function getTajwidDeck() {
    const dbDrills = getDbModeItems('bedah', 'tajwid');
    const custom = (!state.activeGame || state.activeGame === 'tajwid' || state.activeGame === 'hub')
      ? (api.state.data.tajwid || [])
        .filter((t) => t.lafalArab && t.hukum)
        .map((t, idx) => {
          const mat = getMateriById(t.materiId);
          const jenjang = mat ? mat.jenjang : 'X';
          const bab = mat ? Number(mat.bab || 0) : 0;
          const coords = parseSurahAyahFromSumber(t.sumberAyat);
          const poolLaws = ['Ikhfa Haqiqi', 'Idzhar Halqi', 'Idzhar Syafawi', 'Idgham Bighunnah', 'Idgham Bilaghunnah', 'Iqlab', 'Alif Lam Qamariyah', 'Alif Lam Syamsiyah', 'Qalqalah', 'Mad Wajib Muttashil', 'Tafkhim pada Lam Jalalah'];
          const distractors = poolLaws.filter((l) => l.toLowerCase() !== String(t.hukum).toLowerCase()).slice(0, 3);
          const opts = shuffleCopy([t.hukum].concat(distractors));
          const localClipIds = new Set(['TJW-01', 'TJW-02', 'TJW-03', 'TJW-04', 'TJW-05', 'TJW-06', 'TJW-09', 'TJW-10']);
          const rawIdUp = String(t.id || '').toUpperCase();
          const localAudioUrl = localClipIds.has(rawIdUp) ? `audio/tajwid/${rawIdUp.toLowerCase()}.mp3` : '';
          return {
            id: 'sheet-' + (t.id || idx),
            jenjang,
            bab,
            materiId: t.materiId || '',
            surah: coords.surah,
            ayah: coords.ayah,
            localAudioUrl,
            sumber: t.sumberAyat || (mat ? `Kelas ${mat.jenjang} Bab ${mat.bab}` : 'Materi Guru'),
            lafalArab: t.lafalArab,
            fokusKata: t.lafalArab,
            transliterasi: t.transliterasi || '',
            hukum: t.hukum,
            opsi: opts,
            alasan: t.alasan || 'Perhatikan pertemuan huruf sukun atau tanwin dengan huruf hijaiyah sesudahnya.',
            caraBaca: t.caraBaca || 'Bacalah sesuai kaidah tajwid tartil standar LPMQ Kemenag RI.'
          };
        })
      : [];

    const combined = dbDrills.concat(custom);
    if (state.selectedMateriId) {
      const mat = getMateriById(state.selectedMateriId);
      const exact = combined.filter(
        (d) => d.materiId === state.selectedMateriId || (mat && d.jenjang === mat.jenjang && Number(d.bab) === Number(mat.bab))
      );
      if (exact.length) return exact;
      if (mat) {
        const byClass = combined.filter((d) => d.jenjang === mat.jenjang);
        if (byClass.length) return byClass;
      }
    }
    return state.jenjangFilter === 'Semua'
      ? combined
      : combined.filter((d) => d.jenjang === state.jenjangFilter || d.jenjang === 'Umum');
  }

  function initOrderPuzzle(puzzleId) {
    const puzzles = getOrderPuzzles();
    if (!puzzles.length) {
      state.fkOrderId = '';
      state.fkPool = [];
      state.fkSlots = [];
      state.fkOrderResult = null;
      state.fkSimStepIdx = 0;
      return;
    }
    const p = puzzles.find((x) => x.id === puzzleId) || puzzles[0];
    state.fkOrderId = p.id;
    state.fkPool = shuffleCopy((p.steps || []).map((txt, idx) => ({ idx, txt })));
    state.fkSlots = [];
    state.fkOrderResult = null;
    state.fkSimStepIdx = 0;
  }

  function initFaraidCase(idx) {
    const cases = getFaraidCases();
    if (!cases.length) {
      state.frCaseIdx = 0;
      state.frCustomTotal = 200000000;
      state.frSelections = {};
      state.frVerified = null;
      return;
    }
    const safeIdx = Math.max(0, Math.min(cases.length - 1, idx));
    state.frCaseIdx = safeIdx;
    const c = cases[safeIdx];
    state.frCustomTotal = c.totalHarta;
    state.frSelections = {};
    state.frVerified = null;
  }

  function startBattleRound() {
    clearGameTimers();
    let pool = getArenaQuizBank().slice();
    if (!pool.length) {
      showToast('Belum ada butir soal kuis pada jenis Arena Game ini. Tambahkan melalui Panel Admin → Arena Games.', 'warning');
      state.duelRunning = false;
      return;
    }
    if (state.duelBabFilter && state.duelBabFilter !== 'Semua') {
      const [fj, fb] = state.duelBabFilter.split('|');
      const byBab = pool.filter((q) => q.jenjang === fj && Number(q.bab) === Number(fb));
      const byClass = pool.filter((q) => q.jenjang === fj);
      pool = byBab.length >= 2 ? byBab : (byClass.length ? byClass : pool);
    } else if (state.jenjangFilter !== 'Semua') {
      const byClass = pool.filter((q) => q.jenjang === state.jenjangFilter);
      if (byClass.length) pool = byClass;
    }

    const chosen = shuffleCopy(pool).slice(0, Math.min(state.duelTotalQ, pool.length));
    state.duelRounds = chosen.map((item) => {
      const tagged = (item.opsi || []).map((text, idx) => ({ text, isRight: idx === Number(item.ans || 0) }));
      return {
        id: item.id,
        jenjang: item.jenjang,
        bab: item.bab,
        q: item.q,
        info: item.info,
        shuffledOpts: shuffleCopy(tagged)
      };
    });
    state.duelRoundIdx = 0;
    state.duelLeftScore = 0;
    state.duelRightScore = 0;
    state.duelLeftLocked = false;
    state.duelRightLocked = false;
    state.duelRoundWinner = '';
    state.duelTimerLeft = state.duelTimerPerQ;
    state.duelFinished = false;
    state.duelRunning = true;
    startDuelTimer();
  }

  function startDuelTimer() {
    clearGameTimers();
    if (!state.duelRunning || state.duelFinished) return;
    if (typeof setInterval !== 'function') return;
    duelTimerId = setInterval(() => {
      const el = document.getElementById('game-duel-timer');
      if (!el || !state.duelRunning || state.duelFinished) {
        clearGameTimers();
        return;
      }
      if (state.duelRoundWinner) return;
      state.duelTimerLeft -= 1;
      el.textContent = `⏱️ ${Math.max(0, state.duelTimerLeft)} dtk`;
      if (state.duelTimerLeft <= 0) {
        state.duelRoundWinner = 'timeout';
        playSfx('err');
        render();
      }
    }, 1000);
  }

  /* -------------------- RENDER HUB TERORGANISASI PER KELAS & PER MATERI -------------------- */
  function renderHub() {
    const best = loadBestStats();
    const allMateri = (api.state.data.materi || []).filter((m) => m.aktif !== false);
    const activeSec = state.hubSection;

    const sectionTabs = [
      { id: 'X', label: '📘 Kelas X' },
      { id: 'XI', label: '📗 Kelas XI' },
      { id: 'XII', label: '📙 Kelas XII' },
      { id: 'umum', label: '🕌 Praktikum Ibadah Umum' },
      { id: 'duel', label: '⚡ Battle 2 Tim PID' }
    ];

    let sectionContent = '';

    const gamesList = getDbArenaGames();
    if (activeSec === 'X' || activeSec === 'XI' || activeSec === 'XII') {
      const classMateri = allMateri
        .filter((m) => m.jenjang === activeSec)
        .sort((a, b) => Number(a.bab || 0) - Number(b.bab || 0));

      const gameObjMap = {};
      gamesList.forEach((g) => {
        gameObjMap[g.id] = g;
      });
      const customClassGames = gamesList.filter(
        (g) => !['tajwid', 'akhlak', 'fikih', 'faraid', 'battle'].includes(g.id) &&
          (g.jenjangTarget === activeSec || g.jenjangTarget === 'Semua')
      );

      const getSmtNum = (m) => (String(m.semester || (Number(m.bab) <= 5 ? '1' : '2')) === '2' ? '2' : '1');
      const smt1Materi = classMateri.filter((m) => getSmtNum(m) === '1');
      const smt2Materi = classMateri.filter((m) => getSmtNum(m) === '2');

      const selectedBabObj = state.hubSelectedMateriId
        ? classMateri.find((m) => String(m.id) === String(state.hubSelectedMateriId))
        : null;

      let displayedMateri = classMateri;
      if (selectedBabObj) {
        displayedMateri = [selectedBabObj];
      } else if (state.hubSmtFilter === '1') {
        displayedMateri = smt1Materi;
      } else if (state.hubSmtFilter === '2') {
        displayedMateri = smt2Materi;
      }

      const renderAccBabBtn = (m) => {
        const meta = getElemenBadgeMeta(m.elemen);
        const isSel = selectedBabObj && String(selectedBabObj.id) === String(m.id);
        return `
          <button type="button" class="game-bab-list-btn ${isSel ? 'active' : ''}" data-hub-bab="${escapeHtml(m.id)}">
            <span class="game-bab-num ${meta.cls}">${escapeHtml(String(m.bab))}</span>
            <span class="game-bab-list-title">Bab ${escapeHtml(String(m.bab))} • ${escapeHtml(m.judul)}</span>
          </button>
        `;
      };

      const renderBabCard = (m) => {
        const availGames = getGamesForMateri(m);
        const primaryGame = availGames[0] || 'battle';
        const smtNum = getSmtNum(m);
        const meta = getElemenBadgeMeta(m.elemen);
        const challengeTotal = countGameChallengesForMateri(m);
        const hasBattleSide = availGames.includes('battle') && primaryGame !== 'battle';
        return `
          <div class="game-bab-card ${meta.cls}">
            <div>
              <div class="game-bab-card-top">
                <span class="game-bab-pill ${meta.cls}">Bab ${escapeHtml(String(m.bab))} • Smt ${smtNum}</span>
                <span class="game-bab-el-badge">${meta.icon} ${escapeHtml(meta.shortLabel)}</span>
              </div>
              <h3 class="game-bab-card-title">${escapeHtml(m.judul)}</h3>
            </div>
            <div>
              <div class="game-bab-meta-line" style="margin-bottom:10px;">
                <span>🎯 ${challengeTotal} Tantangan</span>
                ${hasBattleSide
            ? `<button type="button" class="btn btn-outline btn-xs" style="padding:2px 8px;font-size:11px;font-weight:800;border-radius:999px;background:#fff;" data-open-materi-game="${escapeHtml(m.id)}" data-target-game="battle" title="Mainkan Duel Kuis Bab Ini">⚡ Duel</button>`
            : `<span>✨ Interaktif</span>`
          }
              </div>
              <div class="game-bab-card-actions">
                <a href="#materi?id=${encodeURIComponent(m.id)}" class="btn btn-outline btn-sm" style="padding:6px 10px;font-size:12px;background:rgba(255,255,255,0.9);">📖 Materi</a>
                <button type="button" class="btn-bab-play ${meta.cls}" data-open-materi-game="${escapeHtml(m.id)}" data-target-game="${escapeHtml(primaryGame)}">▶ Mainkan</button>
              </div>
            </div>
          </div>
        `;
      };

      const renderSelectedModeCards = (m) => {
        if (!selectedBabObj || displayedMateri.length !== 1) return '';
        const availGames = getGamesForMateri(m);
        const extraModes = availGames.slice(1);
        const tones = ['tone-gold', 'tone-violet', 'tone-sky'];
        return extraModes.map((gid, idx) => {
          const gm = gameObjMap[gid];
          const gTitle = gm ? `${gm.icon || '🎮'} ${gm.title}` : gid;
          return `
            <div class="card card-hover ${tones[idx % tones.length]}" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;padding:14px;">
              <div>
                <div class="game-bab-card-top">
                  <span class="tag tag-gold">Mode Alternatif • Bab ${escapeHtml(String(m.bab))}</span>
                </div>
                <h3 class="game-bab-card-title">${escapeHtml(gTitle)}</h3>
              </div>
              <div class="game-bab-card-actions">
                <button type="button" class="btn btn-primary btn-sm" style="width:100%;" data-open-materi-game="${escapeHtml(m.id)}" data-target-game="${escapeHtml(gid)}">⚡ Mainkan Mode Ini →</button>
              </div>
            </div>
          `;
        }).join('');
      };

      const scopeTitle = selectedBabObj
        ? `📌 Fokus: Bab ${escapeHtml(String(selectedBabObj.bab))} (Smt ${getSmtNum(selectedBabObj)})`
        : state.hubSmtFilter === '1'
          ? `📘 Kelas ${escapeHtml(activeSec)} • Semester 1 (${displayedMateri.length} Bab)`
          : state.hubSmtFilter === '2'
            ? `📙 Kelas ${escapeHtml(activeSec)} • Semester 2 (${displayedMateri.length} Bab)`
            : `🌈 Semua Materi Kelas ${escapeHtml(activeSec)} (${displayedMateri.length} Bab)`;

      sectionContent = `
        <div class="game-hub-split">
          <aside class="game-hub-sidebar no-print" aria-label="Navigasi Semester dan Bab Arena Games">
            <div class="game-sidebar-head">
              <strong style="font-size:14px;color:var(--slate-900);">📂 Daftar Bab Kelas ${escapeHtml(activeSec)}</strong>
              <span class="tag tag-sky" style="font-size:11px;">${classMateri.length} Bab</span>
            </div>

            <button type="button" id="btn-hub-all-babs" class="game-sidebar-all-btn ${!selectedBabObj && state.hubSmtFilter === 'Semua' ? 'active' : ''}">
              <span>🌐 Semua Bab (Smt 1 &amp; 2)</span>
              <span>${classMateri.length}</span>
            </button>

            <div class="game-acc-item">
              <button type="button" class="game-acc-trigger ${state.hubAccOpen[1] ? 'is-open' : ''}" data-hub-acc="1" aria-expanded="${state.hubAccOpen[1] ? 'true' : 'false'}">
                <span>📘 Semester 1 (Ganjil)</span>
                <span style="display:flex;align-items:center;gap:6px;">
                  <span class="game-acc-count">${smt1Materi.length} Bab</span>
                  <span>${state.hubAccOpen[1] ? '▾' : '▸'}</span>
                </span>
              </button>
              ${state.hubAccOpen[1]
          ? `<div class="game-acc-body">
                    ${smt1Materi.length ? smt1Materi.map(renderAccBabBtn).join('') : '<small style="color:var(--slate-500);padding:6px;">Belum ada bab.</small>'}
                  </div>`
          : ''
        }
            </div>

            <div class="game-acc-item" style="margin-bottom:0;">
              <button type="button" class="game-acc-trigger ${state.hubAccOpen[2] ? 'is-open' : ''}" data-hub-acc="2" aria-expanded="${state.hubAccOpen[2] ? 'true' : 'false'}">
                <span>📙 Semester 2 (Genap)</span>
                <span style="display:flex;align-items:center;gap:6px;">
                  <span class="game-acc-count">${smt2Materi.length} Bab</span>
                  <span>${state.hubAccOpen[2] ? '▾' : '▸'}</span>
                </span>
              </button>
              ${state.hubAccOpen[2]
          ? `<div class="game-acc-body">
                    ${smt2Materi.length ? smt2Materi.map(renderAccBabBtn).join('') : '<small style="color:var(--slate-500);padding:6px;">Belum ada bab.</small>'}
                  </div>`
          : ''
        }
            </div>
          </aside>

          <div class="game-hub-right">
            <div class="game-right-topbar">
              <strong style="font-size:13.5px;color:var(--slate-900);">${scopeTitle}</strong>
              <div class="game-smt-pills no-print">
                <button type="button" class="game-smt-pill ${!selectedBabObj && state.hubSmtFilter === 'Semua' ? 'active' : ''}" data-hub-smt="Semua">Semua (${classMateri.length})</button>
                <button type="button" class="game-smt-pill ${!selectedBabObj && state.hubSmtFilter === '1' ? 'active' : ''}" data-hub-smt="1">Smt 1 (${smt1Materi.length})</button>
                <button type="button" class="game-smt-pill ${!selectedBabObj && state.hubSmtFilter === '2' ? 'active' : ''}" data-hub-smt="2">Smt 2 (${smt2Materi.length})</button>
              </div>
            </div>

            ${customClassGames.length ? `
              <div class="game-cards-grid" style="margin-bottom:14px;">
                ${customClassGames.map((cg) => `
                  <div class="card card-hover ${escapeHtml(cg.tone || 'tone-violet')}" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;padding:14px;">
                    <div>
                      <div class="game-bab-card-top">
                        <span class="tag ${escapeHtml(cg.tagCls || 'tag-violet')}">${escapeHtml(cg.elemen || 'Wahana')}</span>
                        <span class="tag tag-slate">${escapeHtml(cg.jenjangBadge || `Kelas ${activeSec}`)}</span>
                      </div>
                      <h3 class="game-bab-card-title">${escapeHtml(cg.icon || '🎮')} ${escapeHtml(cg.title)}</h3>
                    </div>
                    <button type="button" class="btn btn-primary btn-sm" data-open-game="${escapeHtml(cg.id)}">▶ Mainkan →</button>
                  </div>
                `).join('')}
              </div>
            ` : ''}

            <div class="game-cards-grid">
              ${displayedMateri.map((m) => `${renderBabCard(m)}${renderSelectedModeCards(m)}`).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (activeSec === 'umum') {
      const altTones = ['tone-emerald', 'tone-rose', 'tone-sky', 'tone-gold', 'tone-violet', 'tone-teal'];
      sectionContent = gamesList.length === 0
        ? `<div class="callout callout-gold">Belum ada jenis Arena Game yang diaktifkan. Guru dapat mengaktifkan atau menambah jenis permainan di Panel Admin → Arena Games.</div>`
        : `
          <div class="grid grid-3">
            ${gamesList.map((g, idx) => `
              <div class="card card-hover ${escapeHtml(g.tone || altTones[idx % altTones.length])}" style="display:flex;flex-direction:column;justify-content:space-between;gap:12px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                    <span class="tag ${escapeHtml(g.tagCls || 'tag-emerald')}">${escapeHtml(g.elemen)}</span>
                    <span class="tag tag-slate">${escapeHtml(g.jenjangBadge || 'Semua')}</span>
                  </div>
                  <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px;">
                    <div class="game-wahana-icon">${escapeHtml(g.icon || '🎮')}</div>
                    <h3 style="margin:0;font-size:17px;">${idx + 1}. ${escapeHtml(g.title)}</h3>
                  </div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;padding-top:10px;border-top:1px solid rgba(15,23,42,0.08);">
                  <small style="font-weight:700;color:var(--slate-700);">${best[g.id] ? `🏆 Rekor: ${best[g.id]}` : '✨ Audio + Animasi'}</small>
                  <button type="button" class="btn btn-primary btn-sm" data-open-game="${escapeHtml(g.id)}">▶ Mainkan →</button>
                </div>
              </div>
            `).join('')}
          </div>
        `;
    } else {
      // Tab Cepat: Battle 2 Tim PID
      sectionContent = `
        <div class="card tone-gold" style="border-top:5px solid #e11d48;background:linear-gradient(145deg,#fff1f2 0%,#fffbeb 55%,#ffffff 100%);">
          <span class="tag tag-rose">Mode Papan Interaktif Digital (PID) Kelas</span>
          <h3 style="margin:8px 0 6px;">⚡ Siapkan Battle Kuis 2 Tim atau Latihan Solo</h3>
          <p style="margin:0 0 14px;font-size:14px;color:var(--slate-700);">
            Layar PID akan terbagi dua sisi (Biru Safa vs Oranye Marwah) untuk dua regu siswa di depan kelas. Seluruh 30 Bab Kurikulum Merdeka telah memiliki bank soal HOTS siap tanding!
          </p>
          <button type="button" class="btn btn-gold" data-open-game="battle" data-open-mode="duel">🚀 Buka Arena Battle 2 Tim Sekarang →</button>
        </div>
      `;
    }

    const totalItemsBank = typeof api.getArenaGameItemsList === 'function'
      ? api.getArenaGameItemsList().length
      : ((window.BTD_SEED && Array.isArray(window.BTD_SEED.arenaGameItems)) ? window.BTD_SEED.arenaGameItems.length : 0);

    return `
      <div class="game-hub-hero">
        <div class="game-hub-hero-grid">
          <div style="max-width:650px;">
            <span class="tag tag-gold" style="margin-bottom:8px;">🌈 Pembelajaran Mendalam: Berkesadaran • Bermakna • Menggembirakan</span>
            <h2 style="margin:0 0 6px;font-size:clamp(20px,2.5vw,25px);color:#fff;">Arena Game Edukatif Warna-Warni Per Kelas &amp; Semester</h2>
            <p style="margin:0;font-size:13.8px;color:#e0f2fe;line-height:1.55;">
              Pilih Semester 1 atau Semester 2 pada panel kiri lalu ketuk Bab materi untuk langsung bermain dengan audio Qari, animasi interaktif, dan mode Battle Papan PID!
            </p>
          </div>
          <div style="display:flex;flex-direction:column;gap:10px;align-items:flex-end;">
            <div class="game-hud-pills">
              <span class="game-hud-pill is-xp">🎯 ${totalItemsBank} Tantangan Aktif</span>
              <span class="game-hud-pill">📚 30 Bab (X–XII)</span>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-gold btn-sm" data-open-game="battle" data-open-mode="duel">⚡ Battle 2 Tim PID</button>
              <a href="#materi" class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.4);">🔐 Ke CBT &amp; Tugas</a>
            </div>
          </div>
        </div>
      </div>

      <div class="game-sec-tabs no-print">
        ${sectionTabs.map((t) => `<button type="button" class="game-sec-tab ${activeSec === t.id ? 'active' : ''}" data-hub-sec="${t.id}">${escapeHtml(t.label)}</button>`).join('')}
      </div>

      ${sectionContent}
    `;
  }

  /* -------------------- GAME 1: DETEKTIF TAJWID & HARAKAT BERSUARA QARI -------------------- */
  function renderGameTajwid() {
    const deck = getTajwidDeck();
    const harakatList = getHarakatChallenges();
    const safeIdx = deck.length ? state.tjIndex % deck.length : 0;
    const item = deck[safeIdx];
    const hc = harakatList.length ? harakatList[safeIdx % harakatList.length] : null;
    const playingSnippetKey = state.tjMode === 'bedah' && item ? `tj-${item.id}` : (hc ? `hc-${hc.id}` : 'tj-none');
    const playingFullKey = `${playingSnippetKey}-full`;
    const isPlayingSnippet = state.isAudioPlaying && state.activeAudioKey === playingSnippetKey;
    const isPlayingFull = state.isAudioPlaying && state.activeAudioKey === playingFullKey;
    const isPlayingThis = isPlayingSnippet || isPlayingFull;

    const qariToolbar = `
      <div class="game-qari-bar no-print">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
          <strong style="font-size:13px;">🎙️ Qari Mu‘allim (Tajwid &amp; Makhraj Faseh):</strong>
          <select id="sel-game-qari" class="select" style="width:auto;min-height:34px;font-size:12.8px;">
            ${QARI_RECITERS.map((q) => `<option value="${q.id}" ${state.selectedQari === q.id ? 'selected' : ''}>${escapeHtml(q.label)}</option>`).join('')}
          </select>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <button type="button" class="btn btn-sm ${state.selectedRate <= 0.85 ? 'btn-primary' : 'btn-outline'}" data-qari-rate="0.85">🐢 0.85× Belajar</button>
          <button type="button" class="btn btn-sm ${state.selectedRate >= 1.0 ? 'btn-primary' : 'btn-outline'}" data-qari-rate="1">▶ 1.0× Normal</button>
        </div>
      </div>
    `;

    const subHeader = `
      <div class="game-subbar">
        <div class="tabs" style="margin:0;">
          <button type="button" class="tab-btn ${state.tjMode === 'bedah' ? 'active' : ''}" data-tj-mode="bedah">🔎 Bedah Lafal Ayat</button>
          <button type="button" class="tab-btn ${state.tjMode === 'ketuk' ? 'active' : ''}" data-tj-mode="ketuk">🥁 Ketukan Harakat</button>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
          <span class="tag tag-emerald">Skor Sesi: <strong>${state.tjScore}</strong></span>
          <span class="tag tag-gold">Soal ${safeIdx + 1} / ${Math.max(1, deck.length)}</span>
        </div>
      </div>
      ${qariToolbar}
    `;

    const subProgPct = state.tjMode === 'bedah'
      ? Math.round(((safeIdx + 1) / Math.max(1, deck.length)) * 100)
      : Math.round((((safeIdx % Math.max(1, harakatList.length)) + 1) / Math.max(1, harakatList.length)) * 100);

    if (state.tjMode === 'bedah') {
      if (!item) {
        return `${subHeader}<div class="callout callout-gold">Tidak ada kartu tajwid untuk filter aktif. Tekan "Pilih Bab / Kelas Lain" atau matikan filter Fokus Bab.</div>`;
      }
      const picked = state.tjAnswered;
      const isRight = picked && picked.toLowerCase() === String(item.hukum).toLowerCase();
      return `
        ${subHeader}
        <div class="game-progress-track" title="Progres Dek Ayat ${subProgPct}%"><div class="game-progress-fill" style="width:${subProgPct}%"></div></div>
        ${renderAnimatedPracticeScene({
        type: 'tajwid',
        label: 'Peragaan Tilawah Tartil & Makharijul Huruf',
        desc: isPlayingThis
          ? 'Memutar bacaan Qari asli lengkap dengan kaidah tajwid dan makhraj huruf yang faseh.'
          : 'Klik tombol "Dengar Bacaan Qari (Faseh)" untuk menyimak pelafalan asli dari Qari Syaikh Al-Husary / Alafasy.',
        isPlaying: isPlayingThis
      })}
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <span class="tag tag-sky">Kelas ${escapeHtml(item.jenjang)} • ${escapeHtml(item.sumber)}</span>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <button type="button" class="btn ${isPlayingSnippet ? 'btn-danger' : 'btn-gold'} btn-sm" id="btn-tj-speak">
                ${isPlayingSnippet ? '⏹ Hentikan Audio' : '🔊 Dengar Potongan Ayat (Qari)'}
              </button>
              ${item.surah && item.ayah
          ? `<button type="button" class="btn ${isPlayingFull ? 'btn-danger' : 'btn-outline'} btn-sm" id="btn-tj-speak-full" title="Putar 1 ayat penuh (konteks lengkap)">
                     ${isPlayingFull ? '⏹ Stop Ayat Penuh' : '📜 1 Ayat Penuh'}
                   </button>`
          : ''
        }
            </div>
          </div>
          <div class="game-mushaf-frame">
            <div class="arabic-text game-arab-hero" dir="rtl">${escapeHtml(item.lafalArab)}</div>
            ${item.transliterasi ? `<div style="margin-top:6px;font-size:14.5px;color:var(--emerald-900);font-weight:600;"><em>${escapeHtml(item.transliterasi)}</em></div>` : ''}
            <div class="game-focus-chip">
              🎯 Fokus Bedah: <span class="arabic-text" style="font-size:21px;">${escapeHtml(item.fokusKata)}</span>
            </div>
          </div>

          <p style="font-weight:700;margin:14px 0 10px;">Hukum bacaan tajwid apakah yang terdapat pada lafal fokus di atas?</p>
          <div class="grid grid-2">
            ${item.opsi.map((opt) => {
          let cls = 'quiz-option';
          if (picked) {
            if (opt.toLowerCase() === String(item.hukum).toLowerCase()) cls += ' game-opt-correct';
            else if (opt === picked) cls += ' game-opt-wrong';
          }
          return `<button type="button" class="${cls}" data-tj-pick="${escapeHtml(opt)}" ${picked ? 'disabled' : ''}>
                <span class="quiz-option-letter">🔎</span>
                <span>${escapeHtml(opt)}</span>
              </button>`;
        }).join('')}
          </div>

          ${picked
          ? `<div class="callout ${isRight ? 'callout-emerald' : ''}" style="margin-top:16px;${isRight ? '' : 'background:var(--rose-50);border-color:#fecdd3;'}">
                <strong>${isRight ? '✅ Tepat Sekali! (+20 Poin)' : `✕ Kurang Tepat — Jawaban benar: ${escapeHtml(item.hukum)}`}</strong>
                <div style="margin-top:6px;font-size:13.8px;"><strong>Alasan Kaidah:</strong> ${escapeHtml(item.alasan)}</div>
                <div style="margin-top:4px;font-size:13.8px;"><strong>Cara Membaca:</strong> ${escapeHtml(item.caraBaca)}</div>
                <div style="margin-top:6px;font-size:12.8px;color:var(--emerald-900);">💡 <strong>Makna Tartil:</strong> Membaca Al-Qur’an sesuai kaidah tajwid melahirkan ketenangan hati dan kecintaan mendalam pada Kalamullah.</div>
                <div style="margin-top:12px;display:flex;justify-content:flex-end;">
                  <button type="button" class="btn btn-primary btn-sm" id="btn-tj-next">Lanjut Lafal Berikutnya →</button>
                </div>
              </div>`
          : ''
        }
        </div>
      `;
    }

    // Sub-mode: Ketukan Panjang Harakat
    if (!hc) {
      return `${subHeader}<div class="callout callout-gold">Belum ada tantangan Ketukan Harakat pada jenis Arena Game ini. Tambahkan lewat Panel Admin → Arena Games.</div>`;
    }
    const beatsDots = [];
    for (let i = 0; i < 6; i++) {
      const lit = i < state.tjBeats || i === state.tjBeatAnimIdx;
      beatsDots.push(`<span class="game-beat-dot ${lit ? 'is-lit' : ''}">${i + 1}</span>`);
    }
    const checked = state.tjBeatChecked;
    return `
      ${subHeader}
      <div class="game-progress-track"><div class="game-progress-fill" style="width:${subProgPct}%"></div></div>
      ${renderAnimatedPracticeScene({
      type: 'tajwid',
      label: 'Latihan Ketukan Harakat & Panjang Mad',
      desc: 'Putar suara Qari atau demo ketukan untuk merasakan ketukan panjang bacaan secara tepat.',
      isPlaying: isPlayingThis
    })}
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <span class="tag tag-gold">Tantangan Ketukan Harakat (${escapeHtml(hc.hukum)})</span>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
            <button type="button" class="btn ${isPlayingSnippet ? 'btn-danger' : 'btn-gold'} btn-sm" id="btn-tj-speak-beat">
              ${isPlayingSnippet ? '⏹ Hentikan Audio' : '🔊 Dengar Potongan Lafal (Qari)'}
            </button>
            ${hc.surah && hc.ayah
        ? `<button type="button" class="btn ${isPlayingFull ? 'btn-danger' : 'btn-outline'} btn-sm" id="btn-tj-speak-beat-full">
                   ${isPlayingFull ? '⏹ Stop Ayat Penuh' : '📜 1 Ayat Penuh'}
                 </button>`
        : ''
      }
          </div>
        </div>
        <div class="game-mushaf-frame" style="margin-top:8px;">
          <div class="arabic-text game-arab-hero" dir="rtl">${escapeHtml(hc.lafal)}</div>
          <div style="margin-top:6px;font-weight:700;color:var(--emerald-900);">Kaidah: ${escapeHtml(hc.hukum)} (${escapeHtml(hc.sumber)})</div>
        </div>
        <p style="font-weight:700;margin:14px 0 8px;text-align:center;">Ketuk tombol emas di bawah sesuai jumlah ketukan (harakat) panjang bacaan kaidah di atas:</p>
        <div class="game-beat-stage">
          ${beatsDots.join('')}
        </div>
        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
          <button type="button" class="btn btn-outline btn-sm" id="btn-tj-demo-beat">🎵 Demo Ketukan</button>
          <button type="button" class="btn btn-gold" id="btn-tj-tap-beat" ${checked ? 'disabled' : ''}>🥁 Ketuk 1 Harakat (Sekarang: ${state.tjBeats}x)</button>
          <button type="button" class="btn btn-outline btn-sm" id="btn-tj-reset-beat">↺ Ulangi Ketuk</button>
          <button type="button" class="btn btn-primary" id="btn-tj-check-beat" ${state.tjBeats === 0 || checked ? 'disabled' : ''}>✅ Cek Ketukan</button>
        </div>
        ${checked
        ? `<div class="callout ${checked.ok ? 'callout-emerald' : ''}" style="${checked.ok ? '' : 'background:var(--rose-50);border-color:#fecdd3;'}">
              <strong>${checked.ok ? `✅ Mantap! ${state.tjBeats} harakat sudah sesuai kaidah (+25 Poin)` : `✕ Belum tepat (${state.tjBeats} ketuk). Kaidah ini dibaca ${hc.targetBeats} ketuk (${hc.minOk === hc.maxOk ? hc.minOk : `${hc.minOk}–${hc.maxOk}`} harakat).`}</strong>
              <p style="margin:6px 0 10px;font-size:13.8px;">${escapeHtml(hc.petunjuk)}</p>
              <button type="button" class="btn btn-primary btn-sm" id="btn-tj-next-beat">Soal Harakat Berikutnya →</button>
            </div>`
        : ''
      }
      </div>
    `;
  }

  /* -------------------- GAME 2: SIMULASI DILEMA AKHLAK & ADAB KBC -------------------- */
  function renderGameAkhlak() {
    const scenarios = getAkhlakScenarios();
    if (!scenarios.length) {
      return `<div class="callout callout-gold">Belum ada skenario Dilema Akhlak pada jenis Arena Game ini. Guru dapat menambahkannya lewat Panel Admin → Arena Games.</div>`;
    }
    const scen = scenarios.find((s) => s.id === state.akScenarioId) || scenarios[0];
    const m = state.akMetrics;
    const meterBar = (label, val, color) => {
      const clamped = Math.max(0, Math.min(100, val));
      return `
        <div>
          <div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;margin-bottom:4px;">
            <span>${label}</span>
            <span>${clamped}%</span>
          </div>
          <div class="prak-sim-progress" style="height:10px;">
            <div style="height:100%;width:${clamped}%;background:${color};border-radius:999px;transition:width .25s ease;"></div>
          </div>
        </div>
      `;
    };

    const selectorHtml = `
      <div class="tabs" style="margin-bottom:14px;">
        ${scenarios.map((s) => `<button type="button" class="tab-btn ${s.id === scen.id ? 'active' : ''}" data-ak-scen="${s.id}">🎭 Kelas ${escapeHtml(s.jenjang)}: ${escapeHtml(String(s.title || '').split(':')[0])}</button>`).join('')}
      </div>
    `;

    const gaugeHtml = `
      <div class="card" style="margin-bottom:16px;background:var(--slate-50);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
          <div>
            <span class="tag tag-rose">${escapeHtml(scen.babLabel)}</span>
            <h3 style="margin:6px 0 2px;">${escapeHtml(scen.title)}</h3>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="btn-ak-restart">🔄 Ulangi Skenario Ini</button>
        </div>
        <div class="grid grid-3">
          ${meterBar('🔍 Tabayyun & Kejujuran', m.tabayyun, '#0d9488')}
          ${meterBar('❤️ Mahabbah & Empati KBC', m.mahabbah, '#e11d48')}
          ${meterBar('🛡️ Ketegasan Prinsip', m.prinsip, '#d97706')}
        </div>
      </div>
    `;

    const totalAkSteps = Math.max(1, Array.isArray(scen.steps) ? scen.steps.length : 3);
    const akProgPct = Math.round(((state.akFinished ? totalAkSteps : state.akStepIdx) / totalAkSteps) * 100);
    const akProgressHtml = `
      <div class="game-progress-track" title="Progres Alur Cerita ${akProgPct}%"><div class="game-progress-fill" style="width:${akProgPct}%"></div></div>
    `;

    if (state.akFinished) {
      const avg = Math.round((m.tabayyun + m.mahabbah + m.prinsip) / 3);
      saveBestScore('akhlak', avg);
      const predikat = avg >= 85 ? '🌟 Teladan Akhlak & KBC' : avg >= 65 ? '👍 Pejuang Adab Baik' : '💡 Perlu Refleksi Sikap';
      return `
        ${selectorHtml}
        ${akProgressHtml}
        ${renderAnimatedPracticeScene({
        type: 'akhlak',
        label: `${predikat} (${avg}%)`,
        desc: 'Keputusan yang diambil di dunia digital maupun pergaulan nyata membentuk karakter amanah dan kasih sayang.'
      })}
        ${gaugeHtml}
        <div class="card game-story-card">
          <span class="tag tag-emerald">Rapor Karakter &amp; Adab (Pembelajaran Mendalam)</span>
          <h2 style="margin:8px 0 4px;">${predikat} (Rata-Rata Karakter: ${avg}%)</h2>
          ${state.akLastChoice ? `<div class="callout callout-emerald" style="margin:10px 0;"><strong>Dampak Keputusan Terakhir:</strong> ${escapeHtml(state.akLastChoice.feedback)}</div>` : ''}
          <div class="callout callout-gold" style="margin:12px 0;">
            <strong>📖 Refleksi Dalil &amp; Hikmah KBC:</strong><br/>
            <span>${escapeHtml(scen.dalil)}</span>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
            <button type="button" class="btn btn-primary" id="btn-ak-replay">🔄 Coba Jalur Pilihan Lain</button>
            <button type="button" class="btn btn-gold" id="btn-ak-next-scen">Lanjut Skenario Berikutnya →</button>
          </div>
        </div>
      `;
    }

    const curStep = scen.steps[Math.min(state.akStepIdx, scen.steps.length - 1)];
    return `
      ${selectorHtml}
      ${akProgressHtml}
      ${renderAnimatedPracticeScene({
      type: 'akhlak',
      label: curStep.scene,
      desc: 'Cermati situasi kasus dan tentukan keputusan yang selaras dengan adab serta nilai Kurikulum Berbasis Cinta.'
    })}
      ${gaugeHtml}
      <div class="card game-story-card">
        ${state.akStepIdx === 0 ? `<div class="callout" style="margin-bottom:14px;"><strong>Konteks Awal:</strong> ${escapeHtml(scen.intro)}</div>` : ''}
        ${state.akLastChoice ? `<div class="callout callout-gold" style="margin-bottom:14px;"><strong>💬 Akibat Pilihan Sebelumnya:</strong> ${escapeHtml(state.akLastChoice.feedback)}</div>` : ''}
        <span class="tag tag-sky">${escapeHtml(curStep.scene)}</span>
        <h3 style="margin:10px 0 12px;line-height:1.5;">${escapeHtml(curStep.narasi)}</h3>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${curStep.choices.map((ch, idx) => `
            <button type="button" class="quiz-option" data-ak-choice="${idx}">
              <span class="quiz-option-letter">${['A', 'B', 'C'][idx] || idx + 1}</span>
              <span style="text-align:left;">${escapeHtml(ch.label)}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  /* -------------------- GAME 3: SUSUN TERTIB + ANIMASI ORANG & VONIS FIKIH -------------------- */
  function renderGameFikih() {
    const orderPuzzles = getOrderPuzzles();
    const vonisCases = getVonisFikihCases();
    const puzzle = orderPuzzles.find((p) => p.id === state.fkOrderId) || orderPuzzles[0] || null;
    if (puzzle && !state.fkPool.length && !state.fkSlots.length) {
      initOrderPuzzle(puzzle.id);
    }

    const headerBar = `
      <div class="game-subbar">
        <div class="tabs" style="margin:0;">
          <button type="button" class="tab-btn ${state.fkMode === 'susun' ? 'active' : ''}" data-fk-mode="susun">🧩 Susun Tertib Ibadah</button>
          <button type="button" class="tab-btn ${state.fkMode === 'vonis' ? 'active' : ''}" data-fk-mode="vonis">⚖️ Vonis Fikih (Sah / Batal)</button>
        </div>
        <span class="tag tag-sky">${state.fkMode === 'susun' ? `${puzzle && puzzle.steps ? puzzle.steps.length : 0} Langkah Wajib` : `Skor Vonis: ${state.fkVonisScore}`}</span>
      </div>
    `;

    if (state.fkMode === 'susun') {
      if (!puzzle || !Array.isArray(puzzle.steps) || !puzzle.steps.length) {
        return `${headerBar}<div class="callout callout-gold">Belum ada tantangan Susun Tertib pada jenis Arena Game ini. Guru dapat menambahkannya lewat Panel Admin → Arena Games.</div>`;
      }
      const checked = state.fkOrderResult;
      const allReady = state.fkSlots.length === puzzle.steps.length;
      const simStep = Math.min(puzzle.steps.length - 1, Math.max(0, Number(state.fkSimStepIdx || 0)));
      const animAudioKey = `fk-${puzzle.id}`;
      const isPlayingLocal = state.isAudioPlaying && state.activeAudioKey === animAudioKey;

      const animControlsHtml = `
        <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:10px;">
          <strong style="font-size:12.8px;">🎬 Pratinjau Gerakan Orang:</strong>
          ${puzzle.steps.map((stTxt, idx) => `<button type="button" class="manasik-step-pill ${simStep === idx ? 'active' : ''}" data-fk-sim-step="${idx}">${idx + 1}. ${escapeHtml(stTxt.split(' ').slice(0, 2).join(' '))}</button>`).join('')}
          ${puzzle.animType === 'jenazah'
          ? `<button type="button" class="btn btn-outline btn-sm" id="btn-fk-jnz-toggle" style="margin-left:auto;">${state.fkJenazahGender === 'P' ? '👩 Posisi Imam Jenazah Perempuan' : '👨 Posisi Imam Jenazah Laki-laki'}</button>`
          : ''
        }
        </div>
      `;

      return `
        ${headerBar}
        <div class="tabs" style="margin-bottom:14px;">
          ${orderPuzzles.map((p) => `<button type="button" class="tab-btn ${p.id === puzzle.id ? 'active' : ''}" data-fk-puzzle="${p.id}">${escapeHtml(String(p.title || '').split(' ').slice(0, 3).join(' '))}</button>`).join('')}
        </div>

        ${animControlsHtml}
        ${renderAnimatedPracticeScene({
        type: puzzle.animType,
        stepIdx: simStep,
        label: `Langkah ${simStep + 1}: ${puzzle.steps[simStep]}`,
        desc: 'Klik nomor langkah di atas untuk melihat animasi peragaan figur orang melakukan praktiknya, lalu susun urutannya di bawah.',
        audioUrl: puzzle.audioUrl,
        audioLabel: puzzle.audioLabel,
        isPlaying: isPlayingLocal,
        jenazahGender: state.fkJenazahGender
      })}

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <div>
              <span class="tag tag-emerald">${escapeHtml(puzzle.jenjang)}</span>
              <h3 style="margin:6px 0 2px;">${escapeHtml(puzzle.title)}</h3>
              <p style="margin:0;font-size:13.5px;color:var(--slate-600);">${escapeHtml(puzzle.info)}</p>
            </div>
            <button type="button" class="btn btn-outline btn-sm" id="btn-fk-reset-order">🔄 Acak Ulang</button>
          </div>

          <div class="grid grid-2" style="margin-top:14px;">
            <div style="background:var(--slate-50);padding:14px;border-radius:14px;border:1px solid var(--slate-200);">
              <strong style="display:block;margin-bottom:8px;">1️⃣ Susunan Jawaban Anda (Ketuk untuk membatalkan)</strong>
              <div style="display:flex;flex-direction:column;gap:8px;min-height:180px;">
                ${state.fkSlots.length === 0
          ? '<div class="callout" style="margin:0;">Belum ada langkah dipilih. Ketuk kartu di sebelah kanan sesuai urutan dari nomor 1.</div>'
          : state.fkSlots.map((item, pos) => {
            const isPosCorrect = checked ? item.idx === pos : null;
            const styleExtra = isPosCorrect === true
              ? 'border-color:#10b981;background:#ecfdf5;'
              : isPosCorrect === false
                ? 'border-color:#e11d48;background:#fff1f2;'
                : '';
            return `<button type="button" class="quiz-option" style="${styleExtra}" data-fk-unpick="${pos}">
                        <span class="quiz-option-letter">${pos + 1}</span>
                        <span style="text-align:left;">${escapeHtml(item.txt)} ${isPosCorrect === false ? `<br/><small style="color:#be123c;font-weight:700;">Seharusnya urutan ke-${item.idx + 1}</small>` : ''}</span>
                      </button>`;
          }).join('')
        }
              </div>
            </div>

            <div style="background:#fff;padding:14px;border-radius:14px;border:1px solid var(--slate-200);">
              <strong style="display:block;margin-bottom:8px;">2️⃣ Pilihan Langkah Acak (Ketuk untuk memasukkan)</strong>
              <div style="display:flex;flex-direction:column;gap:8px;">
                ${state.fkPool.length === 0
          ? '<div class="callout callout-emerald" style="margin:0;">Semua langkah telah disusun. Klik <strong>Periksa Susunan Urutan</strong> di bawah.</div>'
          : state.fkPool.map((item, pos) => `
                    <button type="button" class="quiz-option" data-fk-pick="${pos}">
                      <span class="quiz-option-letter">➕</span>
                      <span style="text-align:left;">${escapeHtml(item.txt)}</span>
                    </button>
                  `).join('')
        }
              </div>
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:16px;">
            <button type="button" class="btn btn-outline btn-sm" id="btn-fk-hint" ${state.fkPool.length === 0 ? 'disabled' : ''}>💡 Bantu Letakkan 1 Langkah</button>
            <button type="button" class="btn btn-primary" id="btn-fk-verify" ${allReady ? '' : 'disabled'}>✅ Periksa Susunan Urutan</button>
          </div>

          ${checked
          ? `<div class="callout ${checked.allOk ? 'callout-emerald' : 'callout-gold'}" style="margin-top:14px;">
                <strong>${checked.allOk ? '🎉 Sempurna! Seluruh langkah sudah tersusun tertib dan sah!' : `📌 Benar ${checked.rightCount} dari ${puzzle.steps.length} posisi. Langkah berwarna merah menunjukkan posisi belum tepat.`}</strong>
              </div>`
          : ''
        }
        </div>
      `;
    }

    // Mode: Vonis Fikih
    if (!vonisCases.length) {
      return `${headerBar}<div class="callout callout-gold">Belum ada kasus Vonis Fikih pada jenis Arena Game ini. Guru dapat menambahkannya lewat Panel Admin → Arena Games.</div>`;
    }
    const vf = vonisCases[state.fkVonisIdx % vonisCases.length];
    const vPicked = state.fkVonisPicked;
    const vRight = vPicked !== null && vPicked === vf.correctIdx;
    return `
      ${headerBar}
      ${renderAnimatedPracticeScene({
      type: vf.animType || 'shalat',
      stepIdx: vf.animType === 'shalat' ? 3 : 1,
      label: `Ilustrasi Kasus Fikih (${vf.jenjang})`,
      desc: 'Tentukan status hukum fikih yang paling tepat berdasarkan kaidah syariat dan standar Kemenag RI.'
    })}
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
          <span class="tag tag-gold">⚖️ Kasus Fikih #${(state.fkVonisIdx % vonisCases.length) + 1} dari ${vonisCases.length} • ${escapeHtml(vf.jenjang)}</span>
          <span class="badge-pill" style="background:rgba(15,118,110,0.12);color:#0f766e;">Skor: ${state.fkVonisScore}</span>
        </div>
        <div class="game-progress-track"><div class="game-progress-fill" style="width:${Math.round((((state.fkVonisIdx % vonisCases.length) + 1) / vonisCases.length) * 100)}%;"></div></div>
        <h3 style="margin:10px 0 14px;line-height:1.55;">${escapeHtml(vf.kasus)}</h3>
        <div class="grid grid-2">
          ${vf.opsi.map((opt, idx) => {
      let cls = 'quiz-option';
      if (vPicked !== null) {
        if (idx === vf.correctIdx) cls += ' game-opt-correct';
        else if (idx === vPicked) cls += ' game-opt-wrong';
      }
      return `<button type="button" class="${cls}" data-vf-pick="${idx}" ${vPicked !== null ? 'disabled' : ''}>
              <span class="quiz-option-letter">${['A', 'B', 'C', 'D'][idx]}</span>
              <span style="text-align:left;">${escapeHtml(opt)}</span>
            </button>`;
    }).join('')}
        </div>
        ${vPicked !== null
        ? `<div class="callout ${vRight ? 'callout-emerald' : ''}" style="margin-top:16px;${vRight ? '' : 'background:var(--rose-50);border-color:#fecdd3;'}">
              <strong>${vRight ? '✅ Vonis Tepat! (+20 Poin)' : `✕ Kurang Tepat — Vonis yang sesuai: ${escapeHtml(vf.opsi[vf.correctIdx])}`}</strong>
              <p style="margin:6px 0 12px;font-size:13.8px;">${escapeHtml(vf.alasan)}</p>
              <button type="button" class="btn btn-primary btn-sm" id="btn-vf-next">Kasus Fikih Berikutnya →</button>
            </div>`
        : ''
      }
      </div>
    `;
  }

  /* -------------------- GAME 4: LAB FARAID (WARIS) & AKAD SYARIAH -------------------- */
  function computeFaraidPayout(c, totalHartaInput) {
    const bruto = Math.max(0, Number(totalHartaInput !== undefined ? totalHartaInput : c.totalHarta) || 0);
    const tirkah = Math.max(0, bruto - Number(c.biayaTajhiz || 0) - Number(c.hutang || 0) - Number(c.wasiat || 0));
    let usedFurudh = 0;
    const allocations = [];
    const ashabahHeirs = [];

    c.heirs.forEach((h) => {
      if (h.role === 'furudh') {
        const amt = Math.round(tirkah * h.numFraction);
        usedFurudh += amt;
        allocations.push({ id: h.id, label: h.label, share: h.correctShare, amount: amt, pct: tirkah ? Math.round((amt / tirkah) * 1000) / 10 : 0, explain: h.explain, role: h.role });
      } else if (h.role === 'mahjub') {
        allocations.push({ id: h.id, label: h.label, share: h.correctShare, amount: 0, pct: 0, explain: h.explain, role: h.role });
      } else {
        ashabahHeirs.push(h);
      }
    });

    const sisa = Math.max(0, tirkah - usedFurudh);
    const totalWeight = ashabahHeirs.reduce((acc, h) => acc + Number(h.weight || 1), 0);
    ashabahHeirs.forEach((h) => {
      const amt = totalWeight ? Math.round((sisa * Number(h.weight || 1)) / totalWeight) : 0;
      allocations.push({ id: h.id, label: h.label, share: h.correctShare, amount: amt, pct: tirkah ? Math.round((amt / tirkah) * 1000) / 10 : 0, explain: h.explain, role: h.role });
    });

    const sisaTakTerbagi = Math.max(0, tirkah - allocations.reduce((a, b) => a + b.amount, 0));
    return { bruto, tirkah, allocations, sisaTakTerbagi };
  }

  function renderGameFaraid() {
    const headerBar = `
      <div class="game-subbar">
        <div class="tabs" style="margin:0;">
          <button type="button" class="tab-btn ${state.frMode === 'waris' ? 'active' : ''}" data-fr-mode="waris">🧮 Lab Puzzle Waris (Faraid)</button>
          <button type="button" class="tab-btn ${state.frMode === 'akad' ? 'active' : ''}" data-fr-mode="akad">💳 Pilah Akad Ekonomi Syariah</button>
        </div>
        <span class="tag tag-gold">${state.frMode === 'waris' ? 'Fikih Kelas XII Bab 4' : `Fikih Kelas X Bab 4 • Skor: ${state.akdScore}`}</span>
      </div>
    `;

    const faraidCases = getFaraidCases();
    const akadCards = getAkadCards();
    if (state.frMode === 'waris') {
      if (!faraidCases.length) {
        return `${headerBar}<div class="callout callout-gold">Belum ada kasus Faraid pada jenis Arena Game ini. Guru dapat menambahkannya lewat Panel Admin → Arena Games.</div>`;
      }
      const c = faraidCases[state.frCaseIdx % faraidCases.length] || faraidCases[0];
      const calcPreview = computeFaraidPayout(c, state.frCustomTotal);
      const colors = ['#0d9488', '#d97706', '#0369a1', '#7c3aed', '#e11d48'];
      const ver = state.frVerified;

      return `
        ${headerBar}
        <div class="tabs" style="margin-bottom:14px;">
          ${faraidCases.map((fc, idx) => `<button type="button" class="tab-btn ${idx === (state.frCaseIdx % faraidCases.length) ? 'active' : ''}" data-fr-case="${idx}">Kasus ${idx + 1}</button>`).join('')}
        </div>
        ${renderAnimatedPracticeScene({
        type: 'faraid',
        label: 'Neraca Keadilan Pembagian Harta Waris (Mizan al-Faraid)',
        desc: 'Pasangkan hak ahli waris secara cermat lalu ubah total harta untuk melihat simulasi pembagian secara langsung di papan PID.'
      })}
        <div class="card">
          <span class="tag tag-emerald">Kelas ${escapeHtml(c.jenjang)} • Bab ${escapeHtml(String(c.bab))}</span>
          <h3 style="margin:8px 0 6px;">${escapeHtml(c.title)}</h3>
          <p style="margin:0 0 12px;font-size:14px;color:var(--slate-700);">${escapeHtml(c.cerita)}</p>

          <div class="grid grid-4" style="margin-bottom:14px;">
            <div class="callout" style="padding:10px 12px;">
              <label for="inp-faraid-total" style="font-size:12px;font-weight:700;display:block;margin-bottom:4px;">Total Harta (Ubah untuk Simulasi PID)</label>
              <input id="inp-faraid-total" type="number" min="0" step="1000000" class="input" value="${escapeHtml(String(state.frCustomTotal))}" />
            </div>
            <div class="callout" style="padding:10px 12px;"><small>Biaya Tajhiz &amp; Utang</small><div style="font-weight:800;margin-top:4px;">${formatRp(c.biayaTajhiz + c.hutang + c.wasiat)}</div></div>
            <div class="callout callout-emerald" style="padding:10px 12px;"><small>Harta Bersih (Siap Bagi)</small><div style="font-weight:800;margin-top:4px;font-size:17px;">${formatRp(calcPreview.tirkah)}</div></div>
            <div class="callout callout-gold" style="padding:10px 12px;"><small>Jumlah Ahli Waris</small><div style="font-weight:800;margin-top:4px;font-size:17px;">${c.heirs.length} Pihak</div></div>
          </div>

          <h4 style="margin:0 0 10px;">Pasangkan Bagian Hak Waris untuk Setiap Pihak:</h4>
          <div style="display:flex;flex-direction:column;gap:10px;">
            ${c.heirs.map((h) => {
        const sel = state.frSelections[h.id] || '';
        return `<div class="callout" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;background:#fff;">
                <div>
                  <strong style="font-size:15px;">${escapeHtml(h.label)}</strong>
                  ${ver ? `<div style="font-size:12.5px;margin-top:2px;color:${sel === h.correctShare ? '#047857' : '#be123c'};font-weight:700;">${sel === h.correctShare ? '✓ Tepat' : `✕ Kunci: ${h.correctShare}`} — ${escapeHtml(h.explain)}</div>` : ''}
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  ${FARAID_SHARE_CHOICES.map((sh) => `<button type="button" class="manasik-step-pill ${sel === sh ? 'active' : ''}" data-fr-heir="${h.id}" data-fr-share="${escapeHtml(sh)}">${escapeHtml(sh)}</button>`).join('')}
                </div>
              </div>`;
      }).join('')}
          </div>

          <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:14px;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" id="btn-fr-reset">🔄 Reset Pilihan</button>
            <button type="button" class="btn btn-primary" id="btn-fr-check">🧮 Hitung &amp; Cek Pembagian Faraid</button>
          </div>

          ${ver
          ? `<div style="margin-top:16px;padding:16px;border-radius:14px;background:var(--emerald-50);border:1px solid #a7f3d0;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                  <strong>${ver.allCorrect ? '🎉 MasyaAllah! Analisis Pembagian Waris 100% Tepat!' : `📌 Ketepatan Pilihan Porsi: ${ver.rightCount} / ${c.heirs.length} Pihak`}</strong>
                  <span class="tag tag-emerald">Simulasi Tirkah ${formatRp(calcPreview.tirkah)}</span>
                </div>
                <div class="game-faraid-bar">
                  ${calcPreview.allocations.filter((a) => a.pct > 0).map((a, idx) => `<div style="width:${a.pct}%;background:${colors[idx % colors.length]};" title="${escapeHtml(a.label)}: ${a.pct}%">${a.pct >= 10 ? `${a.pct}%` : ''}</div>`).join('')}
                </div>
                <div class="table-wrap" style="margin-top:10px;background:#fff;">
                  <table>
                    <thead><tr><th>Ahli Waris</th><th>Bagian</th><th>Persentase</th><th>Nominal Diterima</th></tr></thead>
                    <tbody>
                      ${calcPreview.allocations.map((a, idx) => `<tr>
                        <td><span style="display:inline-block;width:10px;height:10px;border-radius:3px;background:${a.pct > 0 ? colors[idx % colors.length] : '#94a3b8'};margin-right:6px;"></span><strong>${escapeHtml(a.label)}</strong></td>
                        <td><span class="tag ${a.pct > 0 ? 'tag-emerald' : 'tag-slate'}">${escapeHtml(a.share)}</span></td>
                        <td>${a.pct}%</td>
                        <td><strong>${formatRp(a.amount)}</strong></td>
                      </tr>`).join('')}
                    </tbody>
                  </table>
                </div>
                <p style="margin:10px 0 0;font-size:13.2px;color:var(--emerald-900);"><strong>📖 Dasar Hukum:</strong> ${escapeHtml(c.dalil)}${calcPreview.sisaTakTerbagi > 0 ? ` (Sisa ${formatRp(calcPreview.sisaTakTerbagi)} kembali secara Radd/Baitul Mal sesuai ketentuan faraid).` : ''}</p>
              </div>`
          : ''
        }
        </div>
      `;
    }

    // Sub-mode: Pilah Akad Syariah
    if (!akadCards.length) {
      return `${headerBar}<div class="callout callout-gold">Belum ada kartu Pilah Akad Syariah pada jenis Arena Game ini. Guru dapat menambahkannya lewat Panel Admin → Arena Games.</div>`;
    }
    const card = akadCards[state.akdIdx % akadCards.length];
    const picked = state.akdPicked;
    const isRight = picked && picked === card.correct;
    return `
      ${headerBar}
      ${renderAnimatedPracticeScene({
      type: 'faraid',
      label: 'Klasifikasi Akad Ekonomi & Perbankan Syariah',
      desc: 'Analisis prinsip transaksi keuangan syariah yang bebas riba, gharar, serta berlandaskan keadilan bersama.'
    })}
      <div class="card">
        <span class="tag tag-emerald">Studi Kasus Transaksi #${(state.akdIdx % akadCards.length) + 1} • Fikih Muamalah</span>
        <div class="game-akad-hero">
          “${escapeHtml(card.transaksi)}”
        </div>
        <p style="font-weight:700;margin:0 0 10px;">Masuk ke kategori akad/hukum apakah transaksi di atas?</p>
        <div class="grid grid-3">
          ${AKAD_CATEGORIES.map((cat) => {
      let cls = 'quiz-option';
      if (picked) {
        if (cat === card.correct) cls += ' game-opt-correct';
        else if (cat === picked) cls += ' game-opt-wrong';
      }
      return `<button type="button" class="${cls}" data-akd-pick="${escapeHtml(cat)}" ${picked ? 'disabled' : ''}>
              <span class="quiz-option-letter">💳</span>
              <span>${escapeHtml(cat)}</span>
            </button>`;
    }).join('')}
        </div>
        ${picked
        ? `<div class="callout ${isRight ? 'callout-emerald' : ''}" style="margin-top:16px;${isRight ? '' : 'background:var(--rose-50);border-color:#fecdd3;'}">
              <strong>${isRight ? '✅ Tepat! (+20 Poin)' : `✕ Kurang Tepat — Termasuk: ${escapeHtml(card.correct)}`}</strong>
              <p style="margin:6px 0 12px;font-size:13.8px;">${escapeHtml(card.explain)}</p>
              <button type="button" class="btn btn-primary btn-sm" id="btn-akd-next">Kasus Transaksi Berikutnya →</button>
            </div>`
        : ''
      }
      </div>
    `;
  }

  /* -------------------- GAME 5: EKSPEDISI ULAMA (SPI) & ARENA BATTLE 2 TIM PID -------------------- */
  function renderGameBattle() {
    const headerBar = `
      <div class="game-subbar">
        <div class="tabs" style="margin:0;">
          <button type="button" class="tab-btn ${state.btMode === 'duel' ? 'active' : ''}" data-bt-mode="duel">⚡ Arena Kuis Battle / Solo</button>
          <button type="button" class="tab-btn ${state.btMode === 'spi' ? 'active' : ''}" data-bt-mode="spi">🗺️ Ekspedisi Ulama Nusantara (SPI)</button>
        </div>
        <span class="tag tag-violet">${state.btMode === 'duel' ? 'Mode Papan PID & Latihan Bebas' : 'Sejarah Peradaban Islam (X–XII)'}</span>
      </div>
    `;

    if (state.btMode === 'spi') {
      const ulamaNodes = getUlamaNodes();
      if (!ulamaNodes.length) {
        return `${headerBar}<div class="callout callout-gold">Belum ada kartu Tokoh Ulama pada jenis Arena Game ini. Guru dapat menambahkannya lewat Panel Admin → Arena Games.</div>`;
      }
      const activeNode = ulamaNodes.find((u) => u.id === state.spiSelectedRegion) || ulamaNodes[0];
      const matchedCount = Object.keys(state.spiMatchedIds).filter((id) => ulamaNodes.some((u) => u.id === id)).length;
      const spiProgPct = Math.round((matchedCount / Math.max(1, ulamaNodes.length)) * 100);
      const spiScopeKey = `${state.activeGame}|${ulamaNodes.map((u) => u.id).join(',')}`;
      if (!state.spiShuffledWorks || state.spiShuffledWorksGameId !== spiScopeKey) {
        state.spiShuffledWorks = shuffleCopy(ulamaNodes);
        state.spiShuffledWorksGameId = spiScopeKey;
      }
      const shuffledWorks = state.spiShuffledWorks;

      return `
        ${headerBar}
        <div class="game-progress-track" title="Misi Terpecahkan ${spiProgPct}%"><div class="game-progress-fill" style="width:${spiProgPct}%"></div></div>
        ${renderAnimatedPracticeScene({
        type: 'ulama',
        label: `Jejak Dakwah Santun: ${activeNode.tokoh}`,
        desc: `${activeNode.wilayah} (${activeNode.era}) — ${activeNode.strategi}`
      })}
        <div class="card" style="margin-bottom:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <div>
              <h3 style="margin:0 0 4px;">🗺️ Peta &amp; Misi Jejak Ulama Nusantara–Haramain</h3>
              <p style="margin:0;font-size:13.5px;color:var(--slate-600);">Pelajari wilayah dakwah tokoh ulama lalu uji ingatan lewat misi pasangkan tokoh dan karya monumental.</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-sm ${!state.spiMatchMode ? 'btn-primary' : 'btn-outline'}" data-spi-sub="explore">📖 Jelajah Wilayah</button>
              <button type="button" class="btn btn-sm ${state.spiMatchMode ? 'btn-gold' : 'btn-outline'}" data-spi-sub="match">🧩 Misi Pasangkan (${matchedCount}/${ulamaNodes.length})</button>
            </div>
          </div>
        </div>

        ${!state.spiMatchMode
          ? `<div class="grid grid-2">
              <div class="card">
                <strong style="display:block;margin-bottom:10px;">Pilih Titik Wilayah Sejarah:</strong>
                <div style="display:flex;flex-direction:column;gap:8px;">
                  ${ulamaNodes.map((u) => `
                    <button type="button" class="quiz-option ${u.id === activeNode.id ? 'selected' : ''}" data-spi-node="${u.id}">
                      <span class="quiz-option-letter">📍</span>
                      <span style="text-align:left;"><strong>${escapeHtml(u.wilayah)}</strong><br/><small>${escapeHtml(u.tokoh)}</small></span>
                    </button>
                  `).join('')}
                </div>
              </div>
              <div class="card tone-emerald">
                <span class="tag tag-gold">${escapeHtml(activeNode.era)}</span>
                <h2 style="margin:10px 0 4px;">${escapeHtml(activeNode.tokoh)}</h2>
                <div style="font-weight:700;color:var(--emerald-900);margin-bottom:12px;">📍 ${escapeHtml(activeNode.wilayah)}</div>
                <div class="callout" style="background:#fff;margin-bottom:10px;">
                  <strong>Strategi Dakwah Santun:</strong>
                  <p style="margin:4px 0 0;font-size:14px;">${escapeHtml(activeNode.strategi)}</p>
                </div>
                <div class="callout callout-emerald">
                  <strong>📚 Karya / Warisan Perjuangan:</strong>
                  <p style="margin:4px 0 0;font-size:14px;">${escapeHtml(activeNode.karya)}</p>
                </div>
              </div>
            </div>`
          : `<div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
                <strong>Ketuk 1 Nama Tokoh (Kiri) lalu ketuk Karya/Warisannya yang cocok (Kanan):</strong>
                <button type="button" class="btn btn-outline btn-sm" id="btn-spi-reset-match">🔄 Ulangi Misi</button>
              </div>
              ${state.spiWrongPair ? '<div class="callout" style="background:var(--rose-50);border-color:#fecdd3;margin-bottom:12px;">✕ Pasangan belum tepat — amati kembali strategi dakwah tokoh tersebut!</div>' : ''}
              <div class="grid grid-2">
                <div style="display:flex;flex-direction:column;gap:8px;">
                  ${ulamaNodes.map((u) => {
            const done = Boolean(state.spiMatchedIds[u.id]);
            const picked = state.spiMatchPickedTokoh === u.id;
            return `<button type="button" class="quiz-option ${done ? 'game-opt-correct' : picked ? 'selected' : ''}" data-spi-tokoh="${u.id}" ${done ? 'disabled' : ''}>
                      <span class="quiz-option-letter">${done ? '✓' : '👤'}</span>
                      <span style="text-align:left;"><strong>${escapeHtml(u.tokoh)}</strong><br/><small>${escapeHtml(u.wilayah)}</small></span>
                    </button>`;
          }).join('')}
                </div>
                <div style="display:flex;flex-direction:column;gap:8px;">
                  ${shuffledWorks.map((u) => {
            const done = Boolean(state.spiMatchedIds[u.id]);
            return `<button type="button" class="quiz-option ${done ? 'game-opt-correct' : ''}" data-spi-karya="${u.id}" ${done ? 'disabled' : ''}>
                      <span class="quiz-option-letter">${done ? '✓' : '📜'}</span>
                      <span style="text-align:left;">${escapeHtml(u.karya)}</span>
                    </button>`;
          }).join('')}
                </div>
              </div>
              ${matchedCount === ulamaNodes.length
            ? '<div class="callout callout-emerald" style="margin-top:14px;"><strong>🎉 Hebat! Seluruh Tokoh Ulama Nusantara beserta karyanya berhasil dipasangkan!</strong></div>'
            : ''
          }
            </div>`
        }
      `;
    }

    // Mode: Battle 2 Tim Split-Screen PID / Mode Solo
    if (!state.duelRunning) {
      const materiOptions = (api.state.data.materi || [])
        .filter((m) => m.aktif !== false)
        .sort((a, b) => a.jenjang.localeCompare(b.jenjang) || Number(a.bab) - Number(b.bab));
      return `
        ${headerBar}
        <div class="grid grid-2">
          <div class="card">
            <span class="tag tag-emerald">Khusus Layar Besar Papan PID / Duel Kelas</span>
            <h3 style="margin:8px 0 6px;">⚡ Setup Arena Kuis Cepat Per Kelas &amp; Bab</h3>
            <p style="margin:0 0 14px;font-size:13.8px;color:var(--slate-600);">
              Menggunakan bank latihan terkurasi lintas Kelas X, XI, XII (terpisah dari kunci CBT resmi). Pilih <strong>Mode Battle 2 Tim</strong> untuk adu cepat di papan PID, atau <strong>Mode Solo</strong> untuk latihan pribadi.
            </p>
            <div class="form-grid">
              <div class="field">
                <label for="duel-bab-filter">Materi / Bab Pertandingan</label>
                <select id="duel-bab-filter" class="select">
                  <option value="Semua" ${state.duelBabFilter === 'Semua' ? 'selected' : ''}>Semua Kelas &amp; Semua Bab</option>
                  ${materiOptions.map((m) => `<option value="${escapeHtml(m.jenjang)}|${escapeHtml(String(m.bab))}" ${state.duelBabFilter === `${m.jenjang}|${m.bab}` ? 'selected' : ''}>Kelas ${escapeHtml(m.jenjang)} • Bab ${escapeHtml(String(m.bab))}: ${escapeHtml(m.judul)}</option>`).join('')}
                </select>
              </div>
              <div class="form-row-2">
                <div class="field">
                  <label for="duel-left-name">Nama Tim Kiri</label>
                  <input id="duel-left-name" class="input" value="${escapeHtml(state.duelTeamLeftName)}" />
                </div>
                <div class="field">
                  <label for="duel-right-name">Nama Tim Kanan</label>
                  <input id="duel-right-name" class="input" value="${escapeHtml(state.duelTeamRightName)}" />
                </div>
              </div>
              <div class="form-row-2">
                <div class="field">
                  <label for="duel-total-q">Jumlah Ronde Soal</label>
                  <select id="duel-total-q" class="select">
                    ${[6, 8, 10, 14].map((n) => `<option value="${n}" ${Number(state.duelTotalQ) === n ? 'selected' : ''}>${n} Soal</option>`).join('')}
                  </select>
                </div>
                <div class="field">
                  <label for="duel-timer-sec">Waktu Per Soal</label>
                  <select id="duel-timer-sec" class="select">
                    ${[15, 20, 30].map((s) => `<option value="${s}" ${Number(state.duelTimerPerQ) === s ? 'selected' : ''}>${s} Detik</option>`).join('')}
                  </select>
                </div>
              </div>
              <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px;">
                <button type="button" class="btn btn-gold" id="btn-duel-start-team">⚡ Mulai Battle 2 Tim (PID Split-Screen)</button>
                <button type="button" class="btn btn-primary" id="btn-duel-start-solo">🎯 Mulai Latihan Solo</button>
              </div>
            </div>
          </div>

          <div class="card tone-gold">
            <span class="tag tag-gold">Aturan Main Anti-Spam</span>
            <h3 style="margin:8px 0 10px;">Cara Bermain di Papan Interaktif Digital</h3>
            <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px;font-size:13.8px;color:var(--slate-700);">
              <li>Aktifkan <strong>📺 Mode Papan PID</strong> di bagian atas agar soal tampil penuh dan jelas terbaca hingga bangku belakang.</li>
              <li><strong>Poin Benar Tercepat (+20):</strong> Tim pertama yang mengetuk jawaban benar memperoleh efek suara ceria &amp; poin ronde.</li>
              <li><strong>Anti Ketuk Asal:</strong> Jika satu tim memilih jawaban keliru, sisi tim tersebut terkunci pada ronde berjalan agar tim lawan dapat membaca tenang dan merebut poin.</li>
            </ul>
          </div>
        </div>
      `;
    }

    if (state.duelFinished) {
      const lScore = state.duelLeftScore;
      const rScore = state.duelRightScore;
      saveBestScore('battle', Math.max(lScore, rScore));
      const winnerTxt = state.duelSoloMode
        ? `Skor Akhir Latihan Solo: ${lScore} Poin`
        : lScore > rScore
          ? `🏆 Pemenang: ${state.duelTeamLeftName}!`
          : rScore > lScore
            ? `🏆 Pemenang: ${state.duelTeamRightName}!`
            : '🤝 Pertandingan Seri Seimbang!';
      return `
        ${headerBar}
        <div class="game-podium">
          <span class="tag tag-gold">🏁 Pertandingan Selesai • Apresiasi Prestasi</span>
          <h2 style="margin:12px 0 16px;font-size:clamp(22px,3vw,30px);color:#fff;">${escapeHtml(winnerTxt)}</h2>
          ${state.duelSoloMode
          ? `<div style="font-size:44px;font-weight:800;color:#fde68a;">${lScore} Poin</div>
             <p style="margin:8px 0 0;color:#d1fae5;">🔥 Rekor Combo Terbaik Sesi Ini: ${state.bestStreak}x • Terus asah nalar kritis &amp; akhlak mulia!</p>`
          : `<div class="grid grid-2" style="max-width:640px;margin:0 auto 18px;color:#0f172a;">
                <div class="callout callout-emerald" style="padding:18px;background:#ffffff;">
                  <strong>🟦 ${escapeHtml(state.duelTeamLeftName)}</strong>
                  <div style="font-size:36px;font-weight:800;margin-top:4px;color:#065f46;">${lScore}</div>
                </div>
                <div class="callout callout-gold" style="padding:18px;background:#ffffff;">
                  <strong>🟨 ${escapeHtml(state.duelTeamRightName)}</strong>
                  <div style="font-size:36px;font-weight:800;margin-top:4px;color:#b45309;">${rScore}</div>
                </div>
              </div>`
        }
          <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:16px;">
            <button type="button" class="btn btn-gold" id="btn-duel-replay">🔄 Main Lagi</button>
            <button type="button" class="btn btn-outline" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.35);" id="btn-duel-back-setup">⚙️ Ubah Pengaturan / Bab</button>
          </div>
        </div>
      `;
    }

    const round = state.duelRounds[state.duelRoundIdx] || state.duelRounds[0];
    const letters = ['A', 'B', 'C', 'D'];
    const resolved = Boolean(state.duelRoundWinner);
    const duelProgPct = Math.round(((state.duelRoundIdx + 1) / Math.max(1, state.duelRounds.length)) * 100);
    const isUrgentTimer = !resolved && state.duelTimerLeft <= 5;

    return `
      ${headerBar}
      <div class="game-progress-track"><div class="game-progress-fill" style="width:${duelProgPct}%"></div></div>
      <div class="game-duel-top ${isUrgentTimer ? 'is-urgent' : ''}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
          <span class="tag tag-emerald">Ronde ${state.duelRoundIdx + 1} / ${state.duelRounds.length} • Kelas ${escapeHtml(round.jenjang)} Bab ${escapeHtml(String(round.bab))}</span>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="quiz-timer" id="game-duel-timer" style="padding:5px 12px;font-size:15px;">⏱️ ${state.duelTimerLeft} dtk</span>
            <button type="button" class="btn btn-outline btn-sm" id="btn-duel-abort">✕ Akhiri</button>
          </div>
        </div>
        <h3 style="margin:0;font-size:20px;line-height:1.45;color:var(--slate-900);">${escapeHtml(round.q)}</h3>
      </div>

      ${resolved
        ? `<div class="callout ${state.duelRoundWinner === 'timeout' ? 'callout-gold' : 'callout-emerald'}" style="margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">
            <div>
              <strong>${state.duelRoundWinner === 'timeout'
          ? '⏰ Waktu Habis!'
          : state.duelRoundWinner === 'left'
            ? `✅ ${state.duelSoloMode ? 'Benar' : `${escapeHtml(state.duelTeamLeftName)} Unggul`}! (+20 Poin)`
            : `✅ ${escapeHtml(state.duelTeamRightName)} Unggul! (+20 Poin)`
        }</strong>
              <div style="font-size:13.5px;margin-top:3px;">${escapeHtml(round.info)}</div>
            </div>
            <button type="button" class="btn btn-primary" id="btn-duel-next-round">${state.duelRoundIdx + 1 < state.duelRounds.length ? 'Soal Berikutnya →' : '🏁 Lihat Pemenang'}</button>
          </div>`
        : ''
      }

      ${state.duelSoloMode
        ? `<div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <strong>🎯 Skor Latihan Solo</strong>
              <span class="tag tag-emerald" style="font-size:15px;">${state.duelLeftScore} Poin</span>
            </div>
            <div class="grid grid-2">
              ${round.shuffledOpts.map((o, idx) => {
          let cls = 'quiz-option';
          if (resolved && o.isRight) cls += ' game-opt-correct';
          return `<button type="button" class="${cls}" data-duel-pick="left:${idx}" ${resolved ? 'disabled' : ''}>
                  <span class="quiz-option-letter">${letters[idx]}</span>
                  <span style="text-align:left;">${escapeHtml(o.text)}</span>
                </button>`;
        }).join('')}
            </div>
          </div>`
        : `<div class="game-duel-split">
            <div class="game-duel-lane is-left ${state.duelLeftLocked && !resolved ? 'is-locked' : ''}">
              <div class="game-duel-lane-head">
                <strong>🟦 ${escapeHtml(state.duelTeamLeftName)}</strong>
                <span class="tag tag-emerald" style="font-size:15px;">${state.duelLeftScore} Poin</span>
              </div>
              ${state.duelLeftLocked && !resolved ? '<div class="tag tag-rose" style="margin-bottom:8px;">🔒 Jawaban kurang tepat — menunggu lawan</div>' : ''}
              <div style="display:flex;flex-direction:column;gap:8px;">
                ${round.shuffledOpts.map((o, idx) => {
          let cls = 'quiz-option';
          if (resolved && o.isRight) cls += ' game-opt-correct';
          return `<button type="button" class="${cls}" data-duel-pick="left:${idx}" ${resolved || state.duelLeftLocked ? 'disabled' : ''}>
                    <span class="quiz-option-letter">${letters[idx]}</span>
                    <span style="text-align:left;">${escapeHtml(o.text)}</span>
                  </button>`;
        }).join('')}
              </div>
            </div>

            <div class="game-duel-lane is-right ${state.duelRightLocked && !resolved ? 'is-locked' : ''}">
              <div class="game-duel-lane-head">
                <strong>🟨 ${escapeHtml(state.duelTeamRightName)}</strong>
                <span class="tag tag-gold" style="font-size:15px;">${state.duelRightScore} Poin</span>
              </div>
              ${state.duelRightLocked && !resolved ? '<div class="tag tag-rose" style="margin-bottom:8px;">🔒 Jawaban kurang tepat — menunggu lawan</div>' : ''}
              <div style="display:flex;flex-direction:column;gap:8px;">
                ${round.shuffledOpts.map((o, idx) => {
          let cls = 'quiz-option';
          if (resolved && o.isRight) cls += ' game-opt-correct';
          return `<button type="button" class="${cls}" data-duel-pick="right:${idx}" ${resolved || state.duelRightLocked ? 'disabled' : ''}>
                    <span class="quiz-option-letter">${letters[idx]}</span>
                    <span style="text-align:left;">${escapeHtml(o.text)}</span>
                  </button>`;
        }).join('')}
              </div>
            </div>
          </div>`
      }
    `;
  }

  /* -------------------- MAIN RENDER & EVENT BINDING -------------------- */
  function render() {
    const scaleCls = state.textScale === 2 ? 'game-scale-xl' : state.textScale === 1 ? 'game-scale-lg' : '';
    const pidCls = state.pidFullscreen ? 'game-pid-fullscreen' : '';
    const scaleLabel = state.textScale === 2 ? 'A++ (PID Besar)' : state.textScale === 1 ? 'A+ (Sedang)' : 'A (Normal)';
    const selMat = state.selectedMateriId ? getMateriById(state.selectedMateriId) : null;

    const activeCtx = resolveActiveGameContext();
    let activeBody = '';
    if (activeCtx.engine === 'tajwid') activeBody = renderGameTajwid();
    else if (activeCtx.engine === 'akhlak') activeBody = renderGameAkhlak();
    else if (activeCtx.engine === 'fikih') activeBody = renderGameFikih();
    else if (activeCtx.engine === 'faraid') activeBody = renderGameFaraid();
    else if (activeCtx.engine === 'battle') activeBody = renderGameBattle();
    else activeBody = renderHub();

    const availableGameTabs = selMat
      ? activeCtx.games.filter((g) => getGamesForMateri(selMat).includes(g.id))
      : activeCtx.games;

    container.innerHTML = `
      ${state.pidFullscreen ? '' : `
        <div class="page-banner">
          <div class="container page-banner-inner">
            <div>
              <span class="eyebrow">Media Belajar Interaktif &amp; Papan PID • Tanpa Login</span>
              <h1>Arena Game Edukatif PAI-BP</h1>
              <p>Terorganisasi per Kelas &amp; Materi: lengkap dengan suara Arab Qari Mu‘allim faseh, animasi peragaan orang, dan mode layar penuh PID.</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <a href="#belajar" class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.35);">🕌 Ayo Belajar</a>
              <a href="#materi" class="btn btn-gold btn-sm">📖 Ruang Materi &amp; CBT</a>
            </div>
          </div>
        </div>
      `}

      <div class="container">
        <div id="game-arena-stage" class="game-arena-stage ${pidCls} ${scaleCls}">
          <div class="game-pid-toolbar no-print">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              ${state.activeGame !== 'hub'
        ? `<button type="button" class="btn btn-outline btn-sm" id="btn-game-back-hub">← Pilih Kelas / Bab Lain</button>`
        : ''
      }
              ${selMat
        ? `<span class="tag tag-emerald">📘 Kelas ${escapeHtml(selMat.jenjang)} • Bab ${escapeHtml(String(selMat.bab))}: ${escapeHtml(selMat.judul)}</span>`
        : `<select id="flt-game-jenjang" aria-label="Filter Jenjang Materi Game" class="select" style="width:auto;min-height:36px;">
                     <option value="Semua" ${state.jenjangFilter === 'Semua' ? 'selected' : ''}>Semua Kelas (X–XII)</option>
                     <option value="X" ${state.jenjangFilter === 'X' ? 'selected' : ''}>Kelas X</option>
                     <option value="XI" ${state.jenjangFilter === 'XI' ? 'selected' : ''}>Kelas XI</option>
                     <option value="XII" ${state.jenjangFilter === 'XII' ? 'selected' : ''}>Kelas XII</option>
                   </select>`
      }
            </div>

            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
              <div class="game-hud-pills">
                <span class="game-hud-pill is-xp" title="Total XP sesi bermain ini">⭐ ${state.sessionXp || 0} XP</span>
                ${(state.streak || 0) >= 2 ? `<span class="game-hud-pill is-streak" title="Rekor beruntun: ${state.bestStreak || 0}x">🔥 Combo x${state.streak}</span>` : ''}
              </div>
              <button type="button" class="btn btn-outline btn-sm" id="btn-game-text-scale" title="Perbesar ukuran tulisan untuk layar PID depan kelas">🔍 Teks: ${scaleLabel}</button>
              <button type="button" class="btn btn-outline btn-sm" id="btn-game-sfx">${state.sfxEnabled ? '🔊 Efek Suara' : '🔇 Bisu'}</button>
              <button type="button" class="btn ${state.pidFullscreen ? 'btn-danger' : 'btn-gold'} btn-sm" id="btn-game-pid-mode">
                ${state.pidFullscreen ? '✕ Keluar Mode Papan PID' : '📺 Mode Papan PID'}
              </button>
            </div>
          </div>

          ${state.activeGame !== 'hub' && selMat
        ? `<div class="game-dl-banner no-print">
                <div class="game-dl-copy">
                  <span class="badge-pill" style="background:rgba(15,118,110,0.12);color:#0f766e;">🌱 Pembelajaran Mendalam • ${escapeHtml(selMat.elemen || 'PAI')}</span>
                  <strong>Kelas ${escapeHtml(selMat.jenjang)} Bab ${escapeHtml(String(selMat.bab))}: ${escapeHtml(selMat.judul)}</strong>
                  ${selMat.nilaiKbc ? `<div class="game-dl-kbc">💞 KBC: ${escapeHtml(selMat.nilaiKbc)}</div>` : ''}
                </div>
                <button type="button" class="btn ${state.focusBabOnly ? 'btn-primary' : 'btn-outline'} btn-sm" id="btn-game-toggle-focus">
                  ${state.focusBabOnly ? '🎯 Fokus Bab Ini (Aktif)' : '🌐 Tampilkan Semua Bab'}
                </button>
              </div>`
        : ''
      }

          ${state.activeGame !== 'hub'
        ? `<div class="tabs game-switcher-tabs no-print" style="margin-bottom:16px;">
                ${availableGameTabs.map((g) => `<button type="button" class="tab-btn ${state.activeGame === g.id ? 'active' : ''}" data-open-game="${g.id}">${g.icon} ${escapeHtml(g.title)}</button>`).join('')}
              </div>`
        : ''
      }

          <div class="game-stage-body">
            ${activeBody}
          </div>
        </div>
      </div>
    `;

    bindEvents();
  }

  function bindEvents() {
    // Hub Class/Section switcher, Sidebar Semester Accordion & Bab selector
    container.querySelectorAll('[data-hub-sec]').forEach((b) => {
      b.addEventListener('click', () => {
        state.hubSection = b.getAttribute('data-hub-sec') || 'X';
        state.selectedMateriId = '';
        state.hubSelectedMateriId = '';
        state.hubSmtFilter = 'Semua';
        state.hubAccOpen = { 1: true, 2: false };
        if (['X', 'XI', 'XII'].includes(state.hubSection)) {
          state.jenjangFilter = state.hubSection;
        } else {
          state.jenjangFilter = 'Semua';
        }
        playSfx('tick');
        render();
      });
    });

    const allBabsBtn = document.getElementById('btn-hub-all-babs');
    if (allBabsBtn) {
      allBabsBtn.addEventListener('click', () => {
        state.hubSelectedMateriId = '';
        state.hubSmtFilter = 'Semua';
        playSfx('tick');
        render();
      });
    }

    container.querySelectorAll('[data-hub-acc]').forEach((b) => {
      b.addEventListener('click', () => {
        const smt = b.getAttribute('data-hub-acc') === '2' ? '2' : '1';
        const nextOpen = !state.hubAccOpen[smt];
        state.hubAccOpen[smt] = nextOpen;
        state.hubSelectedMateriId = '';
        if (nextOpen) {
          state.hubSmtFilter = smt;
        } else if (state.hubSmtFilter === smt) {
          state.hubSmtFilter = 'Semua';
        }
        playSfx('tick');
        render();
      });
    });

    container.querySelectorAll('[data-hub-smt]').forEach((b) => {
      b.addEventListener('click', () => {
        const smt = b.getAttribute('data-hub-smt') || 'Semua';
        state.hubSmtFilter = smt;
        state.hubSelectedMateriId = '';
        if (smt === '1' || smt === '2') state.hubAccOpen[smt] = true;
        playSfx('tick');
        render();
      });
    });

    container.querySelectorAll('[data-hub-bab]').forEach((b) => {
      b.addEventListener('click', () => {
        const mId = b.getAttribute('data-hub-bab') || '';
        state.hubSelectedMateriId = state.hubSelectedMateriId === mId ? '' : mId;
        playSfx('tick');
        render();
      });
    });

    container.querySelectorAll('[data-open-materi-game]').forEach((b) => {
      b.addEventListener('click', () => {
        clearGameTimers();
        const mId = b.getAttribute('data-open-materi-game');
        const targetG = b.getAttribute('data-target-game') || 'battle';
        const m = getMateriById(mId);
        state.selectedMateriId = mId || '';
        state.focusBabOnly = true;
        if (m) {
          state.jenjangFilter = m.jenjang;
          state.duelBabFilter = `${m.jenjang}|${m.bab}`;
          const akList = getAkhlakScenarios();
          const matchAk = akList.find((s) => (s.materiIds || []).includes(m.id) || (s.jenjang === m.jenjang && Number(s.bab) === Number(m.bab)))
            || akList.find((s) => s.jenjang === m.jenjang)
            || akList[0];
          if (matchAk) {
            state.akScenarioId = matchAk.id;
            state.akStepIdx = 0;
            state.akMetrics = { tabayyun: 50, mahabbah: 50, prinsip: 50 };
            state.akFinished = false;
            state.akLastChoice = null;
          }
          const ordList = getOrderPuzzles();
          const ordMatch = ordList.find((p) => (p.materiId && String(p.materiId).includes(m.id)) || (p.jenjang === m.jenjang && Number(p.bab) === Number(m.bab)));
          const vonisList = getVonisFikihCases();
          const vonisMatch = vonisList.find((v) => (v.materiId && String(v.materiId).includes(m.id)) || (v.jenjang === m.jenjang && Number(v.bab) === Number(m.bab)));
          if (ordMatch) {
            initOrderPuzzle(ordMatch.id);
            state.fkMode = 'susun';
          } else if (vonisMatch) {
            state.fkMode = 'vonis';
          }
          const titleLow = String(m.judul || '').toLowerCase();
          if (titleLow.includes('bank') || titleLow.includes('asuransi') || titleLow.includes('koperasi') || titleLow.includes('transaksi') || (m.jenjang === 'X' && Number(m.bab) === 4)) {
            state.frMode = 'akad';
          } else if (titleLow.includes('waris') || titleLow.includes('mawaris')) {
            state.frMode = 'waris';
          }
          const spiList = getUlamaNodes();
          const spiMatch = spiList.find((n) => (n.materiId && String(n.materiId).includes(m.id)) || (n.jenjang === m.jenjang && Number(n.bab) === Number(m.bab)));
          if (spiMatch) state.spiSelectedRegion = spiMatch.id;
          state.btMode = (String(m.elemen || '').includes('Sejarah') || spiMatch) ? 'spi' : 'duel';
        }
        state.duelRunning = false;
        state.activeGame = targetG;
        state.tjIndex = 0;
        state.tjAnswered = null;
        state.tjBeats = 0;
        state.tjBeatChecked = null;
        state.fkVonisIdx = 0;
        state.fkVonisPicked = null;
        state.spiMatchedIds = {};
        state.spiMatchPickedTokoh = null;
        state.spiWrongPair = false;
        state.spiShuffledWorksGameId = '';
        playSfx('tick');
        render();
      });
    });

    const backBtn = document.getElementById('btn-game-back-hub');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        clearGameTimers();
        state.duelRunning = false;
        state.selectedMateriId = '';
        state.focusBabOnly = true;
        state.activeGame = 'hub';
        render();
      });
    }

    const focusToggleBtn = document.getElementById('btn-game-toggle-focus');
    if (focusToggleBtn) {
      focusToggleBtn.addEventListener('click', () => {
        state.focusBabOnly = !state.focusBabOnly;
        state.tjIndex = 0;
        state.tjAnswered = null;
        state.tjBeats = 0;
        state.tjBeatChecked = null;
        state.fkVonisIdx = 0;
        state.fkVonisPicked = null;
        const akList = getAkhlakScenarios();
        if (akList.length && !akList.some((s) => s.id === state.akScenarioId)) {
          state.akScenarioId = akList[0].id;
          state.akStepIdx = 0;
          state.akMetrics = { tabayyun: 50, mahabbah: 50, prinsip: 50 };
          state.akFinished = false;
          state.akLastChoice = null;
        }
        const spiList = getUlamaNodes();
        if (spiList.length && !spiList.some((s) => s.id === state.spiSelectedRegion)) {
          state.spiSelectedRegion = spiList[0].id;
        }
        state.spiShuffledWorksGameId = '';
        playSfx('tick');
        render();
      });
    }

    const jenjangSel = document.getElementById('flt-game-jenjang');
    if (jenjangSel) {
      jenjangSel.addEventListener('change', () => {
        state.jenjangFilter = jenjangSel.value || 'Semua';
        if (state.activeGame === 'hub' && ['X', 'XI', 'XII'].includes(state.jenjangFilter)) {
          state.hubSection = state.jenjangFilter;
          state.hubSelectedMateriId = '';
          state.hubSmtFilter = 'Semua';
        }
        state.tjIndex = 0;
        state.tjAnswered = null;
        render();
      });
    }

    const scaleBtn = document.getElementById('btn-game-text-scale');
    if (scaleBtn) {
      scaleBtn.addEventListener('click', () => {
        state.textScale = (state.textScale + 1) % 3;
        render();
      });
    }

    const sfxBtn = document.getElementById('btn-game-sfx');
    if (sfxBtn) {
      sfxBtn.addEventListener('click', () => {
        state.sfxEnabled = !state.sfxEnabled;
        if (state.sfxEnabled) playSfx('ok');
        render();
      });
    }

    const pidBtn = document.getElementById('btn-game-pid-mode');
    if (pidBtn) {
      pidBtn.addEventListener('click', () => {
        state.pidFullscreen = !state.pidFullscreen;
        if (state.pidFullscreen && state.textScale === 0) state.textScale = 1;
        try {
          if (state.pidFullscreen && document.documentElement && document.documentElement.requestFullscreen && !document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => { });
          } else if (!state.pidFullscreen && document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen().catch(() => { });
          }
        } catch (_) {
          /* pseudo fullscreen fallback aktif via CSS class */
        }
        render();
      });
    }

    container.querySelectorAll('[data-open-game]').forEach((btn) => {
      btn.addEventListener('click', () => {
        clearGameTimers();
        state.duelRunning = false;
        const g = btn.getAttribute('data-open-game');
        const modeHint = btn.getAttribute('data-open-mode');
        if (g) state.activeGame = g;
        const gm = getDbArenaGames().find((x) => String(x.id) === String(g));
        const eng = gm ? gm.engine : g;
        if (eng === 'battle') {
          if (modeHint) state.btMode = modeHint;
          else if (!getArenaQuizBank().length && getUlamaNodes().length) state.btMode = 'spi';
          const uls = getUlamaNodes();
          if (uls[0] && !uls.some((u) => u.id === state.spiSelectedRegion)) state.spiSelectedRegion = uls[0].id;
        }
        if (eng === 'tajwid') {
          state.tjIndex = 0;
          state.tjAnswered = null;
          state.tjBeats = 0;
          state.tjBeatChecked = null;
          if (!getTajwidDeck().length && getHarakatChallenges().length) state.tjMode = 'ketuk';
        }
        if (eng === 'akhlak') {
          const scs = getAkhlakScenarios();
          state.akScenarioId = (scs[0] && scs[0].id) || '';
          state.akStepIdx = 0;
          state.akFinished = false;
          state.akLastChoice = null;
        }
        if (eng === 'fikih') {
          const pzs = getOrderPuzzles();
          if (!pzs.length && getVonisFikihCases().length) state.fkMode = 'vonis';
          initOrderPuzzle((pzs[0] && pzs[0].id) || '');
          state.fkVonisIdx = 0;
          state.fkVonisPicked = null;
        }
        if (eng === 'faraid') {
          if (!getFaraidCases().length && getAkadCards().length) state.frMode = 'akad';
          initFaraidCase(0);
          state.akdIdx = 0;
          state.akdPicked = null;
        }
        render();
      });
    });

    container.querySelectorAll('[data-play-local-audio]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const localUrl = btn.getAttribute('data-play-local-audio') || '';
        const orderPuzzles = getOrderPuzzles();
        const puzzle = orderPuzzles.find((p) => p.id === state.fkOrderId) || orderPuzzles[0];
        playArabicQariAudio({
          key: `fk-${(puzzle && puzzle.id) || 'local'}`,
          localAudioUrl: localUrl,
          label: (puzzle && puzzle.audioLabel) || 'Bacaan Arab Faseh'
        });
      });
    });

    // Qari controls
    const qariSel = document.getElementById('sel-game-qari');
    if (qariSel) {
      qariSel.addEventListener('change', () => {
        state.selectedQari = qariSel.value || 'Husary_Muallim_128kbps';
        stopPlaybackAudio(true);
        render();
      });
    }

    container.querySelectorAll('[data-qari-rate]').forEach((b) => {
      b.addEventListener('click', () => {
        state.selectedRate = Number(b.getAttribute('data-qari-rate')) <= 0.9 ? 0.85 : 1.0;
        if (activeAudioEl) activeAudioEl.playbackRate = state.selectedRate;
        render();
      });
    });

    // Game 1: Tajwid & Ketukan
    container.querySelectorAll('[data-tj-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        stopPlaybackAudio(true);
        state.tjMode = b.getAttribute('data-tj-mode') === 'ketuk' ? 'ketuk' : 'bedah';
        state.tjAnswered = null;
        state.tjBeats = 0;
        state.tjBeatChecked = null;
        render();
      });
    });

    const tjSpeakBtn = document.getElementById('btn-tj-speak');
    if (tjSpeakBtn) {
      tjSpeakBtn.addEventListener('click', () => {
        const deck = getTajwidDeck();
        const it = deck[state.tjIndex % (deck.length || 1)];
        if (!it) return;
        playArabicQariAudio({
          key: `tj-${it.id}`,
          surah: it.surah || 0,
          ayah: it.ayah || 0,
          wbwWord: it.wbwWord || 0,
          localAudioUrl: it.localAudioUrl || '',
          textArab: it.lafalArab,
          label: `Potongan ${it.sumber} (Tajwid Faseh)`
        });
      });
    }

    const tjSpeakFullBtn = document.getElementById('btn-tj-speak-full');
    if (tjSpeakFullBtn) {
      tjSpeakFullBtn.addEventListener('click', () => {
        const deck = getTajwidDeck();
        const it = deck[state.tjIndex % (deck.length || 1)];
        if (!it) return;
        playArabicQariAudio({
          key: `tj-${it.id}-full`,
          surah: it.surah || 0,
          ayah: it.ayah || 0,
          forceFullAyah: true,
          textArab: it.lafalArab,
          label: `1 Ayat Penuh ${it.sumber}`
        });
      });
    }

    const tjSpeakBeatBtn = document.getElementById('btn-tj-speak-beat');
    if (tjSpeakBeatBtn) {
      tjSpeakBeatBtn.addEventListener('click', () => {
        const deck = getTajwidDeck();
        const hcList = getHarakatChallenges();
        if (!hcList.length) return;
        const safeIdx = deck.length ? state.tjIndex % deck.length : 0;
        const hc = hcList[safeIdx % hcList.length];
        playArabicQariAudio({
          key: `hc-${hc.id}`,
          surah: hc.surah || 0,
          ayah: hc.ayah || 0,
          wbwWord: hc.wbwWord || 0,
          localAudioUrl: hc.localAudioUrl || '',
          textArab: hc.lafal,
          label: `Potongan ${hc.sumber} (${hc.hukum})`
        });
      });
    }

    const tjSpeakBeatFullBtn = document.getElementById('btn-tj-speak-beat-full');
    if (tjSpeakBeatFullBtn) {
      tjSpeakBeatFullBtn.addEventListener('click', () => {
        const deck = getTajwidDeck();
        const hcList = getHarakatChallenges();
        if (!hcList.length) return;
        const safeIdx = deck.length ? state.tjIndex % deck.length : 0;
        const hc = hcList[safeIdx % hcList.length];
        playArabicQariAudio({
          key: `hc-${hc.id}-full`,
          surah: hc.surah || 0,
          ayah: hc.ayah || 0,
          forceFullAyah: true,
          textArab: hc.lafal,
          label: `1 Ayat Penuh ${hc.sumber}`
        });
      });
    }

    container.querySelectorAll('[data-tj-pick]').forEach((b) => {
      b.addEventListener('click', () => {
        if (state.tjAnswered) return;
        const deck = getTajwidDeck();
        const it = deck[state.tjIndex % (deck.length || 1)];
        if (!it) return;
        const picked = b.getAttribute('data-tj-pick');
        state.tjAnswered = picked;
        if (String(picked).toLowerCase() === String(it.hukum).toLowerCase()) {
          state.tjScore += 20;
          saveBestScore('tajwid', state.tjScore);
          recordGameOutcome(true, 20);
        } else {
          recordGameOutcome(false, 0);
        }
        render();
      });
    });

    const tjNextBtn = document.getElementById('btn-tj-next');
    if (tjNextBtn) {
      tjNextBtn.addEventListener('click', () => {
        stopPlaybackAudio(true);
        state.tjIndex += 1;
        state.tjAnswered = null;
        render();
      });
    }

    const demoBeatBtn = document.getElementById('btn-tj-demo-beat');
    if (demoBeatBtn) {
      demoBeatBtn.addEventListener('click', () => {
        const deck = getTajwidDeck();
        const hcList = getHarakatChallenges();
        if (!hcList.length) return;
        const safeIdx = deck.length ? state.tjIndex % deck.length : 0;
        const hc = hcList[safeIdx % hcList.length];
        if (typeof clearTimeout === 'function') beatTimers.forEach((t) => clearTimeout(t));
        beatTimers = [];
        for (let i = 0; i < hc.targetBeats; i++) {
          const t = safeDelay(() => {
            state.tjBeatAnimIdx = i;
            playSfx('tick');
            const dots = container.querySelectorAll('.game-beat-dot');
            dots.forEach((d, idx) => d.classList.toggle('is-lit', idx <= i));
          }, i * 380);
          if (t) beatTimers.push(t);
        }
        const tEnd = safeDelay(() => {
          state.tjBeatAnimIdx = -1;
          render();
        }, hc.targetBeats * 380 + 250);
        if (tEnd) beatTimers.push(tEnd);
      });
    }

    const tapBeatBtn = document.getElementById('btn-tj-tap-beat');
    if (tapBeatBtn) {
      tapBeatBtn.addEventListener('click', () => {
        if (state.tjBeatChecked || state.tjBeats >= 6) return;
        state.tjBeats += 1;
        playSfx('tick');
        render();
      });
    }

    const resetBeatBtn = document.getElementById('btn-tj-reset-beat');
    if (resetBeatBtn) {
      resetBeatBtn.addEventListener('click', () => {
        state.tjBeats = 0;
        state.tjBeatChecked = null;
        render();
      });
    }

    const checkBeatBtn = document.getElementById('btn-tj-check-beat');
    if (checkBeatBtn) {
      checkBeatBtn.addEventListener('click', () => {
        const deck = getTajwidDeck();
        const hcList = getHarakatChallenges();
        if (!hcList.length) return;
        const safeIdx = deck.length ? state.tjIndex % deck.length : 0;
        const hc = hcList[safeIdx % hcList.length];
        const ok = state.tjBeats >= hc.minOk && state.tjBeats <= hc.maxOk;
        state.tjBeatChecked = { ok };
        if (ok) {
          state.tjScore += 25;
          saveBestScore(state.activeGame || 'tajwid', state.tjScore);
          recordGameOutcome(true, 25);
        } else {
          recordGameOutcome(false, 0);
        }
        render();
      });
    }

    const nextBeatBtn = document.getElementById('btn-tj-next-beat');
    if (nextBeatBtn) {
      nextBeatBtn.addEventListener('click', () => {
        stopPlaybackAudio(true);
        state.tjIndex += 1;
        state.tjBeats = 0;
        state.tjBeatChecked = null;
        render();
      });
    }

    // Game 2: Simulasi Dilema Akhlak
    const resetAkhlak = (scenId) => {
      state.akScenarioId = scenId;
      state.akStepIdx = 0;
      state.akMetrics = { tabayyun: 50, mahabbah: 50, prinsip: 50 };
      state.akLastChoice = null;
      state.akFinished = false;
    };

    container.querySelectorAll('[data-ak-scen]').forEach((b) => {
      b.addEventListener('click', () => {
        resetAkhlak(b.getAttribute('data-ak-scen'));
        render();
      });
    });

    [document.getElementById('btn-ak-restart'), document.getElementById('btn-ak-replay')].forEach((b) => {
      if (b) b.addEventListener('click', () => {
        resetAkhlak(state.akScenarioId);
        render();
      });
    });

    const nextScenBtn = document.getElementById('btn-ak-next-scen');
    if (nextScenBtn) {
      nextScenBtn.addEventListener('click', () => {
        const scenarios = getAkhlakScenarios();
        if (!scenarios.length) return;
        const idx = Math.max(0, scenarios.findIndex((x) => x.id === state.akScenarioId));
        const next = scenarios[(idx + 1) % scenarios.length];
        resetAkhlak(next.id);
        render();
      });
    }

    container.querySelectorAll('[data-ak-choice]').forEach((b) => {
      b.addEventListener('click', () => {
        const scenarios = getAkhlakScenarios();
        const scen = scenarios.find((s) => s.id === state.akScenarioId) || scenarios[0];
        if (!scen || !Array.isArray(scen.steps) || !scen.steps.length) return;
        const step = scen.steps[Math.min(state.akStepIdx, scen.steps.length - 1)];
        const choice = step && step.choices[Number(b.getAttribute('data-ak-choice'))];
        if (!choice) return;
        const d = choice.delta || {};
        state.akMetrics.tabayyun = Math.max(0, Math.min(100, state.akMetrics.tabayyun + Number(d.tabayyun || 0)));
        state.akMetrics.mahabbah = Math.max(0, Math.min(100, state.akMetrics.mahabbah + Number(d.mahabbah || 0)));
        state.akMetrics.prinsip = Math.max(0, Math.min(100, state.akMetrics.prinsip + Number(d.prinsip || 0)));
        state.akLastChoice = choice;
        const isGoodChoice = (d.mahabbah || 0) + (d.prinsip || 0) >= 0;
        recordGameOutcome(isGoodChoice, 15);
        if (state.akStepIdx + 1 >= scen.steps.length) {
          state.akFinished = true;
          if (isGoodChoice) saveBestScore('akhlak', 100);
          playSfx('win');
        } else {
          state.akStepIdx += 1;
        }
        render();
      });
    });

    // Game 3: Susun Tertib & Vonis Fikih
    container.querySelectorAll('[data-fk-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        stopPlaybackAudio(true);
        state.fkMode = b.getAttribute('data-fk-mode') === 'vonis' ? 'vonis' : 'susun';
        render();
      });
    });

    container.querySelectorAll('[data-fk-puzzle]').forEach((b) => {
      b.addEventListener('click', () => {
        stopPlaybackAudio(true);
        initOrderPuzzle(b.getAttribute('data-fk-puzzle'));
        render();
      });
    });

    container.querySelectorAll('[data-fk-sim-step]').forEach((b) => {
      b.addEventListener('click', () => {
        state.fkSimStepIdx = Number(b.getAttribute('data-fk-sim-step') || 0);
        playSfx('tick');
        render();
      });
    });

    const toggleJnzBtn = document.getElementById('btn-fk-jnz-toggle');
    if (toggleJnzBtn) {
      toggleJnzBtn.addEventListener('click', () => {
        state.fkJenazahGender = state.fkJenazahGender === 'P' ? 'L' : 'P';
        playSfx('tick');
        render();
      });
    }

    const resetOrderBtn = document.getElementById('btn-fk-reset-order');
    if (resetOrderBtn) {
      resetOrderBtn.addEventListener('click', () => {
        initOrderPuzzle(state.fkOrderId);
        render();
      });
    }

    container.querySelectorAll('[data-fk-pick]').forEach((b) => {
      b.addEventListener('click', () => {
        const pos = Number(b.getAttribute('data-fk-pick'));
        const item = state.fkPool.splice(pos, 1)[0];
        if (item) {
          state.fkSlots.push(item);
          state.fkSimStepIdx = item.idx;
          state.fkOrderResult = null;
          playSfx('tick');
          render();
        }
      });
    });

    container.querySelectorAll('[data-fk-unpick]').forEach((b) => {
      b.addEventListener('click', () => {
        const pos = Number(b.getAttribute('data-fk-unpick'));
        const item = state.fkSlots.splice(pos, 1)[0];
        if (item) {
          state.fkPool.push(item);
          state.fkOrderResult = null;
          render();
        }
      });
    });

    const hintOrderBtn = document.getElementById('btn-fk-hint');
    if (hintOrderBtn) {
      hintOrderBtn.addEventListener('click', () => {
        const nextWantedIdx = state.fkSlots.length;
        const foundPos = state.fkPool.findIndex((it) => it.idx === nextWantedIdx);
        if (foundPos !== -1) {
          const picked = state.fkPool.splice(foundPos, 1)[0];
          state.fkSlots.push(picked);
          state.fkSimStepIdx = picked.idx;
          state.fkOrderResult = null;
          playSfx('ok');
          render();
        } else {
          showToast('Silakan koreksi langkah sebelumnya terlebih dahulu agar urutan berikutnya tepat.', 'warning');
        }
      });
    }

    const verifyOrderBtn = document.getElementById('btn-fk-verify');
    if (verifyOrderBtn) {
      verifyOrderBtn.addEventListener('click', () => {
        const orderPuzzles = getOrderPuzzles();
        const puzzle = orderPuzzles.find((p) => p.id === state.fkOrderId) || orderPuzzles[0];
        if (!puzzle || !Array.isArray(puzzle.steps)) return;
        let rightCount = 0;
        state.fkSlots.forEach((it, idx) => {
          if (it.idx === idx) rightCount += 1;
        });
        const allOk = rightCount === puzzle.steps.length;
        state.fkOrderResult = { rightCount, allOk };
        if (allOk) {
          saveBestScore(state.activeGame || 'fikih', 100);
          recordGameOutcome(true, 30);
          playSfx('win');
        } else {
          recordGameOutcome(false, 0);
        }
        render();
      });
    }

    container.querySelectorAll('[data-vf-pick]').forEach((b) => {
      b.addEventListener('click', () => {
        if (state.fkVonisPicked !== null) return;
        const vonisCases = getVonisFikihCases();
        if (!vonisCases.length) return;
        const vf = vonisCases[state.fkVonisIdx % vonisCases.length];
        const idx = Number(b.getAttribute('data-vf-pick'));
        state.fkVonisPicked = idx;
        if (idx === vf.correctIdx) {
          state.fkVonisScore += 20;
          saveBestScore('fikih', state.fkVonisScore);
          recordGameOutcome(true, 20);
        } else {
          recordGameOutcome(false, 0);
        }
        render();
      });
    });

    const vfNextBtn = document.getElementById('btn-vf-next');
    if (vfNextBtn) {
      vfNextBtn.addEventListener('click', () => {
        state.fkVonisIdx += 1;
        state.fkVonisPicked = null;
        render();
      });
    }

    // Game 4: Lab Faraid & Akad Syariah
    container.querySelectorAll('[data-fr-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        state.frMode = b.getAttribute('data-fr-mode') === 'akad' ? 'akad' : 'waris';
        render();
      });
    });

    container.querySelectorAll('[data-fr-case]').forEach((b) => {
      b.addEventListener('click', () => {
        initFaraidCase(Number(b.getAttribute('data-fr-case')));
        render();
      });
    });

    const totalInp = document.getElementById('inp-faraid-total');
    if (totalInp) {
      totalInp.addEventListener('change', () => {
        state.frCustomTotal = Math.max(0, Number(totalInp.value || 0));
        render();
      });
    }

    container.querySelectorAll('[data-fr-heir]').forEach((b) => {
      b.addEventListener('click', () => {
        const hId = b.getAttribute('data-fr-heir');
        const sh = b.getAttribute('data-fr-share');
        state.frSelections[hId] = sh;
        state.frVerified = null;
        playSfx('tick');
        render();
      });
    });

    const resetFrBtn = document.getElementById('btn-fr-reset');
    if (resetFrBtn) {
      resetFrBtn.addEventListener('click', () => {
        state.frSelections = {};
        state.frVerified = null;
        render();
      });
    }

    const checkFrBtn = document.getElementById('btn-fr-check');
    if (checkFrBtn) {
      checkFrBtn.addEventListener('click', () => {
        const faraidCases = getFaraidCases();
        if (!faraidCases.length) return;
        const c = faraidCases[state.frCaseIdx % faraidCases.length] || faraidCases[0];
        let rightCount = 0;
        c.heirs.forEach((h) => {
          if (state.frSelections[h.id] === h.correctShare) rightCount += 1;
        });
        const allCorrect = rightCount === c.heirs.length;
        state.frVerified = { rightCount, allCorrect };
        if (allCorrect) {
          saveBestScore(state.activeGame || 'faraid', 100);
          recordGameOutcome(true, 35);
          playSfx('win');
        } else {
          recordGameOutcome(false, 0);
        }
        render();
      });
    }

    container.querySelectorAll('[data-akd-pick]').forEach((b) => {
      b.addEventListener('click', () => {
        if (state.akdPicked !== null) return;
        const akadCards = getAkadCards();
        if (!akadCards.length) return;
        const card = akadCards[state.akdIdx % akadCards.length];
        const pick = b.getAttribute('data-akd-pick');
        state.akdPicked = pick;
        if (pick === card.correct) {
          state.akdScore += 20;
          saveBestScore(state.activeGame || 'faraid', state.akdScore);
          recordGameOutcome(true, 20);
        } else {
          recordGameOutcome(false, 0);
        }
        render();
      });
    });

    const akdNextBtn = document.getElementById('btn-akd-next');
    if (akdNextBtn) {
      akdNextBtn.addEventListener('click', () => {
        state.akdIdx += 1;
        state.akdPicked = null;
        render();
      });
    }

    // Game 5: Ekspedisi Ulama (SPI) & Battle 2 Tim PID / Solo
    container.querySelectorAll('[data-bt-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        clearGameTimers();
        state.duelRunning = false;
        state.btMode = b.getAttribute('data-bt-mode') === 'spi' ? 'spi' : 'duel';
        render();
      });
    });

    container.querySelectorAll('[data-spi-sub]').forEach((b) => {
      b.addEventListener('click', () => {
        state.spiMatchMode = b.getAttribute('data-spi-sub') === 'match';
        state.spiWrongPair = false;
        render();
      });
    });

    container.querySelectorAll('[data-spi-node]').forEach((b) => {
      b.addEventListener('click', () => {
        state.spiSelectedRegion = b.getAttribute('data-spi-node');
        playSfx('tick');
        render();
      });
    });

    container.querySelectorAll('[data-spi-tokoh]').forEach((b) => {
      b.addEventListener('click', () => {
        state.spiMatchPickedTokoh = b.getAttribute('data-spi-tokoh');
        state.spiWrongPair = false;
        playSfx('tick');
        render();
      });
    });

    container.querySelectorAll('[data-spi-karya]').forEach((b) => {
      b.addEventListener('click', () => {
        if (!state.spiMatchPickedTokoh) {
          showToast('Silakan pilih nama tokoh ulama terlebih dahulu pada kolom sebelah kiri.', 'warning');
          return;
        }
        const karyaId = b.getAttribute('data-spi-karya');
        const ulamaNodes = getUlamaNodes();
        if (karyaId === state.spiMatchPickedTokoh) {
          state.spiMatchedIds[karyaId] = true;
          state.spiMatchPickedTokoh = null;
          state.spiWrongPair = false;
          recordGameOutcome(true, 15);
          if (Object.keys(state.spiMatchedIds).length === ulamaNodes.length) {
            saveBestScore(state.activeGame || 'battle', 100);
            playSfx('win');
          }
        } else {
          state.spiWrongPair = true;
          state.spiMatchPickedTokoh = null;
          recordGameOutcome(false, 0);
        }
        render();
      });
    });

    const resetSpiBtn = document.getElementById('btn-spi-reset-match');
    if (resetSpiBtn) {
      resetSpiBtn.addEventListener('click', () => {
        state.spiMatchedIds = {};
        state.spiMatchPickedTokoh = null;
        state.spiWrongPair = false;
        state.spiShuffledWorks = shuffleCopy(getUlamaNodes());
        state.spiShuffledWorksGameId = state.activeGame;
        render();
      });
    }

    const readDuelSetup = () => {
      const babEl = document.getElementById('duel-bab-filter');
      const lEl = document.getElementById('duel-left-name');
      const rEl = document.getElementById('duel-right-name');
      const qEl = document.getElementById('duel-total-q');
      const tEl = document.getElementById('duel-timer-sec');
      if (babEl && babEl.value) state.duelBabFilter = babEl.value;
      if (lEl && lEl.value.trim()) state.duelTeamLeftName = lEl.value.trim();
      if (rEl && rEl.value.trim()) state.duelTeamRightName = rEl.value.trim();
      if (qEl) state.duelTotalQ = Number(qEl.value || 8);
      if (tEl) state.duelTimerPerQ = Number(tEl.value || 20);
    };

    const startTeamBtn = document.getElementById('btn-duel-start-team');
    if (startTeamBtn) {
      startTeamBtn.addEventListener('click', () => {
        readDuelSetup();
        state.duelSoloMode = false;
        startBattleRound();
        render();
      });
    }

    const startSoloBtn = document.getElementById('btn-duel-start-solo');
    if (startSoloBtn) {
      startSoloBtn.addEventListener('click', () => {
        readDuelSetup();
        state.duelSoloMode = true;
        startBattleRound();
        render();
      });
    }

    container.querySelectorAll('[data-duel-pick]').forEach((b) => {
      b.addEventListener('click', () => {
        if (state.duelRoundWinner) return;
        const [side, idxRaw] = String(b.getAttribute('data-duel-pick') || '').split(':');
        const round = state.duelRounds[state.duelRoundIdx];
        if (!round) return;
        const opt = round.shuffledOpts[Number(idxRaw)];
        if (!opt) return;

        if (opt.isRight) {
          clearGameTimers();
          state.duelRoundWinner = side;
          if (side === 'left') state.duelLeftScore += 20;
          else state.duelRightScore += 20;
          recordGameOutcome(true, 20);
        } else {
          if (side === 'left') {
            state.duelLeftLocked = true;
            if (state.duelSoloMode) state.duelRoundWinner = 'timeout';
          } else {
            state.duelRightLocked = true;
          }
          recordGameOutcome(false, 0);
          if (!state.duelSoloMode && state.duelLeftLocked && state.duelRightLocked) {
            clearGameTimers();
            state.duelRoundWinner = 'timeout';
          }
        }
        render();
      });
    });

    const nextRoundBtn = document.getElementById('btn-duel-next-round');
    if (nextRoundBtn) {
      nextRoundBtn.addEventListener('click', () => {
        if (state.duelRoundIdx + 1 >= state.duelRounds.length) {
          clearGameTimers();
          state.duelFinished = true;
          playSfx('win');
        } else {
          state.duelRoundIdx += 1;
          state.duelLeftLocked = false;
          state.duelRightLocked = false;
          state.duelRoundWinner = '';
          state.duelTimerLeft = state.duelTimerPerQ;
          startDuelTimer();
        }
        render();
      });
    }

    const abortDuelBtn = document.getElementById('btn-duel-abort');
    if (abortDuelBtn) {
      abortDuelBtn.addEventListener('click', () => {
        clearGameTimers();
        state.duelRunning = false;
        render();
      });
    }

    const replayDuelBtn = document.getElementById('btn-duel-replay');
    if (replayDuelBtn) {
      replayDuelBtn.addEventListener('click', () => {
        startBattleRound();
        render();
      });
    }

    const backSetupDuelBtn = document.getElementById('btn-duel-back-setup');
    if (backSetupDuelBtn) {
      backSetupDuelBtn.addEventListener('click', () => {
        clearGameTimers();
        state.duelRunning = false;
        state.duelFinished = false;
        render();
      });
    }
  }

  render();
};
