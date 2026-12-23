(() => {
  const actionButton = document.querySelector('[data-circuit-action]');
  const timerElement = document.querySelector('[data-session-timer]');
  const roundCount = document.querySelector('[data-round-count]');
  const roundProgress = document.querySelector('[data-round-progress]');
  const completeButton = document.querySelector('[data-round-complete]');
  if (!actionButton || !timerElement || !roundCount || !roundProgress || !completeButton) return;

  let running = false;
  let seconds = 0;
  let intervalId = null;
  let rounds = 0;

  function formatTime(value) {
    const minutes = Math.floor(value / 60);
    const remainder = value % 60;
    return `${String(minutes).padStart(2, '0')}:${String(remainder).padStart(2, '0')}`;
  }

  function updateTimer() {
    timerElement.textContent = formatTime(seconds);
  }

  function startTimer() {
    running = true;
    actionButton.textContent = 'PAUSA CIRCUITO';
    completeButton.disabled = false;
    intervalId = window.setInterval(() => {
      seconds += 1;
      updateTimer();
    }, 1000);
  }

  actionButton.addEventListener('click', () => {
    if (!running) {
      startTimer();
      return;
    }

    window.clearInterval(intervalId);
    intervalId = null;
    running = false;
    actionButton.textContent = 'RIPRENDI CIRCUITO';
  });

  completeButton.addEventListener('click', () => {
    if (rounds >= 3) return;
    rounds += 1;
    roundCount.textContent = String(rounds);
    roundProgress.value = rounds;

    if (rounds === 3) {
      completeButton.disabled = true;
      completeButton.textContent = 'CIRCUITO COMPLETATO';
      window.clearInterval(intervalId);
      intervalId = null;
      running = false;
      actionButton.disabled = true;
      actionButton.textContent = 'COMPLETATO';
    }
  });
})();

