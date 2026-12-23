const sessionMessages = {
  it: {
    ready: "Pronto",
    resting: "Recupero in corso",
    restDone: "Recupero terminato",
    calorieEstimate: "Stima indicativa: circa {value} kcal",
    sessionSaved: "Sessione salvata: {value} kcal stimate.",
    invalidEstimate: "Inserisci peso e durata validi per calcolare le calorie.",
    notesSaved: "Le note saranno salvate nel browser.",
    noteRequired: "Inserisci una nota.",
    noteSaved: "Nota salvata!",
    noteSaveFailed: "Impossibile salvare la sessione in questo browser.",
    exerciseTimer: "Tempo esercizio",
    seconds: "secondi",
    start: "Avvia",
    pause: "Pausa",
    reset: "Reset",
    timerRunning: "In corso",
    timerPaused: "In pausa",
    timerDone: "Tempo terminato",
    spotify: "Cerca la playlist DevelopeX su Spotify",
    weeklyTitle: "Il tuo ritmo settimanale",
    weeklyHint: "Scegli il numero di sessioni da completare ogni settimana.",
    weeklyCount: "{completed} di {goal} allenamenti questa settimana",
    weeklyStreak: "{count} settimane consecutive",
    weeklyComplete: "Obiettivo settimanale raggiunto",
    weeklyGoalLabel: "Obiettivo allenamenti a settimana",
    weeklyGoalSaved: "Obiettivo aggiornato",
    progressTitle: "Misure e record",
    progressIntro: "Registra i tuoi progressi e consulta lo storico personale.",
    measurementTitle: "Misure corporee",
    recordTitle: "Record personale",
    measurementType: "Misura",
    measurementValue: "Valore",
    recordedDate: "Data",
    saveMeasurement: "Salva misura",
    recordExercise: "Esercizio",
    recordValue: "Risultato",
    recordUnit: "Unità",
    saveRecord: "Salva record",
    historyTitle: "Storico personale",
    emptyHistory: "Le misure e i record che aggiungi compariranno qui.",
    measurementSaved: "Misura salvata.",
    recordSaved: "Record salvato.",
    entryLoadFailed: "Storico cloud non disponibile: i nuovi dati saranno salvati su questo dispositivo.",
    entrySaveFailed: "Non è stato possibile salvare la voce. Riprova.",
    entryDeleteFailed: "Non è stato possibile eliminare la voce. Riprova.",
    entryRemoved: "Voce eliminata.",
    deviceOnly: "Salvato su questo dispositivo.",
    deleteEntry: "Elimina",
    bodyWeight: "Peso corporeo",
    waist: "Girovita",
    hips: "Fianchi",
    chest: "Torace",
    arm: "Braccio",
    thigh: "Coscia",
    repetitions: "Ripetizioni",
    secondsUnit: "Secondi",
    kilograms: "kg",
    alternatives: "Varianti dell’esercizio",
    easier: "Più facile",
    harder: "Più impegnativa",
    easierTip: "Riduci l’escursione oppure usa un appoggio stabile.",
    harderTip: "Aumenta gradualmente ripetizioni o tempo sotto tensione, mantenendo la tecnica.",
    calendarTitle: "Calendario allenamenti",
    chooseDate: "Data sessione",
    addSession: "Aggiungi sessione",
    previousMonth: "Mese precedente",
    nextMonth: "Mese successivo",
    agenda: "Sessioni del giorno",
    noSessions: "Nessuna sessione programmata per questa data.",
    markComplete: "Segna come completata",
    completed: "Completata",
    removeSession: "Rimuovi sessione",
    duplicateSession: "Questa sessione è già programmata per la data selezionata.",
    scheduleSaved: "Sessione aggiunta al calendario.",
    calendarSaveFailed: "Calendario non disponibile in questo browser.",
    cloudLoading: "Caricamento dei dati del tuo account…",
    cloudLoadFailed: "Non è stato possibile caricare i dati dal tuo account.",
    cloudSaveFailed: "Non è stato possibile salvare sul tuo account. Riprova.",
    foundation: "Fondamenta",
    progression: "Sviluppo",
    advanced: "Avanzato"
  },
  en: {
    ready: "Ready",
    resting: "Rest in progress",
    restDone: "Rest complete",
    calorieEstimate: "Approximate estimate: about {value} kcal",
    sessionSaved: "Workout saved: {value} kcal estimated.",
    invalidEstimate: "Enter a valid weight and duration to estimate calories.",
    notesSaved: "Your notes will be saved in this browser.",
    noteRequired: "Enter a note.",
    noteSaved: "Note saved!",
    noteSaveFailed: "This browser could not save the workout.",
    exerciseTimer: "Exercise timer",
    seconds: "seconds",
    start: "Start",
    pause: "Pause",
    reset: "Reset",
    timerRunning: "Running",
    timerPaused: "Paused",
    timerDone: "Time complete",
    spotify: "Find the DevelopeX playlist on Spotify",
    weeklyTitle: "Your weekly rhythm",
    weeklyHint: "Choose how many workouts to complete each week.",
    weeklyCount: "{completed} of {goal} workouts this week",
    weeklyStreak: "{count} consecutive weeks",
    weeklyComplete: "Weekly goal reached",
    weeklyGoalLabel: "Workout goal per week",
    weeklyGoalSaved: "Goal updated",
    progressTitle: "Measurements and records",
    progressIntro: "Track your progress and review your personal history.",
    measurementTitle: "Body measurements",
    recordTitle: "Personal record",
    measurementType: "Measurement",
    measurementValue: "Value",
    recordedDate: "Date",
    saveMeasurement: "Save measurement",
    recordExercise: "Exercise",
    recordValue: "Result",
    recordUnit: "Unit",
    saveRecord: "Save record",
    historyTitle: "Personal history",
    emptyHistory: "Measurements and records you add will appear here.",
    measurementSaved: "Measurement saved.",
    recordSaved: "Record saved.",
    entryLoadFailed: "Cloud history unavailable. New entries will be saved on this device.",
    entrySaveFailed: "The entry could not be saved. Try again.",
    entryDeleteFailed: "The entry could not be deleted. Try again.",
    entryRemoved: "Entry deleted.",
    deviceOnly: "Saved on this device.",
    deleteEntry: "Delete",
    bodyWeight: "Body weight",
    waist: "Waist",
    hips: "Hips",
    chest: "Chest",
    arm: "Arm",
    thigh: "Thigh",
    repetitions: "Repetitions",
    secondsUnit: "Seconds",
    kilograms: "kg",
    alternatives: "Exercise variations",
    easier: "Easier",
    harder: "More challenging",
    easierTip: "Use a smaller range of motion or a stable support.",
    harderTip: "Gradually add repetitions or time under tension while keeping good form.",
    calendarTitle: "Workout calendar",
    chooseDate: "Workout date",
    addSession: "Schedule workout",
    previousMonth: "Previous month",
    nextMonth: "Next month",
    agenda: "Sessions for this day",
    noSessions: "No workouts scheduled for this date.",
    markComplete: "Mark as complete",
    completed: "Completed",
    removeSession: "Remove workout",
    duplicateSession: "This workout is already scheduled for the selected date.",
    scheduleSaved: "Workout added to your calendar.",
    calendarSaveFailed: "The calendar is unavailable in this browser.",
    cloudLoading: "Loading your account data…",
    cloudLoadFailed: "Your account data could not be loaded.",
    cloudSaveFailed: "Your data could not be saved to your account. Try again.",
    foundation: "Foundations",
    progression: "Progression",
    advanced: "Advanced"
  },
  de: {
    ready: "Bereit",
    resting: "Pause läuft",
    restDone: "Pause beendet",
    calorieEstimate: "Ungefähre Schätzung: etwa {value} kcal",
    sessionSaved: "Training gespeichert: etwa {value} kcal.",
    invalidEstimate: "Gib ein gültiges Gewicht und eine gültige Dauer ein.",
    notesSaved: "Deine Notizen werden in diesem Browser gespeichert.",
    noteRequired: "Bitte gib eine Notiz ein.",
    noteSaved: "Notiz gespeichert!",
    noteSaveFailed: "Das Training konnte in diesem Browser nicht gespeichert werden.",
    exerciseTimer: "Übungstimer",
    seconds: "Sekunden",
    start: "Start",
    pause: "Pause",
    reset: "Zurücksetzen",
    timerRunning: "Läuft",
    timerPaused: "Pausiert",
    timerDone: "Zeit abgelaufen",
    spotify: "DevelopeX-Playlist auf Spotify suchen",
    weeklyTitle: "Dein Wochenrhythmus",
    weeklyHint: "Lege fest, wie viele Trainingseinheiten du pro Woche schaffen möchtest.",
    weeklyCount: "{completed} von {goal} Trainingseinheiten diese Woche",
    weeklyStreak: "{count} Wochen in Folge",
    weeklyComplete: "Wochenziel erreicht",
    weeklyGoalLabel: "Trainingsziel pro Woche",
    weeklyGoalSaved: "Ziel aktualisiert",
    progressTitle: "Messwerte und Bestleistungen",
    progressIntro: "Halte deine Fortschritte fest und sieh dir deinen Verlauf an.",
    measurementTitle: "Körpermaße",
    recordTitle: "Persönliche Bestleistung",
    measurementType: "Messwert",
    measurementValue: "Wert",
    recordedDate: "Datum",
    saveMeasurement: "Messwert speichern",
    recordExercise: "Übung",
    recordValue: "Ergebnis",
    recordUnit: "Einheit",
    saveRecord: "Bestleistung speichern",
    historyTitle: "Persönlicher Verlauf",
    emptyHistory: "Deine Messwerte und Bestleistungen erscheinen hier.",
    measurementSaved: "Messwert gespeichert.",
    recordSaved: "Bestleistung gespeichert.",
    entryLoadFailed: "Cloud-Verlauf nicht verfügbar. Neue Einträge werden auf diesem Gerät gespeichert.",
    entrySaveFailed: "Der Eintrag konnte nicht gespeichert werden. Bitte versuche es erneut.",
    entryDeleteFailed: "Der Eintrag konnte nicht gelöscht werden. Bitte versuche es erneut.",
    entryRemoved: "Eintrag gelöscht.",
    deviceOnly: "Auf diesem Gerät gespeichert.",
    deleteEntry: "Löschen",
    bodyWeight: "Körpergewicht",
    waist: "Taille",
    hips: "Hüfte",
    chest: "Brust",
    arm: "Arm",
    thigh: "Oberschenkel",
    repetitions: "Wiederholungen",
    secondsUnit: "Sekunden",
    kilograms: "kg",
    alternatives: "Übungsvarianten",
    easier: "Einfacher",
    harder: "Anspruchsvoller",
    easierTip: "Verkleinere den Bewegungsumfang oder nutze eine stabile Unterstützung.",
    harderTip: "Erhöhe Wiederholungen oder Haltezeit schrittweise und achte auf saubere Technik.",
    calendarTitle: "Trainingskalender",
    chooseDate: "Trainingstag",
    addSession: "Training einplanen",
    previousMonth: "Vorheriger Monat",
    nextMonth: "Nächster Monat",
    agenda: "Einheiten an diesem Tag",
    noSessions: "Für dieses Datum ist kein Training geplant.",
    markComplete: "Als erledigt markieren",
    completed: "Erledigt",
    removeSession: "Training entfernen",
    duplicateSession: "Dieses Training ist für das ausgewählte Datum bereits geplant.",
    scheduleSaved: "Training zum Kalender hinzugefügt.",
    calendarSaveFailed: "Der Kalender ist in diesem Browser nicht verfügbar.",
    cloudLoading: "Deine Kontodaten werden geladen…",
    cloudLoadFailed: "Deine Kontodaten konnten nicht geladen werden.",
    cloudSaveFailed: "Deine Daten konnten nicht gespeichert werden. Bitte versuche es erneut.",
    foundation: "Grundlagen",
    progression: "Aufbau",
    advanced: "Fortgeschritten"
  },
  fr: {
    ready: "Prêt",
    resting: "Récupération en cours",
    restDone: "Récupération terminée",
    calorieEstimate: "Estimation indicative : environ {value} kcal",
    sessionSaved: "Séance enregistrée : {value} kcal estimées.",
    invalidEstimate: "Saisissez un poids et une durée valides pour estimer les calories.",
    notesSaved: "Vos notes seront enregistrées dans ce navigateur.",
    noteRequired: "Saisissez une note.",
    noteSaved: "Note enregistrée !",
    noteSaveFailed: "Impossible d’enregistrer la séance dans ce navigateur.",
    exerciseTimer: "Minuteur d’exercice",
    seconds: "secondes",
    start: "Démarrer",
    pause: "Pause",
    reset: "Réinitialiser",
    timerRunning: "En cours",
    timerPaused: "En pause",
    timerDone: "Temps écoulé",
    spotify: "Rechercher la playlist DevelopeX sur Spotify",
    weeklyTitle: "Votre rythme hebdomadaire",
    weeklyHint: "Choisissez le nombre de séances à terminer chaque semaine.",
    weeklyCount: "{completed} séances sur {goal} cette semaine",
    weeklyStreak: "{count} semaines consécutives",
    weeklyComplete: "Objectif hebdomadaire atteint",
    weeklyGoalLabel: "Objectif de séances par semaine",
    weeklyGoalSaved: "Objectif mis à jour",
    progressTitle: "Mensurations et records",
    progressIntro: "Suivez vos progrès et consultez votre historique personnel.",
    measurementTitle: "Mensurations corporelles",
    recordTitle: "Record personnel",
    measurementType: "Mesure",
    measurementValue: "Valeur",
    recordedDate: "Date",
    saveMeasurement: "Enregistrer la mesure",
    recordExercise: "Exercice",
    recordValue: "Résultat",
    recordUnit: "Unité",
    saveRecord: "Enregistrer le record",
    historyTitle: "Historique personnel",
    emptyHistory: "Les mesures et records ajoutés apparaîtront ici.",
    measurementSaved: "Mesure enregistrée.",
    recordSaved: "Record enregistré.",
    entryLoadFailed: "Historique cloud indisponible. Les nouvelles données seront enregistrées sur cet appareil.",
    entrySaveFailed: "Impossible d’enregistrer cette entrée. Veuillez réessayer.",
    entryDeleteFailed: "Impossible de supprimer cette entrée. Veuillez réessayer.",
    entryRemoved: "Entrée supprimée.",
    deviceOnly: "Enregistré sur cet appareil.",
    deleteEntry: "Supprimer",
    bodyWeight: "Poids corporel",
    waist: "Tour de taille",
    hips: "Hanches",
    chest: "Poitrine",
    arm: "Bras",
    thigh: "Cuisse",
    repetitions: "Répétitions",
    secondsUnit: "Secondes",
    kilograms: "kg",
    alternatives: "Variantes de l’exercice",
    easier: "Plus facile",
    harder: "Plus difficile",
    easierTip: "Réduisez l’amplitude ou utilisez un appui stable.",
    harderTip: "Augmentez progressivement les répétitions ou le temps sous tension en gardant une bonne technique.",
    calendarTitle: "Calendrier d’entraînement",
    chooseDate: "Date de la séance",
    addSession: "Planifier la séance",
    previousMonth: "Mois précédent",
    nextMonth: "Mois suivant",
    agenda: "Séances du jour",
    noSessions: "Aucune séance prévue à cette date.",
    markComplete: "Marquer comme terminée",
    completed: "Terminée",
    removeSession: "Supprimer la séance",
    duplicateSession: "Cette séance est déjà prévue à la date sélectionnée.",
    scheduleSaved: "Séance ajoutée au calendrier.",
    calendarSaveFailed: "Le calendrier n’est pas disponible dans ce navigateur.",
    cloudLoading: "Chargement des données de votre compte…",
    cloudLoadFailed: "Impossible de charger les données de votre compte.",
    cloudSaveFailed: "Impossible d’enregistrer vos données. Veuillez réessayer.",
    foundation: "Fondations",
    progression: "Progression",
    advanced: "Avancé"
  }
};

