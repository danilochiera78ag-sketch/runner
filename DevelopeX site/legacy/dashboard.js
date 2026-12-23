(function () {
  "use strict";

  let dashboardExportPayload = null;

  const levelNames = {
    foundation: "Fondamenta",
    progression: "Sviluppo",
    advanced: "Avanzato"
  };

  function setText(selector, text) {
    const element = document.querySelector(selector);
    if (element) element.textContent = text;
  }

  function dateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function mondayFor(dateValue) {
    const date = new Date(`${dateValue}T12:00:00`);
    date.setDate(date.getDate() - ((date.getDay() + 6) % 7));
    return dateKey(date);
  }

  function italianDate(dateValue) {
    const date = new Date(`${dateValue}T12:00:00`);
    if (Number.isNaN(date.getTime())) return dateValue;
    return date.toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });
  }

  function weeklyGoal(userId) {
    const stored = Number(localStorage.getItem(`developex-weekly-goal:${userId}`));
    return Number.isInteger(stored) && stored >= 1 && stored <= 7 ? stored : 3;
  }

  function currentWeekCount(sessions) {
    const currentMonday = mondayFor(dateKey(new Date()));
    return sessions.filter((session) =>
      session.completed && mondayFor(session.workout_date) === currentMonday
    ).length;
  }

  function consecutiveWeeks(sessions) {
    const counts = new Map();
    sessions.forEach((session) => {
      if (!session.completed) return;
      const week = mondayFor(session.workout_date);
      counts.set(week, (counts.get(week) || 0) + 1);
    });

    const goal = weeklyGoal(window.DEVELOPEX_AUTH_USER?.id || "guest");
    let monday = mondayFor(dateKey(new Date()));
    let streak = 0;

    if ((counts.get(monday) || 0) < goal) {
      const previous = new Date(`${monday}T12:00:00`);
      previous.setDate(previous.getDate() - 7);
      monday = dateKey(previous);
    }

    while ((counts.get(monday) || 0) >= goal) {
      streak += 1;
      const previous = new Date(`${monday}T12:00:00`);
      previous.setDate(previous.getDate() - 7);
      monday = dateKey(previous);
    }

    return streak;
  }

  function renderHistory(sessions) {
    const container = document.querySelector("[data-dashboard-history]");
    if (!container) return;

    const completed = sessions
      .filter((session) => session.completed)
      .sort((first, second) => second.workout_date.localeCompare(first.workout_date))
      .slice(0, 6);

    if (!completed.length) {
      container.innerHTML = "<p>Nessuna attività registrata.</p>";
      return;
    }

    container.innerHTML = `<div class="dashboard-history-list">${completed.map((session) => `
      <article class="dashboard-history-item">
        <strong>${levelNames[session.level] || session.level}</strong>
        <span>${italianDate(session.workout_date)}${session.duration_minutes ? ` · ${session.duration_minutes} min` : ""}</span>
        <span class="dashboard-history-status">Completata</span>
      </article>
    `).join("")}</div>`;
  }

  async function loadDashboard(user) {
    setText("[data-dashboard-greeting]", `Bentornato, ${user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split("@")[0] || "utente"}.`);

    const client = window.DEVELOPEX_AUTH?.client;
    if (!client) {
      setText("[data-dashboard-status]", "Il client account non è disponibile.");
      return;
    }

    setText("[data-dashboard-status]", "Caricamento dei tuoi dati...");

    const [workoutResult, progressResult] = await Promise.all([
      client
        .from("developex_member_workout_sessions")
        .select("id,workout_date,level,completed,calories,duration_minutes,note")
        .eq("user_id", user.id)
        .order("workout_date", { ascending: false }),
      client
        .from("developex_member_progress_entries")
        .select("id,entry_type,label,value,unit,recorded_on")
        .eq("user_id", user.id)
        .order("recorded_on", { ascending: false })
    ]);

    if (workoutResult.error || progressResult.error) {
      setText("[data-dashboard-status]", "Non è stato possibile caricare i dati dell'account.");
      return;
    }

    const workouts = workoutResult.data || [];
    const progress = progressResult.data || [];
    const completed = workouts.filter((session) => session.completed);
    const records = progress.filter((entry) => entry.entry_type === "record");
    const today = dateKey(new Date());
    const upcoming = workouts
      .filter((session) => !session.completed && session.workout_date >= today)
      .sort((first, second) => first.workout_date.localeCompare(second.workout_date));
    const last = completed.sort((first, second) => second.workout_date.localeCompare(first.workout_date))[0];

    setText("[data-metric-completed]", String(completed.length));
    setText("[data-metric-weeks]", String(consecutiveWeeks(workouts)));
    setText("[data-metric-records]", String(records.length));

    const goal = weeklyGoal(user.id);
    const count = currentWeekCount(workouts);
    const percentage = Math.min(100, Math.round((count / goal) * 100));
    setText("[data-metric-goal]", `${percentage}%`);
    setText("[data-weekly-label]", `${count} di ${goal}`);

    const progressElement = document.querySelector("[data-weekly-progress]");
    if (progressElement) {
      progressElement.max = goal;
      progressElement.value = Math.min(count, goal);
    }

    if (upcoming.length) {
      setText("[data-next-title]", levelNames[upcoming[0].level] || upcoming[0].level);
      setText("[data-next-detail]", `${italianDate(upcoming[0].workout_date)} · Allenamento programmato`);
    }

    if (last) {
      setText("[data-last-title]", levelNames[last.level] || last.level);
      setText("[data-last-detail]", `${italianDate(last.workout_date)}${last.duration_minutes ? ` · ${last.duration_minutes} minuti` : ""}${last.calories ? ` · circa ${last.calories} kcal` : ""}`);
      setText("[data-level-title]", levelNames[last.level] || last.level);
      setText("[data-level-detail]", "Livello tratto dalla tua ultima sessione completata o registrata.");
    }

    setText("[data-weekly-detail]", count >= goal
      ? "Obiettivo settimanale raggiunto."
      : `${Math.max(0, goal - count)} allenamenti mancanti per raggiungere il tuo obiettivo.`);

    dashboardExportPayload = {
      exported_at: new Date().toISOString(),
      account: {
        id: user.id,
        email: user.email || null,
        name: user.user_metadata?.full_name || user.user_metadata?.name || null
      },
      workouts,
      progress
    };

    renderHistory(workouts);
    setText("[data-dashboard-status]", "Dati dell'account aggiornati.");
  }

  document.addEventListener("developex:authchange", (event) => {
    const user = event.detail?.user;
    if (user) loadDashboard(user);
  });

  const exportButton = document.querySelector("[data-export-data]");
  exportButton?.addEventListener("click", () => {
    if (!dashboardExportPayload) {
      setText("[data-dashboard-status]", "I dati sono ancora in caricamento.");
      return;
    }

    const blob = new Blob([JSON.stringify(dashboardExportPayload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `developex-dati-${dateKey(new Date())}.json`;
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  });

  const existingUser = window.DEVELOPEX_AUTH?.getUser?.();
  if (existingUser) loadDashboard(existingUser);
})();
