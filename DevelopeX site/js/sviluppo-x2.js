(() => {
  const exerciseNames = {
    it: {
      "Panca piana con bilanciere": "Panca piana bilanciere", "Chest press": "Chest press", "Shoulder press": "Shoulder press", "Alzate laterali": "Alzate laterali", "Push down ai cavi": "Push down ai cavi", "Squat": "Squat con bilanciere", "Leg extension": "Leg extension",
      "Lat machine": "Lat machine", "Rematore alla macchina": "Rematore alla macchina", "Pulley basso": "Pulley basso", "Reverse fly": "Reverse fly", "Curl bilanciere": "Curl bilanciere", "Curl manubri su panca inclinata": "Curl su panca inclinata", "Romanian deadlift": "Romanian deadlift", "Leg curl": "Leg curl",
      "Panca inclinata con manubri": "Panca inclinata manubri", "Trazioni alla sbarra": "Trazioni alla sbarra", "Leg press": "Leg press", "Croci ai cavi": "Croci ai cavi", "Rematore con manubrio": "Rematore con manubrio", "Curl manubri": "Curl manubri", "French press": "French press", "Calf raise": "Calf raise", "Crunch ai cavi": "Crunch ai cavi"
    },
    en: {
      "Panca piana bilanciere": "Barbell bench press", "Panca piana con bilanciere": "Barbell bench press", "Chest press": "Chest press", "Shoulder press": "Shoulder press", "Alzate laterali": "Lateral raises", "Push down ai cavi": "Cable triceps pushdown", "Squat con bilanciere": "Barbell squat", "Squat": "Barbell squat", "Leg extension": "Leg extension",
      "Lat machine": "Lat pulldown", "Rematore alla macchina": "Machine row", "Pulley basso": "Seated cable row", "Reverse fly": "Reverse fly", "Curl bilanciere": "Barbell curl", "Curl su panca inclinata": "Incline dumbbell curl", "Romanian deadlift": "Romanian deadlift", "Leg curl": "Leg curl",
      "Panca inclinata manubri": "Incline dumbbell press", "Trazioni alla sbarra": "Pull-ups", "Leg press": "Leg press", "Croci ai cavi": "Cable fly", "Rematore con manubrio": "Dumbbell row", "Curl manubri": "Dumbbell curl", "French press": "French press", "Calf raise": "Calf raise", "Crunch ai cavi": "Cable crunch"
    },
    de: {
      "Panca piana bilanciere": "Flachbankdrücken mit Langhantel", "Panca piana con bilanciere": "Flachbankdrücken mit Langhantel", "Chest press": "Brustpresse", "Shoulder press": "Schulterdrücken", "Alzate laterali": "Seitheben", "Push down ai cavi": "Cable Pushdown", "Squat con bilanciere": "Kniebeuge mit Langhantel", "Squat": "Kniebeuge mit Langhantel", "Leg extension": "Beinstrecken",
      "Lat machine": "Lat-Zug", "Rematore alla macchina": "Maschinenrudern", "Pulley basso": "Unterer Kabelzug", "Reverse fly": "Reverse Fly", "Curl bilanciere": "Langhantel-Curl", "Curl su panca inclinata": "Schrägbank-Curl", "Romanian deadlift": "Rumänisches Kreuzheben", "Leg curl": "Beincurl",
      "Panca inclinata manubri": "Kurzhantel-Schrägbankdrücken", "Trazioni alla sbarra": "Klimmzüge", "Leg press": "Beinpresse", "Croci ai cavi": "Cable Fly", "Rematore con manubrio": "Kurzhantelrudern", "Curl manubri": "Kurzhantel-Curl", "French press": "French Press", "Calf raise": "Wadenheben", "Crunch ai cavi": "Cable Crunch"
    },
    fr: {
      "Panca piana bilanciere": "Développé couché à la barre", "Panca piana con bilanciere": "Développé couché à la barre", "Chest press": "Presse de poitrine", "Shoulder press": "Développé épaules", "Alzate laterali": "Élévations latérales", "Push down ai cavi": "Pushdown triceps", "Squat con bilanciere": "Squat à la barre", "Squat": "Squat à la barre", "Leg extension": "Extension des jambes",
      "Lat machine": "Pulldown", "Rematore alla macchina": "Row machine", "Pulley basse": "Tirage basse", "Reverse fly": "Oiseaux inversés", "Curl bilanciere": "Curl à la barre", "Curl su panca inclinata": "Curl incliné", "Romanian deadlift": "Soulevé roumain", "Leg curl": "Curl allongé",
      "Panca inclinata manubri": "Développé incliné haltères", "Trazioni alla sbarra": "Tractions", "Leg press": "Presse à jambes", "Croci ai cavi": "Écarté aux câbles", "Rematore con manubrio": "Rowing haltère", "Curl manubri": "Curl haltères", "French press": "French press", "Calf raise": "Élévation mollets", "Crunch ai cavi": "Crunch câble"
    }
  };

  function applyExerciseTranslations() {
    const language = document.documentElement.lang;
    const names = exerciseNames[language];
    if (!names) return;
    document.querySelectorAll('.x2-exercise-grid .exercise-card').forEach(card => {
      const title = card.querySelector('h3');
      const sourceName = card.querySelector('img')?.alt?.trim() || title?.textContent.trim();
      if (title && names[sourceName]) title.textContent = names[sourceName];
      const muscles = card.querySelector('strong');
      if (!muscles) return;
      if (language === 'en') muscles.textContent = muscles.textContent.replace('Muscoli:', 'Muscles:').replace('Secondari:', 'Secondary:');
      if (language === 'de') muscles.textContent = muscles.textContent.replace('Muscoli:', 'Muskeln:').replace('Secondari:', 'Hilfsmuskeln:');
      if (language === 'fr') muscles.textContent = muscles.textContent.replace('Muscoli:', 'Muscles:').replace('Secondari:', 'Secondaires:');
      if (language === 'it') muscles.textContent = muscles.textContent
        .replace('Muscles:', 'Muscoli:').replace('Muskeln:', 'Muscoli:').replace('Secondary:', 'Secondari:').replace('Hilfsmuskeln:', 'Secondari:').replace('Secondaires:', 'Secondari:');
    });
  }
  applyExerciseTranslations();
  document.addEventListener('developex:languagechange', applyExerciseTranslations);
  document.querySelector('#language-select')?.addEventListener('change', () => {
    window.setTimeout(applyExerciseTranslations, 50);
  });

  let running = false;
  let seconds = 0;
  let rounds = 0;
  let intervalId = null;
  const action = document.querySelector('[data-x2-action]');
  const timer = document.querySelector('[data-x2-timer]');
  const complete = document.querySelector('[data-x2-complete]');
  const count = document.querySelector('[data-x2-round-count]');
  const progress = document.querySelector('[data-x2-round-progress]');

  function formatTime(value) {
    const minutes = Math.floor(value / 60);
    const secondsPart = value % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secondsPart).padStart(2, '0')}`;
  }

  if (action && timer && complete) {
    action.addEventListener('click', () => {
      if (running) {
        running = false;
        window.clearInterval(intervalId);
        action.textContent = 'RIPRENDI SESSIONE';
        return;
      }
      running = true;
      action.textContent = 'PAUSA SESSIONE';
      complete.disabled = false;
      intervalId = window.setInterval(() => {
        seconds += 1;
        timer.textContent = formatTime(seconds);
      }, 1000);
    });

    complete.addEventListener('click', () => {
      if (rounds >= 3) return;
      rounds += 1;
      count.textContent = String(rounds);
      progress.value = rounds;
      if (rounds === 3) {
        window.clearInterval(intervalId);
        running = false;
        complete.disabled = true;
        complete.textContent = 'Piano completato';
        action.disabled = true;
        action.textContent = 'COMPLETATO';
      }
    });
  }
})();

(() => {
  const grid = document.querySelector('[data-x2-grid]');
  const form = document.querySelector('[data-x2-form]');
  if (!grid || !form) return;

  const monthLabel = document.querySelector('[data-x2-month]');
  const prevButton = document.querySelector('[data-x2-prev]');
  const nextButton = document.querySelector('[data-x2-next]');
  const selectedLabel = document.querySelector('[data-x2-selected]');
  const notice = document.querySelector('[data-x2-notice]');
  const removeButton = document.querySelector('[data-x2-remove]');
  const trainingCount = document.querySelector('[data-x2-week-training]');
  const recoveryCount = document.querySelector('[data-x2-week-recovery]');
  const streakCount = document.querySelector('[data-x2-streak]');

  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const todayKey = dateKey(today);
  let displayedMonth = new Date(today.getFullYear(), today.getMonth(), 1, 12);
  let selectedDate = todayKey;
  let entries = {};

  function dateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function parseDate(key) {
    const [year, month, day] = key.split('-').map(Number);
    return new Date(year, month - 1, day, 12);
  }

  function calendarLocale() {
    return document.documentElement.lang === 'en' ? 'en-GB' : document.documentElement.lang === 'de' ? 'de-DE' : document.documentElement.lang === 'fr' ? 'fr-FR' : 'it-IT';
  }

  function formatMonth(date) {
    return new Intl.DateTimeFormat(calendarLocale(), { month: 'long', year: 'numeric' }).format(date).toUpperCase();
  }

  function formatDay(key) {
    return new Intl.DateTimeFormat(calendarLocale(), { weekday: 'long', day: 'numeric', month: 'long' }).format(parseDate(key));
  }

  function localizedText(it, en, de, fr) {
    const language = document.documentElement.lang;
    return language === 'en' ? en : language === 'de' ? de : language === 'fr' ? fr : it;
  }

  function getWeekKeys() {
    const monday = new Date(today);
    monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + index);
      return dateKey(date);
    });
  }

  function renderSummary() {
    const weekEntries = getWeekKeys().map(key => entries[key]).filter(Boolean);
    trainingCount.textContent = String(weekEntries.filter(entry => entry.activity_type === 'training').length);
    recoveryCount.textContent = String(weekEntries.filter(entry => entry.activity_type === 'recovery').length);
    let streak = 0;
    const cursor = new Date(today);
    while (entries[dateKey(cursor)]?.activity_type === 'training') {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    streakCount.textContent = String(streak);
  }

  async function loadEntries() {
    const user = window.DEVELOPEX_AUTH_USER;
    const client = window.DEVELOPEX_AUTH?.client;
    if (!user?.id || !client) {
      entries = {};
      form.hidden = true;
      removeButton.hidden = true;
      notice.textContent = localizedText('Accedi o crea un account per salvare le tue giornate.', 'Sign in or create an account to save your training days.', 'Melde dich an oder erstelle ein Konto, um deine Tage zu speichern.', 'Connectez-vous ou créez un compte pour enregistrer vos journées.');
      renderSummary();
      renderCalendar();
      return;
    }

    const { data, error } = await client
      .from('developex_member_x2_training_calendar')
      .select('activity_date, activity_type, duration_minutes, effort, note')
      .eq('user_id', user.id)
      .order('activity_date', { ascending: false });

    if (window.DEVELOPEX_AUTH_USER?.id !== user.id) return;

    if (error) {
      entries = {};
      notice.textContent = 'Impossibile sincronizzare il calendario. Riprova.';
      form.hidden = true;
    } else {
      entries = {};
      (data || []).forEach(row => {
        entries[row.activity_date] = {
          activity_type: row.activity_type,
          duration_minutes: row.duration_minutes,
          effort: row.effort,
          note: row.note || ''
        };
      });
      form.hidden = false;
      notice.textContent = localizedText('Giornate sincronizzate sul tuo account.', 'Days synchronized with your account.', 'Tage mit deinem Konto synchronisiert.', 'Journées synchronisées avec votre compte.');
    }

    renderSummary();
    renderCalendar();
  }

  function populateTodayEntry() {
    const entry = entries[todayKey];
    if (!entry) {
      form.querySelector('[value="training"]').checked = true;
      form.querySelector('[data-x2-duration]').value = '75';
      form.querySelector('[data-x2-effort]').value = 'moderato';
      form.querySelector('[data-x2-note]').value = '';
      removeButton.hidden = true;
      return;
    }
    form.querySelector(`[value="${entry.activity_type}"]`).checked = true;
    form.querySelector('[data-x2-duration]').value = String(entry.duration_minutes || 75);
    form.querySelector('[data-x2-effort]').value = entry.effort || 'moderato';
    form.querySelector('[data-x2-note]').value = entry.note || '';
    removeButton.hidden = false;
  }

  function showSelectedDay(key) {
    selectedDate = key;
    const entry = entries[key];
    if (key === todayKey) {
      selectedLabel.textContent = localizedText('OGGI', 'TODAY', 'HEUTE', 'AUJOURD\'HUI') + ' · ' + formatDay(key).toUpperCase();
      if (window.DEVELOPEX_AUTH_USER?.id) {
        form.hidden = false;
        notice.textContent = entry
          ? localizedText('Giornata già registrata. Puoi aggiornarla o rimuoverla.', 'Day already recorded. You can update or remove it.', 'Tag bereits eingetragen. Du kannst ihn aktualisieren oder entfernen.', 'Jour déjà enregistré. Vous pouvez le mettre à jour ou le supprimer.')
          : localizedText('Seleziona cosa hai svolto realmente oggi.', 'Select what you actually completed today.', 'Wähle aus, was du heute tatsächlich absolviert hast.', 'Sélectionnez ce que vous avez réellement effectué aujourd’hui.');
        populateTodayEntry();
      }
      return;
    }

    form.hidden = true;
    removeButton.hidden = true;
    selectedLabel.textContent = formatDay(key).toUpperCase();
    if (parseDate(key) > parseDate(todayKey)) {
      notice.textContent = localizedText('Giorno futuro: non disponibile per la registrazione.', 'Future day: not available for registration.', 'Zukünftiger Tag: keine Eintragung möglich.', 'Jour futur : non disponible pour l’enregistrement.');
    } else if (entry) {
      notice.textContent = entry.activity_type === 'training'
        ? localizedText('Allenamento registrato', 'Training recorded', 'Training eingetragen', 'Entraînement enregistré') + ` · ${entry.duration_minutes} min · ${entry.effort}`
        : localizedText('Giorno di recupero registrato.', 'Recovery day recorded.', 'Erholungstag eingetragen.', 'Jour de récupération enregistré.');
    } else {
      notice.textContent = localizedText('Nessuna attività registrata in questa giornata.', 'No activity recorded on this day.', 'Keine Aktivität an diesem Tag eingetragen.', 'Aucune activité enregistrée ce jour-là.');
    }
  }

  function renderCalendar() {
    monthLabel.textContent = formatMonth(displayedMonth);
    const currentMonthKey = dateKey(displayedMonth).slice(0, 7);
    const todayMonthKey = dateKey(today).slice(0, 7);
    nextButton.disabled = currentMonthKey >= todayMonthKey;

    const year = displayedMonth.getFullYear();
    const month = displayedMonth.getMonth();
    const firstDay = new Date(year, month, 1, 12);
    const mondayOffset = (firstDay.getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cellCount = Math.ceil((mondayOffset + daysInMonth) / 7) * 7;

    const cells = [];
    for (let index = 0; index < cellCount; index += 1) {
      const dayNumber = index - mondayOffset + 1;
      if (dayNumber < 1 || dayNumber > daysInMonth) {
        cells.push('<button type="button" class="calendar-day" data-outside="true" data-disabled="true" disabled></button>');
        continue;
      }
      const date = new Date(year, month, dayNumber, 12);
      const key = dateKey(date);
      const entry = entries[key];
      const future = key > todayKey;
      const status = entry ? `<span class="calendar-day-status ${entry.activity_type}">${entry.activity_type === 'training' ? 'Allenato' : 'Recupero'}</span>` : '';
      cells.push(`<button type="button" class="calendar-day" data-x2-day="${key}" data-today="${key === todayKey}" data-selected="${key === selectedDate}" data-disabled="${future}" ${future ? 'disabled' : ''}><span class="calendar-day-number">${dayNumber}</span>${status}</button>`);
    }

    grid.innerHTML = cells.join('');
    grid.querySelectorAll('[data-x2-day]').forEach(button => {
      button.addEventListener('click', () => {
        const key = button.dataset.x2Day;
        if (key > todayKey) return;
        showSelectedDay(key);
        renderCalendar();
      });
    });
    showSelectedDay(selectedDate);
  }

  prevButton.addEventListener('click', () => {
    displayedMonth = new Date(displayedMonth.getFullYear(), displayedMonth.getMonth() - 1, 1, 12);
    renderCalendar();
  });

  nextButton.addEventListener('click', () => {
    if (nextButton.disabled) return;
    const next = new Date(displayedMonth.getFullYear(), displayedMonth.getMonth() + 1, 1, 12);
    if (dateKey(next).slice(0, 7) <= todayMonthKey()) {
      displayedMonth = next;
      renderCalendar();
    }
  });

  function todayMonthKey() { return dateKey(today).slice(0, 7); }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const user = window.DEVELOPEX_AUTH_USER;
    const client = window.DEVELOPEX_AUTH?.client;
    if (!user?.id || !client) {
      notice.textContent = localizedText('Accedi o crea un account per salvare le tue giornate.', 'Sign in or create an account to save your training days.', 'Melde dich an oder erstelle ein Konto, um deine Tage zu speichern.', 'Connectez-vous ou créez un compte pour enregistrer vos journées.');
      form.hidden = true;
      return;
    }
    if (selectedDate !== todayKey) {
      notice.textContent = 'La registrazione è consentita solo per oggi.';
      return;
    }

    const activityType = form.querySelector('[name="x2DayType"]:checked').value;
    const payload = {
      user_id: user.id,
      activity_date: todayKey,
      activity_type: activityType,
      duration_minutes: activityType === 'training' ? Number(form.querySelector('[data-x2-duration]').value) : 0,
      effort: activityType === 'training' ? form.querySelector('[data-x2-effort]').value : 'recupero',
      note: form.querySelector('[data-x2-note]').value.trim()
    };

    const { error } = await client
      .from('developex_member_x2_training_calendar')
      .upsert(payload, { onConflict: 'user_id,activity_date' });

    if (error) {
      notice.textContent = localizedText('Salvataggio non riuscito. Riprova.', 'Save failed. Please try again.', 'Speichern fehlgeschlagen. Bitte erneut versuchen.', 'Enregistrement impossible. Réessayez.');
      return;
    }
    await loadEntries();
  });

  removeButton.addEventListener('click', async () => {
    const user = window.DEVELOPEX_AUTH_USER;
    const client = window.DEVELOPEX_AUTH?.client;
    if (!user?.id || !client || selectedDate !== todayKey) return;
    const { error } = await client
      .from('developex_member_x2_training_calendar')
      .delete()
      .eq('user_id', user.id)
      .eq('activity_date', todayKey);
    if (error) {
      notice.textContent = localizedText('Rimozione non riuscita. Riprova.', 'Removal failed. Please try again.', 'Entfernen fehlgeschlagen. Bitte erneut versuchen.', 'Suppression impossible. Réessayez.');
      return;
    }
    await loadEntries();
  });

  document.addEventListener('developex:authchange', () => loadEntries());
  loadEntries();
})();