function setSessionMessage(element, key, value) {
  if (!element) return;

  const language = document.documentElement.lang;
  const messages = sessionMessages[language] || sessionMessages.it;
  const template = messages[key] || sessionMessages.it[key] || "";

  element.dataset.message = key;
  if (value !== undefined) element.dataset.messageValue = String(value);
  element.textContent = template.replace("{value}", element.dataset.messageValue || "");
}

document.addEventListener("developex:languagechange", () => {
  document.querySelectorAll(".session-tools").forEach((box) => {
    ["[data-status]", "[data-result]", "[data-saved]"].forEach((selector) => {
      const element = box.querySelector(selector);
      if (element?.dataset.message) {
        setSessionMessage(element, element.dataset.message);
      }
    });
  });
  initializeExerciseAlternatives();
  updateExerciseControlLanguage();
  renderProgressHistory();
  renderCalendar();
  renderProgramSummary();
});

document.addEventListener("developex:authchange", (event) => {
  const user = event.detail?.user || null;

  if (!user) {
    cloudAccountUser = null;
    cloudAccountReady = false;
    cloudWorkoutEntries = null;
    calendarSessions = readCalendarSessions();
    progressCloudUser = null;
    progressCloudReady = true;
    progressCloudAvailable = false;
    progressEntries = readLocalProgressEntries();
    renderProgressHistory();
    renderCalendar();
    renderProgramSummary();
    return;
  }

  cloudAccountUser = user;
  cloudAccountReady = false;
  cloudWorkoutEntries = [];
  calendarSessions = [];
  progressCloudUser = user;
  progressCloudReady = false;
  progressCloudAvailable = false;
  progressEntries = [];
  renderProgressHistory();
  calendarNoticeKey = "cloudLoading";
  renderCalendar();
  renderProgramSummary();
  loadCloudWorkoutSessions(user);
  loadCloudProgressEntries(user);
});