(() => {
  const storageBaseKey = 'developex-casa-training-calendar';
  const grid = document.querySelector('[data-calendar-grid]');
  const monthLabel = document.querySelector('[data-calendar-month]');
  const prevButton = document.querySelector('[data-calendar-prev]');
  const nextButton = document.querySelector('[data-calendar-next]');
  const form = document.querySelector('[data-training-entry-form]');
  const selectedLabel = document.querySelector('[data-selected-day-label]');
  const notice = document.querySelector('[data-calendar-notice]');
  const removeButton = document.querySelector('[data-remove-entry]');
  const history = document.querySelector('[data-calendar-history]');
  const historyCount = document.querySelector('[data-history-count]');
  const trainingCount = document.querySelector('[data-week-training-count]');
  const recoveryCount = document.querySelector('[data-week-recovery-count]');
  const streakCount = document.querySelector('[data-current-streak]');

  if (!grid || !form) return;

  const today = new Date();
  today.setHours(12, 0, 0, 0);
  const todayKey = dateKey(today);
  let displayedMonth = new Date(today.getFullYear(), today.getMonth(), 1, 12);
  let selectedDate = todayKey;
  let cloudUserId = null;
  let cloudReady = false;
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

  function getStorageKey(userId = cloudUserId) {
    return `${storageBaseKey}:${userId || 'guest'}`;
  }

  function readEntries() {
    try {
      const stored = JSON.parse(localStorage.getItem(getStorageKey()) || '{}');
      return stored && typeof stored === 'object' ? stored : {};
    } catch (_error) {
      return {};
    }
  }

  function saveLocalEntries() {
    if (!cloudUserId) return;
    localStorage.setItem(getStorageKey(), JSON.stringify(entries));
  }

  async function loadCloudEntries(user) {
    const client = window.DEVELOPEX_AUTH?.client;
    if (!client || !user?.id) {
      cloudUserId = null;
      cloudReady = false;
      entries = {};
      form.hidden = true;
      removeButton.hidden = true;
      notice.textContent = 'Accedi o crea un account per salvare le tue giornate.';
      renderSummary();
      renderHistory();
      renderCalendar();
      return;
    }

    cloudUserId = user.id;
    cloudReady = false;
    entries = {};

    const { data, error } = await client
      .from('developex_member_casa_training_calendar')
      .select('activity_date, activity_type, duration_minutes, effort, note')
      .eq('user_id', user.id)
      .order('activity_date', { ascending: false });

    if (window.DEVELOPEX_AUTH_USER?.id !== user.id) return;

    if (error) {
      entries = {};
      notice.textContent = 'Nessuna sincronizzazione cloud: impossibile caricare lo storico.';
      cloudReady = false;
    } else {
      entries = {};
      (data || []).forEach(row => {
        entries[row.activity_date] = {
          type: row.activity_type,
          duration: row.duration_minutes,
          effort: row.effort,
          note: row.note || ''
        };
      });
      cloudReady = true;
      notice.textContent = 'Giornate sincronizzate sul tuo account.';
    }

    renderSummary();
    renderHistory();
    renderCalendar();
  }

  async function saveEntryToStorage(entry) {
    if (cloudUserId && cloudReady) {
      const client = window.DEVELOPEX_AUTH?.client;
      if (!client) return false;
      const { error } = await client
        .from('developex_member_casa_training_calendar')
        .upsert({
          user_id: cloudUserId,
          activity_date: todayKey,
          activity_type: entry.type,
          duration_minutes: entry.duration,
          effort: entry.effort,
          note: entry.note
        }, { onConflict: 'user_id,activity_date' });
      if (error) {
        notice.textContent = 'Salvataggio cloud non riuscito. Verifica la connessione e riprova.';
        return false;
      }
      return true;
    }

    return false;
  }

  async function removeEntryFromStorage() {
    if (cloudUserId && cloudReady) {
      const client = window.DEVELOPEX_AUTH?.client;
      if (!client) return false;
      const { error } = await client
        .from('developex_member_casa_training_calendar')
        .delete()
        .eq('user_id', cloudUserId)
        .eq('activity_date', todayKey);
      if (error) {
        notice.textContent = 'Rimozione cloud non riuscita. Riprova.';
        return false;
      }
      return true;
    }

    return false;
  }

  function formatMonth(date) {
    return new Intl.DateTimeFormat('it-IT', { month: 'long', year: 'numeric' }).format(date).toUpperCase();
  }

  function formatDay(key) {
    return new Intl.DateTimeFormat('it-IT', { weekday: 'long', day: 'numeric', month: 'long' }).format(parseDate(key));
  }

  function isFuture(date) {
    return dateKey(date) > todayKey;
  }

  function getWeekKeys() {
    const monday = new Date(today);
    const day = (today.getDay() + 6) % 7;
    monday.setDate(today.getDate() - day);
    const keys = [];
    for (let index = 0; index < 7; index += 1) {
      const date = new Date(monday);
      date.setDate(monday.getDate() + index);
      keys.push(dateKey(date));
    }
    return keys;
  }

  function renderSummary() {
    const weekKeys = getWeekKeys();
    const weekEntries = weekKeys.map(key => entries[key]).filter(Boolean);
    trainingCount.textContent = String(weekEntries.filter(entry => entry.type === 'training').length);
    recoveryCount.textContent = String(weekEntries.filter(entry => entry.type === 'recovery').length);

    let streak = 0;
    let cursor = new Date(today);
    while (entries[dateKey(cursor)]?.type === 'training') {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    streakCount.textContent = String(streak);
  }

  function renderHistory() {
    const sorted = Object.entries(entries)
      .sort(([first], [second]) => second.localeCompare(first))
      .slice(0, 20);
    historyCount.textContent = String(sorted.length);

    if (!sorted.length) {
      history.innerHTML = '<p class="history-entry">Nessuna giornata registrata.</p>';
      return;
    }

    history.innerHTML = sorted.map(([key, entry]) => {
      const duration = entry.type === 'training' ? ` · ${entry.duration} min · ${entry.effort}` : ' · giorno di recupero';
      const note = entry.note ? ` · ${entry.note}` : '';
      return `<article class="history-entry"><time datetime="${key}">${formatDay(key)}</time><strong class="history-type ${entry.type}">${entry.type === 'training' ? 'Allenamento' : 'Recupero'}</strong><span>${duration}${note}</span></article>`;
    }).join('');
  }

  function populateTodayEntry() {
    const entry = entries[todayKey];
    if (!entry) {
      form.querySelector('[value="training"]').checked = true;
      form.querySelector('[data-training-duration]').value = '45';
      form.querySelector('[data-training-effort]').value = 'moderato';
      form.querySelector('[data-training-note]').value = '';
      removeButton.hidden = true;
      return;
    }

    form.querySelector(`[value="${entry.type}"]`).checked = true;
    form.querySelector('[data-training-duration]').value = String(entry.duration || 45);
    form.querySelector('[data-training-effort]').value = entry.effort || 'moderato';
    form.querySelector('[data-training-note]').value = entry.note || '';
    removeButton.hidden = false;
  }

  function showSelectedDay(key) {
    selectedDate = key;
    const entry = entries[key];

    if (key === todayKey) {
      selectedLabel.textContent = 'OGGI · ' + formatDay(key).toUpperCase();
      notice.textContent = entry ? 'Giornata già registrata. Puoi aggiornarla o rimuoverla.' : 'Seleziona cosa hai svolto realmente oggi.';
      form.hidden = false;
      populateTodayEntry();
      return;
    }

    form.hidden = true;
    removeButton.hidden = true;
    selectedLabel.textContent = formatDay(key).toUpperCase();

    if (parseDate(key) > parseDate(todayKey)) {
      notice.textContent = 'Giorno futuro: non disponibile per la registrazione.';
    } else if (entry) {
      notice.textContent = entry.type === 'training'
        ? `Allenamento registrato · ${entry.duration} min · ${entry.effort}`
        : 'Giorno di recupero registrato.';
    } else {
      notice.textContent = 'Nessuna attività registrata in questa giornata.';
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
      const future = isFuture(date);
      const status = entry
        ? `<span class="calendar-day-status ${entry.type}">${entry.type === 'training' ? 'Allenato' : 'Recupero'}</span>`
        : '';

      cells.push(`<button type="button" class="calendar-day" data-calendar-day="${key}" data-today="${key === todayKey}" data-selected="${key === selectedDate}" data-disabled="${future}" ${future ? 'disabled' : ''}><span class="calendar-day-number">${dayNumber}</span>${status}</button>`);
    }

    grid.innerHTML = cells.join('');
    grid.querySelectorAll('[data-calendar-day]').forEach(button => {
      button.addEventListener('click', () => {
        const key = button.dataset.calendarDay;
        if (parseDate(key) > parseDate(todayKey)) return;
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
    if (dateKey(next).slice(0, 7) <= dateKey(today).slice(0, 7)) {
      displayedMonth = next;
      renderCalendar();
    }
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!window.DEVELOPEX_AUTH_USER?.id) {
      notice.textContent = 'Accedi o crea un account per salvare le tue giornate.';
      form.hidden = true;
      return;
    }
    if (selectedDate !== todayKey) {
      notice.textContent = 'La registrazione è consentita solo per la giornata reale di oggi.';
      return;
    }

    const type = form.querySelector('[name="dayType"]:checked').value;
    const entry = {
      type,
      duration: type === 'training' ? Number(form.querySelector('[data-training-duration]').value) : 0,
      effort: type === 'training' ? form.querySelector('[data-training-effort]').value : 'recupero',
      note: form.querySelector('[data-training-note]').value.trim()
    };

    entries[todayKey] = entry;
    const saved = await saveEntryToStorage(entry);
    if (!saved) {
      delete entries[todayKey];
      return;
    }

    if (!cloudUserId) saveLocalEntries();
    renderSummary();
    renderHistory();
    showSelectedDay(todayKey);
    renderCalendar();
  });

  removeButton.addEventListener('click', async () => {
    if (!window.DEVELOPEX_AUTH_USER?.id) return;
    if (selectedDate !== todayKey) return;
    delete entries[todayKey];
    const removed = await removeEntryFromStorage();
    if (!removed) {
      loadCloudEntries(window.DEVELOPEX_AUTH_USER);
      return;
    }

    if (!cloudUserId) saveLocalEntries();
    renderSummary();
    renderHistory();
    showSelectedDay(todayKey);
    renderCalendar();
  });

  document.addEventListener('developex:authchange', event => {
    loadCloudEntries(event.detail?.user || window.DEVELOPEX_AUTH_USER);
  });

  const initialUser = window.DEVELOPEX_AUTH_USER;
  if (initialUser) {
    loadCloudEntries(initialUser);
  } else {
    entries = {};
    renderSummary();
    renderHistory();
    renderCalendar();
    notice.textContent = 'Accedi o crea un account per salvare le tue giornate.';
    form.hidden = true;
  }
})();
