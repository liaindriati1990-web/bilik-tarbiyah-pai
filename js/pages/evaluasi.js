/**
 * Halaman Zona Evaluasi (PAIBP Smart Test CBT Native, Pusat E-LKPD, & Upload Tugas Daring)
 */
window.BTD_PAGES = window.BTD_PAGES || {};

window.BTD_PAGES.evaluasi = function renderEvaluasi(container) {
  const {
    escapeHtml,
    safeUrl,
    resolveImageUrl,
    showToast,
    openDocModal,
    openImageLightbox,
    prepareCbtQuestions,
    saveCbtDraft,
    loadCbtDraft,
    clearCbtDraft
  } = window.BTD_UI;
  const api = window.BTD_API;
  const classes = api.state.data.pengaturan.classes || ['X M1', 'X M2'];
  const loggedStu = typeof api.getStudentSession === 'function' ? api.getStudentSession() : null;

  const state = {
    activeTab: 'cbt',
    quizPhase: 'setup', // 'setup' | 'running' | 'result'
    jenjang: 'X',
    bab: '1',
    nisn: loggedStu ? String(loggedStu.nisn || loggedStu.id || '') : '',
    nama: loggedStu ? String(loggedStu.nama || '') : '',
    kelas: loggedStu && loggedStu.kelas ? loggedStu.kelas : (classes[0] || 'X M1'),
    questions: [],
    answers: {},
    currentIndex: 0,
    secondsLeft: 0,
    startedAt: 0,
    endsAt: 0,
    submitting: false,
    timerId: null,
    lastResult: null
  };

  function getDraftKey(nisnVal, namaVal, jenjangVal, babVal) {
    const id = String(nisnVal || namaVal || 'anon').trim().toLowerCase().replace(/\s+/g, '_');
    return `eval_${id}_${jenjangVal}_${babVal}`;
  }

  function persistDraft() {
    if (typeof saveCbtDraft !== 'function' || state.quizPhase !== 'running') return;
    const optOrders = {};
    state.questions.forEach((q) => {
      if (Array.isArray(q._optionOrder)) optOrders[q.id] = q._optionOrder;
    });
    saveCbtDraft(getDraftKey(state.nisn, state.nama, state.jenjang, state.bab), {
      questionIds: state.questions.map((q) => q.id),
      optionOrders: optOrders,
      answers: state.answers,
      currentIndex: state.currentIndex,
      startedAt: state.startedAt,
      endsAt: state.endsAt
    });
  }

  function startCountdown() {
    clearTimer();
    state.timerId = setInterval(() => {
      const timerEl = document.getElementById('cbt-timer-display');
      if (!timerEl) {
        clearTimer();
        return;
      }
      state.secondsLeft = Math.max(0, Math.ceil((state.endsAt - Date.now()) / 1000));
      timerEl.textContent = '⏱️ ' + formatTimer(state.secondsLeft);
      if (state.secondsLeft <= 0) {
        finishQuiz(true);
      }
    }, 1000);
  }

  function clearTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function formatTimer(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function getAvailablePackages() {
    const soal = api.state.data.bankSoal || [];
    const map = {};
    soal.forEach((s) => {
      const key = `${s.jenjang}-${s.bab}`;
      if (!map[key]) {
        const mat = (api.state.data.materi || []).find(
          (m) => m.jenjang === s.jenjang && Number(m.bab) === Number(s.bab)
        );
        map[key] = {
          jenjang: s.jenjang,
          bab: Number(s.bab),
          judul: mat ? mat.judul : `Materi Bab ${s.bab}`,
          count: 0
        };
      }
      map[key].count += 1;
    });
    return Object.values(map).sort((a, b) => a.jenjang.localeCompare(b.jenjang) || a.bab - b.bab);
  }

  function buildSetupMetaState(nisnVal, namaVal, jenjangVal, babVal) {
    const nilaiCfg = typeof api.getNilaiConfig === 'function' ? api.getNilaiConfig() : { kktp: 75, cbtMaxAttempts: 2, cbtShuffle: true };
    const idKey = nisnVal || namaVal;
    const attStatus = idKey && typeof api.getCbtAttemptStatus === 'function'
      ? api.getCbtAttemptStatus({ nisn: nisnVal || namaVal, jenjang: jenjangVal, bab: babVal })
      : { attemptsCount: 0, limit: nilaiCfg.cbtMaxAttempts, canTake: true, bestScore: null };
    const draftKey = getDraftKey(nisnVal, namaVal, jenjangVal, babVal);
    const rawDraft = idKey && typeof loadCbtDraft === 'function' ? loadCbtDraft(draftKey) : null;
    let validDraft = null;
    if (rawDraft && Array.isArray(rawDraft.questionIds) && rawDraft.questionIds.length) {
      if (Number(rawDraft.endsAt || 0) > Date.now()) validDraft = rawDraft;
      else if (typeof clearCbtDraft === 'function') clearCbtDraft(draftKey);
    }
    const remSec = validDraft ? Math.max(1, Math.ceil((Number(validDraft.endsAt) - Date.now()) / 1000)) : 0;
    const html = `
      ${idKey
        ? `<div class="callout callout-emerald" style="font-size:13px;">
             <strong>Status Percobaan:</strong> ${attStatus.attemptsCount} / ${attStatus.limit} kali${attStatus.bestScore !== null ? ` • Skor Terbaik: <strong>${attStatus.bestScore}</strong>` : ''} • KKTP ${nilaiCfg.kktp}${nilaiCfg.cbtShuffle ? ' • 🔀 Acak Soal &amp; Opsi' : ''}
           </div>`
        : ''
      }
      ${!attStatus.canTake
        ? `<div class="callout" style="font-size:13px;background:var(--rose-50);border-color:#fecdd3;">
             <strong>🔒 Batas Percobaan Tercapai (${attStatus.attemptsCount}/${attStatus.limit}):</strong> Hubungi Guru PAIBP untuk membuka akses remidial melalui panel Admin.
           </div>`
        : ''
      }
      ${validDraft && attStatus.canTake
        ? `<div class="callout callout-gold" style="font-size:13px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
             <div>
               <strong>💾 Sesi Ujian Belum Selesai Ditemukan!</strong><br/>
               <span>Terjawab ${Object.keys(validDraft.answers || {}).length} soal • Sisa ${formatTimer(remSec)}</span>
             </div>
             <button type="button" class="btn btn-gold btn-sm" id="btn-cbt-resume">▶️ Lanjutkan Ujian</button>
           </div>`
        : ''
      }
    `;
    return { canTake: attStatus.canTake, html };
  }

  function render() {
    const tabs = [
      { id: 'cbt', label: '📝 PAIBP Smart Test (CBT)' },
      { id: 'lkpd', label: '📄 Pusat E-LKPD' },
      { id: 'upload', label: '📤 Upload Tugas Daring' }
    ];

    let bodyHtml = '';

    if (state.activeTab === 'cbt') {
      if (state.quizPhase === 'setup') {
        const packages = getAvailablePackages();
        if (packages.length && !packages.some((p) => p.jenjang === state.jenjang && String(p.bab) === String(state.bab))) {
          state.jenjang = packages[0].jenjang;
          state.bab = String(packages[0].bab);
        }
        const metaInfo = buildSetupMetaState(state.nisn, state.nama, state.jenjang, state.bab);
        bodyHtml = `
          <div class="grid grid-2">
            <div class="card">
              <span class="tag tag-emerald">Asesmen Interaktif Native</span>
              <h2 style="margin:10px 0 8px;">Mulai PAIBP Smart Test</h2>
              <p style="margin:0 0 16px;color:var(--slate-600);font-size:13.8px;">
                Kerjakan evaluasi langsung di halaman ini tanpa berpindah Google Form. Nilai, kunci jawaban &amp; pembahasan diproses aman oleh server setelah pengumpulan.
              </p>

              <form id="form-cbt-setup" class="form-grid">
                <div class="field autocomplete-wrap">
                  <label for="cbt-nama">Nama Lengkap / NISN Siswa</label>
                  <input id="cbt-nama" class="input" required placeholder="Ketik beberapa huruf nama atau NISN..." value="${escapeHtml(state.nama)}" autocomplete="off" />
                  <input type="hidden" id="cbt-nisn" value="${escapeHtml(state.nisn || '')}" />
                  <div id="cbt-ac-list" class="autocomplete-list" hidden></div>
                  <span id="cbt-ac-badge" class="student-verified-pill" hidden></span>
                </div>
                <div class="form-row-2">
                  <div class="field">
                    <label for="cbt-kelas">Kelas</label>
                    <select id="cbt-kelas" class="select">
                      ${classes.map((c) => `<option value="${escapeHtml(c)}" ${state.kelas === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}
                    </select>
                  </div>
                  <div class="field">
                    <label for="cbt-paket">Paket Soal (Jenjang &amp; Bab)</label>
                    <select id="cbt-paket" class="select">
                      ${packages
            .map(
              (p) => `<option value="${escapeHtml(p.jenjang)}|${escapeHtml(p.bab)}" ${state.jenjang === p.jenjang && String(state.bab) === String(p.bab) ? 'selected' : ''}>
                            Kelas ${escapeHtml(p.jenjang)} • Bab ${escapeHtml(p.bab)} (${p.count} soal)
                          </option>`
            )
            .join('')}
                    </select>
                  </div>
                </div>
                <div id="cbt-attempt-draft-box">${metaInfo.html}</div>
                <button type="submit" id="btn-cbt-start-submit" class="btn btn-primary" ${packages.length && metaInfo.canTake ? '' : 'disabled'}>
                  ${metaInfo.canTake ? '🚀 Mulai Kerjakan Sekarang' : '🔒 Batas Percobaan Tercapai'}
                </button>
              </form>
            </div>

            <div class="card">
              <h3 style="margin:0 0 12px;">📚 Paket Soal Tersedia</h3>
              <div style="display:flex;flex-direction:column;gap:10px;">
                ${packages
            .map(
              (p) => `<div class="callout" style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
                      <div>
                        <span class="tag tag-gold">Kelas ${escapeHtml(p.jenjang)} • Bab ${escapeHtml(p.bab)}</span>
                        <div style="font-weight:700;font-size:14px;margin-top:4px;">${escapeHtml(p.judul)}</div>
                      </div>
                      <span class="tag tag-emerald">${p.count} Soal</span>
                    </div>`
            )
            .join('')}
              </div>
              <div class="callout callout-emerald" style="margin-top:14px;font-size:13px;">
                <strong>Tips Kejujuran:</strong> Waktu pengerjaan adalah 2 menit per butir soal. Jawablah dengan jujur karena Allah Maha Melihat (<em>Muraqabah</em>). Jawaban tersimpan otomatis di perangkat bila jaringan terganggu.
              </div>
            </div>
          </div>
        `;
      } else if (state.quizPhase === 'running') {
        const q = state.questions[state.currentIndex];
        const letters = ['A', 'B', 'C', 'D', 'E'];
        const answeredCount = Object.keys(state.answers).length;
        const displayOpts = Array.isArray(q._displayOpsi) && q._displayOpsi.length ? q._displayOpsi : (q.opsi || []);

        bodyHtml = `
          <div class="quiz-header-bar">
            <div>
              <strong>${escapeHtml(state.nama)}</strong> (${escapeHtml(state.kelas)}) • Kelas ${escapeHtml(state.jenjang)} Bab ${escapeHtml(state.bab)}
              <div style="font-size:12.5px;color:#a7f3d0;">Terjawab ${answeredCount} dari ${state.questions.length} soal • 💾 Tersimpan otomatis</div>
            </div>
            <div class="quiz-timer" id="cbt-timer-display">⏱️ ${formatTimer(state.secondsLeft)}</div>
          </div>

          <div class="grid quiz-split-grid">
            <div class="card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
                <span class="tag tag-emerald">Soal ${state.currentIndex + 1} / ${state.questions.length}</span>
                <span class="tag tag-gold">${escapeHtml(q.level || 'HOTS')}</span>
              </div>
              ${safeUrl(q.gambarUrl)
            ? `<div class="quiz-question-img-wrap">
                      <img src="${escapeHtml(resolveImageUrl(q.gambarUrl))}" alt="Gambar Soal #${state.currentIndex + 1}" data-soal-zoom="${escapeHtml(q.gambarUrl)}" data-zoom-title="Gambar Soal #${state.currentIndex + 1}" title="Klik untuk memperbesar gambar" />
                      <div style="margin-top:4px;"><small style="color:var(--slate-500);">🔍 Klik gambar untuk memperbesar</small></div>
                    </div>`
            : ''
          }
              <h3 style="margin:0 0 18px;font-size:17px;line-height:1.5;color:var(--slate-900);">${escapeHtml(q.pertanyaan)}</h3>

              <div style="display:flex;flex-direction:column;gap:10px;">
                ${displayOpts
            .map((opt, displayIdx) => {
              const origIdx = Array.isArray(q._optionOrder) && q._optionOrder[displayIdx] !== undefined ? q._optionOrder[displayIdx] : displayIdx;
              const isSelected = state.answers[q.id] === origIdx;
              return `<button type="button" class="quiz-option ${isSelected ? 'selected' : ''}" data-pick-opt="${origIdx}">
                      <span class="quiz-option-letter">${letters[displayIdx] || displayIdx + 1}</span>
                      <span style="text-align:left;">${escapeHtml(opt)}</span>
                    </button>`;
            })
            .join('')}
              </div>

              <div style="display:flex;justify-content:space-between;gap:10px;margin-top:20px;flex-wrap:wrap;">
                <button type="button" class="btn btn-outline" id="btn-cbt-prev" ${state.currentIndex === 0 ? 'disabled' : ''}>← Sebelumnya</button>
                ${state.currentIndex < state.questions.length - 1
            ? `<button type="button" class="btn btn-primary" id="btn-cbt-next">Selanjutnya →</button>`
            : `<button type="button" class="btn btn-gold" id="btn-cbt-finish" ${state.submitting ? 'disabled' : ''}>${state.submitting ? '⏳ Menilai...' : '✅ Selesai &amp; Kumpulkan'}</button>`
          }
              </div>
            </div>

            <div class="card">
              <h4 style="margin:0 0 10px;">Navigasi Nomor</h4>
              <div class="quiz-nav-dots" style="margin-bottom:16px;">
                ${state.questions
            .map((item, idx) => {
              const cls =
                idx === state.currentIndex
                  ? 'current'
                  : state.answers[item.id] !== undefined
                    ? 'answered'
                    : '';
              return `<button type="button" class="quiz-dot ${cls}" data-jump-q="${idx}">${idx + 1}</button>`;
            })
            .join('')}
              </div>
              <button type="button" class="btn btn-gold btn-block" id="btn-cbt-finish-side" ${state.submitting ? 'disabled' : ''}>${state.submitting ? '⏳ Memproses Nilai...' : 'Kumpulkan Jawaban'}</button>
            </div>
          </div>
        `;
      } else if (state.quizPhase === 'result' && state.lastResult) {
        const res = state.lastResult;
        const letters = ['A', 'B', 'C', 'D', 'E'];
        const nilaiCfg = typeof api.getNilaiConfig === 'function' ? api.getNilaiConfig() : { kktp: 75 };
        const kktpVal = Number(nilaiCfg.kktp || 75);
        const predikat =
          res.skor >= 90 ? 'Mumtaz (Sangat Baik)' : res.skor >= kktpVal ? 'Jayyid (Tuntas)' : 'Perlu Penguatan';
        const reviewItems = Array.isArray(res.review) && res.review.length
          ? res.review
          : state.questions.map((q) => {
            const pickedVal = state.answers[q.id];
            const corrVal = q.kunci !== undefined && q.kunci !== '' ? Number(q.kunci) : null;
            return {
              id: q.id,
              pertanyaan: q.pertanyaan,
              gambarUrl: q.gambarUrl,
              opsi: q.opsi || [],
              picked: pickedVal !== undefined ? pickedVal : null,
              kunci: corrVal,
              pembahasan: q.pembahasan || '',
              isRight: corrVal !== null && pickedVal === corrVal
            };
          });

        bodyHtml = `
          <div class="card" style="margin-bottom:20px;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;">
              <div>
                <span class="tag tag-emerald">Hasil PAIBP Smart Test</span>
                <h2 style="margin:8px 0 4px;">${escapeHtml(res.nama)} — ${escapeHtml(res.kelas)}</h2>
                <p style="margin:0;color:var(--slate-600);">
                  Kelas ${escapeHtml(res.jenjang)} Bab ${escapeHtml(res.bab)} • Waktu: ${res.waktuDetik} detik • Status: <strong>${predikat}</strong> (KKTP ${kktpVal})
                </p>
              </div>
              <div style="text-align:center;padding:14px 24px;border-radius:16px;background:var(--emerald-900);color:#fff;">
                <div style="font-size:12px;color:#a7f3d0;">SKOR AKHIR</div>
                <div style="font-size:34px;font-weight:800;line-height:1.1;">${res.skor}</div>
                <div style="font-size:12.5px;color:#fde68a;">Benar ${res.benar} / ${res.totalSoal}</div>
              </div>
            </div>
            <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="btn-cbt-retry">🔄 Kerjakan Paket Lain</button>
              <a href="#amaliyah" class="btn btn-gold">🌟 Lanjut ke Jurnal Amaliyah</a>
            </div>
          </div>

          <div class="card">
            <h3 style="margin:0 0 14px;">📖 Pembahasan Soal &amp; Umpan Balik</h3>
            <div style="display:flex;flex-direction:column;gap:14px;">
              ${reviewItems
            .map((rev, idx) => {
              const opsiList = Array.isArray(rev.opsi) ? rev.opsi : [];
              const picked = rev.picked !== null && rev.picked !== undefined ? Number(rev.picked) : undefined;
              const correct = rev.kunci !== null && rev.kunci !== undefined && rev.kunci !== '' ? Number(rev.kunci) : null;
              const isRight = Boolean(rev.isRight);
              return `<div class="callout ${isRight ? 'callout-emerald' : ''}" style="${isRight ? '' : 'background:var(--rose-50);border-color:#fecdd3;'}">
                    <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px;">
                      <strong>Soal #${idx + 1}</strong>
                      <span class="tag ${isRight ? 'tag-emerald' : 'tag-rose'}">${isRight ? '✓ Benar' : '✕ Perlu Review'}</span>
                    </div>
                    ${safeUrl(rev.gambarUrl)
                  ? `<div class="quiz-question-img-wrap" style="margin-bottom:8px;">
                            <img src="${escapeHtml(resolveImageUrl(rev.gambarUrl))}" alt="Gambar Soal #${idx + 1}" style="max-height:170px;" data-soal-zoom="${escapeHtml(rev.gambarUrl)}" data-zoom-title="Gambar Soal #${idx + 1}" />
                          </div>`
                  : ''
                }
                    <p style="margin:0 0 8px;font-weight:600;">${escapeHtml(rev.pertanyaan)}</p>
                    <p style="margin:0 0 4px;font-size:13.5px;">
                      Jawaban Anda: <strong>${picked !== undefined && opsiList[picked] !== undefined ? letters[picked] + '. ' + escapeHtml(opsiList[picked]) : 'Tidak dijawab'}</strong>
                      ${correct !== null && opsiList[correct] !== undefined ? `<br/>Kunci Jawaban: <strong>${letters[correct]}. ${escapeHtml(opsiList[correct])}</strong>` : ''}
                    </p>
                    ${rev.pembahasan
                  ? `<p style="margin:6px 0 0;font-size:13.5px;color:var(--slate-700);"><strong>Pembahasan:</strong> ${escapeHtml(rev.pembahasan)}</p>`
                  : ''
                }
                  </div>`;
            })
            .join('')}
            </div>
          </div>
        `;
      }
    } else if (state.activeTab === 'lkpd') {
      const navSafe = (window.BTD_UI && window.BTD_UI.safeNavUrl) || safeUrl;
      const lkpdMateri = (api.state.data.materi || []).filter((m) => navSafe(m.lkpdUrl));
      bodyHtml = `
        <div class="grid grid-2">
          ${lkpdMateri
          .map(
            (m) => `<div class="card">
                <span class="tag tag-emerald">Kelas ${escapeHtml(m.jenjang)} • Bab ${escapeHtml(m.bab)}</span>
                <h3 style="margin:10px 0 8px;">E-LKPD: ${escapeHtml(m.judul)}</h3>
                <p style="margin:0 0 14px;font-size:13.5px;color:var(--slate-600);">${escapeHtml(m.ringkasan)}</p>
                <div style="display:flex;gap:10px;flex-wrap:wrap;">
                  <button type="button" class="btn btn-primary btn-sm" data-preview-lkpd="${escapeHtml(m.lkpdUrl)}" data-title="E-LKPD Kelas ${escapeHtml(m.jenjang)} Bab ${escapeHtml(m.bab)}">📄 Pratinjau LKPD</button>
                  <a href="${escapeHtml(m.lkpdUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Buka di Drive ↗</a>
                </div>
              </div>`
          )
          .join('')}
          <div class="card callout-gold">
            <span class="tag tag-gold">Petunjuk Pengerjaan</span>
            <h3 style="margin:10px 0 8px;">Cara Mengumpulkan Hasil LKPD</h3>
            <ol style="margin:0;padding-left:18px;font-size:13.8px;color:var(--slate-700);display:flex;flex-direction:column;gap:6px;">
              <li>Buka E-LKPD sesuai jenjang kelas Anda dan pahami instruksi kerja.</li>
              <li>Kerjakan di buku tulis/file digital lalu foto atau simpan dengan jelas (maks. 2 MB bila upload langsung).</li>
              <li>Kumpulkan melalui tab <strong>Upload Tugas Daring</strong> di halaman ini agar terekam di Google Drive &amp; Sheets guru.</li>
            </ol>
          </div>
        </div>
      `;
    } else if (state.activeTab === 'upload') {
      bodyHtml = `
        <div class="grid grid-2">
          <div class="card">
            <span class="tag tag-emerald">Formulir Tugas PAI-BP Native</span>
            <h2 style="margin:10px 0 8px;">Upload Tugas Pembelajaran Daring</h2>
            <p style="margin:0 0 16px;color:var(--slate-600);font-size:13.5px;">
              Anda dapat mengunggah file gambar/PDF secara langsung (otomatis disimpan ke Google Drive guru saat Apps Script aktif) atau menempelkan tautan Google Drive / Canva.
            </p>
            <form id="form-upload-tugas" class="form-grid">
              <div class="form-row-2">
                <div class="field autocomplete-wrap">
                  <label for="tgs-nama">Nama / NISN Siswa</label>
                  <input id="tgs-nama" class="input" required placeholder="Ketik nama atau NISN..." autocomplete="off" />
                  <input type="hidden" id="tgs-nisn" />
                  <div id="tgs-ac-list" class="autocomplete-list" hidden></div>
                  <span id="tgs-ac-badge" class="student-verified-pill" hidden></span>
                </div>
                <div class="field">
                  <label for="tgs-kelas">Kelas</label>
                  <select id="tgs-kelas" class="select" required>
                    ${classes.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('')}
                  </select>
                </div>
              </div>

              <div class="form-row-2">
                <div class="field">
                  <label for="tgs-bab">Bab / Materi PAI</label>
                  <input id="tgs-bab" class="input" required placeholder="Misal: Bab 1 Kelas X - Etos Kerja" />
                </div>
                <div class="field">
                  <label for="tgs-jenis">Jenis Tugas</label>
                  <select id="tgs-jenis" class="select">
                    <option>LKPD / Latihan Tertulis</option>
                    <option>Infografis / Poster Islami</option>
                    <option>Video Praktik Ibadah / Hafalan</option>
                    <option>Rangkuman / Peta Konsep</option>
                  </select>
                </div>
              </div>

              <div class="field">
                <label for="tgs-file">Pilih File Gambar/PDF (Opsional, Maks. 2 MB)</label>
                <input id="tgs-file" type="file" class="input" accept="image/*,.pdf" />
                <span class="hint">Format nama otomatis: TugasPAIBP_Kelas_Nama</span>
              </div>

              <div class="field">
                <label for="tgs-link">Atau Tempel Tautan Tugas (Google Drive / Canva / YouTube)</label>
                <input id="tgs-link" type="url" class="input" placeholder="https://drive.google.com/..." />
              </div>

              <div class="field">
                <label for="tgs-catatan">Catatan Tambahan</label>
                <input id="tgs-catatan" class="input" placeholder="Keterangan singkat tugas..." />
              </div>

              <button type="submit" class="btn btn-primary">📤 Kirim Tugas Sekarang</button>
            </form>
          </div>

          <div class="card">
            <h3 style="margin:0 0 12px;">📋 Panduan Pengumpulan &amp; Karakter Hebat</h3>
            <ol style="margin:0 0 16px;padding-left:18px;font-size:13.8px;color:var(--slate-700);display:flex;flex-direction:column;gap:6px;">
              <li>Pastikan gambar/dokumen terbaca jelas dan tidak buram.</li>
              <li>Jika memakai tautan Google Drive, ubah akses menjadi <em>Anyone with the link can view</em>.</li>
              <li>Kirimkan hasil karya orisinal milik sendiri sebagai bukti amanah dan kejujuran.</li>
            </ol>
            <div class="callout callout-emerald">
              <strong>Tips Karakter Hebat:</strong> "Berlombalah dalam kebaikan (<em>fastabiqul khairat</em>) — kumpulkan tugas sebelum tenggat waktu tanpa menunda!"
            </div>
          </div>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="page-banner">
        <div class="container page-banner-inner">
          <div>
            <span class="eyebrow">Asesmen Formatif, Sumatif, &amp; Portofolio</span>
            <h1>Zona Evaluasi PAI-BP</h1>
            <p>Uji pemahaman melalui PAIBP Smart Test, kerjakan E-LKPD, dan kumpulkan tugas secara terpadu.</p>
          </div>
        </div>
      </div>

      <div class="container">
        <div class="tabs">
          ${tabs
        .map(
          (t) => `<button type="button" class="tab-btn ${state.activeTab === t.id ? 'active' : ''}" data-eval-tab="${t.id}">
                ${escapeHtml(t.label)}
              </button>`
        )
        .join('')}
        </div>
        ${bodyHtml}
      </div>
    `;

    container.querySelectorAll('[data-eval-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        clearTimer();
        state.activeTab = btn.getAttribute('data-eval-tab');
        state.quizPhase = 'setup';
        render();
      });
    });

    bindEvents();
  }

  async function finishQuiz(autoSubmitted = false) {
    if (state.submitting) return;
    state.submitting = true;
    clearTimer();

    const finBtn = document.getElementById('btn-cbt-finish');
    const finSideBtn = document.getElementById('btn-cbt-finish-side');
    [finBtn, finSideBtn].forEach((b) => {
      if (b) {
        b.disabled = true;
        b.innerHTML = '<span class="spinner-inline dark"></span> Mengoreksi &amp; Menyimpan...';
      }
    });

    const total = state.questions.length;
    const waktuDetik = Math.max(1, Math.round((Date.now() - state.startedAt) / 1000));

    const payload = {
      nisn: state.nisn || '',
      nama: state.nama,
      kelas: state.kelas,
      jenjang: state.jenjang,
      bab: Number(state.bab),
      questionIds: state.questions.map((q) => q.id),
      answers: Object.assign({}, state.answers),
      totalSoal: total,
      waktuDetik
    };

    try {
      const res = await api.submitEvaluasi(payload);
      if (typeof clearCbtDraft === 'function') {
        clearCbtDraft(getDraftKey(state.nisn, state.nama, state.jenjang, state.bab));
      }
      const rec = res && res.record ? res.record : {};
      state.lastResult = Object.assign({}, payload, rec, {
        review: (res && Array.isArray(res.review)) ? res.review : []
      });
      state.quizPhase = 'result';
      state.submitting = false;
      showToast(
        (autoSubmitted ? 'Waktu habis! ' : '') +
        (res && res.mode === 'live'
          ? 'Nilai Smart Test dikoreksi server & tersimpan ke Google Sheets!'
          : 'Nilai Smart Test tercatat (Mode Demo Lokal).')
      );
      render();
    } catch (err) {
      state.submitting = false;
      showToast('Gagal mengirim nilai ke server: ' + (err && err.message ? err.message : err), 'error');
      render();
    }
  }

  function refreshSetupMetaBox() {
    const metaBox = document.getElementById('cbt-attempt-draft-box');
    const startBtn = document.getElementById('btn-cbt-start-submit');
    const namaEl = document.getElementById('cbt-nama');
    const nisnEl = document.getElementById('cbt-nisn');
    const paketEl = document.getElementById('cbt-paket');
    if (!metaBox || !paketEl || !paketEl.value) return;
    const [j, b] = paketEl.value.split('|');
    const nisnVal = nisnEl ? nisnEl.value.trim() : '';
    const namaVal = namaEl ? namaEl.value.trim() : '';
    state.nisn = nisnVal;
    state.nama = namaVal;
    state.jenjang = j;
    state.bab = b;
    const info = buildSetupMetaState(nisnVal, namaVal, j, b);
    metaBox.innerHTML = info.html;
    if (startBtn) {
      startBtn.disabled = !info.canTake;
      startBtn.textContent = info.canTake ? '🚀 Mulai Kerjakan Sekarang' : '🔒 Batas Percobaan Tercapai';
    }
    bindResumeButton();
  }

  function bindResumeButton() {
    const resumeBtn = document.getElementById('btn-cbt-resume');
    if (!resumeBtn) return;
    resumeBtn.addEventListener('click', () => {
      const namaEl = document.getElementById('cbt-nama');
      const nisnEl = document.getElementById('cbt-nisn');
      const kelasEl = document.getElementById('cbt-kelas');
      const paketEl = document.getElementById('cbt-paket');
      if (namaEl) state.nama = namaEl.value.trim();
      if (nisnEl) state.nisn = nisnEl.value.trim();
      if (kelasEl) state.kelas = kelasEl.value;
      if (paketEl && paketEl.value) {
        const [j, b] = paketEl.value.split('|');
        state.jenjang = j;
        state.bab = b;
      }
      const draft = typeof loadCbtDraft === 'function'
        ? loadCbtDraft(getDraftKey(state.nisn, state.nama, state.jenjang, state.bab))
        : null;
      const bank = (api.state.data.bankSoal || []).filter(
        (s) => s.jenjang === state.jenjang && Number(s.bab) === Number(state.bab)
      );
      if (!draft || !bank.length) {
        showToast('Sesi tersimpan tidak ditemukan.', 'warning');
        return;
      }
      state.questions = typeof prepareCbtQuestions === 'function'
        ? prepareCbtQuestions(bank, {
          shuffle: false,
          savedOrderIds: draft.questionIds,
          savedOptionOrders: draft.optionOrders
        })
        : bank;
      if (!state.questions.length) {
        showToast('Daftar soal pada sesi tersimpan sudah berubah.', 'warning');
        return;
      }
      state.answers = draft.answers && typeof draft.answers === 'object' ? Object.assign({}, draft.answers) : {};
      state.currentIndex = Math.min(Math.max(0, Number(draft.currentIndex || 0)), state.questions.length - 1);
      state.startedAt = Number(draft.startedAt || Date.now());
      state.endsAt = Number(draft.endsAt || (Date.now() + 60000));
      state.secondsLeft = Math.max(1, Math.ceil((state.endsAt - Date.now()) / 1000));
      state.submitting = false;
      state.quizPhase = 'running';
      startCountdown();
      render();
      showToast('Melanjutkan sesi ujian terakhir.');
    });
  }

  function bindEvents() {
    if (state.quizPhase === 'running' && state.endsAt > 0 && !state.timerId) {
      startCountdown();
    }
    bindResumeButton();

    if (window.BTD_UI.setupStudentAutocomplete) {
      window.BTD_UI.setupStudentAutocomplete({
        inputId: 'cbt-nama',
        listId: 'cbt-ac-list',
        badgeId: 'cbt-ac-badge',
        kelasSelectId: 'cbt-kelas',
        nisnHiddenId: 'cbt-nisn',
        onSelect: () => refreshSetupMetaBox()
      });
      window.BTD_UI.setupStudentAutocomplete({
        inputId: 'tgs-nama',
        listId: 'tgs-ac-list',
        badgeId: 'tgs-ac-badge',
        kelasSelectId: 'tgs-kelas',
        nisnHiddenId: 'tgs-nisn'
      });
    }

    const paketSelect = document.getElementById('cbt-paket');
    const namaInput = document.getElementById('cbt-nama');
    if (paketSelect) paketSelect.addEventListener('change', refreshSetupMetaBox);
    if (namaInput) namaInput.addEventListener('change', refreshSetupMetaBox);

    const setupForm = document.getElementById('form-cbt-setup');
    if (setupForm) {
      setupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        state.nama = document.getElementById('cbt-nama').value.trim();
        state.nisn = (document.getElementById('cbt-nisn') && document.getElementById('cbt-nisn').value.trim()) || '';
        state.kelas = document.getElementById('cbt-kelas').value;
        const [jenjang, bab] = document.getElementById('cbt-paket').value.split('|');
        state.jenjang = jenjang;
        state.bab = bab;
        const bank = (api.state.data.bankSoal || []).filter(
          (s) => s.jenjang === jenjang && Number(s.bab) === Number(bab)
        );
        if (!bank.length) {
          showToast('Belum ada soal untuk paket ini.', 'warning');
          return;
        }
        const idKey = state.nisn || state.nama;
        if (idKey && typeof api.getCbtAttemptStatus === 'function') {
          const att = api.getCbtAttemptStatus({ nisn: state.nisn || state.nama, jenjang, bab });
          if (!att.canTake) {
            showToast('Batas percobaan evaluasi untuk bab ini telah tercapai.', 'warning');
            return;
          }
        }
        const cfg = typeof api.getNilaiConfig === 'function' ? api.getNilaiConfig() : { cbtShuffle: true };
        state.questions = typeof prepareCbtQuestions === 'function'
          ? prepareCbtQuestions(bank, { shuffle: cfg.cbtShuffle !== false })
          : bank;
        state.answers = {};
        state.currentIndex = 0;
        state.submitting = false;
        state.startedAt = Date.now();
        state.secondsLeft = state.questions.length * 120;
        state.endsAt = state.startedAt + state.secondsLeft * 1000;
        state.quizPhase = 'running';

        persistDraft();
        startCountdown();
        render();
      });
    }

    container.querySelectorAll('[data-pick-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = state.questions[state.currentIndex];
        if (!q) return;
        state.answers[q.id] = Number(btn.getAttribute('data-pick-opt'));
        persistDraft();
        render();
      });
    });

    container.querySelectorAll('[data-jump-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.currentIndex = Number(btn.getAttribute('data-jump-q'));
        persistDraft();
        render();
      });
    });

    const prevBtn = document.getElementById('btn-cbt-prev');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (state.currentIndex > 0) {
          state.currentIndex -= 1;
          persistDraft();
          render();
        }
      });
    }

    const nextBtn = document.getElementById('btn-cbt-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (state.currentIndex < state.questions.length - 1) {
          state.currentIndex += 1;
          persistDraft();
          render();
        }
      });
    }

    const finBtn = document.getElementById('btn-cbt-finish');
    const finSideBtn = document.getElementById('btn-cbt-finish-side');
    [finBtn, finSideBtn].forEach((b) => {
      if (b) b.addEventListener('click', () => finishQuiz(false));
    });

    const retryBtn = document.getElementById('btn-cbt-retry');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        state.quizPhase = 'setup';
        render();
      });
    }

    container.querySelectorAll('[data-soal-zoom]').forEach((imgEl) => {
      imgEl.addEventListener('click', () => {
        openImageLightbox(
          imgEl.getAttribute('data-zoom-title') || 'Gambar Soal',
          imgEl.getAttribute('data-soal-zoom') || ''
        );
      });
    });

    container.querySelectorAll('[data-preview-lkpd]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openDocModal(btn.getAttribute('data-title'), btn.getAttribute('data-preview-lkpd'));
      });
    });

    const uploadForm = document.getElementById('form-upload-tugas');
    if (uploadForm) {
      uploadForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fileInput = document.getElementById('tgs-file');
        const linkInput = document.getElementById('tgs-link').value.trim();
        const nama = document.getElementById('tgs-nama').value.trim();
        const kelas = document.getElementById('tgs-kelas').value;
        const bab = document.getElementById('tgs-bab').value.trim();
        const jenisTugas = document.getElementById('tgs-jenis').value;
        const catatan = document.getElementById('tgs-catatan').value.trim();
        const file = fileInput.files && fileInput.files[0];

        if (!file && !linkInput) {
          showToast('Pilih file untuk diunggah atau tempelkan tautan tugas.', 'warning');
          return;
        }
        if (file && file.size > 2 * 1024 * 1024) {
          showToast('Ukuran file melebihi 2 MB. Kompres atau gunakan tautan Google Drive.', 'warning');
          return;
        }

        const submitBtn = uploadForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;

        try {
          let fileBase64 = '';
          let fileMime = '';
          let fileName = '';
          if (file) {
            fileMime = file.type || 'application/octet-stream';
            const ext = (file.name.split('.').pop() || 'dat').toLowerCase();
            fileName = `TugasPAIBP_${kelas.replace(/\s+/g, '')}_${nama.replace(/\s+/g, '_')}.${ext}`;
            fileBase64 = await new Promise((resolve, reject) => {
              const reader = new FileReader();
              reader.onload = () => {
                const resStr = String(reader.result || '');
                resolve(resStr.includes(',') ? resStr.split(',')[1] : resStr);
              };
              reader.onerror = reject;
              reader.readAsDataURL(file);
            });
          }

          const nisn = (document.getElementById('tgs-nisn') && document.getElementById('tgs-nisn').value) || '';
          const res = await api.submitTugas({
            nisn,
            nama,
            kelas,
            bab,
            jenisTugas,
            fileUrl: linkInput || (fileName ? 'Disimpan lokal / Drive: ' + fileName : ''),
            fileBase64,
            fileMime,
            fileName,
            catatan
          });
          showToast(
            res.mode === 'live'
              ? 'Tugas berhasil diunggah ke Google Drive & dicatat di Sheets!'
              : 'Tugas tercatat dalam Mode Demo Lokal.'
          );
          uploadForm.reset();
        } catch (err) {
          showToast('Gagal mengunggah tugas: ' + err.message, 'error');
        } finally {
          submitBtn.disabled = false;
        }
      });
    }
  }

  render();
};