function currentSessionMessages() {
  return sessionMessages[document.documentElement.lang] || sessionMessages.it;
}

function exerciseSecondsFromMeta(meta) {
  const timedRange = meta.match(/(\d+)\s*[–-]\s*\d+\s*(?:secondi|seconds|sekunden)/i);
  return timedRange ? Number(timedRange[1]) : 45;
}

function openSpotifyPlaylist(event) {
  const isAndroid = /android/i.test(navigator.userAgent);
  const isAppleMobile = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const playStoreUrl = "https://play.google.com/store/apps/details?id=com.spotify.music";
  const appStoreUrl = "https://apps.apple.com/app/spotify-music-and-podcasts/id324684580";

  if (isAndroid) {
    event.preventDefault();
    window.location.href = `intent://search/DevelopeX#Intent;scheme=spotify;package=com.spotify.music;S.browser_fallback_url=${encodeURIComponent(playStoreUrl)};end`;
    return;
  }

  if (isAppleMobile) {
    event.preventDefault();
    let fallbackTimer = window.setTimeout(() => {
      if (document.visibilityState === "visible") window.location.href = appStoreUrl;
    }, 1400);
    const clearFallback = () => {
      if (document.visibilityState !== "hidden") return;
      window.clearTimeout(fallbackTimer);
      fallbackTimer = null;
      document.removeEventListener("visibilitychange", clearFallback);
    };
    document.addEventListener("visibilitychange", clearFallback);
    window.addEventListener("pagehide", () => window.clearTimeout(fallbackTimer), { once: true });
    window.location.href = "spotify://search/DevelopeX";
    return;
  }

  event.preventDefault();
  window.open("https://open.spotify.com/search/DevelopeX", "_blank", "noopener,noreferrer");
}

function updateExerciseControlLanguage() {
  const messages = currentSessionMessages();
  updateExerciseAlternativeLanguage();

  document.querySelectorAll("[data-spotify-label]").forEach((label) => {
    label.textContent = messages.spotify;
  });
  document.querySelectorAll("[data-spotify-open]").forEach((button) => {
    button.setAttribute("aria-label", messages.spotify);
  });

  document.querySelectorAll(".exercise-controls").forEach((controls) => {
    const title = controls.closest(".exercise")?.querySelector(".exercise-info h3")?.textContent.trim() || "";
    const spotifyLink = controls.querySelector(".exercise-spotify");
    const timerLabel = controls.querySelector(".exercise-timer-label");
    const secondsLabel = controls.querySelector(".exercise-timer-unit");
    const startButton = controls.querySelector("[data-exercise-start]");
    const resetButton = controls.querySelector("[data-exercise-reset]");
    const secondsInput = controls.querySelector("[data-exercise-seconds]");
    const status = controls.querySelector(".exercise-timer-status");
    const timerState = controls.dataset.timerState || "ready";

    if (timerLabel) timerLabel.textContent = messages.exerciseTimer;
    if (secondsLabel) secondsLabel.textContent = messages.seconds;
    if (startButton) {
      const startLabel = timerState === "running" ? messages.pause : messages.start;
      startButton.textContent = startLabel;
      startButton.setAttribute("aria-label", `${startLabel}: ${title}`);
    }
    if (resetButton) {
      resetButton.textContent = messages.reset;
      resetButton.setAttribute("aria-label", `${messages.reset}: ${title}`);
    }
    if (secondsInput) secondsInput.setAttribute("aria-label", `${messages.exerciseTimer}: ${title} (${messages.seconds})`);
    if (status) {
      const stateMessages = {
        ready: messages.ready,
        running: messages.timerRunning,
        paused: messages.timerPaused,
        done: messages.timerDone
      };
      status.textContent = stateMessages[timerState] || messages.ready;
    }
    if (spotifyLink) {
      spotifyLink.textContent = messages.spotify;
      spotifyLink.href = "https://open.spotify.com/search/DevelopeX";
      spotifyLink.setAttribute("aria-label", messages.spotify);
    }
  });
}

const exerciseVariantClasses = {
  "squat-anatomy": "squat",
  "pushup-anatomy": "pushup",
  "lunge-anatomy": "lunge",
  "bridge-anatomy": "posterior",
  "hamstring-anatomy": "posterior",
  "row-anatomy": "row",
  "calf-anatomy": "calf",
  "deadbug-anatomy": "core",
  "sideplank-anatomy": "core",
  "hollow-anatomy": "core",
  "pike-anatomy": "pike"
};

const exerciseVariantAnchors = {
  foundation: {
    squat: "squat", pushup: "push-up", lunge: "lunge", posterior: "posterior-chain",
    row: "row", calf: "calf", core: "core"
  },
  progression: {
    squat: "squat", pushup: "push-up", lunge: "lunge", posterior: "posterior-chain",
    row: "row", calf: "calf", core: "core", pike: "pike"
  },
  advanced: {
    squat: "squat", pushup: "push-up", lunge: "lunge", posterior: "posterior-chain",
    row: "row", calf: "calf", core: "core", pike: "pike"
  }
};

const exerciseLevelFiles = {
  foundation: "sviluppo-x-casa.html",
  progression: "sviluppo-x-casa.html",
  advanced: "sviluppo-x-casa.html"
};

const exerciseLevelOrder = ["foundation", "progression", "advanced"];

function exerciseAnchorFor(level, type) {
  if (type === "pike" && level === "foundation") return "push-up";
  return exerciseVariantAnchors[level]?.[type] || "";
}

