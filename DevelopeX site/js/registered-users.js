(() => {
  const counter = document.querySelector("[data-registered-users]");
  const output = document.querySelector("[data-registered-users-count]");
  const label = document.querySelector("[data-registered-users-label]");
  if (!counter || !output || !label) return;

  const labels = {
    it: "Utenti registrati:",
    en: "Registered users:",
    de: "Registrierte Nutzer:",
    fr: "Utilisateurs inscrits :"
  };
  const localeByLanguage = { it: "it-IT", en: "en-GB", de: "de-DE", fr: "fr-FR" };
  const cacheKey = "developex-registered-user-count";
  const cacheDuration = 120000;

  function renderLabel() {
    label.textContent = labels[document.documentElement.lang] || labels.it;
  }

  function renderCount(count) {
    const locale = localeByLanguage[document.documentElement.lang] || "it-IT";
    output.textContent = count.toLocaleString(locale);
    counter.hidden = false;
  }

  function readCachedCount() {
    try {
      const cached = JSON.parse(sessionStorage.getItem(cacheKey) || "null");
      if (
        Number.isSafeInteger(cached?.count) &&
        cached.count >= 0 &&
        Date.now() - cached.savedAt < cacheDuration
      ) {
        return cached.count;
      }
    } catch (error) {
      return null;
    }
    return null;
  }

  function saveCachedCount(count) {
    try {
      sessionStorage.setItem(cacheKey, JSON.stringify({ count, savedAt: Date.now() }));
    } catch (error) {
      return;
    }
  }

  renderLabel();
  document.addEventListener("developex:languagechange", renderLabel);

  if (window.location.protocol === "file:") return;

  const cachedCount = readCachedCount();
  if (cachedCount !== null) renderCount(cachedCount);

  const config = window.DEVELOPEX_SUPABASE_CONFIG || {};
  let client = window.DEVELOPEX_AUTH?.client || null;

  try {
    if (
      !client &&
      window.supabase?.createClient &&
      config.url &&
      config.anonKey
    ) {
      client = window.supabase.createClient(config.url, config.anonKey, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
      });
    }
  } catch (error) {
    client = null;
  }

  if (!client) return;

  const onlineCounter = document.querySelector("[data-online-users]");
  const onlineOutput = document.querySelector("[data-online-users-count]");
  const onlineLabel = document.querySelector("[data-online-users-label]");
  const onlineLabels = {
    it: "Online:",
    en: "Online:",
    de: "Online:",
    fr: "En ligne :"
  };

  function renderOnlineLabel() {
    if (onlineLabel) {
      onlineLabel.textContent = onlineLabels[document.documentElement.lang] || onlineLabels.it;
    }
  }

  function renderOnlineCount(count) {
    if (!onlineCounter || !onlineOutput) return;
    onlineOutput.textContent = String(count);
    onlineCounter.hidden = false;
  }

  renderOnlineLabel();
  document.addEventListener("developex:languagechange", renderOnlineLabel);

  const presenceKey = window.crypto?.randomUUID
    ? window.crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  const presenceChannel = client.channel("developex-online-users", {
    config: { presence: { key: presenceKey } }
  });

  presenceChannel
    .on("presence", { event: "sync" }, () => {
      const presenceState = presenceChannel.presenceState();
      renderOnlineCount(Object.keys(presenceState).length);
    })
    .subscribe((status) => {
      if (status === "SUBSCRIBED") {
        presenceChannel.track({ online_at: new Date().toISOString() });
      }
    });

  window.addEventListener("pagehide", () => {
    presenceChannel.untrack();
  });

  client.rpc("developex_registered_user_count").then(({ data, error }) => {
    if (error) throw error;
    const count = Number(data);
    if (!Number.isSafeInteger(count) || count < 0) throw new Error("Invalid registered user count");
    saveCachedCount(count);
    renderCount(count);
  }).catch(() => {
    if (cachedCount === null) counter.hidden = true;
  });
})();