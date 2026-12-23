(() => {
  const BASE_STORAGE_KEY = "developex-running-v2";
  const SESSIONS_TABLE = "developex_running_sessions";
  const PROFILES_TABLE = "developex_runner_profiles";
  const ITALY = [41.9, 12.5];
  const RING_CIRCUMFERENCE = 2 * Math.PI * 26;
  const MAX_GPS_ACCURACY_M = 50;
  const GPS_GAP_MS = 30000;
  const MAX_RUNNING_SPEED_MPS = 12.5;

  const $ = (id) => document.getElementById(id);

  const authBanner = $("running-auth-banner");
  const authTitle = $("running-auth-title");
  const authDesc = $("running-auth-desc");
  const authCta = $("running-auth-cta");

  const toastEl = $("running-milestone-toast");
  const toastBadge = $("running-toast-badge");
  const toastTitle = $("running-toast-title");
  const toastQuote = $("running-toast-quote");
  const toastClose = $("running-toast-close");

  const voiceBtn = $("running-voice-toggle");
  const voiceLabel = $("running-voice-label");
  const statusEl = $("running-status");

  const distanceEl = $("running-distance");
  const nextKmLabel = $("running-next-km-label");
  const kmProgressBar = $("running-km-progress-bar");
  const durationEl = $("running-duration");
  const caloriesEl = $("running-calories");
  const kcalNoteEl = $("running-kcal-note");
  const paceEl = $("running-pace");
  const speedEl = $("running-speed");
  const maxSpeedEl = $("running-max-speed");
  const liveQuoteEl = $("running-live-quote");

  const gpsEl = $("running-gps-indicator");
  const recenterBtn = $("running-recenter");
  const clearPreviewBtn = $("running-clear-preview");
  const mapEl = $("running-map");

  const startBtn = $("running-start");
  const pauseBtn = $("running-pause");
  const resumeBtn = $("running-resume");
  const stopBtn = $("running-stop");
  const messageEl = $("running-message");

  const splitsPanel = $("running-splits-panel");
  const splitsList = $("running-splits-list");

  const weekDistanceEl = $("running-week-distance");
  const weekTargetEl = $("running-week-target");
  const goalRingEl = $("running-goal-ring");
  const goalPercentEl = $("running-goal-percent");
  const goalCaptionEl = $("running-goal-caption");

  const totalDistanceEl = $("running-total-distance");
  const totalCaloriesEl = $("running-total-calories");
  const totalSessionsEl = $("running-total-sessions");
  const totalTimeEl = $("running-total-time");
  const bestDistanceEl = $("running-best-distance");
  const bestPaceEl = $("running-best-pace");
  const bestSpeedEl = $("running-best-speed");

  const profileForm = $("running-profile-form");
  const weightInput = $("running-weight");
  const weeklyGoalInput = $("running-weekly-goal");
  const monthlyGoalInput = $("running-monthly-goal");
  const singleGoalInput = $("running-single-goal");
  const paceGoalInput = $("running-pace-goal");
  const displayNameInput = $("running-display-name");
  const showLeaderboardInput = $("running-show-leaderboard");
  const profileHint = $("running-profile-hint");

  const historyCountEl = $("running-history-count");
  const historyEl = $("running-history-list");

  const milestoneCounterEl = $("running-milestone-counter");
  const milestonesGridEl = $("running-milestones-grid");

  const summaryModal = $("run-summary-modal");
  const summaryClose = $("run-summary-close");
  const summaryTitle = $("run-summary-title");
  const summaryQuote = $("run-summary-quote");
  const modalKm = $("modal-run-km");
  const modalTime = $("modal-run-time");
  const modalKcal = $("modal-run-kcal");
  const modalPace = $("modal-run-pace");
  const modalUnlockedWrap = $("modal-run-unlocked");
  const modalUnlockedList = $("modal-run-unlocked-list");
  const modalSplitsWrap = $("modal-run-splits");
  const modalSplitsList = $("modal-run-splits-list");
  const summaryForm = $("run-summary-form");
  const modalTitleInput = $("modal-run-title");
  const modalNotesInput = $("modal-run-notes");
  const modalViewRouteBtn = $("modal-run-view-route");
  const countdownEl = $("running-countdown");
  const countdownNumberEl = $("running-countdown-number");
  const fullscreenEl = $("running-live-fullscreen");
  const fullscreenStatusEl = $("running-fullscreen-status");
  const fullscreenDurationEl = $("running-fullscreen-duration");
  const fullscreenDistanceEl = $("running-fullscreen-distance");
  const fullscreenMetersEl = $("running-fullscreen-meters");
  const fullscreenCaloriesEl = $("running-fullscreen-calories");
  const fullscreenAvgPaceEl = $("running-fullscreen-avgpace");
  const fullscreenNowPaceEl = $("running-fullscreen-nowpace");
  const fullscreenSpeedEl = $("running-fullscreen-speed");
  const fullscreenGpsEl = $("running-fullscreen-gps");
  const fullscreenPauseBtn = $("running-fullscreen-pause");
  const fullscreenResumeBtn = $("running-fullscreen-resume");
  const fullscreenStopBtn = $("running-fullscreen-stop");
  const recoveryBanner = $("running-recovery-banner");

  const KM_QUOTES = {
    1: "Primo chilometro in tasca! Il corpo è caldo, la testa è lucida. Avanti così!",
    2: "Due chilometri! Hai già trovato il tuo ritmo: mantienilo con fierezza.",
    3: "Tre chilometri! Stai battendo tutte le scuse che ti avevano frenato.",
    4: "Quattro chilometri! Ogni passo costruisce disciplina e resistenza.",
    5: "5 KM! Un traguardo vero. La maggior parte delle persone si sarebbe già fermata.",
    6: "Sei chilometri! Sei nella zona dei campioni: respira e goditi la spinta.",
    7: "Sette chilometri! La costanza vince sempre sul talento.",
    8: "Otto chilometri! Le gambe rispondono, la mente comanda.",
    9: "Nove chilometri! Un solo passo ti separa dalla doppia cifra!",
    10: "10 KM! Sei ufficialmente un runner tosto. Orgoglioso di te!",
    15: "15 KM! Resistenza da atleta vero. Ogni metro è storia.",
    21: "MEZZA MARATONA! 21 km di pura volontà. Sei leggenda!",
    42: "MARATONA! 42 km completati. Hai appena compiuto qualcosa di straordinario!"
  };

  const KCAL_MILESTONES = [
    { value: 100, quote: "100 kcal bruciate! Il motore è acceso e lavora al meglio." },
    { value: 250, quote: "250 kcal bruciate! Stai trasformando l'energia in progresso reale." },
    { value: 500, quote: "500 kcal bruciate! Allenamento potentissimo, continua a spingere!" },
    { value: 750, quote: "750 kcal bruciate! Stai lasciando il segno su questo asfalto." },
    { value: 1000, quote: "1.000 kcal bruciate! Prestazione mostruosa!" }
  ];

  const TIME_MILESTONES = [
    { minutes: 15, quote: "15 minuti di corsa continua! Il ritmo cardiaco ti ringrazia." },
    { minutes: 30, quote: "Mezz'ora di allenamento! Costanza pura, stai costruendo il tuo fisico." },
    { minutes: 45, quote: "45 minuti senza mollare! La tua forza mentale fa la differenza." },
    { minutes: 60, quote: "Un'ora intera di corsa! Disciplina di ferro." }
  ];

  const COACH_QUOTES = [
    "Il passo più difficile è quello fuori dalla porta. Parti adesso.",
    "Non devi essere il più veloce oggi: devi solo essere più costante di ieri.",
    "La fatica passa, la soddisfazione di aver finito resta per sempre.",
    "Respira profondo, spalle rilassate, sguardo avanti. Sei tu a comandare.",
    "Ogni chilometro che aggiungi è un investimento sul tuo futuro.",
    "Disciplina significa uscire a correre anche quando non ne hai voglia.",
    "Il sudore è la prova visibile del tuo impegno."
  ];

  const MILESTONES = [
    { id: "first_run", badge: "GO", title: "Prima Corsa", target: 1, metric: (s) => s.sessions, unit: "corsa", quote: "Ogni grande atleta ha iniziato esattamente con il primo passo." },
    { id: "single_1km", badge: "1K", title: "Primo Chilometro", target: 1, metric: (s) => s.bestKm, unit: "km", quote: "Il primo chilometro rompe il ghiaccio. Ora conosci la tua forza." },
    { id: "single_5km", badge: "5K", title: "Runner 5 KM", target: 5, metric: (s) => s.bestKm, unit: "km", quote: "5 km in una sola corsa: costanza, fiato e carattere." },
    { id: "single_10km", badge: "10K", title: "Doppia Cifra", target: 10, metric: (s) => s.bestKm, unit: "km", quote: "10 km in una sessione! Ora corri davvero con la testa oltre che con le gambe." },
    { id: "total_10km", badge: "Σ10", title: "10 KM Totali", target: 10, metric: (s) => s.totalKm, unit: "km", quote: "Dieci chilometri accumulati: l'abitudine sta diventando stile di vita." },
    { id: "total_25km", badge: "Σ25", title: "25 KM Totali", target: 25, metric: (s) => s.totalKm, unit: "km", quote: "Venticinque chilometri di determinazione. Sei inarrestabile." },
    { id: "total_50km", badge: "Σ50", title: "Mezzocenturione", target: 50, metric: (s) => s.totalKm, unit: "km", quote: "50 km percorsi! Il tuo corpo e la tua mente stanno evolvendo." },
    { id: "total_100km", badge: "100", title: "Club 100 KM", target: 100, metric: (s) => s.totalKm, unit: "km", quote: "Cento chilometri! Entri nella storia di DevelopeX Running." },
    { id: "kcal_500", badge: "500", title: "Bruciacalorie", target: 500, metric: (s) => s.totalKcal, unit: "kcal", quote: "500 kcal bruciate: energia pura trasformata in risultato." },
    { id: "kcal_2500", badge: "2.5K", title: "Motore Acceso", target: 2500, metric: (s) => s.totalKcal, unit: "kcal", quote: "2.500 kcal bruciate! La tua costanza accende il metabolismo." },
    { id: "sessions_5", badge: "5X", title: "Abitudine Solida", target: 5, metric: (s) => s.sessions, unit: "corse", quote: "Cinque allenamenti salvati: non è più un caso, è disciplina." },
    { id: "sessions_15", badge: "15X", title: "Spirito DevelopeX", target: 15, metric: (s) => s.sessions, unit: "corse", quote: "Quindici sessioni completate. Sei l'esempio di ciò che predichiamo." }
  ];

  const state = {
    mode: "ready",
    startedAt: null,
    clientSessionId: null,
    accumulatedMs: 0,
    runningSince: null,
    pendingGpsAction: null,
    distanceM: 0,
    maxSpeedKmh: 0,
    currentSpeedKmh: 0,
    lastGpsAt: null,
    route: [],
    lastPoint: null,
    lastSplitKm: 0,
    lastSplitSeconds: 0,
    splits: [],
    reachedKm: new Set(),
    reachedKcal: new Set(),
    reachedMin: new Set(),
    watchId: null,
    watchGeneration: 0,
    watchStarting: false,
    watchIsNative: false,
    timerId: null,
    sessions: [],
    profile: {
      weightKg: 70,
      weeklyGoalKm: 15,
      monthlyGoalKm: 60,
      singleGoalKm: 5,
      paceGoalSeconds: 360,
      displayName: "",
      showOnLeaderboard: true
    },
    profileSyncPending: false,
    voiceEnabled: true,
    extendedColumnsSupported: true,
    lastFinishedSessionId: null,
    map: null,
    tileLayer: null,
    liveLines: [],
    currentLiveLine: null,
    liveMarker: null,
    liveStartMarker: null,
    liveKmMarkers: [],
    previewLines: [],
    previewMarkers: [],
    toastTimer: null,
    quoteIndex: 0,
    snapshotTimer: null,
    recoveredSession: null,
    countdownInProgress: false,
    countdownPosition: null,
    wakeLock: null
  };

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function makeUuid() {
    if (window.crypto?.randomUUID) return window.crypto.randomUUID();
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  function currentUser() {
    return window.DEVELOPEX_AUTH?.getUser?.() || null;
  }

  function authClient() {
    return window.DEVELOPEX_AUTH?.client || null;
  }

  function storageKey() {
    const user = currentUser();
    return `${BASE_STORAGE_KEY}:${user?.id || "guest"}`;
  }

  function loadStore() {
    try {
      const raw = localStorage.getItem(storageKey());
      const parsed = JSON.parse(raw || "{}");
      state.sessions = Array.isArray(parsed.sessions) ? parsed.sessions : [];
      if (parsed.profile) {
        state.profile = {
          weightKg: clamp(Number(parsed.profile.weightKg) || 70, 30, 250),
          weeklyGoalKm: clamp(Number(parsed.profile.weeklyGoalKm) || 15, 1, 500),
          monthlyGoalKm: clamp(Number(parsed.profile.monthlyGoalKm) || 60, 1, 2000),
          singleGoalKm: clamp(Number(parsed.profile.singleGoalKm) || 5, 1, 100),
          paceGoalSeconds: clamp(Number(parsed.profile.paceGoalSeconds) || 360, 180, 900),
          displayName: String(parsed.profile.displayName || "").slice(0, 40),
          showOnLeaderboard: parsed.profile.showOnLeaderboard !== false
        };
      }
      if (typeof parsed.voiceEnabled === "boolean") {
        state.voiceEnabled = parsed.voiceEnabled;
      }
      state.profileSyncPending = parsed.profileSyncPending === true;
    } catch {
      state.sessions = [];
      state.profileSyncPending = false;
    }
    applyProfileToForm();
    updateVoiceUi();
  }

  function saveStore() {
    try {
      localStorage.setItem(storageKey(), JSON.stringify({
        sessions: state.sessions,
        profile: state.profile,
        voiceEnabled: state.voiceEnabled,
        profileSyncPending: state.profileSyncPending
      }));
    } catch {
      // Storage pieno o non disponibile
    }
  }

  function snapshotKey() {
    return `${storageKey()}:active-session`;
  }

  function saveActiveSnapshot() {
    if (!state.startedAt || state.mode === "ready") return;
    try {
      localStorage.setItem(snapshotKey(), JSON.stringify({
        mode: state.mode,
        startedAt: state.startedAt,
        clientSessionId: state.clientSessionId,
        accumulatedMs: elapsedMs(),
        distanceM: state.distanceM,
        maxSpeedKmh: state.maxSpeedKmh,
        route: state.route,
        splits: state.splits,
        lastSplitKm: state.lastSplitKm,
        lastSplitSeconds: state.lastSplitSeconds,
        reachedKm: [...state.reachedKm],
        reachedKcal: [...state.reachedKcal],
        reachedMin: [...state.reachedMin],
        savedAt: Date.now()
      }));
    } catch {
      // Il browser puo non consentire lo storage; la corsa resta comunque in memoria.
    }
  }

  function clearActiveSnapshot() {
    try {
      localStorage.removeItem(snapshotKey());
    } catch {
      // Storage non disponibile
    }
  }

  function loadActiveSnapshot() {
    try {
      const raw = localStorage.getItem(snapshotKey());
      if (!raw) return;
      const snapshot = JSON.parse(raw);
      if (!snapshot?.startedAt || !snapshot?.clientSessionId) return;
      state.recoveredSession = snapshot;
      if (recoveryBanner) recoveryBanner.hidden = false;
    } catch {
      state.recoveredSession = null;
    }
  }

  function clamp(val, min, max) {
    if (!Number.isFinite(val)) return min;
    return Math.min(max, Math.max(min, val));
  }

  function currentWeight() {
    return clamp(Math.round((Number(weightInput.value) || state.profile.weightKg || 70) * 10) / 10, 30, 250);
  }

  function currentWeeklyGoal() {
    return clamp(Math.round((Number(weeklyGoalInput.value) || state.profile.weeklyGoalKm || 15) * 10) / 10, 1, 500);
  }

  function applyProfileToForm() {
    weightInput.value = String(state.profile.weightKg);
    weeklyGoalInput.value = String(state.profile.weeklyGoalKm);
    if (monthlyGoalInput) monthlyGoalInput.value = String(state.profile.monthlyGoalKm);
    if (singleGoalInput) singleGoalInput.value = String(state.profile.singleGoalKm);
    if (paceGoalInput) paceGoalInput.value = String(state.profile.paceGoalSeconds / 60);
    displayNameInput.value = state.profile.displayName || "";
    showLeaderboardInput.checked = state.profile.showOnLeaderboard !== false;
    weekTargetEl.textContent = formatKm(state.profile.weeklyGoalKm, state.profile.weeklyGoalKm % 1 === 0 ? 0 : 1);
  }

  function updateVoiceUi() {
    voiceBtn.setAttribute("aria-pressed", String(state.voiceEnabled));
    voiceLabel.textContent = state.voiceEnabled ? "Voce ON" : "Voce OFF";
  }

  function formatKm(km, digits = 2) {
    return Number(km || 0).toLocaleString("it-IT", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    });
  }

  function formatInt(n) {
    return Math.round(Number(n || 0)).toLocaleString("it-IT");
  }

  function formatDuration(totalSeconds) {
    const seconds = Math.max(0, Math.floor(totalSeconds));
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remain = seconds % 60;
    if (hours > 0) return `${hours}:${String(minutes).padStart(2, "0")}:${String(remain).padStart(2, "0")}`;
    return `${minutes}:${String(remain).padStart(2, "0")}`;
  }

  function formatClock(totalSeconds) {
    const seconds = Math.max(0, Math.floor(totalSeconds));
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remain = seconds % 60;
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(remain).padStart(2, "0")}`;
  }

  function formatPace(secondsPerKm) {
    if (!Number.isFinite(secondsPerKm) || secondsPerKm <= 0 || secondsPerKm > 30 * 60) return "--:--";
    const minutes = Math.floor(secondsPerKm / 60);
    const seconds = Math.round(secondsPerKm % 60);
    if (seconds === 60) return `${minutes + 1}:00`;
    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  }

  function haversine(a, b) {
    const radius = 6371000;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);
    const lat1 = toRad(a.lat);
    const lat2 = toRad(b.lat);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
    return 2 * radius * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  function elapsedMs() {
    const live = state.mode === "running" && state.runningSince ? Date.now() - state.runningSince : 0;
    return state.accumulatedMs + live;
  }

  function liveStats() {
    const seconds = elapsedMs() / 1000;
    const km = state.distanceM / 1000;
    const hours = seconds / 3600;
    const speed = hours > 0 ? km / hours : 0;
    const instantSpeed = state.lastGpsAt && Date.now() - state.lastGpsAt <= 5000
      ? state.currentSpeedKmh
      : 0;
    const pace = km >= 0.05 ? seconds / km : null;
    const calories = Math.round(km * currentWeight() * 1.036);
    return { seconds, km, speed, instantSpeed, pace, calories };
  }

  function setMessage(text, isError = false) {
    messageEl.textContent = text;
    messageEl.classList.toggle("is-error", isError);
  }

  function setGps(text, quality) {
    gpsEl.textContent = text;
    gpsEl.classList.toggle("is-good", quality === "good");
    gpsEl.classList.toggle("is-weak", quality === "weak");
  }

  function speakMotivation(text) {
    if (!state.voiceEnabled || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "it-IT";
      utterance.rate = 1.02;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Sintesi vocale non disponibile
    }
  }

  function showMilestoneToast(badge, title, quote, speak = false) {
    toastBadge.textContent = badge;
    toastTitle.textContent = title;
    toastQuote.textContent = quote;
    toastEl.hidden = false;
    liveQuoteEl.textContent = `"${quote}"`;
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 6500);
    if (speak) speakMotivation(`${title}. ${quote}`);
  }

  function checkLiveMilestones(stats) {
    const fullKm = Math.floor(stats.km);
    if (fullKm >= 1 && !state.reachedKm.has(fullKm)) {
      state.reachedKm.add(fullKm);
      const splitSec = Math.max(1, Math.round(stats.seconds - state.lastSplitSeconds));
      state.splits.push({
        km: fullKm,
        seconds: splitSec,
        pace: formatPace(splitSec)
      });
      state.lastSplitKm = fullKm;
      state.lastSplitSeconds = stats.seconds;
      renderLiveSplits();

      if (state.lastPoint) addKmMarker(state.lastPoint, fullKm, state.liveKmMarkers);

      const quote = KM_QUOTES[fullKm] || `${fullKm} km raggiunti! Continua con questa grinta, sei inarrestabile!`;
      showMilestoneToast(`${fullKm} KM`, `Traguardo ${fullKm} km!`, quote, true);
    }

    for (const m of KCAL_MILESTONES) {
      if (stats.calories >= m.value && !state.reachedKcal.has(m.value)) {
        state.reachedKcal.add(m.value);
        showMilestoneToast(`${m.value}`, `${m.value} kcal bruciate!`, m.quote, false);
      }
    }

    const minutes = Math.floor(stats.seconds / 60);
    for (const tm of TIME_MILESTONES) {
      if (minutes >= tm.minutes && !state.reachedMin.has(tm.minutes)) {
        state.reachedMin.add(tm.minutes);
        showMilestoneToast(`${tm.minutes}'`, `${tm.minutes} minuti attivi!`, tm.quote, false);
      }
    }
  }

  function renderLiveSplits() {
    if (!state.splits.length) {
      splitsPanel.hidden = true;
      splitsList.innerHTML = "";
      return;
    }
    splitsPanel.hidden = false;
    splitsList.innerHTML = state.splits.map((s) => `
      <div class="split-chip">
        <strong>KM ${s.km}</strong>
        <span>${escapeHtml(s.pace)} /km</span>
      </div>
    `).join("");
  }

  function renderLive() {
    const stats = liveStats();
    distanceEl.textContent = formatKm(stats.km);
    durationEl.textContent = formatClock(stats.seconds);
    paceEl.textContent = formatPace(stats.pace);
    speedEl.textContent = formatKm(stats.instantSpeed, 1);
    maxSpeedEl.textContent = formatKm(state.maxSpeedKmh, 1);
    caloriesEl.textContent = formatInt(stats.calories);

    const nextKm = Math.floor(stats.km) + 1;
    const progressPct = Math.min(100, Math.round((stats.km - Math.floor(stats.km)) * 100));
    kmProgressBar.style.width = `${progressPct}%`;
    nextKmLabel.textContent = `Prossimo traguardo: ${nextKm},00 km`;

    if (stats.calories > 0) {
      const apples = Math.max(1, Math.round(stats.calories / 95));
      kcalNoteEl.textContent = `kcal stimate (≈ ${apples} ${apples === 1 ? "mela" : "mele"})`;
    } else {
      kcalNoteEl.textContent = `kcal stimate (${currentWeight()} kg)`;
    }

    if (state.mode === "running") {
      checkLiveMilestones(stats);
    }
    if (fullscreenEl && !fullscreenEl.hidden) {
      fullscreenDurationEl.textContent = formatClock(stats.seconds);
      fullscreenDistanceEl.textContent = formatKm(stats.km);
      fullscreenMetersEl.textContent = formatInt(Math.round(stats.km * 1000));
      fullscreenCaloriesEl.textContent = formatInt(stats.calories);
      fullscreenAvgPaceEl.textContent = formatPace(stats.pace);
      fullscreenNowPaceEl.textContent = formatPace(state.currentSpeedKmh > 1
        ? 3600 / state.currentSpeedKmh
        : null);
      fullscreenSpeedEl.textContent = formatKm(stats.instantSpeed, 1);
      fullscreenGpsEl.textContent = gpsEl?.textContent || "GPS";
      fullscreenStatusEl.textContent = state.mode === "running"
        ? "IN CORSO"
        : state.mode === "paused"
          ? "IN PAUSA"
          : "RICERCA GPS";
      fullscreenPauseBtn.hidden = state.mode !== "running";
      fullscreenResumeBtn.hidden = state.mode !== "paused";
    }
  }

  function setMode(mode) {
    state.mode = mode;
    const labels = { ready: "PRONTO", locating: "RICERCA GPS", running: "IN CORSO", paused: "IN PAUSA" };
    statusEl.textContent = labels[mode] || "PRONTO";
    statusEl.classList.toggle("is-active", mode === "running");
    statusEl.classList.toggle("is-paused", mode === "paused");
    statusEl.classList.toggle("is-locating", mode === "locating");
    startBtn.disabled = mode !== "ready";
    pauseBtn.disabled = mode !== "running";
    resumeBtn.disabled = mode !== "paused";
    stopBtn.disabled = mode === "ready";
  }

  function updateAuthBanner() {
    const user = currentUser();
    if (user) {
      const name = user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split("@")[0] || "Runner";
      authBanner.classList.add("is-signed-in");
      authTitle.textContent = `Ciao, ${name}!`;
      authDesc.textContent = "Account connesso: le tue corse, i percorsi GPS, le kcal e i traguardi si salvano sul cloud e aggiornano la classifica.";
      authCta.textContent = "Gestisci account";
      profileHint.textContent = "Le tue preferenze vengono sincronizzate con il tuo account Supabase.";
    } else {
      authBanner.classList.remove("is-signed-in");
      authTitle.textContent = "Salva i tuoi allenamenti sul cloud";
      authDesc.textContent = "Registrati o accedi per salvare percorsi GPS, kcal bruciate, traguardi e partecipare alla classifica nella homepage.";
      authCta.textContent = "Accedi / Registrati";
      profileHint.textContent = "Il peso serve per stimare le kcal. Accedi per sincronizzare su tutti i dispositivi.";
    }
  }

  /* ====== MAPPA LEAFLET ====== */
  function ensureMap() {
    if (state.map || typeof L === "undefined" || !mapEl) return;
    state.map = L.map(mapEl, {
      zoomControl: true,
      attributionControl: true,
      preferCanvas: true,
      zoomSnap: 0.5,
      zoomDelta: 0.5
    }).setView(ITALY, 6);
    state.tileLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      subdomains: ["a", "b", "c"],
      maxZoom: 19,
      maxNativeZoom: 19,
      keepBuffer: 2,
      updateWhenIdle: true,
      attribution: "&copy; <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap</a> contributors"
    }).addTo(state.map);
    state.tileLayer.on("tileerror", () => {
      setMessage("La mappa non riesce a caricare le cartine: verifica la connessione e riprova.", true);
    });
    state.map.whenReady(() => {
      window.requestAnimationFrame(() => state.map?.invalidateSize({ pan: false }));
    });
    window.setTimeout(() => state.map?.invalidateSize({ pan: false }), 250);
  }

  function clearLayers(list) {
    list.forEach((layer) => layer?.remove?.());
    list.length = 0;
    if (list === state.liveLines) state.currentLiveLine = null;
  }

  function segmentsOf(points) {
    const groups = [];
    let current = [];
    points.forEach((point, index) => {
      if (index > 0) {
        const prev = points[index - 1];
        const gap = Number(point.at) - Number(prev.at);
        const jump = haversine(prev, point);
        if (point.breakBefore || gap > GPS_GAP_MS || jump > 90) {
          if (current.length) groups.push(current);
          current = [];
        }
      }
      current.push(point);
    });
    if (current.length) groups.push(current);
    return groups;
  }

  function drawRoute(points, target, color) {
    clearLayers(target);
    if (!state.map) return;
    segmentsOf(points).forEach((segment) => {
      if (segment.length < 2) return;
      target.push(L.polyline(segment.map((p) => [p.lat, p.lng]), {
        color,
        weight: 5,
        opacity: 0.96,
        lineCap: "round",
        lineJoin: "round"
      }).addTo(state.map));
    });
  }

  function addKmMarker(point, km, target) {
    if (!state.map) return;
    const icon = L.divIcon({
      className: "",
      html: `<div class="km-pin-icon">${km}</div>`,
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });
    target.push(L.marker([point.lat, point.lng], { icon }).bindTooltip(`Km ${km}`).addTo(state.map));
  }

  function addEndpointMarkers(points, target) {
    if (!state.map || !points.length) return;
    const start = points[0];
    const end = points[points.length - 1];
    target.push(L.circleMarker([start.lat, start.lng], {
      radius: 8,
      color: "#b6cfb9",
      weight: 2.5,
      fillColor: "#ffffff",
      fillOpacity: 1
    }).bindTooltip("Partenza").addTo(state.map));

    if (points.length > 1) {
      target.push(L.circleMarker([end.lat, end.lng], {
        radius: 8,
        color: "#ffffff",
        weight: 2.5,
        fillColor: "#253445",
        fillOpacity: 1
      }).bindTooltip("Arrivo").addTo(state.map));
    }

    let acc = 0;
    let nextKm = 1;
    for (const segment of segmentsOf(points)) {
      for (let i = 1; i < segment.length; i++) {
        acc += haversine(segment[i - 1], segment[i]);
        while (acc >= nextKm * 1000) {
          addKmMarker(segment[i], nextKm, target);
          nextKm += 1;
        }
      }
    }
  }

  function focusRoute(points) {
    if (!state.map || !points.length) return;
    if (points.length === 1) {
      state.map.setView([points[0].lat, points[0].lng], 16, { animate: true });
      return;
    }
    const bounds = L.latLngBounds(points.map((p) => [p.lat, p.lng]));
    state.map.fitBounds(bounds.pad(0.18), { maxZoom: 16, animate: true });
  }

  function updateLiveMarker(point, follow = false) {
    if (!state.map) return;
    const position = [point.lat, point.lng];
    if (!state.liveMarker) {
      state.liveMarker = L.circleMarker(position, {
        radius: 8,
        color: "#111820",
        weight: 2.5,
        fillColor: "#c8e2cb",
        fillOpacity: 1
      }).addTo(state.map);
    } else {
      state.liveMarker.setLatLng(position);
    }
    if (follow) {
      const bounds = state.map.getBounds();
      if (!bounds.pad(-0.2).contains(position)) {
        state.map.panTo(position, { animate: true, duration: 0.4 });
      }
    }
  }

  function appendLiveRoute(point) {
    if (!state.map) return;
    if (point.breakBefore || !state.currentLiveLine) {
      state.currentLiveLine = L.polyline([[point.lat, point.lng]], {
        color: "#b6cfb9",
        weight: 5,
        opacity: 0.96,
        lineCap: "round",
        lineJoin: "round"
      }).addTo(state.map);
      state.liveLines.push(state.currentLiveLine);
      return;
    }
    state.currentLiveLine.addLatLng([point.lat, point.lng]);
  }

  function compactRoute(points) {
    if (points.length <= 900) return points;
    const step = Math.ceil(points.length / 900);
    const compact = points.filter((point, idx) => idx % step === 0 || point.breakBefore);
    const last = points[points.length - 1];
    if (compact[compact.length - 1] !== last) compact.push(last);
    return compact;
  }

  function clearPreview() {
    clearLayers(state.previewLines);
    clearLayers(state.previewMarkers);
    clearPreviewBtn.hidden = true;
  }

  function onPosition(position) {
    const { latitude, longitude, accuracy } = position.coords;
    if (
      !Number.isFinite(latitude) || latitude < -90 || latitude > 90 ||
      !Number.isFinite(longitude) || longitude < -180 || longitude > 180
    ) return;
    const accuracyIsValid = Number.isFinite(accuracy) && accuracy >= 0;
    const point = {
      lat: Math.round(latitude * 1e6) / 1e6,
      lng: Math.round(longitude * 1e6) / 1e6,
      at: Number.isFinite(position.timestamp) && position.timestamp > 0 ? position.timestamp : Date.now(),
      accuracy: accuracyIsValid ? Math.round(accuracy) : null
    };
    const accurate = accuracyIsValid && accuracy <= MAX_GPS_ACCURACY_M;
    setGps(
      accurate ? `GPS attivo · ±${Math.round(accuracy)} m` : `Segnale debole · ±${Math.round(accuracy || 0)} m`,
      accurate ? "good" : "weak"
    );

    if (!accurate) return;

    const waitingForFirstFix = state.mode === "locating" && state.pendingGpsAction === "start";
    const waitingToResume = state.mode === "locating" && state.pendingGpsAction === "resume";
    if (waitingForFirstFix || waitingToResume) {
      if (Date.now() - point.at > 15000 || point.at - Date.now() > 5000) {
        setGps("Fix GPS non aggiornato", "weak");
        return;
      }
      beginRunWithFix(point);
      return;
    }

    if (state.mode === "locating" && state.countdownInProgress) {
      state.countdownPosition = point;
      return;
    }
    if (state.mode !== "running") return;

    if (state.lastPoint) {
      const previousAccuracy = state.lastPoint.accuracy || point.accuracy;
      const elapsed = point.at - state.lastPoint.at;
      if (elapsed <= 0) return;
      if (elapsed > GPS_GAP_MS) {
        point.breakBefore = true;
        state.lastPoint = point;
        state.route.push(point);
        state.currentSpeedKmh = 0;
        state.lastGpsAt = point.at;
        appendLiveRoute(point);
        updateLiveMarker(point, true);
        renderLive();
        return;
      }
      const metres = haversine(state.lastPoint, point);
      const seconds = elapsed / 1000;
      const instantaneousMps = metres / seconds;
      if (instantaneousMps > MAX_RUNNING_SPEED_MPS) return;

      state.lastPoint = point;
      state.lastGpsAt = point.at;
      const minimumMovementM = Math.max(3, (previousAccuracy + point.accuracy) * 0.12);
      if (metres < minimumMovementM) {
        state.currentSpeedKmh = 0;
        updateLiveMarker(point, true);
        renderLive();
        return;
      }

      state.distanceM += metres;
      state.currentSpeedKmh = instantaneousMps * 3.6;
      state.maxSpeedKmh = Math.max(state.maxSpeedKmh, state.currentSpeedKmh);
    } else {
      point.breakBefore = state.route.length > 0;
      if (!state.route.length && state.map) {
        state.map.setView([point.lat, point.lng], 16, { animate: true });
        state.liveStartMarker = L.circleMarker([point.lat, point.lng], {
          radius: 8,
          color: "#b6cfb9",
          weight: 2.5,
          fillColor: "#ffffff",
          fillOpacity: 1
        }).bindTooltip("Partenza").addTo(state.map);
      }
      state.currentSpeedKmh = 0;
    }

    state.route.push(point);
    state.lastPoint = point;
    state.lastGpsAt = point.at;
    appendLiveRoute(point);
    updateLiveMarker(point, true);
    renderLive();
  }

  function onPositionError(error) {
    if (error.code === 1) {
      setGps("Permesso negato", "weak");
      const action = state.pendingGpsAction;
      state.pendingGpsAction = null;
      stopWatch();
      releaseScreenWakeLock();
      if (state.countdownInProgress) {
        state.countdownInProgress = false;
        state.countdownPosition = null;
        if (countdownEl) countdownEl.hidden = true;
        resetLive();
        setGps("Permesso negato", "weak");
        setMessage("Permesso posizione revocato. Abilitalo nelle impostazioni per iniziare.", true);
        return;
      }
      if (action === "start" && !state.startedAt) {
        resetLive();
        setGps("Permesso negato", "weak");
        setMessage("Permesso posizione negato. Abilitalo nelle impostazioni del browser per iniziare.", true);
        return;
      }
      if (action === "start" || action === "resume") {
        if (state.runningSince) {
          state.accumulatedMs += Math.max(0, Date.now() - state.runningSince);
          state.runningSince = null;
        }
        window.clearInterval(state.timerId);
        state.timerId = null;
        releaseScreenWakeLock();
        setMode("paused");
      } else if (state.mode === "running") {
        state.accumulatedMs += Math.max(0, Date.now() - state.runningSince);
        state.runningSince = null;
        state.lastPoint = null;
        state.currentSpeedKmh = 0;
        window.clearInterval(state.timerId);
        state.timerId = null;
        setMode("paused");
      }
      renderLive();
      setMessage("Posizione negata. Corsa in pausa: abilita il permesso GPS nel browser per riprendere.", true);
      return;
    }
    setGps("GPS in attesa", "weak");
    if (state.mode === "running") {
      state.lastPoint = null;
      state.currentSpeedKmh = 0;
      renderLive();
    } else if (state.mode === "locating" && !state.countdownInProgress) {
      setMessage("Segnale GPS non ancora disponibile. Il cronometro partirà dopo un fix preciso.", true);
    } else if (state.mode === "running") {
      setMessage("Segnale GPS non ancora disponibile. Il tempo continua; distanza e calorie riprenderanno con un fix valido.", true);
    } else if (state.mode === "ready") {
      setMessage("Segnale GPS non disponibile. Spostati all'aperto e riprova.", true);
    }
  }

  async function beginRunWithFix(point) {
    const action = state.pendingGpsAction;
    const starting = action === "start" && state.mode === "locating";
    const resuming = action === "resume" && state.mode === "locating";
    if (!starting && !resuming) return;
    state.pendingGpsAction = null;
    if (starting) {
      state.countdownInProgress = true;
      state.countdownPosition = point;
      setGps(`GPS agganciato · ±${point.accuracy} m`, "good");
      setMessage("Posizione GPS precisa acquisita. Preparati a partire.");
      await runCountdown();
      if (state.mode !== "locating") return;
      point = state.countdownPosition || point;
      state.countdownInProgress = false;
      state.countdownPosition = null;
      state.startedAt = new Date().toISOString();
      state.runningSince = Date.now();
    }
    point.breakBefore = state.route.length > 0;

    state.route.push(point);
    state.lastPoint = point;
    state.lastGpsAt = point.at;
    state.currentSpeedKmh = 0;
    if (action === "start" && state.map) {
      state.map.setView([point.lat, point.lng], 16, { animate: true });
      state.liveStartMarker = L.circleMarker([point.lat, point.lng], {
        radius: 8,
        color: "#b6cfb9",
        weight: 2.5,
        fillColor: "#ffffff",
        fillOpacity: 1
      }).bindTooltip("Partenza").addTo(state.map);
    }

    updateLiveMarker(point, true);
    appendLiveRoute(point);
    if (starting || resuming) {
      setMode("running");
      state.runningSince = Date.now();
      startTimer();
    }
    setGps(`GPS attivo · ±${point.accuracy} m`, "good");
    setMessage(action === "start"
      ? "GPS agganciato. Buona corsa!"
      : "Posizione riacquisita: corsa ripresa.");
    if (action === "start") {
      liveQuoteEl.textContent = `"${COACH_QUOTES[Math.floor(Math.random() * COACH_QUOTES.length)]}"`;
      speakMotivation("Corsa avviata. Buon allenamento!");
      if (fullscreenEl) fullscreenEl.hidden = false;
      await acquireScreenWakeLock();
      saveActiveSnapshot();
      window.clearInterval(state.snapshotTimer);
      state.snapshotTimer = window.setInterval(saveActiveSnapshot, 5000);
    }
    renderLive();
  }

  function handleWatchStartFailure() {
    if (state.runningSince) {
      state.accumulatedMs += Math.max(0, Date.now() - state.runningSince);
      state.runningSince = null;
    }
    window.clearInterval(state.timerId);
    state.timerId = null;
    state.pendingGpsAction = null;
    setMode(state.startedAt ? "paused" : "ready");
    setGps("GPS non disponibile", "weak");
    setMessage("Impossibile avviare il GPS. Verifica i permessi e riprova.", true);
    renderLive();
  }

  function startWatch() {
    if (state.watchId != null || state.watchStarting) return;
    const nativeGps = window.DEVELOPEX_NATIVE_GPS;
    if (nativeGps?.isNative) {
      const generation = ++state.watchGeneration;
      state.watchStarting = true;
      Promise.resolve(nativeGps.startWatcher({
        backgroundMessage: "DevelopeX Running sta registrando il tuo percorso.",
        backgroundTitle: "Corsa in corso",
        requestPermissions: true,
        stale: false,
        distanceFilter: 5
      }, (position, error) => {
        if (generation !== state.watchGeneration) return;
        if (error) onPositionError(error);
        else if (position) onPosition(position);
      })).then((watchId) => {
        if (generation !== state.watchGeneration) {
          return nativeGps.stopWatcher(watchId).catch(() => {
            setMessage("Impossibile arrestare il GPS in background. Chiudi la corsa dalle notifiche o dalle impostazioni dell'app.", true);
          });
        }
        state.watchStarting = false;
        state.watchIsNative = true;
        state.watchId = watchId;
      }).catch((error) => {
        if (generation !== state.watchGeneration) return;
        state.watchStarting = false;
        if (error?.code === 1 || error?.code === "NOT_AUTHORIZED") {
          onPositionError({ code: 1 });
        } else {
          handleWatchStartFailure();
        }
      });
      return;
    }
    if (!navigator.geolocation) {
      onPositionError({ code: 2 });
      return;
    }
    try {
      state.watchId = navigator.geolocation.watchPosition(onPosition, onPositionError, {
        enableHighAccuracy: true,
        maximumAge: 0,
        timeout: 20000
      });
    } catch {
      state.watchId = null;
      handleWatchStartFailure();
    }
  }

  function stopWatch() {
    const watchId = state.watchId;
    const isNative = state.watchIsNative;
    state.watchGeneration += 1;
    state.watchStarting = false;
    state.watchId = null;
    state.watchIsNative = false;
    if (watchId == null) return;
    if (isNative) {
      const nativeGps = window.DEVELOPEX_NATIVE_GPS;
      if (nativeGps?.isNative) {
        nativeGps.stopWatcher(watchId).catch(() => {
          setMessage("Impossibile arrestare il GPS in background. Verifica lo stato della corsa.", true);
        });
      }
    } else if (navigator.geolocation) {
      navigator.geolocation.clearWatch(watchId);
    }
  }

  function startTimer() {
    window.clearInterval(state.timerId);
    state.timerId = window.setInterval(renderLive, 250);
  }

  async function acquireScreenWakeLock() {
    if (!("wakeLock" in navigator) || state.wakeLock) return;
    try {
      state.wakeLock = await navigator.wakeLock.request("screen");
      state.wakeLock.addEventListener("release", () => {
        state.wakeLock = null;
      }, { once: true });
    } catch {
      state.wakeLock = null;
    }
  }

  async function releaseScreenWakeLock() {
    const lock = state.wakeLock;
    state.wakeLock = null;
    if (!lock || lock.released) return;
    try {
      await lock.release();
    } catch {
      state.wakeLock = null;
    }
  }

  async function runCountdown() {
    if (countdownEl) countdownEl.hidden = false;
    for (const value of ["3", "2", "1", "START!"]) {
      countdownNumberEl.textContent = value;
      countdownNumberEl.style.animation = "none";
      void countdownNumberEl.offsetWidth;
      countdownNumberEl.style.animation = "";
      await new Promise((resolve) => window.setTimeout(resolve, value === "START!" ? 700 : 1000));
    }
    countdownEl.hidden = true;
  }

  async function startRun() {
    const consent = $("running-location-consent");
    if (consent && !consent.checked) {
      setMessage("Conferma il consenso alla registrazione privata del percorso GPS.", true);
      consent.focus();
      return;
    }
    if (!navigator.geolocation && !window.DEVELOPEX_NATIVE_GPS?.isNative) {
      setMessage("Questo browser non supporta la geolocalizzazione GPS.", true);
      return;
    }
    if (window.location.protocol === "file:") {
      setMessage("Apri il sito da HTTP o HTTPS per attivare il GPS.", true);
      return;
    }
    ensureMap();
    clearActiveSnapshot();
    state.recoveredSession = null;
    if (recoveryBanner) recoveryBanner.hidden = true;
    clearPreview();
    clearLayers(state.liveLines);
    clearLayers(state.liveKmMarkers);
    state.liveStartMarker?.remove?.();
    state.liveStartMarker = null;
    state.liveMarker?.remove?.();
    state.liveMarker = null;

    state.route = [];
    state.lastPoint = null;
    state.distanceM = 0;
    state.maxSpeedKmh = 0;
    state.currentSpeedKmh = 0;
    state.lastGpsAt = null;
    state.accumulatedMs = 0;
    state.lastSplitKm = 0;
    state.lastSplitSeconds = 0;
    state.splits = [];
    state.reachedKm = new Set();
    state.reachedKcal = new Set();
    state.reachedMin = new Set();
    state.runningSince = null;
    state.startedAt = null;
    state.clientSessionId = makeUuid();
    state.pendingGpsAction = "start";

    renderLiveSplits();
    setMode("locating");
    renderLive();
    setGps("Rilevo una posizione precisa…", null);
    setMessage("Attendo una posizione GPS sufficientemente precisa prima del countdown.");
    startWatch();
  }

  function pauseRun() {
    if (state.mode !== "running") return;
    state.accumulatedMs += Math.max(0, Date.now() - state.runningSince);
    state.runningSince = null;
    state.lastPoint = null;
    state.currentSpeedKmh = 0;
    state.pendingGpsAction = null;
    stopWatch();
    releaseScreenWakeLock();
    window.clearInterval(state.timerId);
    state.timerId = null;
    setMode("paused");
    renderLive();
    saveActiveSnapshot();
    if (state.route.length) focusRoute(compactRoute(state.route));
    setMessage("Allenamento in pausa. Il tempo fermo non viene conteggiato.");
  }

  function resumeRun() {
    if (state.mode !== "paused") return;
    state.lastPoint = null;
    state.currentSpeedKmh = 0;
    state.pendingGpsAction = "resume";
    setMode("locating");
    setGps("Ricerca GPS…", null);
    setMessage("Ricerca della posizione prima di riprendere: timer e distanza restano fermi.");
    startWatch();
  }

  function resetLive() {
    window.clearInterval(state.timerId);
    state.timerId = null;
    window.clearInterval(state.snapshotTimer);
    state.snapshotTimer = null;
    clearActiveSnapshot();
    stopWatch();
    releaseScreenWakeLock();
    state.countdownInProgress = false;
    state.countdownPosition = null;
    if (countdownEl) countdownEl.hidden = true;
    state.runningSince = null;
    state.pendingGpsAction = null;
    state.lastPoint = null;
    state.route = [];
    state.distanceM = 0;
    state.maxSpeedKmh = 0;
    state.currentSpeedKmh = 0;
    state.lastGpsAt = null;
    state.accumulatedMs = 0;
    state.clientSessionId = null;
    state.startedAt = null;
    state.splits = [];
    clearLayers(state.liveLines);
    clearLayers(state.liveKmMarkers);
    state.liveStartMarker?.remove?.();
    state.liveStartMarker = null;
    state.liveMarker?.remove?.();
    state.liveMarker = null;
    renderLiveSplits();
    setMode("ready");
    renderLive();
  }

  function computeAggregateStats(sessions = state.sessions) {
    const totalKm = sessions.reduce((sum, s) => sum + Number(s.distance_km || 0), 0);
    const totalKcal = sessions.reduce((sum, s) => sum + Number(s.calories || 0), 0);
    const totalSeconds = sessions.reduce((sum, s) => sum + Number(s.duration_seconds || 0), 0);
    const bestKm = sessions.reduce((m, s) => Math.max(m, Number(s.distance_km || 0)), 0);
    const bestSpeed = sessions.reduce((m, s) => Math.max(m, Number(s.max_speed_kmh || 0)), 0);
    let bestPaceSec = Infinity;
    for (const s of sessions) {
      const km = Number(s.distance_km || 0);
      const sec = Number(s.duration_seconds || 0);
      if (km >= 0.5 && sec > 0) bestPaceSec = Math.min(bestPaceSec, sec / km);
    }

    const weekAgo = Date.now() - 7 * 24 * 3600 * 1000;
    const weekKm = sessions
      .filter((s) => new Date(s.started_at).getTime() >= weekAgo)
      .reduce((sum, s) => sum + Number(s.distance_km || 0), 0);

    return {
      sessions: sessions.length,
      totalKm,
      totalKcal,
      totalSeconds,
      bestKm,
      bestSpeed,
      bestPaceSec: Number.isFinite(bestPaceSec) ? bestPaceSec : null,
      weekKm
    };
  }

  function unlockedIdsFor(stats) {
    return new Set(MILESTONES.filter((m) => m.metric(stats) >= m.target).map((m) => m.id));
  }

  function finishQuoteFor(km, kcal) {
    if (km >= 21) return "Mezza maratona o oltre! Hai compiuto un'impresa leggendaria.";
    if (km >= 10) return "Oltre 10 km! La tua resistenza e la tua disciplina sono straordinarie.";
    if (km >= 5) return "Più di 5 km e " + formatInt(kcal) + " kcal bruciate! Sessione di altissimo livello.";
    if (km >= 1) return "Ottimo allenamento! Ogni km completato ti avvicina alla versione migliore di te.";
    return "Anche i passi più brevi contano: l'importante è esserci stato oggi.";
  }

  async function stopRun(discard) {
    if (state.mode === "running") {
      state.accumulatedMs += Date.now() - state.runningSince;
      state.runningSince = null;
    }
    const stats = liveStats();
    const keep = !discard && (stats.seconds >= 5 || stats.km >= 0.02);
    stopWatch();
    releaseScreenWakeLock();
    window.clearInterval(state.timerId);
    state.timerId = null;

    if (!keep) {
      resetLive();
      setMessage(discard ? "Corsa interrotta." : "Corsa troppo breve: non è stata salvata.");
      return;
    }

    const beforeUnlocked = unlockedIdsFor(computeAggregateStats());

    const defaultTitle = stats.km >= 10 ? "Corsa lunga" : stats.km >= 5 ? "Corsa 5K+" : "Allenamento Running";
    const session = {
      localId: state.clientSessionId,
      client_session_id: state.clientSessionId,
      remoteId: null,
      title: defaultTitle,
      notes: "",
      started_at: state.startedAt,
      duration_seconds: Math.round(stats.seconds),
      distance_km: Math.round(stats.km * 10000) / 10000,
      calories: stats.calories,
      average_speed_kmh: Math.round(stats.speed * 100) / 100,
      average_pace: formatPace(stats.pace),
      max_speed_kmh: Math.round(state.maxSpeedKmh * 100) / 100,
      weight_kg: currentWeight(),
      route: state.route.slice(),
      splits: state.splits.slice(),
      synced: false
    };

    window.clearInterval(state.snapshotTimer);
    state.snapshotTimer = null;
    clearActiveSnapshot();
    if (fullscreenEl) fullscreenEl.hidden = true;
    state.sessions.unshift(session);
    state.lastFinishedSessionId = session.client_session_id;
    saveStore();
    setMode("ready");
    renderAll();

    const afterUnlocked = unlockedIdsFor(computeAggregateStats());
    const newlyUnlocked = MILESTONES.filter((m) => afterUnlocked.has(m.id) && !beforeUnlocked.has(m.id));

    if (state.route.length) focusRoute(compactRoute(state.route));
    openSummaryModal(session, newlyUnlocked);

    if (currentUser()) {
      setMessage("Corsa salvata! Sincronizzazione con il tuo account e la classifica in corso...");
      await syncPending();
    } else {
      setMessage("Corsa salvata su questo dispositivo. Accedi per salvarla sul cloud e apparire in classifica!");
    }
  }

  function openSummaryModal(session, newlyUnlocked) {
    summaryTitle.textContent = session.distance_km >= 5 ? "Prestazione top!" : "Grande lavoro!";
    const fq = finishQuoteFor(session.distance_km, session.calories);
    summaryQuote.textContent = `"${fq}"`;
    modalKm.textContent = `${formatKm(session.distance_km)} km`;
    modalTime.textContent = formatClock(session.duration_seconds);
    modalKcal.textContent = `${formatInt(session.calories)} kcal`;
    modalPace.textContent = `${session.average_pace || "--:--"} /km`;
    modalTitleInput.value = session.title || "";
    modalNotesInput.value = session.notes || "";

    if (newlyUnlocked.length) {
      modalUnlockedWrap.hidden = false;
      modalUnlockedList.innerHTML = newlyUnlocked.map((m) => `
        <div class="unlocked-item">
          <strong>${escapeHtml(m.badge)} · ${escapeHtml(m.title)}</strong>
          <span>"${escapeHtml(m.quote)}"</span>
        </div>
      `).join("");
    } else {
      modalUnlockedWrap.hidden = true;
      modalUnlockedList.innerHTML = "";
    }

    if (Array.isArray(session.splits) && session.splits.length) {
      modalSplitsWrap.hidden = false;
      modalSplitsList.innerHTML = `<div class="running-splits-list">${session.splits.map((s) => `
        <div class="split-chip"><strong>KM ${s.km}</strong><span>${escapeHtml(s.pace)} /km</span></div>
      `).join("")}</div>`;
    } else {
      modalSplitsWrap.hidden = true;
      modalSplitsList.innerHTML = "";
    }

    summaryModal.hidden = false;
    document.body.classList.add("account-modal-open");
    speakMotivation(`Allenamento completato! ${formatKm(session.distance_km)} chilometri, ${session.calories} chilocalorie bruciate. ${fq}`);
  }

  function closeSummaryModal() {
    summaryModal.hidden = true;
    document.body.classList.remove("account-modal-open");
  }

  /* ====== RENDER DASHBOARD, STORICO & TRAGUARDI ====== */
  function renderSummaryAndGoal() {
    const agg = computeAggregateStats();
    totalDistanceEl.textContent = formatKm(agg.totalKm);
    totalCaloriesEl.textContent = formatInt(agg.totalKcal);
    totalSessionsEl.textContent = String(agg.sessions);
    totalTimeEl.textContent = formatDuration(agg.totalSeconds);

    bestDistanceEl.textContent = agg.bestKm > 0 ? `${formatKm(agg.bestKm)} km` : "--";
    bestPaceEl.textContent = agg.bestPaceSec ? formatPace(agg.bestPaceSec) : "--:--";
    bestSpeedEl.textContent = agg.bestSpeed > 0 ? `${formatKm(agg.bestSpeed, 1)} km/h` : "--";

    const goal = Math.max(1, state.profile.weeklyGoalKm || 15);
    const pct = Math.min(100, Math.round((agg.weekKm / goal) * 100));
    weekDistanceEl.textContent = formatKm(agg.weekKm);
    weekTargetEl.textContent = formatKm(goal, goal % 1 === 0 ? 0 : 1);
    goalPercentEl.textContent = `${pct}%`;
    goalRingEl.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - pct / 100));

    if (pct >= 100) {
      goalCaptionEl.textContent = "Obiettivo settimanale distrutto! Continua oltre il limite!";
    } else if (pct >= 50) {
      goalCaptionEl.textContent = `Oltre metà strada! Mancano solo ${formatKm(goal - agg.weekKm)} km.`;
    } else if (agg.weekKm > 0) {
      goalCaptionEl.textContent = `Ottimo inizio! Ti mancano ${formatKm(goal - agg.weekKm)} km all'obiettivo.`;
    } else {
      goalCaptionEl.textContent = "Inizia la tua prima corsa della settimana!";
    }
  }

  function renderMilestones() {
    const agg = computeAggregateStats();
    let unlockedCount = 0;

    milestonesGridEl.innerHTML = MILESTONES.map((m) => {
      const value = m.metric(agg);
      const unlocked = value >= m.target;
      if (unlocked) unlockedCount += 1;
      const pct = Math.min(100, Math.round((value / m.target) * 100));
      const formattedVal = m.unit === "km" ? formatKm(Math.min(value, m.target)) : formatInt(Math.min(value, m.target));
      const formattedTarget = m.unit === "km" ? formatKm(m.target, m.target % 1 === 0 ? 0 : 1) : formatInt(m.target);

      return `<article class="milestone-card ${unlocked ? "is-unlocked" : ""}">
        <div class="milestone-head">
          <span class="milestone-badge">${escapeHtml(m.badge)}</span>
          <span class="milestone-status">${unlocked ? "Sbloccato" : "In corso"}</span>
        </div>
        <h3>${escapeHtml(m.title)}</h3>
        <p class="milestone-quote">"${escapeHtml(m.quote)}"</p>
        <div class="milestone-progress" aria-hidden="true"><div style="width:${pct}%"></div></div>
        <span class="milestone-progress-text">${formattedVal} / ${formattedTarget} ${escapeHtml(m.unit)} (${pct}%)</span>
      </article>`;
    }).join("");

    milestoneCounterEl.textContent = `${unlockedCount} / ${MILESTONES.length} sbloccati`;
  }

  function sessionStamp(session) {
    const date = new Date(session.started_at);
    if (Number.isNaN(date.getTime())) return "Corsa";
    return date.toLocaleString("it-IT", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function renderHistory() {
    historyCountEl.textContent = `${state.sessions.length} ${state.sessions.length === 1 ? "sessione" : "sessioni"}`;
    if (!state.sessions.length) {
      historyEl.innerHTML = '<p class="running-history-empty">Le corse salvate appariranno qui con percorso GPS, calorie bruciate e split al chilometro.</p>';
      return;
    }

    historyEl.innerHTML = state.sessions.map((s) => {
      const id = s.client_session_id || s.localId;
      const title = s.title || "Allenamento Running";
      const syncLabel = s.synced ? "Cloud" : "Locale";
      const routePts = Array.isArray(s.route) ? s.route.length : 0;
      return `<article class="running-history-item">
        <div class="running-history-top">
          <div>
            <h3 class="running-history-title">${escapeHtml(title)}</h3>
            <span class="running-history-date">${escapeHtml(sessionStamp(s))}</span>
          </div>
          <span class="running-history-km">${formatKm(s.distance_km)} km</span>
        </div>
        <div class="running-history-meta">
          <div><small>Tempo</small><strong>${formatClock(s.duration_seconds)}</strong></div>
          <div><small>Passo</small><strong>${escapeHtml(s.average_pace || "--:--")}</strong></div>
          <div><small>Vel.</small><strong>${formatKm(s.average_speed_kmh, 1)}</strong></div>
          <div><small>Kcal</small><strong>${formatInt(s.calories)}</strong></div>
        </div>
        ${s.notes ? `<p class="running-history-note">"${escapeHtml(s.notes)}"</p>` : ""}
        <div class="running-history-actions">
          <span class="running-sync-flag ${s.synced ? "is-synced" : ""}">${syncLabel}</span>
          ${routePts >= 2 ? `<button type="button" data-route="${escapeHtml(id)}">Vedi percorso</button>` : ""}
          <button type="button" data-delete="${escapeHtml(id)}">Elimina</button>
        </div>
      </article>`;
    }).join("");
  }

  function formatTargetTime(seconds) {
    if (!Number.isFinite(seconds) || seconds <= 0) return "--";
    return formatClock(Math.round(seconds));
  }

  function drawLineChart(canvas, values, labels, lowerIsBetter = false) {
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(300, rect.width) * dpr;
    canvas.height = 220 * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const width = canvas.width / dpr;
    const height = 220;
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = "rgba(213,224,232,.14)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = 20 + (i * (height - 40) / 4);
      ctx.beginPath(); ctx.moveTo(36, y); ctx.lineTo(width - 12, y); ctx.stroke();
    }
    if (!values.length) {
      ctx.fillStyle = "rgba(213,224,232,.55)";
      ctx.font = "12px Inter, sans-serif";
      ctx.fillText("Nessun dato registrato", 36, height / 2);
      return;
    }
    const accent = getComputedStyle(document.body).getPropertyValue("--lime").trim() || "#b6cfb9";
    const numeric = values.map((value) => Number(value) || 0);
    let max = Math.max(...numeric, 1);
    let min = Math.min(...numeric, 0);
    if (lowerIsBetter) {
      max = Math.max(...numeric.filter((value) => value > 0), 1);
      min = Math.min(...numeric.filter((value) => value > 0), max);
    }
    const range = Math.max(1, max - min);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    numeric.forEach((value, index) => {
      const x = 36 + (index * (width - 48) / Math.max(1, numeric.length - 1));
      const y = height - 20 - (((value - min) / range) * (height - 40));
      if (index === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.fillStyle = accent;
    numeric.forEach((value, index) => {
      const x = 36 + (index * (width - 48) / Math.max(1, numeric.length - 1));
      const y = height - 20 - (((value - min) / range) * (height - 40));
      ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "rgba(213,224,232,.65)";
    ctx.font = "10px Inter, sans-serif";
    labels.forEach((label, index) => {
      const x = 36 + (index * (width - 48) / Math.max(1, labels.length - 1));
      ctx.fillText(label, Math.max(24, x - 10), height - 5);
    });
  }

  function renderExtendedDashboard() {
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    const monthKm = state.sessions
      .filter((session) => new Date(session.started_at).getTime() >= monthStart)
      .reduce((sum, session) => sum + Number(session.distance_km || 0), 0);
    const monthGoal = state.profile.monthlyGoalKm || 60;
    const monthPct = Math.min(100, Math.round(monthKm / monthGoal * 100));
    $("running-month-distance").textContent = formatKm(monthKm);
    $("running-month-target").textContent = formatKm(monthGoal, 0);
    $("running-month-progress").style.width = `${monthPct}%`;

    const lastKm = state.sessions.length ? Number(state.sessions[0].distance_km || 0) : 0;
    const singleGoal = state.profile.singleGoalKm || 5;
    const singlePct = Math.min(100, Math.round(lastKm / singleGoal * 100));
    $("running-last-run-distance").textContent = formatKm(lastKm);
    $("running-single-target").textContent = formatKm(singleGoal, singleGoal % 1 === 0 ? 0 : 1);
    $("running-single-progress").style.width = `${singlePct}%`;

    const bestSplitTime = (targetKm) => state.sessions
      .filter((session) =>
        Number(session.distance_km) >= targetKm &&
        Array.isArray(session.splits) &&
        session.splits.length >= targetKm &&
        session.splits.slice(0, targetKm).every((split, index) => Number(split.km) === index + 1)
      )
      .map((session) => session.splits
        .slice(0, targetKm)
        .reduce((sum, split) => sum + Number(split.seconds || 0), 0))
      .filter((seconds) => seconds > 0)
      .sort((a, b) => a - b)[0];
    const best5 = bestSplitTime(5);
    const best10 = bestSplitTime(10);
    $("running-best-5k").textContent = best5 ? formatTargetTime(best5) : "--";
    $("running-best-10k").textContent = best10 ? formatTargetTime(best10) : "--";

    const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7));
    const weekBuckets = Array.from({ length: 8 }, (_, index) => {
      const start = new Date(weekStart);
      start.setDate(start.getDate() - ((7 - index) * 7));
      const end = new Date(start);
      end.setDate(end.getDate() + 7);
      const runs = state.sessions.filter((session) => {
        const date = new Date(session.started_at);
        return date >= start && date < end;
      });
      return {
        label: start.toLocaleDateString("it-IT", { day: "2-digit", month: "2-digit" }),
        distance: runs.reduce((sum, session) => sum + Number(session.distance_km || 0), 0)
      };
    });
    drawLineChart($("running-weekly-chart"), weekBuckets.map((week) => week.distance), weekBuckets.map((week) => week.label));

    const ordered = [...state.sessions].sort((a, b) => new Date(a.started_at) - new Date(b.started_at)).slice(-8);
    const paceValues = ordered
      .map((session) => Number(session.duration_seconds) / Math.max(Number(session.distance_km), 0.01) / 60)
      .filter((pace) => Number.isFinite(pace) && pace > 0);
    drawLineChart(
      $("running-pace-chart"),
      paceValues,
      ordered.slice(-paceValues.length).map((session) => new Date(session.started_at).toLocaleDateString("it-IT", { day: "2-digit", month: "2-digit" })),
      true
    );

    const monthBuckets = Array.from({ length: 6 }, (_, index) => {
      const offset = 5 - index;
      const start = new Date(now.getFullYear(), now.getMonth() - offset, 1);
      const end = new Date(now.getFullYear(), now.getMonth() - offset + 1, 1);
      const runs = state.sessions.filter((session) => {
        const date = new Date(session.started_at);
        return date >= start && date < end;
      });
      return {
        label: start.toLocaleDateString("it-IT", { month: "short" }),
        distance: runs.reduce((sum, session) => sum + Number(session.distance_km || 0), 0),
        calories: runs.reduce((sum, session) => sum + Number(session.calories || 0), 0)
      };
    });
    drawLineChart($("running-monthly-chart"), monthBuckets.map((month) => month.distance), monthBuckets.map((month) => month.label));
    drawLineChart($("running-calories-chart"), monthBuckets.map((month) => month.calories), monthBuckets.map((month) => month.label));

    const maxSingleRun = Math.max(...state.sessions.map((session) => Number(session.distance_km || 0)), 0);
    const challenges = [
      { title: "Challenge 5 KM", target: 5, value: maxSingleRun, unit: "km", text: "Completa una corsa da 5 km." },
      { title: "Challenge 10 KM", target: 10, value: maxSingleRun, unit: "km", text: "Completa una corsa da 10 km." },
      { title: "Challenge 50 KM", target: 50, value: monthKm, unit: "km", text: "Raggiungi 50 km nel mese corrente." },
      { title: "Challenge 100 KM", target: 100, value: monthKm, unit: "km", text: "Raggiungi 100 km nel mese corrente." }
    ];
    $("running-challenges-grid").innerHTML = challenges.map((challenge) => {
      const pct = Math.min(100, Math.round(challenge.value / challenge.target * 100));
      return `<article class="running-challenge-card">
        <span class="running-section-label">${pct >= 100 ? "Completata" : "In corso"}</span>
        <h3>${escapeHtml(challenge.title)}</h3>
        <strong>${formatKm(Math.min(challenge.value, challenge.target))} / ${formatKm(challenge.target, 0)} ${challenge.unit}</strong>
        <p>${escapeHtml(challenge.text)}</p>
        <div class="running-linear-progress"><div style="width:${pct}%"></div></div>
      </article>`;
    }).join("");

    const programs = [
      { title: "Principiante 5 KM", duration: "8 settimane", level: "3 uscite/settimana", detail: "Alterna corsa facile e camminata, con recupero tra le sessioni. Fondo lungo progressivo fino a 5 km." },
      { title: "Intermedio 10 KM", duration: "10 settimane", level: "4 uscite/settimana", detail: "Corsa facile, intervalli controllati, ritmo costante e fondo progressivo. Inserisci un giorno di recupero." },
      { title: "Mezza maratona", duration: "12 settimane", level: "4 uscite/settimana", detail: "Alterna fondo facile, lavoro di ritmo e uscita lunga settimanale. Aumenta il carico gradualmente." },
      { title: "Maratona", duration: "16 settimane", level: "5 uscite/settimana", detail: "Pianifica corsa facile, qualità, recupero e fondo lungo progressivo; riduci il carico prima della gara." }
    ];
    $("running-programs-grid").innerHTML = programs.map((program) => {
      return `<article class="running-program-card">
        <span class="running-section-label">${program.duration} · ${program.level}</span>
        <h3>${escapeHtml(program.title)}</h3>
        <p>${escapeHtml(program.detail)}</p>
      </article>`;
    }).join("");
  }

  function renderAll() {
    renderSummaryAndGoal();
    renderMilestones();
    renderHistory();
    renderExtendedDashboard();
  }

  function findSession(id) {
    return state.sessions.find((s) => (s.client_session_id || s.localId) === id);
  }

  function showRoute(id) {
    if (state.mode !== "ready") {
      setMessage("Termina la corsa attiva prima di aprire un percorso salvato.");
      return;
    }
    const session = findSession(id);
    const points = Array.isArray(session?.route) ? session.route : [];
    if (!points.length) {
      setMessage("Questa corsa non contiene coordinate GPS da mostrare.");
      return;
    }
    ensureMap();
    clearLayers(state.liveLines);
    clearLayers(state.liveKmMarkers);
    state.liveMarker?.remove?.();
    state.liveMarker = null;
    state.liveStartMarker?.remove?.();
    state.liveStartMarker = null;
    clearPreview();
    drawRoute(points, state.previewLines, "#c8e2cb");
    addEndpointMarkers(points, state.previewMarkers);
    focusRoute(points);
    clearPreviewBtn.hidden = false;
    mapEl.scrollIntoView({ behavior: "smooth", block: "center" });
    setMessage(`Percorso di "${session.title || "Corsa"}" (${formatKm(session.distance_km)} km · ${formatInt(session.calories)} kcal).`);
  }

  async function deleteSession(id) {
    const session = findSession(id);
    if (!session) return;
    if (!window.confirm("Eliminare questa corsa? Verrà rimosso anche il percorso GPS salvato.")) return;

    state.sessions = state.sessions.filter((item) => item !== session);
    saveStore();
    renderAll();

    const user = currentUser();
    const client = authClient();
    if (user && client && (session.remoteId || session.client_session_id)) {
      let query = client.from(SESSIONS_TABLE).delete().eq("user_id", user.id);
      query = session.remoteId
        ? query.eq("id", session.remoteId)
        : query.eq("client_session_id", session.client_session_id);
      const { error } = await query;
      if (error) {
        setMessage("Corsa rimossa localmente. Eliminazione cloud non riuscita: riprova online.", true);
      } else {
        setMessage("Corsa eliminata definitivamente.");
        document.dispatchEvent(new Event("developex:runsaved"));
      }
      return;
    }
    setMessage("Corsa eliminata da questo dispositivo.");
  }

  /* ====== SUPABASE SYNC ====== */
  function baseRowFromSession(session, userId) {
    return {
      user_id: userId,
      client_session_id: session.client_session_id,
      started_at: session.started_at,
      duration_seconds: session.duration_seconds,
      distance_km: session.distance_km,
      calories: session.calories,
      average_speed_kmh: session.average_speed_kmh,
      average_pace: session.average_pace || "--:--",
      max_speed_kmh: session.max_speed_kmh || 0,
      weight_kg: session.weight_kg,
      route: session.route || []
    };
  }

  function fullRowFromSession(session, userId) {
    return {
      ...baseRowFromSession(session, userId),
      title: session.title || "",
      notes: session.notes || "",
      splits: Array.isArray(session.splits) ? session.splits : []
    };
  }

  function sessionFromRow(row) {
    return {
      localId: row.client_session_id || row.id,
      client_session_id: row.client_session_id || row.id,
      remoteId: row.id,
      title: row.title || "Allenamento Running",
      notes: row.notes || "",
      started_at: row.started_at,
      duration_seconds: row.duration_seconds,
      distance_km: Number(row.distance_km),
      calories: row.calories,
      average_speed_kmh: Number(row.average_speed_kmh),
      average_pace: row.average_pace,
      max_speed_kmh: Number(row.max_speed_kmh || 0),
      weight_kg: Number(row.weight_kg),
      route: Array.isArray(row.route) ? row.route : [],
      splits: Array.isArray(row.splits) ? row.splits : [],
      synced: true
    };
  }

  function isMissingColumnError(error) {
    return error?.code === "42703" || error?.code === "PGRST204";
  }

  async function syncPending() {
    const user = currentUser();
    const client = authClient();
    if (!user) return { syncedCount: 0, failedCount: 0 };

    const pending = state.sessions.filter((s) => !s.synced && s.client_session_id);
    if (!client) {
      if (pending.length) {
        setMessage("Corsa conservata su questo dispositivo: client Supabase non disponibile, sincronizzazione rimandata.", true);
      }
      return { syncedCount: 0, failedCount: pending.length };
    }
    let syncedAny = false;
    let syncedCount = 0;
    let failedCount = 0;

    for (const session of pending) {
      let result;
      if (state.extendedColumnsSupported) {
        result = await client.from(SESSIONS_TABLE).insert(fullRowFromSession(session, user.id)).select("id").maybeSingle();
        if (result.error && isMissingColumnError(result.error)) {
          state.extendedColumnsSupported = false;
          result = await client.from(SESSIONS_TABLE).insert(baseRowFromSession(session, user.id)).select("id").maybeSingle();
        }
      } else {
        result = await client.from(SESSIONS_TABLE).insert(baseRowFromSession(session, user.id)).select("id").maybeSingle();
      }

      if (result.error?.code === "23505" && state.extendedColumnsSupported) {
        const { error } = await client
          .from(SESSIONS_TABLE)
          .update({
            title: session.title || "",
            notes: session.notes || "",
            splits: Array.isArray(session.splits) ? session.splits : []
          })
          .eq("user_id", user.id)
          .eq("client_session_id", session.client_session_id);
        if (error && isMissingColumnError(error)) {
          state.extendedColumnsSupported = false;
        } else if (error) {
          failedCount += 1;
          continue;
        }
      }

      if (!result.error || result.error.code === "23505") {
        session.synced = true;
        if (result.data?.id) session.remoteId = result.data.id;
        syncedAny = true;
        syncedCount += 1;
      } else {
        failedCount += 1;
      }
    }

    if (pending.length) {
      saveStore();
      renderAll();
    }
    if (syncedAny) {
      document.dispatchEvent(new Event("developex:runsaved"));
    }
    if (failedCount) {
      setMessage("Corsa conservata su questo dispositivo, ma la sincronizzazione cloud non è riuscita. Verrà ritentata quando la connessione torna disponibile.", true);
    } else if (syncedAny) {
      setMessage("Corsa sincronizzata sul tuo account e classifica aggiornata!");
    }
    return { syncedCount, failedCount };
  }

  async function saveProfileRemote() {
    const user = currentUser();
    const client = authClient();
    if (!user || !client) return;
    const payload = {
      user_id: user.id,
      display_name: state.profile.displayName,
      weight_kg: state.profile.weightKg,
      weekly_goal_km: state.profile.weeklyGoalKm,
      monthly_goal_km: state.profile.monthlyGoalKm,
      single_goal_km: state.profile.singleGoalKm,
      pace_goal_seconds: state.profile.paceGoalSeconds,
      show_on_leaderboard: state.profile.showOnLeaderboard,
      updated_at: new Date().toISOString()
    };
    const { error } = await client.from(PROFILES_TABLE).upsert(payload, { onConflict: "user_id" });
    if (error) return false;
    state.profileSyncPending = false;
    saveStore();
    document.dispatchEvent(new Event("developex:runsaved"));
    return true;
  }

  async function loadProfileRemote() {
    const user = currentUser();
    const client = authClient();
    if (!user || !client) return;

    const { data, error } = await client
      .from(PROFILES_TABLE)
      .select("display_name, weight_kg, weekly_goal_km, monthly_goal_km, single_goal_km, pace_goal_seconds, show_on_leaderboard")
      .eq("user_id", user.id)
      .maybeSingle();

    if (error || !data) {
      if (!state.profile.displayName) {
        state.profile.displayName = user.user_metadata?.full_name || user.user_metadata?.name || "";
        applyProfileToForm();
      }
      return;
    }

    state.profile = {
      displayName: data.display_name || "",
      weightKg: clamp(Number(data.weight_kg) || 70, 30, 250),
      weeklyGoalKm: clamp(Number(data.weekly_goal_km) || 15, 1, 500),
      monthlyGoalKm: clamp(Number(data.monthly_goal_km) || 60, 1, 2000),
      singleGoalKm: clamp(Number(data.single_goal_km) || 5, 1, 100),
      paceGoalSeconds: clamp(Number(data.pace_goal_seconds) || 360, 180, 900),
      showOnLeaderboard: data.show_on_leaderboard !== false
    };
    applyProfileToForm();
    saveStore();
    renderSummaryAndGoal();
  }

  async function fetchSessionRows(client, userId, includeExtendedColumns) {
    const columns = includeExtendedColumns
      ? "id, client_session_id, title, notes, started_at, duration_seconds, distance_km, calories, average_speed_kmh, average_pace, max_speed_kmh, weight_kg, route, splits"
      : "id, client_session_id, started_at, duration_seconds, distance_km, calories, average_speed_kmh, average_pace, max_speed_kmh, weight_kg, route";
    const rows = [];
    const pageSize = 500;
    let offset = 0;

    while (true) {
      const { data, error } = await client
        .from(SESSIONS_TABLE)
        .select(columns)
        .eq("user_id", userId)
        .order("started_at", { ascending: false })
        .range(offset, offset + pageSize - 1);

      if (error) return { data: rows, error };
      rows.push(...(data || []));
      if (!data || data.length < pageSize) return { data: rows, error: null };
      offset += pageSize;
    }
  }

  async function loadRemote() {
    updateAuthBanner();
    loadStore();
    const user = currentUser();
    const client = authClient();
    if (!user || !client) {
      renderAll();
      return;
    }

    if (state.profileSyncPending && !(await saveProfileRemote())) {
      setMessage("Preferenze conservate su questo dispositivo: sincronizzazione cloud non riuscita, verrà ritentata online.", true);
      renderAll();
      return;
    }

    await loadProfileRemote();

    let query = await fetchSessionRows(client, user.id, state.extendedColumnsSupported);

    if (query.error && isMissingColumnError(query.error)) {
      state.extendedColumnsSupported = false;
      query = await fetchSessionRows(client, user.id, false);
    }

    if (query.error) {
      setMessage("Storico locale attivo. Esegui le migrazioni SQL di Running su Supabase per abilitare la sincronizzazione cloud.", true);
      renderAll();
      return;
    }

    const remote = (query.data || []).map(sessionFromRow);
    const remoteKeys = new Set(remote.map((s) => s.client_session_id));
    const localByKey = new Map(state.sessions.map((s) => [s.client_session_id, s]));
    const localOnly = state.sessions.filter((s) => !remoteKeys.has(s.client_session_id));
    const mergedRemote = remote.map((session) => {
      const local = localByKey.get(session.client_session_id);
      return local && !local.synced
        ? { ...session, ...local, remoteId: session.remoteId, synced: false }
        : session;
    });
    state.sessions = [...localOnly, ...mergedRemote].sort((a, b) => new Date(b.started_at) - new Date(a.started_at));
    saveStore();
    renderAll();
    const syncResult = await syncPending();
    if (state.mode === "ready") {
      setMessage(syncResult.failedCount
        ? "Storico aggiornato; alcune corse restano solo sul dispositivo perché la sincronizzazione cloud è fallita."
        : "Allenamenti aggiornati dal tuo account.", syncResult.failedCount > 0);
    }
  }

  /* ====== EVENTI ====== */
  authCta.addEventListener("click", () => {
    if (window.DEVELOPEX_AUTH?.openModal) window.DEVELOPEX_AUTH.openModal();
    else document.querySelector("[data-account-open]")?.click();
  });

  toastClose.addEventListener("click", () => {
    toastEl.hidden = true;
  });

  voiceBtn.addEventListener("click", () => {
    state.voiceEnabled = !state.voiceEnabled;
    updateVoiceUi();
    saveStore();
  });

  recenterBtn.addEventListener("click", () => {
    ensureMap();
    if (state.lastPoint) state.map.panTo([state.lastPoint.lat, state.lastPoint.lng], { animate: true, duration: 0.4 });
    else if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const { latitude, longitude, accuracy } = pos.coords;
        if (
          !Number.isFinite(latitude) || latitude < -90 || latitude > 90 ||
          !Number.isFinite(longitude) || longitude < -180 || longitude > 180 ||
          !Number.isFinite(accuracy) || accuracy > MAX_GPS_ACCURACY_M
        ) {
          setGps("Segnale GPS debole", "weak");
          setMessage("Posizione non abbastanza precisa per centrare la mappa.", true);
          return;
        }
        const point = { lat: latitude, lng: longitude };
        updateLiveMarker(point);
        state.map?.setView([latitude, longitude], 15, { animate: true });
      }, (error) => {
        setGps(error.code === 1 ? "Permesso negato" : "GPS non disponibile", "weak");
        setMessage(error.code === 1
          ? "Consenti l'accesso alla posizione per centrare la mappa."
          : "Non è stato possibile leggere la posizione GPS.", true);
      }, { enableHighAccuracy: true, maximumAge: 0, timeout: 15000 });
    }
  });

  clearPreviewBtn.addEventListener("click", clearPreview);

  startBtn.addEventListener("click", startRun);
  pauseBtn.addEventListener("click", pauseRun);
  resumeBtn.addEventListener("click", resumeRun);
  stopBtn.addEventListener("click", () => stopRun(false));
  $("running-fullscreen-close")?.addEventListener("click", () => {
    if (fullscreenEl) fullscreenEl.hidden = true;
  });
  fullscreenPauseBtn?.addEventListener("click", pauseRun);
  fullscreenResumeBtn?.addEventListener("click", resumeRun);
  fullscreenStopBtn?.addEventListener("click", () => stopRun(false));

  profileForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    state.profile.weightKg = currentWeight();
    state.profile.weeklyGoalKm = currentWeeklyGoal();
    state.profile.monthlyGoalKm = clamp(Number(monthlyGoalInput?.value) || 60, 1, 2000);
    state.profile.singleGoalKm = clamp(Number(singleGoalInput?.value) || 5, 1, 100);
    state.profile.paceGoalSeconds = clamp((Number(paceGoalInput?.value) || 6) * 60, 180, 900);
    state.profile.displayName = displayNameInput.value.trim().slice(0, 40);
    state.profile.showOnLeaderboard = showLeaderboardInput.checked;
    state.profileSyncPending = Boolean(currentUser());
    applyProfileToForm();
    saveStore();
    renderLive();
    renderSummaryAndGoal();

    if (currentUser()) {
      const saved = await saveProfileRemote();
      setMessage(saved
        ? "Preferenze runner salvate e sincronizzate sul cloud!"
        : "Preferenze salvate su questo dispositivo, ma la sincronizzazione cloud non è riuscita.", !saved);
    } else {
      setMessage("Preferenze salvate su questo dispositivo. Accedi per sincronizzarle.");
    }
  });

  historyEl.addEventListener("click", (event) => {
    const routeBtn = event.target.closest("[data-route]");
    const deleteBtn = event.target.closest("[data-delete]");
    if (routeBtn) showRoute(routeBtn.dataset.route);
    if (deleteBtn) deleteSession(deleteBtn.dataset.delete);
  });

  summaryClose.addEventListener("click", closeSummaryModal);
  summaryModal.addEventListener("click", (event) => {
    if (event.target === summaryModal) closeSummaryModal();
  });

  modalViewRouteBtn.addEventListener("click", () => {
    const id = state.lastFinishedSessionId;
    closeSummaryModal();
    if (id) showRoute(id);
  });

  $("modal-run-share")?.addEventListener("click", async () => {
    const session = findSession(state.lastFinishedSessionId);
    if (!session) return;
    const text = `DevelopeX Running: ${formatKm(session.distance_km)} km in ${formatClock(session.duration_seconds)} (${formatPace(Number(session.duration_seconds) / Math.max(Number(session.distance_km), .01))} /km).`;
    try {
      if (navigator.share) {
        await navigator.share({ title: session.title || "DevelopeX Running", text });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        setMessage("Risultato copiato negli appunti.");
      } else {
        setMessage("Condivisione non supportata da questo browser.", true);
      }
    } catch (error) {
      if (error?.name !== "AbortError") setMessage("Impossibile condividere il risultato.", true);
    }
  });

  summaryForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const session = findSession(state.lastFinishedSessionId);
    if (session) {
      session.title = modalTitleInput.value.trim().slice(0, 80) || "Allenamento Running";
      session.notes = modalNotesInput.value.trim().slice(0, 300);
      saveStore();
      renderHistory();

      const user = currentUser();
      const client = authClient();
      if (user && client && state.extendedColumnsSupported && session.synced) {
        let q = client.from(SESSIONS_TABLE).update({ title: session.title, notes: session.notes }).eq("user_id", user.id);
        q = session.remoteId ? q.eq("id", session.remoteId) : q.eq("client_session_id", session.client_session_id);
        const { error } = await q;
        if (error) {
          session.synced = false;
          saveStore();
          renderHistory();
          setMessage("Dettagli aggiornati sul dispositivo, ma non sul cloud. Riprova quando la connessione è disponibile.", true);
        }
      }
    }
    closeSummaryModal();
  });

  // Tab switcher evidenziazione
  document.querySelectorAll("[data-run-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-run-tab]").forEach((el) => el.classList.remove("is-active"));
      tab.classList.add("is-active");
    });
  });

  $("running-recovery-resume")?.addEventListener("click", () => {
    const snapshot = state.recoveredSession;
    if (!snapshot) return;
    state.startedAt = snapshot.startedAt;
    state.clientSessionId = snapshot.clientSessionId;
    state.accumulatedMs = Number(snapshot.accumulatedMs || 0);
    state.distanceM = Number(snapshot.distanceM || 0);
    state.maxSpeedKmh = Number(snapshot.maxSpeedKmh || 0);
    state.route = Array.isArray(snapshot.route) ? snapshot.route : [];
    state.splits = Array.isArray(snapshot.splits) ? snapshot.splits : [];
    state.lastSplitKm = Number(snapshot.lastSplitKm || 0);
    state.lastSplitSeconds = Number(snapshot.lastSplitSeconds || 0);
    state.reachedKm = new Set(snapshot.reachedKm || []);
    state.reachedKcal = new Set(snapshot.reachedKcal || []);
    state.reachedMin = new Set(snapshot.reachedMin || []);
    state.lastPoint = null;
    state.runningSince = null;
    state.pendingGpsAction = "resume";
    setMode("locating");
    recoveryBanner.hidden = true;
    ensureMap();
    if (state.route.length) {
      drawRoute(state.route, state.liveLines, "#b6cfb9");
      addEndpointMarkers(state.route, state.liveKmMarkers);
      focusRoute(compactRoute(state.route));
    }
    startWatch();
    startTimer();
    saveActiveSnapshot();
    window.clearInterval(state.snapshotTimer);
    state.snapshotTimer = window.setInterval(saveActiveSnapshot, 5000);
    setMessage("Corsa ripristinata. Attendi il nuovo fix GPS prima della ripresa.");
  });

  $("running-recovery-discard")?.addEventListener("click", () => {
    clearActiveSnapshot();
    state.recoveredSession = null;
    recoveryBanner.hidden = true;
    setMessage("Sessione interrotta eliminata.");
  });

  window.addEventListener("resize", () => state.map?.invalidateSize());
  document.addEventListener("developex:authchange", loadRemote);
  window.addEventListener("online", loadRemote);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible" || state.mode !== "running") return;
    state.lastPoint = null;
    state.currentSpeedKmh = 0;
    if (state.watchIsNative) {
      renderLive();
      return;
    }
    stopWatch();
    startWatch();
    renderLive();
  });

  // Rotazione frase motivazionale quando si è pronti
  window.setInterval(() => {
    if (state.mode !== "ready") return;
    state.quoteIndex = (state.quoteIndex + 1) % COACH_QUOTES.length;
    liveQuoteEl.textContent = `"${COACH_QUOTES[state.quoteIndex]}"`;
  }, 14000);

  loadStore();
  loadActiveSnapshot();
  updateAuthBanner();
  ensureMap();
  setMode("ready");
  renderLive();
  renderAll();
  window.setTimeout(loadRemote, 350);
})();