function updateExerciseAlternativeLanguage() {
  const messages = currentSessionMessages();
  document.querySelectorAll(".exercise-variants").forEach((details) => {
    const summary = details.querySelector("summary");
    if (summary) summary.textContent = messages.alternatives;

    details.querySelectorAll("[data-variant-direction]").forEach((link) => {
      const direction = link.dataset.variantDirection;
      const targetLevel = link.dataset.variantLevel;
      const title = link.closest(".exercise")?.querySelector(".exercise-info h3")?.textContent.trim() || "";
      link.textContent = `${messages[direction]} · ${messages[targetLevel]}`;
      link.setAttribute("aria-label", `${link.textContent}: ${title}`);
    });

    details.querySelectorAll("[data-variant-tip]").forEach((tip) => {
      tip.textContent = messages[`${tip.dataset.variantTip}Tip`];
    });
  });
}

function initializeExerciseAlternatives() {
  const currentLevel = document.body.classList.contains("level-foundation")
    ? "foundation"
    : document.body.classList.contains("level-development")
      ? "progression"
      : "advanced";
  const currentLevelIndex = exerciseLevelOrder.indexOf(currentLevel);

  document.querySelectorAll(".exercise.card").forEach((exercise) => {
    const figure = exercise.querySelector(".exercise-pose");
    const type = Object.entries(exerciseVariantClasses)
      .find(([className]) => figure?.classList.contains(className))?.[1];
    const info = exercise.querySelector(".exercise-info");
    if (!type || !info || exercise.querySelector(".exercise-variants")) return;

    const anchor = exerciseAnchorFor(currentLevel, type);
    if (anchor) exercise.id = `exercise-${anchor}`;

    const details = document.createElement("details");
    details.className = "exercise-variants";
    const summary = document.createElement("summary");
    details.append(summary);
    const options = document.createElement("div");
    options.className = "exercise-variant-options";

    [
      { direction: "easier", targetIndex: currentLevelIndex - 1 },
      { direction: "harder", targetIndex: currentLevelIndex + 1 }
    ].forEach(({ direction, targetIndex }) => {
      if (targetIndex < 0 || targetIndex >= exerciseLevelOrder.length) {
        const tip = document.createElement("p");
        tip.dataset.variantTip = direction;
        options.append(tip);
        return;
      }

      const targetLevel = exerciseLevelOrder[targetIndex];
      const targetAnchor = exerciseAnchorFor(targetLevel, type);
      if (!targetAnchor) return;
      const link = document.createElement("a");
      link.className = "exercise-variant-link";
      link.dataset.variantDirection = direction;
      link.dataset.variantLevel = targetLevel;
      link.href = `${exerciseLevelFiles[targetLevel]}#exercise-${targetAnchor}`;
      options.append(link);
    });

    details.append(options);
    info.append(details);
  });

  updateExerciseAlternativeLanguage();
}

function initializeExerciseTimers() {
  document.querySelectorAll(".exercise.card").forEach((exercise) => {
    if (exercise.querySelector(".exercise-controls")) return;

    const info = exercise.querySelector(".exercise-info");
    const title = info?.querySelector("h3")?.textContent.trim();
    if (!info || !title) return;

    const controls = document.createElement("div");
    controls.className = "exercise-controls";
    controls.dataset.timerState = "ready";

    const timer = document.createElement("div");
    timer.className = "exercise-timer";
    timer.innerHTML = '<div class="exercise-timer-top"><span class="exercise-timer-label"></span><span class="exercise-timer-display" aria-live="polite"></span></div><label class="exercise-timer-input"><input type="number" min="5" max="3600" step="5" value="45" aria-label="45" data-exercise-seconds><span class="exercise-timer-unit"></span></label><div class="exercise-timer-actions"><button class="button" type="button" data-exercise-start></button><button class="button button-secondary" type="button" data-exercise-reset></button></div><p class="exercise-timer-status" aria-live="polite"></p>';

    const secondsInput = timer.querySelector("[data-exercise-seconds]");
    const suggestedSeconds = exerciseSecondsFromMeta(info.querySelector(".exercise-meta")?.textContent || "");
    secondsInput.value = String(suggestedSeconds);

    const spotifyLink = document.createElement("a");
    spotifyLink.className = "exercise-spotify";
    spotifyLink.target = "_blank";
    spotifyLink.rel = "noopener noreferrer";
    spotifyLink.addEventListener("click", openSpotifyPlaylist);

    controls.append(timer, spotifyLink);
    exercise.append(controls);

    const display = timer.querySelector(".exercise-timer-display");
    const startButton = timer.querySelector("[data-exercise-start]");
    const resetButton = timer.querySelector("[data-exercise-reset]");
    const status = timer.querySelector(".exercise-timer-status");
    let remaining = suggestedSeconds;
    let interval = null;

    const updateDisplay = () => {
      display.textContent = `${String(Math.floor(remaining / 60)).padStart(2, "0")}:${String(remaining % 60).padStart(2, "0")}`;
    };

    const setState = (state) => {
      controls.dataset.timerState = state;
      updateExerciseControlLanguage();
    };

    updateDisplay();

    startButton.addEventListener("click", () => {
      if (interval) {
        clearInterval(interval);
        interval = null;
        setState("paused");
        return;
      }

      if (remaining <= 0) {
        remaining = Number(secondsInput.value) || suggestedSeconds;
        updateDisplay();
      }

      setState("running");
      interval = setInterval(() => {
        remaining -= 1;
        updateDisplay();

        if (remaining <= 0) {
          clearInterval(interval);
          interval = null;
          setState("done");
        }
      }, 1000);
    });

    resetButton.addEventListener("click", () => {
      clearInterval(interval);
      interval = null;
      remaining = Math.min(3600, Math.max(5, Number(secondsInput.value) || suggestedSeconds));
      secondsInput.value = String(remaining);
      updateDisplay();
      setState("ready");
    });

    secondsInput.addEventListener("change", () => {
      clearInterval(interval);
      interval = null;
      remaining = Math.min(3600, Math.max(5, Number(secondsInput.value) || suggestedSeconds));
      secondsInput.value = String(remaining);
      updateDisplay();
      setState("ready");
    });
  });

  document.querySelectorAll("[data-spotify-open]").forEach((button) => {
    if (button.dataset.spotifyReady) return;
    button.dataset.spotifyReady = "true";
    button.addEventListener("click", openSpotifyPlaylist);
  });

  updateExerciseControlLanguage();
}

initializeExerciseAlternatives();
initializeExerciseTimers();

function estimateSessionCalories(box) {
  const weight = Number(box.querySelector("[data-weight]")?.value);
  const duration = Number(box.querySelector("[data-minutes]")?.value);

  if (!Number.isFinite(weight) || !Number.isFinite(duration) || weight <= 0 || duration <= 0) {
    return null;
  }

  return Math.round(5 * 3.5 * weight / 200 * duration);
}

