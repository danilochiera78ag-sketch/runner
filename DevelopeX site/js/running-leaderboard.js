(() => {
  const containers = Array.from(document.querySelectorAll("[data-running-leaderboard]"));
  if (!containers.length) return;

  const RPC_NAME = "developex_running_leaderboard";

  const i18n = {
    it: {
      loading: "Caricamento classifica...",
      empty: "Nessuna corsa ancora registrata in questo periodo. Accedi, apri Running e conquista il primo posto!",
      missingSql: "Classifica in attivazione: esegui la migrazione SQL di Running e classifica su Supabase.",
      runs: "corse",
      run: "corsa",
      you: "Tu",
      colRank: "#",
      colRunner: "Runner",
      colKm: "Distanza",
      colKcal: "Kcal",
      colRuns: "Corse",
      colTime: "Tempo"
    },
    en: {
      loading: "Loading leaderboard...",
      empty: "No runs recorded in this period yet. Sign in, open Running and claim #1!",
      missingSql: "Leaderboard setup pending: run the Running leaderboard SQL migration in Supabase.",
      runs: "runs",
      run: "run",
      you: "You",
      colRank: "#",
      colRunner: "Runner",
      colKm: "Distance",
      colKcal: "Kcal",
      colRuns: "Runs",
      colTime: "Time"
    },
    de: {
      loading: "Rangliste wird geladen...",
      empty: "Noch keine Läufe in diesem Zeitraum. Melde dich an, öffne Running und sichere dir Platz 1!",
      missingSql: "Rangliste noch nicht aktiviert: Führe die Running-SQL-Migration in Supabase aus.",
      runs: "Läufe",
      run: "Lauf",
      you: "Du",
      colRank: "#",
      colRunner: "Läufer",
      colKm: "Distanz",
      colKcal: "Kcal",
      colRuns: "Läufe",
      colTime: "Zeit"
    },
    fr: {
      loading: "Chargement du classement...",
      empty: "Aucune course enregistrée sur cette période. Connecte-toi, ouvre Running et prends la 1re place !",
      missingSql: "Classement en attente : exécute la migration SQL Running dans Supabase.",
      runs: "courses",
      run: "course",
      you: "Toi",
      colRank: "#",
      colRunner: "Coureur",
      colKm: "Distance",
      colKcal: "Kcal",
      colRuns: "Courses",
      colTime: "Temps"
    }
  };

  function dict() {
    return i18n[document.documentElement.lang] || i18n.it;
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatKm(km) {
    return Number(km || 0).toLocaleString("it-IT", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  }

  function formatNumber(n) {
    return Math.round(Number(n || 0)).toLocaleString("it-IT");
  }

  function formatDuration(totalSeconds) {
    const seconds = Math.max(0, Math.floor(Number(totalSeconds || 0)));
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    if (h > 0) return `${h}h ${String(m).padStart(2, "0")}m`;
    return `${m}m`;
  }

  function initials(name) {
    const parts = String(name || "R").trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return (parts[0] || "R").slice(0, 2).toUpperCase();
  }

  function getClient() {
    if (window.DEVELOPEX_AUTH?.client) return window.DEVELOPEX_AUTH.client;
    const config = window.DEVELOPEX_SUPABASE_CONFIG || {};
    if (window.supabase?.createClient && config.url && config.anonKey) {
      try {
        return window.supabase.createClient(config.url, config.anonKey, {
          auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
        });
      } catch {
        return null;
      }
    }
    return null;
  }

  function renderLeaderboard(container, rows, message) {
    const t = dict();
    const podiumEl = container.querySelector("[data-lb-podium]");
    const listEl = container.querySelector("[data-lb-list]");
    if (!listEl) return;

    if (message) {
      if (podiumEl) podiumEl.innerHTML = "";
      listEl.innerHTML = `<p class="running-lb-empty">${escapeHtml(message)}</p>`;
      return;
    }

    if (!rows.length) {
      if (podiumEl) podiumEl.innerHTML = "";
      listEl.innerHTML = `<p class="running-lb-empty">${escapeHtml(t.empty)}</p>`;
      return;
    }

    const top3 = rows.slice(0, 3);
    if (podiumEl) {
      podiumEl.innerHTML = top3.map((row) => {
        const rank = Number(row.rank);
        const sessionsCount = Number(row.total_sessions || 0);
        const meBadge = row.is_current_user ? `<span class="lb-me-pill">${escapeHtml(t.you)}</span>` : "";
        return `<article class="lb-podium-item is-rank-${rank} ${row.is_current_user ? "is-me" : ""}">
          <span class="lb-podium-rank">${rank}</span>
          <div class="lb-podium-name">${escapeHtml(row.display_name)}${meBadge}</div>
          <div class="lb-podium-km">${formatKm(row.total_distance_km)}<small>km</small></div>
          <div class="lb-podium-meta">
            <span>${formatNumber(row.total_calories)} kcal</span>
            <span>${sessionsCount} ${escapeHtml(sessionsCount === 1 ? t.run : t.runs)}</span>
            <span>${formatDuration(row.total_duration_seconds)}</span>
          </div>
        </article>`;
      }).join("");
    }

    const headerHtml = `<div class="lb-row lb-row-head" aria-hidden="true">
      <span style="text-align:center">${escapeHtml(t.colRank)}</span>
      <span>${escapeHtml(t.colRunner)}</span>
      <span class="lb-cell-right">${escapeHtml(t.colKm)}</span>
      <span class="lb-cell-right">${escapeHtml(t.colKcal)}</span>
      <span class="lb-cell-right">${escapeHtml(t.colRuns)}</span>
      <span class="lb-cell-right">${escapeHtml(t.colTime)}</span>
    </div>`;

    const rowsHtml = rows.map((row) => {
      const rank = Number(row.rank);
      const sessionsCount = Number(row.total_sessions || 0);
      const meBadge = row.is_current_user ? `<span class="lb-me-pill">${escapeHtml(t.you)}</span>` : "";
      return `<div class="lb-row ${rank <= 3 ? "is-top-3" : ""} ${row.is_current_user ? "is-me" : ""}">
        <span class="lb-rank-num">${rank}</span>
        <div class="lb-runner-cell">
          <span class="lb-avatar" aria-hidden="true">${escapeHtml(initials(row.display_name))}</span>
          <span class="lb-runner-name">${escapeHtml(row.display_name)}${meBadge}</span>
        </div>
        <span class="lb-stat-distance lb-cell-right">${formatKm(row.total_distance_km)} km</span>
        <span class="lb-stat-muted lb-cell-right lb-hide-mobile">${formatNumber(row.total_calories)} kcal</span>
        <span class="lb-stat-muted lb-cell-right lb-hide-mobile">${sessionsCount}</span>
        <span class="lb-stat-muted lb-cell-right lb-hide-mobile">${formatDuration(row.total_duration_seconds)}</span>
        <span class="lb-stat-extra">${formatNumber(row.total_calories)} kcal · ${sessionsCount} ${escapeHtml(sessionsCount === 1 ? t.run : t.runs)} · ${formatDuration(row.total_duration_seconds)}</span>
      </div>`;
    }).join("");

    listEl.innerHTML = headerHtml + rowsHtml;
  }

  let currentPeriod = "all";

  async function loadAll(period = currentPeriod) {
    currentPeriod = period;
    const client = getClient();
    const t = dict();

    for (const container of containers) {
      const limit = Number(container.dataset.lbLimit) || 10;
      if (!client || window.location.protocol === "file:") {
        renderLeaderboard(container, [], t.missingSql);
        continue;
      }

      const { data, error } = await client.rpc(RPC_NAME, {
        p_period: period,
        p_limit: limit
      });

      if (error) {
        renderLeaderboard(container, [], t.missingSql);
        continue;
      }

      renderLeaderboard(container, Array.isArray(data) ? data : [], null);
    }
  }

  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-lb-period]");
    if (!btn) return;
    const period = btn.dataset.lbPeriod || "all";
    document.querySelectorAll("[data-lb-period]").forEach((el) => {
      el.classList.toggle("is-active", el.dataset.lbPeriod === period);
    });
    loadAll(period);
  });

  document.addEventListener("developex:authchange", () => loadAll(currentPeriod));
  document.addEventListener("developex:languagechange", () => loadAll(currentPeriod));
  document.addEventListener("developex:runsaved", () => loadAll(currentPeriod));

  window.DEVELOPEX_LEADERBOARD = { refresh: () => loadAll(currentPeriod) };

  window.setTimeout(() => loadAll("all"), 250);
})();