document.querySelectorAll(".session-tools").forEach((box) => {

  /* CALORIE */

  box.querySelector("[data-calculate]").addEventListener("click", () => {
    const calories = estimateSessionCalories(box);
    if (calories === null) return;

    setSessionMessage(box.querySelector("[data-result]"), "calorieEstimate", calories);
  });

  /* DIARIO */

  box.querySelector("[data-save]").addEventListener("click", async () => {

    const note = box.querySelector("[data-note]").value.trim();
    const output = box.querySelector("[data-saved]");

    const calories = estimateSessionCalories(box);
    if (calories === null) {
      setSessionMessage(output, "invalidEstimate");
      return;
    }

    if (window.DEVELOPEX_AUTH_USER && !cloudAccountReady) {
      setSessionMessage(output, "cloudLoading");
      return;
    }

    const key = "developex-sessioni";

    let sessions = [];

    try {
      sessions = JSON.parse(localStorage.getItem(key) || "[]");
    } catch (error) {
      sessions = [];
    }

    if (!Array.isArray(sessions)) sessions = [];

    const sessionRecord = {
      id: `${selectedCalendarDate}-${sessionLevel}-${Date.now()}`,
      date: selectedCalendarDate,
      dateLabel: new Date(`${selectedCalendarDate}T12:00:00`).toLocaleDateString(
        { it: "it-IT", en: "en-GB", de: "de-DE", fr: "fr-FR" }[
          document.documentElement.lang
        ] || "it-IT"
      ),
      page: document.title,
      level: sessionLevel,
      note: note,
      calories: calories,
      weight: Number(box.querySelector("[data-weight]").value),
      duration: Number(box.querySelector("[data-minutes]").value),
      completed: true
    };

    if (isCloudWorkoutMode()) {
      const { error } = await saveCloudWorkout(sessionRecord);
      if (error) {
        setSessionMessage(output, "cloudSaveFailed");
        return;
      }

      setSessionMessage(output, "sessionSaved", calories);
      setSessionMessage(box.querySelector("[data-result]"), "calorieEstimate", calories);
      box.querySelector("[data-note]").value = "";
      return;
    }

    const existingIndex = sessions.findIndex((session) =>
      session.date === selectedCalendarDate &&
      session.level === sessionLevel &&
      session.completed === true
    );

    if (existingIndex >= 0) {
      sessionRecord.id = sessions[existingIndex].id;
      sessions[existingIndex] = { ...sessions[existingIndex], ...sessionRecord };
    } else {
      sessions.unshift(sessionRecord);
    }

    try {
      localStorage.setItem(
        key,
        JSON.stringify(sessions.slice(0, 200))
      );
    } catch (error) {
      setSessionMessage(output, "noteSaveFailed");
      return;
    }

    const scheduledSession = calendarSessions.find((session) =>
      session.date === selectedCalendarDate && session.level === sessionLevel
    );

    if (scheduledSession) {
      calendarSessions = calendarSessions.map((session) =>
        session.id === scheduledSession.id
          ? { ...session, completed: true, calories }
          : session
      );
    } else {
      calendarSessions.push({
        id: `${selectedCalendarDate}-${sessionLevel}-${Date.now()}`,
        date: selectedCalendarDate,
        level: sessionLevel,
        completed: true,
        calories
      });
    }
    saveCalendarSessions();
    renderCalendar();
    setSessionMessage(output, "sessionSaved", calories);
    setSessionMessage(box.querySelector("[data-result]"), "calorieEstimate", calories);
    document.dispatchEvent(new Event("developex:calorieschange"));
    box.querySelector("[data-note]").value = "";

  });

});

const calendarStorageKey = "developex-training-calendar";
const sessionLevel = document.body.classList.contains("level-foundation")
  ? "foundation"
  : document.body.classList.contains("level-development")
    ? "progression"
    : "advanced";
const localeByLanguage = { it: "it-IT", en: "en-GB", de: "de-DE", fr: "fr-FR" };
const today = new Date();
let selectedCalendarDate = toDateKey(today);
let displayedCalendarMonth = new Date(today.getFullYear(), today.getMonth(), 1);
let calendarSessions = readCalendarSessions();
let calendarNoticeKey = "";
let cloudWorkoutEntries = null;
let cloudAccountReady = false;
let cloudAccountUser = null;
let progressEntries = [];
let progressCloudUser = null;
let progressCloudReady = false;
let progressCloudAvailable = false;

const sessionToolsSection = document.querySelector(".session-tools")?.closest(".section");
let calendarSection = null;

if (sessionToolsSection) {
  calendarSection = document.createElement("section");
  calendarSection.id = "session-planner";
  calendarSection.className = "section session-planner";
  calendarSection.innerHTML = '<h2 class="planner-title"></h2><div class="calendar-panel"><div class="calendar-toolbar"><button class="button button-secondary calendar-previous" type="button"></button><strong class="calendar-month" aria-live="polite"></strong><button class="button button-secondary calendar-next" type="button"></button><label class="calendar-date-label"><span class="calendar-date-caption"></span><input class="field calendar-date" type="date"></label><button class="button calendar-add" type="button"></button></div><div class="calendar-weekdays" role="row"></div><div class="calendar-grid" role="grid"></div><p class="calendar-notice" aria-live="polite"></p><h3 class="calendar-agenda-title"></h3><div class="calendar-agenda"></div></div>';
  sessionToolsSection.parentElement.insertBefore(calendarSection, sessionToolsSection);
}

function toDateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function readCalendarSessions() {
  try {
    const stored = JSON.parse(localStorage.getItem(calendarStorageKey) || "[]");
    if (!Array.isArray(stored)) return [];

    return stored.filter((session) =>
      session &&
      typeof session.id === "string" &&
      /^\d{4}-\d{2}-\d{2}$/.test(session.date) &&
      ["foundation", "progression", "advanced"].includes(session.level)
    ).map((session) => ({ ...session, completed: Boolean(session.completed) }));
  } catch (error) {
    return [];
  }
}

function saveCalendarSessions() {
  try {
    localStorage.setItem(calendarStorageKey, JSON.stringify(calendarSessions));
    return true;
  } catch (error) {
    setCalendarNotice("calendarSaveFailed");
    return false;
  }
}

function mapCloudWorkout(row) {
  return {
    id: row.id,
    date: row.workout_date,
    level: row.level,
    completed: Boolean(row.completed),
    calories: row.calories,
    weight: row.weight_kg,
    duration: row.duration_minutes,
    note: row.note || ""
  };
}

function progressStorageKey(userId = window.DEVELOPEX_AUTH_USER?.id) {
  return `developex-progress-history:${userId || "guest"}`;
}

function readLocalProgressEntries(userId = window.DEVELOPEX_AUTH_USER?.id) {
  try {
    const stored = JSON.parse(localStorage.getItem(progressStorageKey(userId)) || "[]");
    if (!Array.isArray(stored)) return [];
    return stored.filter((entry) =>
      entry &&
      typeof entry.id === "string" &&
      ["measurement", "record"].includes(entry.entry_type) &&
      typeof entry.label === "string" &&
      Number.isFinite(Number(entry.value)) &&
      Number(entry.value) > 0 &&
      ["kg", "cm", "reps", "sec"].includes(entry.unit) &&
      /^\d{4}-\d{2}-\d{2}$/.test(entry.recorded_on)
    );
  } catch (error) {
    return [];
  }
}

function saveLocalProgressEntries(userId = window.DEVELOPEX_AUTH_USER?.id) {
  try {
    localStorage.setItem(progressStorageKey(userId), JSON.stringify(progressEntries.slice(0, 500)));
    return true;
  } catch (error) {
    return false;
  }
}

function mapProgressEntry(row) {
  return {
    id: row.id,
    entry_type: row.entry_type,
    label: row.label,
    value: Number(row.value),
    unit: row.unit,
    recorded_on: row.recorded_on
  };
}

function setProgressStatus(key) {
  const status = document.querySelector("[data-progress-status]");
  if (!status) return;
  status.dataset.message = key;
  status.textContent = currentSessionMessages()[key] || "";
}

function renderProgressLanguage() {
  const messages = currentSessionMessages();
  document.querySelectorAll("[data-progress-copy]").forEach((element) => {
    const key = element.dataset.progressCopy;
    if (messages[key]) element.textContent = messages[key];
  });
  document.querySelectorAll("[data-progress-option]").forEach((option) => {
    const key = option.dataset.progressOption;
    if (messages[key]) option.textContent = messages[key];
  });
  const status = document.querySelector("[data-progress-status]");
  if (status?.dataset.message) status.textContent = messages[status.dataset.message] || "";
}

function renderProgressHistory() {
  const history = document.querySelector("[data-progress-history]");
  renderProgressLanguage();
  if (!history) return;

  const messages = currentSessionMessages();
  history.replaceChildren();
  const sortedEntries = [...progressEntries].sort((first, second) =>
    second.recorded_on.localeCompare(first.recorded_on)
  );

  if (sortedEntries.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "progress-history-empty";
    emptyState.textContent = messages.emptyHistory;
    history.append(emptyState);
    return;
  }

  sortedEntries.forEach((entry) => {
    const item = document.createElement("article");
    item.className = "progress-history-item";
    const name = document.createElement("span");
    name.className = "progress-entry-name";
    name.textContent = entry.entry_type === "measurement"
      ? messages[entry.label] || entry.label
      : entry.label;
    const date = document.createElement("time");
    date.className = "progress-entry-date";
    date.dateTime = entry.recorded_on;
    date.textContent = new Intl.DateTimeFormat(
      localeByLanguage[document.documentElement.lang] || "it-IT",
      { dateStyle: "medium" }
    ).format(new Date(`${entry.recorded_on}T12:00:00`));
    const value = document.createElement("span");
    value.className = "progress-entry-value";
    value.textContent = `${Number(entry.value).toLocaleString(
      localeByLanguage[document.documentElement.lang] || "it-IT",
      { maximumFractionDigits: 2 }
    )} ${entry.unit}`;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "progress-entry-delete";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `${messages.deleteEntry}: ${name.textContent}`);
    remove.addEventListener("click", () => deleteProgressEntry(entry));
    item.append(name, date, value, remove);
    history.append(item);
  });
}

async function loadCloudProgressEntries(user) {
  const client = window.DEVELOPEX_AUTH?.client;
  if (!client) {
    progressCloudReady = true;
    progressEntries = readLocalProgressEntries(user.id);
    setProgressStatus("entryLoadFailed");
    renderProgressHistory();
    return;
  }

  const { data, error } = await client
    .from("developex_member_progress_entries")
    .select("id, user_id, entry_type, label, value, unit, recorded_on")
    .eq("user_id", user.id)
    .order("recorded_on", { ascending: false });

  if (progressCloudUser?.id !== user.id) return;
  progressCloudReady = true;

  if (error) {
    progressCloudAvailable = false;
    progressEntries = readLocalProgressEntries(user.id);
    setProgressStatus("entryLoadFailed");
    renderProgressHistory();
    return;
  }

  progressCloudAvailable = true;
  progressEntries = (data || []).map(mapProgressEntry);
  setProgressStatus("");
  renderProgressHistory();
}

async function saveProgressEntry(entry) {
  const user = window.DEVELOPEX_AUTH_USER;
  if (user && !progressCloudReady) {
    setProgressStatus("cloudLoading");
    return false;
  }

  if (user && progressCloudAvailable) {
    if (progressCloudUser?.id !== user.id) return false;
    const { data, error } = await window.DEVELOPEX_AUTH.client
      .from("developex_member_progress_entries")
      .insert({ ...entry, user_id: user.id })
      .select("id, user_id, entry_type, label, value, unit, recorded_on")
      .single();

    if (error || window.DEVELOPEX_AUTH_USER?.id !== user.id) {
      setProgressStatus("entrySaveFailed");
      return false;
    }
    progressEntries = [mapProgressEntry(data), ...progressEntries];
    setProgressStatus(entry.entry_type === "measurement" ? "measurementSaved" : "recordSaved");
  } else {
    const previousEntries = progressEntries;
    progressEntries = [{
      ...entry,
      id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
    }, ...progressEntries];
    if (!saveLocalProgressEntries(user?.id)) {
      progressEntries = previousEntries;
      setProgressStatus("entrySaveFailed");
      return false;
    }
    setProgressStatus(user ? "deviceOnly" : entry.entry_type === "measurement" ? "measurementSaved" : "recordSaved");
  }

  renderProgressHistory();
  return true;
}

async function deleteProgressEntry(entry) {
  const user = window.DEVELOPEX_AUTH_USER;
  if (user && progressCloudAvailable && progressCloudUser?.id === user.id) {
    const { error } = await window.DEVELOPEX_AUTH.client
      .from("developex_member_progress_entries")
      .delete()
      .eq("id", entry.id)
      .eq("user_id", user.id);
    if (error) {
      setProgressStatus("entryDeleteFailed");
      return;
    }
  } else {
    const previousEntries = progressEntries;
    progressEntries = progressEntries.filter((candidate) => candidate.id !== entry.id);
    if (!saveLocalProgressEntries(user?.id)) {
      progressEntries = previousEntries;
      setProgressStatus("entryDeleteFailed");
      return;
    }
  }

  progressEntries = progressEntries.filter((candidate) => candidate.id !== entry.id);
  setProgressStatus("entryRemoved");
  renderProgressHistory();
}

function initializeProgressForms() {
  const measurementForm = document.querySelector("[data-measurement-form]");
  const recordForm = document.querySelector("[data-record-form]");
  if (!measurementForm || !recordForm) return;

  const todayKey = toDateKey(new Date());
  measurementForm.querySelector("[data-measurement-date]").value = todayKey;
  recordForm.querySelector("[data-record-date]").value = todayKey;

  measurementForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const type = measurementForm.querySelector("[data-measurement-type]").value;
    const value = Number(measurementForm.querySelector("[data-measurement-value]").value);
    const recorded_on = measurementForm.querySelector("[data-measurement-date]").value;
    if (!Number.isFinite(value) || value <= 0 || !recorded_on) return;

    const unit = type === "body_weight" ? "kg" : "cm";
    if (await saveProgressEntry({ entry_type: "measurement", label: type, value, unit, recorded_on })) {
      measurementForm.querySelector("[data-measurement-value]").value = "";
    }
  });

  recordForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const label = recordForm.querySelector("[data-record-name]").value.trim();
    const value = Number(recordForm.querySelector("[data-record-value]").value);
    const unit = recordForm.querySelector("[data-record-unit]").value;
    const recorded_on = recordForm.querySelector("[data-record-date]").value;
    if (!label || label.length > 80 || !Number.isFinite(value) || value <= 0 || !recorded_on) return;

    if (await saveProgressEntry({ entry_type: "record", label, value, unit, recorded_on })) {
      recordForm.querySelector("[data-record-name]").value = "";
      recordForm.querySelector("[data-record-value]").value = "";
    }
  });
}

function isCloudWorkoutMode() {
  return Boolean(
    cloudAccountUser &&
    cloudAccountReady &&
    window.DEVELOPEX_AUTH?.client &&
    window.DEVELOPEX_AUTH_USER?.id === cloudAccountUser.id
  );
}

async function loadCloudWorkoutSessions(user) {
  const client = window.DEVELOPEX_AUTH?.client;
  if (!client) {
    cloudAccountReady = false;
    cloudWorkoutEntries = [];
    calendarNoticeKey = "cloudLoadFailed";
    renderCalendar();
    renderProgramSummary();
    return;
  }

  const { data, error } = await client
    .from("developex_member_workout_sessions")
    .select("id, user_id, workout_date, level, completed, calories, weight_kg, duration_minutes, note")
    .eq("user_id", user.id)
    .order("workout_date", { ascending: true });

  if (cloudAccountUser?.id !== user.id) return;

  if (error) {
    cloudAccountReady = false;
    cloudWorkoutEntries = [];
    calendarNoticeKey = "cloudLoadFailed";
    renderCalendar();
    renderProgramSummary();
    return;
  }

  calendarSessions = (data || []).map(mapCloudWorkout);
  cloudWorkoutEntries = calendarSessions.filter((session) => session.completed);
  cloudAccountReady = true;
  calendarNoticeKey = "";
  renderCalendar();
  renderProgramSummary();
}

async function saveCloudWorkout(session) {
  if (!isCloudWorkoutMode()) return { error: new Error("Cloud account is not ready") };
  const user = cloudAccountUser;

  const { data, error } = await window.DEVELOPEX_AUTH.client
    .from("developex_member_workout_sessions")
    .upsert({
      user_id: user.id,
      workout_date: session.date,
      level: session.level,
      completed: Boolean(session.completed),
      calories: session.calories ?? null,
      weight_kg: session.weight ?? null,
      duration_minutes: session.duration ?? null,
      note: session.note || ""
    }, { onConflict: "user_id,workout_date,level" })
    .select("id, user_id, workout_date, level, completed, calories, weight_kg, duration_minutes, note")
    .single();

  if (error) return { error };
  if (cloudAccountUser?.id !== user.id) return { error: new Error("Account changed before save completed") };

  const savedSession = mapCloudWorkout(data);
  calendarSessions = calendarSessions.filter((entry) =>
    entry.date !== savedSession.date || entry.level !== savedSession.level
  );
  calendarSessions.push(savedSession);
  cloudWorkoutEntries = calendarSessions.filter((entry) => entry.completed);
  renderCalendar();
  renderProgramSummary();
  document.dispatchEvent(new Event("developex:calorieschange"));
  return { data: savedSession };
}

async function deleteCloudWorkout(session) {
  if (!isCloudWorkoutMode()) return { error: new Error("Cloud account is not ready") };
  const user = cloudAccountUser;

  const { error } = await window.DEVELOPEX_AUTH.client
    .from("developex_member_workout_sessions")
    .delete()
    .eq("id", session.id)
    .eq("user_id", user.id);

  if (error) return { error };
  if (cloudAccountUser?.id !== user.id) return { error: new Error("Account changed before delete completed") };

  calendarSessions = calendarSessions.filter((entry) => entry.id !== session.id);
  cloudWorkoutEntries = calendarSessions.filter((entry) => entry.completed);
  renderCalendar();
  renderProgramSummary();
  return { data: true };
}

function setCalendarNotice(key) {
  calendarNoticeKey = key;
  const notice = calendarSection?.querySelector(".calendar-notice");
  if (notice) notice.textContent = currentSessionMessages()[key] || "";
}

function mondayForDate(date) {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return monday;
}

function weeklyGoalStorageKey() {
  return `developex-weekly-goal:${window.DEVELOPEX_AUTH_USER?.id || "guest"}`;
}

function readWeeklyGoal() {
  try {
    const goal = Number(localStorage.getItem(weeklyGoalStorageKey()));
    return Number.isInteger(goal) && goal >= 1 && goal <= 7 ? goal : 3;
  } catch (error) {
    return 3;
  }
}

function renderWeeklyProgress() {
  const progress = document.querySelector("[data-weekly-progress]");
  if (!progress) return;

  const messages = currentSessionMessages();
  const goal = readWeeklyGoal();
  const title = document.querySelector("[data-weekly-title]");
  const hint = document.querySelector("[data-weekly-hint]");
  const goalLabel = document.querySelector("[data-weekly-goal-label]");
  if (title) title.textContent = messages.weeklyTitle;
  if (hint) hint.textContent = messages.weeklyHint;
  if (goalLabel) goalLabel.textContent = messages.weeklyGoalLabel;
  const completedSessions = (cloudWorkoutEntries ?? calendarSessions)
    .filter((session) => session.completed && /^\d{4}-\d{2}-\d{2}$/.test(session.date));
  const currentWeek = mondayForDate(new Date());
  const currentWeekKey = toDateKey(currentWeek);
  const currentWeekCount = completedSessions.filter((session) =>
    toDateKey(mondayForDate(new Date(`${session.date}T12:00:00`))) === currentWeekKey
  ).length;
  const completedByWeek = new Map();

  completedSessions.forEach((session) => {
    const weekKey = toDateKey(mondayForDate(new Date(`${session.date}T12:00:00`)));
    completedByWeek.set(weekKey, (completedByWeek.get(weekKey) || 0) + 1);
  });

  let streakWeek = currentWeek;
  if (currentWeekCount < goal) streakWeek.setDate(streakWeek.getDate() - 7);
  let streak = 0;
  while ((completedByWeek.get(toDateKey(streakWeek)) || 0) >= goal) {
    streak += 1;
    streakWeek.setDate(streakWeek.getDate() - 7);
  }

  progress.max = goal;
  progress.value = Math.min(currentWeekCount, goal);
  progress.setAttribute("aria-label", messages.weeklyGoalLabel);
  const goalInput = document.querySelector("[data-weekly-goal]");
  if (goalInput) {
    goalInput.setAttribute("aria-label", messages.weeklyGoalLabel);
    if (document.activeElement !== goalInput) goalInput.value = String(goal);
  }
  const count = document.querySelector("[data-weekly-count]");
  if (count) {
    count.textContent = messages.weeklyCount
      .replace("{completed}", String(currentWeekCount))
      .replace("{goal}", String(goal));
  }
  const streakOutput = document.querySelector("[data-weekly-streak]");
  if (streakOutput) {
    streakOutput.textContent = messages.weeklyStreak.replace("{count}", String(streak));
  }
  const status = document.querySelector("[data-weekly-status]");
  if (status) {
    if (currentWeekCount >= goal) status.dataset.message = "weeklyComplete";
    else if (status.dataset.message === "weeklyComplete") status.dataset.message = "";
    status.textContent = messages[status.dataset.message] || "";
  }
}

function initializeWeeklyGoalControl() {
  const goalInput = document.querySelector("[data-weekly-goal]");
  if (!goalInput) return;

  goalInput.setAttribute("aria-label", currentSessionMessages().weeklyGoalLabel);
  goalInput.addEventListener("change", () => {
    const goal = Math.min(7, Math.max(1, Number(goalInput.value) || 3));
    goalInput.value = String(goal);
    try {
      localStorage.setItem(weeklyGoalStorageKey(), String(goal));
    } catch (error) {
      goalInput.value = String(readWeeklyGoal());
    }
    renderWeeklyProgress();
    const status = document.querySelector("[data-weekly-status]");
    if (status && status.dataset.message !== "weeklyComplete") {
      status.dataset.message = "weeklyGoalSaved";
      status.textContent = currentSessionMessages().weeklyGoalSaved;
      window.setTimeout(() => {
        if (status.dataset.message !== "weeklyGoalSaved") return;
        status.dataset.message = "";
        renderWeeklyProgress();
      }, 2000);
    }
  });
}

function renderCalendar() {
  renderWeeklyProgress();
  if (!calendarSection) return;

  const messages = currentSessionMessages();
  const locale = localeByLanguage[document.documentElement.lang] || "it-IT";
  const title = calendarSection.querySelector(".planner-title");
  const monthLabel = calendarSection.querySelector(".calendar-month");
  const dateInput = calendarSection.querySelector(".calendar-date");
  const weekdays = calendarSection.querySelector(".calendar-weekdays");
  const grid = calendarSection.querySelector(".calendar-grid");
  const agendaTitle = calendarSection.querySelector(".calendar-agenda-title");
  const agenda = calendarSection.querySelector(".calendar-agenda");

  title.textContent = messages.calendarTitle;
  monthLabel.textContent = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" })
    .format(displayedCalendarMonth)
    .replace(/^./, (letter) => letter.toLocaleUpperCase(locale));
  dateInput.value = selectedCalendarDate;
  dateInput.setAttribute("aria-label", messages.chooseDate);
  calendarSection.querySelector(".calendar-date-caption").textContent = messages.chooseDate;
  calendarSection.querySelector(".calendar-previous").textContent = "‹";
  calendarSection.querySelector(".calendar-previous").setAttribute("aria-label", messages.previousMonth);
  calendarSection.querySelector(".calendar-next").textContent = "›";
  calendarSection.querySelector(".calendar-next").setAttribute("aria-label", messages.nextMonth);
  calendarSection.querySelector(".calendar-add").textContent = `${messages.addSession} · ${messages[sessionLevel]}`;
  agendaTitle.textContent = `${messages.agenda} · ${new Intl.DateTimeFormat(locale, { dateStyle: "long" }).format(new Date(`${selectedCalendarDate}T12:00:00`))}`;

  weekdays.replaceChildren();
  for (let day = 0; day < 7; day += 1) {
    const date = new Date(2024, 0, 1 + day);
    const weekday = document.createElement("span");
    weekday.textContent = new Intl.DateTimeFormat(locale, { weekday: "short" }).format(date);
    weekdays.append(weekday);
  }

  grid.replaceChildren();
  const firstOfMonth = new Date(displayedCalendarMonth.getFullYear(), displayedCalendarMonth.getMonth(), 1);
  const mondayOffset = (firstOfMonth.getDay() + 6) % 7;
  const firstVisibleDate = new Date(firstOfMonth.getFullYear(), firstOfMonth.getMonth(), 1 - mondayOffset);

  for (let index = 0; index < 42; index += 1) {
    const date = new Date(firstVisibleDate.getFullYear(), firstVisibleDate.getMonth(), firstVisibleDate.getDate() + index);
    const dateKey = toDateKey(date);
    const dayButton = document.createElement("button");
    const dayNumber = document.createElement("span");
    const hasSession = calendarSessions.some((session) => session.date === dateKey);

    dayButton.type = "button";
    dayButton.className = "calendar-day";
    dayButton.setAttribute("role", "gridcell");
    dayButton.setAttribute("aria-pressed", String(dateKey === selectedCalendarDate));
    dayButton.setAttribute("aria-label", new Intl.DateTimeFormat(locale, { dateStyle: "full" }).format(date));
    dayButton.dataset.date = dateKey;
    if (date.getMonth() !== displayedCalendarMonth.getMonth()) dayButton.classList.add("is-outside-month");
    if (dateKey === selectedCalendarDate) dayButton.classList.add("is-selected");
    if (dateKey === toDateKey(today)) dayButton.classList.add("is-today");

    dayNumber.textContent = String(date.getDate());
    dayButton.append(dayNumber);
    if (hasSession) {
      const marker = document.createElement("span");
      marker.className = "calendar-day-marker";
      marker.setAttribute("aria-hidden", "true");
      dayButton.append(marker);
    }

    dayButton.addEventListener("click", () => {
      selectedCalendarDate = dateKey;
      renderCalendar();
    });
    grid.append(dayButton);
  }

  agenda.replaceChildren();
  const selectedSessions = calendarSessions
    .filter((session) => session.date === selectedCalendarDate)
    .sort((first, second) => first.level.localeCompare(second.level));

  if (selectedSessions.length === 0) {
    const emptyState = document.createElement("p");
    emptyState.className = "calendar-empty";
    emptyState.textContent = messages.noSessions;
    agenda.append(emptyState);
  }

  selectedSessions.forEach((session) => {
    const item = document.createElement("article");
    item.className = `calendar-session${session.completed ? " is-completed" : ""}`;

    const label = document.createElement("span");
    label.className = "calendar-session-name";
    label.textContent = messages[session.level];

    const state = document.createElement("span");
    state.className = "calendar-session-state";
    state.textContent = session.completed
      ? session.calories
        ? `${messages.completed} · ${session.calories} kcal`
        : messages.completed
      : "";

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "button button-secondary calendar-session-toggle";
    toggle.textContent = session.completed ? messages.completed : messages.markComplete;
    toggle.disabled = session.completed;
    toggle.addEventListener("click", async () => {
      if (window.DEVELOPEX_AUTH_USER && !cloudAccountReady) {
        setCalendarNotice("cloudLoading");
        return;
      }

      if (isCloudWorkoutMode()) {
        const { error } = await saveCloudWorkout({ ...session, completed: true });
        if (error) setCalendarNotice("cloudSaveFailed");
        return;
      }

      const previousSessions = calendarSessions;
      calendarSessions = calendarSessions.map((entry) =>
        entry.id === session.id ? { ...entry, completed: true } : entry
      );
      if (saveCalendarSessions()) {
        renderCalendar();
      } else {
        calendarSessions = previousSessions;
        renderCalendar();
      }
    });

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "button button-quiet calendar-session-remove";
    remove.textContent = "×";
    remove.setAttribute("aria-label", messages.removeSession);
    remove.addEventListener("click", async () => {
      if (window.DEVELOPEX_AUTH_USER && !cloudAccountReady) {
        setCalendarNotice("cloudLoading");
        return;
      }

      if (isCloudWorkoutMode()) {
        const { error } = await deleteCloudWorkout(session);
        if (error) setCalendarNotice("cloudSaveFailed");
        return;
      }

      const previousSessions = calendarSessions;
      calendarSessions = calendarSessions.filter((entry) => entry.id !== session.id);
      if (saveCalendarSessions()) {
        renderCalendar();
      } else {
        calendarSessions = previousSessions;
        renderCalendar();
      }
    });

    item.append(label, state, toggle, remove);
    agenda.append(item);
  });

  setCalendarNotice(calendarNoticeKey);
}

if (calendarSection) {
  calendarSection.querySelector(".calendar-previous").addEventListener("click", () => {
    displayedCalendarMonth = new Date(displayedCalendarMonth.getFullYear(), displayedCalendarMonth.getMonth() - 1, 1);
    renderCalendar();
  });

  calendarSection.querySelector(".calendar-next").addEventListener("click", () => {
    displayedCalendarMonth = new Date(displayedCalendarMonth.getFullYear(), displayedCalendarMonth.getMonth() + 1, 1);
    renderCalendar();
  });

  calendarSection.querySelector(".calendar-date").addEventListener("change", (event) => {
    if (!event.target.value) return;
    selectedCalendarDate = event.target.value;
    const [year, month] = selectedCalendarDate.split("-").map(Number);
    displayedCalendarMonth = new Date(year, month - 1, 1);
    calendarNoticeKey = "";
    renderCalendar();
  });

  calendarSection.querySelector(".calendar-add").addEventListener("click", async () => {
    if (window.DEVELOPEX_AUTH_USER && !cloudAccountReady) {
      setCalendarNotice("cloudLoading");
      return;
    }

    const duplicate = calendarSessions.some((session) =>
      session.date === selectedCalendarDate && session.level === sessionLevel
    );

    if (duplicate) {
      setCalendarNotice("duplicateSession");
      return;
    }

    const newSession = {
      id: `${selectedCalendarDate}-${sessionLevel}-${Date.now()}`,
      date: selectedCalendarDate,
      level: sessionLevel,
      completed: false
    };

    if (isCloudWorkoutMode()) {
      const { error } = await saveCloudWorkout(newSession);
      if (error) {
        setCalendarNotice("cloudSaveFailed");
        return;
      }
      setCalendarNotice("scheduleSaved");
      return;
    }

    calendarSessions.push(newSession);

    if (saveCalendarSessions()) {
      setCalendarNotice("scheduleSaved");
      renderCalendar();
    } else {
      calendarSessions = calendarSessions.filter((session) => session.date !== selectedCalendarDate || session.level !== sessionLevel);
    }
  });

  renderCalendar();
}

function renderProgramSummary() {
  renderWeeklyProgress();
  const caloriesOutput = document.querySelector("#program-calorie-total");
  const sessionsOutput = document.querySelector("#program-session-total");
  if (!caloriesOutput && !sessionsOutput) return;

  let sessions = [];
  if (cloudWorkoutEntries !== null) {
    sessions = cloudWorkoutEntries.filter((session) =>
      session.completed === true &&
      Number.isFinite(Number(session.calories)) &&
      Number(session.calories) > 0
    );
  } else if (!window.DEVELOPEX_AUTH_USER) {
    try {
      const stored = JSON.parse(localStorage.getItem("developex-sessioni") || "[]");
      if (Array.isArray(stored)) {
        sessions = stored.filter((session) =>
          session?.completed === true &&
          Number.isFinite(Number(session.calories)) &&
          Number(session.calories) > 0
        );
      }
    } catch (error) {
      sessions = [];
    }
  }

  const locale = localeByLanguage[document.documentElement.lang] || "it-IT";
  const totalCalories = sessions.reduce((total, session) => total + Number(session.calories), 0);

  if (caloriesOutput) caloriesOutput.textContent = totalCalories.toLocaleString(locale);
  if (sessionsOutput) sessionsOutput.textContent = sessions.length.toLocaleString(locale);
}

document.addEventListener("developex:calorieschange", renderProgramSummary);
document.addEventListener("developex:languagechange", renderWeeklyProgress);
progressEntries = readLocalProgressEntries();
initializeProgressForms();
renderProgressHistory();
initializeWeeklyGoalControl();
renderProgramSummary();