const accountTranslations = {
  it: {
    open: "Accedi",
    title: "Il tuo account SviluppoX",
    loginTab: "Accedi",
    registerTab: "Registrati",
    name: "Nome",
    welcome: "Ciao, {name}",
    email: "Email",
    password: "Password",
    confirmPassword: "Conferma password",
    showPassword: "Mostra password",
    hidePassword: "Nascondi password",
    login: "Accedi",
    register: "Crea account",
    reset: "Hai dimenticato la password?",
    savePassword: "Salva nuova password",
    enterNewPassword: "Inserisci una nuova password per il tuo account.",
    passwordUpdated: "Password aggiornata.",
    logout: "Esci",
    deleteAccount: "Elimina account",
    deleteConfirm: "Vuoi eliminare definitivamente account e dati collegati? Questa operazione non può essere annullata.",
    deleteSuccess: "Account eliminato.",
    close: "Chiudi",
    signedIn: "Account attivo",
    configMissing: "Per attivare gli account, completa URL e chiave pubblica in supabase-config.js e applica supabase/schema.sql nel progetto Supabase.",
    httpRequired: "Apri il sito da un indirizzo HTTP o HTTPS, non da file://, per usare gli account.",
    clientMissing: "Il client Supabase non è disponibile. Controlla la connessione e ricarica la pagina.",
    passwordsMismatch: "Le password non coincidono.",
    loginSuccess: "Accesso effettuato.",
    registerSuccess: "Account creato. Controlla la posta per confermare l’indirizzo email.",
    resetSuccess: "Se l’indirizzo è registrato, riceverai un link per reimpostare la password.",
    logoutSuccess: "Hai effettuato la disconnessione.",
    invalidCredentials: "Email o password non validi.",
    emailInUse: "Questa email è già registrata. Prova ad accedere.",
    genericError: "Non è stato possibile completare l’operazione. Riprova.",
    workoutSync: "Calendario e sessioni sono sincronizzati con il tuo account."
    ,gateTitle: "Programma riservato agli iscritti",
    gateDescription: "Registrati o accedi per visualizzare il piano, il calendario e le tue sessioni.",
    gateOpen: "Accedi o registrati",
    gateClose: "Torna alla galleria"
  },
  en: {
    open: "Sign in",
    title: "Your SviluppoX account",
    loginTab: "Sign in",
    registerTab: "Create account",
    name: "Name",
    welcome: "Hi, {name}",
    email: "Email",
    password: "Password",
    confirmPassword: "Confirm password",
    showPassword: "Show password",
    hidePassword: "Hide password",
    login: "Sign in",
    register: "Create account",
    reset: "Forgot your password?",
    savePassword: "Save new password",
    enterNewPassword: "Enter a new password for your account.",
    passwordUpdated: "Password updated.",
    logout: "Sign out",
    deleteAccount: "Delete account",
    deleteConfirm: "Do you want to permanently delete the account and linked data? This cannot be undone.",
    deleteSuccess: "Account deleted.",
    close: "Close",
    signedIn: "Account active",
    configMissing: "To enable accounts, add the URL and public key in supabase-config.js and run supabase/schema.sql in your Supabase project.",
    httpRequired: "Open the site over HTTP or HTTPS, not file://, to use accounts.",
    clientMissing: "The Supabase client is unavailable. Check your connection and reload the page.",
    passwordsMismatch: "Passwords do not match.",
    loginSuccess: "You are signed in.",
    registerSuccess: "Account created. Check your email to confirm your address.",
    resetSuccess: "If the email is registered, a password reset link will be sent.",
    logoutSuccess: "You are signed out.",
    invalidCredentials: "Email or password is incorrect.",
    emailInUse: "This email is already registered. Try signing in.",
    genericError: "The request could not be completed. Please try again.",
    workoutSync: "Your calendar and workouts are synced to your account."
    ,gateTitle: "Members-only training program",
    gateDescription: "Create an account or sign in to access the plan, calendar and workout sessions.",
    gateOpen: "Sign in or create an account",
    gateClose: "Return to the gallery"
  },
  de: {
    open: "Anmelden",
    title: "Dein SviluppoX-Konto",
    loginTab: "Anmelden",
    registerTab: "Registrieren",
    name: "Name",
    welcome: "Hallo, {name}",
    email: "E-Mail",
    password: "Passwort",
    confirmPassword: "Passwort bestätigen",
    showPassword: "Passwort anzeigen",
    hidePassword: "Passwort ausblenden",
    login: "Anmelden",
    register: "Konto erstellen",
    reset: "Passwort vergessen?",
    savePassword: "Neues Passwort speichern",
    enterNewPassword: "Gib ein neues Passwort für dein Konto ein.",
    passwordUpdated: "Passwort aktualisiert.",
    logout: "Abmelden",
    deleteAccount: "Konto löschen",
    deleteConfirm: "Möchtest du das Konto und alle verknüpften Daten dauerhaft löschen? Diese Aktion kann nicht rückgängig gemacht werden.",
    deleteSuccess: "Konto gelöscht.",
    close: "Schließen",
    signedIn: "Konto aktiv",
    configMissing: "Für Konten trage URL und öffentlichen Schlüssel in supabase-config.js ein und führe supabase/schema.sql in deinem Supabase-Projekt aus.",
    httpRequired: "Öffne die Website über HTTP oder HTTPS, nicht über file://, um Konten zu verwenden.",
    clientMissing: "Der Supabase-Client ist nicht verfügbar. Prüfe die Verbindung und lade die Seite neu.",
    passwordsMismatch: "Die Passwörter stimmen nicht überein.",
    loginSuccess: "Du bist angemeldet.",
    registerSuccess: "Konto erstellt. Bestätige deine E-Mail-Adresse über den zugesandten Link.",
    resetSuccess: "Falls die E-Mail registriert ist, erhältst du einen Link zum Zurücksetzen des Passworts.",
    logoutSuccess: "Du bist abgemeldet.",
    invalidCredentials: "E-Mail oder Passwort ist falsch.",
    emailInUse: "Diese E-Mail ist bereits registriert. Melde dich stattdessen an.",
    genericError: "Der Vorgang konnte nicht abgeschlossen werden. Bitte versuche es erneut.",
    workoutSync: "Kalender und Trainingseinheiten werden mit deinem Konto synchronisiert."
    ,gateTitle: "Trainingsprogramm nur für Mitglieder",
    gateDescription: "Melde dich an oder erstelle ein Konto, um Trainingsplan, Kalender und Einheiten zu öffnen.",
    gateOpen: "Anmelden oder registrieren",
    gateClose: "Zur Galerie zurückkehren"
  },
  fr: {
    open: "Connexion",
    title: "Votre compte SviluppoX",
    loginTab: "Connexion",
    registerTab: "Créer un compte",
    name: "Nom",
    welcome: "Bonjour, {name}",
    email: "E-mail",
    password: "Mot de passe",
    confirmPassword: "Confirmer le mot de passe",
    showPassword: "Afficher le mot de passe",
    hidePassword: "Masquer le mot de passe",
    login: "Connexion",
    register: "Créer un compte",
    reset: "Mot de passe oublié ?",
    savePassword: "Enregistrer le nouveau mot de passe",
    enterNewPassword: "Saisissez un nouveau mot de passe pour votre compte.",
    passwordUpdated: "Mot de passe mis à jour.",
    logout: "Déconnexion",
    deleteAccount: "Supprimer le compte",
    deleteConfirm: "Voulez-vous supprimer définitivement le compte et les données associées ? Cette action est irréversible.",
    deleteSuccess: "Compte supprimé.",
    close: "Fermer",
    signedIn: "Compte actif",
    configMissing: "Pour activer les comptes, renseignez l’URL et la clé publique dans supabase-config.js, puis exécutez supabase/schema.sql dans votre projet Supabase.",
    httpRequired: "Ouvrez le site en HTTP ou HTTPS, et non en file://, pour utiliser les comptes.",
    clientMissing: "Le client Supabase est indisponible. Vérifiez la connexion et rechargez la page.",
    passwordsMismatch: "Les mots de passe ne correspondent pas.",
    loginSuccess: "Vous êtes connecté.",
    registerSuccess: "Compte créé. Vérifiez votre boîte mail pour confirmer votre adresse.",
    resetSuccess: "Si cette adresse est enregistrée, un lien de réinitialisation sera envoyé.",
    logoutSuccess: "Vous êtes déconnecté.",
    invalidCredentials: "E-mail ou mot de passe incorrect.",
    emailInUse: "Cette adresse est déjà enregistrée. Essayez de vous connecter.",
    genericError: "Impossible de terminer l’opération. Veuillez réessayer.",
    workoutSync: "Votre calendrier et vos séances sont synchronisés avec votre compte."
    ,gateTitle: "Programme réservé aux membres",
    gateDescription: "Créez un compte ou connectez-vous pour accéder au programme, au calendrier et aux séances.",
    gateOpen: "Connexion ou inscription",
    gateClose: "Retourner à la galerie"
  }
};

function ensureAccountModal() {
  const existingModal = document.querySelector("#account-modal");
  if (existingModal) return existingModal;

  const modal = document.createElement("div");
  modal.id = "account-modal";
  modal.className = "account-modal";
  modal.hidden = true;
  modal.innerHTML = '<section class="account-dialog" role="dialog" aria-modal="true" aria-labelledby="account-dialog-title"><button class="account-close" type="button" data-account-close>&times;</button><p class="account-kicker">SviluppoX</p><h2 id="account-dialog-title" data-account-title>Il tuo account SviluppoX</h2><div data-account-auth-fields><div class="account-tabs" role="group"><button class="account-tab" type="button" data-account-mode="login" data-account-login-tab></button><button class="account-tab" type="button" data-account-mode="register" data-account-register-tab></button></div><form data-account-form><label class="account-field" data-account-name-field hidden><span data-account-name-label>Nome</span><input id="account-name" type="text" autocomplete="name" maxlength="80"></label><label class="account-field" data-account-email-field><span data-account-email-label>Email</span><input id="account-email" type="email" autocomplete="email" required></label><label class="account-field"><span data-account-password-label>Password</span><input id="account-password" type="password" autocomplete="current-password" minlength="8" required></label><label class="account-field" data-account-confirm-field hidden><span data-account-confirm-label>Conferma password</span><input id="account-password-confirm" type="password" autocomplete="new-password" minlength="8"></label><button class="account-submit" type="submit" data-account-submit>Accedi</button></form><button class="account-reset" type="button" data-account-reset></button></div><div class="account-profile" data-account-profile hidden><p class="account-profile-state" data-account-profile-state></p><p class="account-user-email" data-account-user-email></p><button class="account-submit account-signout" type="button" data-account-signout></button><button class="account-delete" type="button" data-account-delete></button></div><p class="account-status" data-account-status aria-live="polite"></p></section>';
  modal.querySelectorAll('input[type="password"]').forEach((input) => {
    const wrapper = document.createElement("div");
    wrapper.className = "password-input-wrap";
    input.before(wrapper);
    wrapper.append(input);

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "password-toggle";
    toggle.dataset.passwordToggle = "";
    toggle.dataset.passwordTarget = input.id;
    toggle.innerHTML = '<svg data-eye-open viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.7-6 10-6 10 6 10 6-3.7 6-10 6S2 12 2 12Z"></path><circle cx="12" cy="12" r="2.5"></circle></svg><svg data-eye-closed viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.2A10.8 10.8 0 0122 12a11 11 0 01-3 3.8M6.2 6.2A11 11 0 002 12s3.7 6 10 6c1 0 2-.2 2.9-.5"></path></svg>';
    wrapper.append(toggle);
  });
  document.body.append(modal);
  return modal;
}

function ensureProgramGate() {
  const existingGate = document.querySelector("#program-access-gate");
  if (existingGate) return existingGate;

  const gate = document.createElement("section");
  gate.id = "program-access-gate";
  gate.className = "program-access-gate";
  gate.hidden = true;
  gate.setAttribute("role", "region");
  gate.setAttribute("aria-labelledby", "program-access-title");
  gate.innerHTML = '<div class="program-access-content"><a class="program-access-close" href="index.html#gallery" data-program-gate-close></a><p class="account-kicker">SviluppoX</p><h1 id="program-access-title" data-program-gate-title></h1><p data-program-gate-description></p><button class="account-submit program-access-button" type="button" data-program-gate-open></button></div>';
  document.body.append(gate);
  return gate;
}

const accountModal = ensureAccountModal();
const programGate = ensureProgramGate();
const accountOpenButton = document.querySelector("[data-account-open]");
const accountForm = accountModal?.querySelector("[data-account-form]");
const accountStatus = accountModal?.querySelector("[data-account-status]");
const accountProfile = accountModal?.querySelector("[data-account-profile]");
const accountAuthFields = accountModal?.querySelector("[data-account-auth-fields]");
const accountSubmit = accountModal?.querySelector("[data-account-submit]");
const accountConfirmField = accountModal?.querySelector("[data-account-confirm-field]");
const accountResetButton = accountModal?.querySelector("[data-account-reset]");
const accountSignOutButton = accountModal?.querySelector("[data-account-signout]");
const accountDeleteButton = accountModal?.querySelector("[data-account-delete]");
const accountModeButtons = accountModal?.querySelectorAll("[data-account-mode]");
const accountEmailField = accountModal?.querySelector("[data-account-email-field]");
const accountNameField = accountModal?.querySelector("[data-account-name-field]");
const supabaseConfig = window.DEVELOPEX_SUPABASE_CONFIG || {};
let supabaseClient = null;

try {
  const projectUrl = new URL(supabaseConfig.url);
  if (
    window.supabase?.createClient &&
    ["https:", "http:"].includes(projectUrl.protocol) &&
    supabaseConfig.anonKey
  ) {
    supabaseClient = window.supabase.createClient(supabaseConfig.url, supabaseConfig.anonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    });
  }
} catch (error) {
  supabaseClient = null;
}

let accountMode = "login";
let accountUser = null;
let lastAccountUserId = "";
let accountReturnFocus = null;
let accountStatusKey = "";

function currentAccountText(key) {
  const language = document.documentElement.lang;
  return accountTranslations[language]?.[key] || accountTranslations.it[key];
}

function accountSetupMessage() {
  const configured = Boolean(supabaseConfig.url && supabaseConfig.anonKey);
  return currentAccountText(configured ? "clientMissing" : "configMissing");
}

function setAccountStatus(message, isError = false) {
  if (!accountStatus) return;
  const language = document.documentElement.lang;
  accountStatusKey = Object.keys(accountTranslations[language] || accountTranslations.it)
    .find((key) => accountTranslations[language]?.[key] === message) || "";
  accountStatus.textContent = message;
  accountStatus.classList.toggle("is-error", isError);
}

function accountDisplayName(user) {
  return user?.user_metadata?.full_name || user?.user_metadata?.name || user?.email?.split("@")[0] || "";
}

function renderAccountLanguage() {
  if (!accountModal) return;

  accountOpenButton.textContent = accountUser
    ? currentAccountText("welcome").replace("{name}", accountDisplayName(accountUser))
    : currentAccountText("open");
  document.querySelectorAll("[data-account-greeting]").forEach((greeting) => {
    greeting.hidden = !accountUser;
    greeting.textContent = accountUser
      ? currentAccountText("welcome").replace("{name}", accountDisplayName(accountUser))
      : "";
  });
  accountModal.querySelector("[data-account-title]").textContent = currentAccountText("title");
  accountModal.querySelector("[data-account-name-label]").textContent = currentAccountText("name");
  accountModal.querySelector("[data-account-email-label]").textContent = currentAccountText("email");
  accountModal.querySelector("[data-account-password-label]").textContent = currentAccountText("password");
  accountModal.querySelector("[data-account-confirm-label]").textContent = currentAccountText("confirmPassword");
  accountModal.querySelector("[data-account-close]").setAttribute("aria-label", currentAccountText("close"));
  accountModal.querySelector("[data-account-login-tab]").textContent = currentAccountText("loginTab");
  accountModal.querySelector("[data-account-register-tab]").textContent = currentAccountText("registerTab");
  accountResetButton.textContent = currentAccountText("reset");
  accountResetButton.disabled = !supabaseClient || window.location.protocol === "file:";
  accountSignOutButton.textContent = currentAccountText("logout");
  accountDeleteButton.textContent = currentAccountText("deleteAccount");
  const submitKey = accountMode === "login"
    ? "login"
    : accountMode === "register"
      ? "register"
      : "savePassword";
  accountSubmit.textContent = currentAccountText(submitKey);
  accountModal.querySelector("[data-account-profile-state]").textContent = accountUser
    ? currentAccountText("welcome").replace("{name}", accountDisplayName(accountUser))
    : currentAccountText("signedIn");

  accountModal.querySelectorAll("[data-password-toggle]").forEach((button) => {
    const input = accountModal.querySelector(`#${button.dataset.passwordTarget}`);
    const isVisible = input?.type === "text";
    const label = currentAccountText(isVisible ? "hidePassword" : "showPassword");
    button.setAttribute("aria-label", label);
    button.setAttribute("title", label);
    button.setAttribute("aria-pressed", String(isVisible));
    button.querySelector("[data-eye-open]").hidden = isVisible;
    button.querySelector("[data-eye-closed]").hidden = !isVisible;
  });

  if (accountStatusKey && accountStatus) {
    accountStatus.textContent = currentAccountText(accountStatusKey);
  }

  programGate.querySelector("[data-program-gate-title]").textContent = currentAccountText("gateTitle");
  programGate.querySelector("[data-program-gate-description]").textContent = currentAccountText("gateDescription");
  programGate.querySelector("[data-program-gate-open]").textContent = currentAccountText("gateOpen");
  const gateClose = programGate.querySelector("[data-program-gate-close]");
  gateClose.textContent = "×";
  gateClose.setAttribute("aria-label", currentAccountText("gateClose"));
  gateClose.setAttribute("title", currentAccountText("gateClose"));
  accountModeButtons.forEach((button) => {
    const active = button.dataset.accountMode === accountMode;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function updateProgramAccess() {
  if (document.body.dataset.requiresAccount !== "true") return;
  const locked = !accountUser;
  programGate.hidden = !locked;
  document.body.classList.toggle("program-locked", locked);
}

function setAccountMode(mode) {
  accountMode = mode;
  const needsConfirmation = mode === "register" || mode === "newPassword";
  accountNameField.hidden = mode !== "register";
  accountForm.querySelector("#account-name").required = mode === "register";
  accountEmailField.hidden = mode === "newPassword";
  accountForm.querySelector("#account-email").required = mode !== "newPassword";
  accountConfirmField.hidden = !needsConfirmation;
  accountForm.querySelector("#account-password-confirm").required = needsConfirmation;
  accountResetButton.hidden = mode !== "login";
  accountSubmit.disabled = !supabaseClient || window.location.protocol === "file:";
  renderAccountLanguage();
}

function dispatchAccountChange(user) {
  accountUser = user || null;
  window.DEVELOPEX_AUTH_USER = accountUser;
  renderAccountLanguage();
  updateProgramAccess();

  const userId = accountUser?.id || "";
  if (userId === lastAccountUserId) return;
  lastAccountUserId = userId;
  window.setTimeout(() => {
    document.dispatchEvent(new CustomEvent("developex:authchange", {
      detail: { user: accountUser }
    }));
  }, 0);
}

function openAccountModal() {
  if (!accountModal) return;

  accountReturnFocus = document.activeElement;
  accountModal.hidden = false;
  document.body.classList.add("account-modal-open");
  setAccountMode("login");

  if (!supabaseClient) {
    setAccountStatus(accountSetupMessage(), true);
  } else if (window.location.protocol === "file:") {
    setAccountStatus(currentAccountText("httpRequired"), true);
  } else {
    setAccountStatus(currentAccountText("workoutSync"));
  }

  if (accountUser) {
    accountAuthFields.hidden = true;
    accountProfile.hidden = false;
    accountModal.querySelector("[data-account-user-email]").textContent = accountUser.email || "";
  } else {
    accountAuthFields.hidden = false;
    accountProfile.hidden = true;
    accountModal.querySelector("#account-email").focus();
  }
}

function closeAccountModal() {
  if (!accountModal) return;
  accountModal.hidden = true;
  document.body.classList.remove("account-modal-open");
  accountReturnFocus?.focus();
}

function friendlyAuthError(error) {
  const code = error?.code || "";
  const message = (error?.message || "").toLowerCase();

  if (code === "invalid_credentials" || message.includes("invalid login credentials")) {
    return currentAccountText("invalidCredentials");
  }
  if (code === "user_already_exists" || message.includes("already registered")) {
    return currentAccountText("emailInUse");
  }
  return currentAccountText("genericError");
}

if (accountOpenButton && accountModal) {
  accountOpenButton.addEventListener("click", openAccountModal);
  accountModal.querySelector("[data-account-close]").addEventListener("click", closeAccountModal);
  accountModal.addEventListener("click", (event) => {
    if (event.target === accountModal) closeAccountModal();
  });
  accountModeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setAccountMode(button.dataset.accountMode);
      setAccountStatus("");
    });
  });
  accountModal.querySelectorAll("[data-password-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const input = accountModal.querySelector(`#${button.dataset.passwordTarget}`);
      if (!input) return;
      input.type = input.type === "password" ? "text" : "password";
      renderAccountLanguage();
      input.focus();
    });
  });
  programGate.querySelector("[data-program-gate-open]").addEventListener("click", openAccountModal);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !accountModal.hidden) closeAccountModal();
  });
  document.addEventListener("developex:languagechange", renderAccountLanguage);

  accountForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!supabaseClient) {
      setAccountStatus(accountSetupMessage(), true);
      return;
    }
    if (window.location.protocol === "file:") {
      setAccountStatus(currentAccountText("httpRequired"), true);
      return;
    }

    const email = accountForm.querySelector("#account-email").value.trim();
    const password = accountForm.querySelector("#account-password").value;
    accountSubmit.disabled = true;
    setAccountStatus("");

    try {
      if (accountMode === "newPassword") {
        const confirmation = accountForm.querySelector("#account-password-confirm").value;
        if (password !== confirmation) {
          setAccountStatus(currentAccountText("passwordsMismatch"), true);
          return;
        }

        const { error } = await supabaseClient.auth.updateUser({ password });
        if (error) throw error;
        setAccountStatus(currentAccountText("passwordUpdated"));
        closeAccountModal();
      } else if (accountMode === "register") {
        const displayName = accountForm.querySelector("#account-name").value.trim();
        const confirmation = accountForm.querySelector("#account-password-confirm").value;
        if (password !== confirmation) {
          setAccountStatus(currentAccountText("passwordsMismatch"), true);
          return;
        }

        const redirectTarget = window.location.href.split("#")[0].split("?")[0];
        const { data, error } = await supabaseClient.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: redirectTarget,
            data: { full_name: displayName }
          }
        });
        if (error) throw error;
        dispatchAccountChange(data.session?.user || null);
        setAccountStatus(currentAccountText("registerSuccess"));
        if (data.session) closeAccountModal();
      } else {
        const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) throw error;
        dispatchAccountChange(data.user);
        setAccountStatus(currentAccountText("loginSuccess"));
        closeAccountModal();
      }
    } catch (error) {
      setAccountStatus(friendlyAuthError(error), true);
    } finally {
      accountSubmit.disabled = !supabaseClient;
      renderAccountLanguage();
    }
  });

  accountResetButton.addEventListener("click", async () => {
    const email = accountForm.querySelector("#account-email").value.trim();
    if (!email) {
      accountForm.querySelector("#account-email").focus();
      return;
    }

    try {
      const redirectTarget = window.location.href.split("#")[0].split("?")[0];
      const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
        redirectTo: redirectTarget
      });
      if (error) throw error;
      setAccountStatus(currentAccountText("resetSuccess"));
    } catch (error) {
      setAccountStatus(friendlyAuthError(error), true);
    }
  });

  accountDeleteButton?.addEventListener("click", async () => {
    if (!supabaseClient || !accountUser) return;
    if (!window.confirm(currentAccountText("deleteConfirm"))) return;

    accountDeleteButton.disabled = true;
    const { error } = await supabaseClient.rpc("developex_delete_current_account");
    accountDeleteButton.disabled = false;

    if (error) {
      setAccountStatus(friendlyAuthError(error), true);
      return;
    }

    await supabaseClient.auth.signOut();
    dispatchAccountChange(null);
    accountProfile.hidden = true;
    accountAuthFields.hidden = false;
    setAccountStatus(currentAccountText("deleteSuccess"));
  });

  accountSignOutButton.addEventListener("click", async () => {
    if (!supabaseClient) return;
    const { error } = await supabaseClient.auth.signOut();
    if (error) {
      setAccountStatus(friendlyAuthError(error), true);
      return;
    }
    dispatchAccountChange(null);
    accountProfile.hidden = true;
    accountAuthFields.hidden = false;
    setAccountStatus(currentAccountText("logoutSuccess"));
  });

  if (!supabaseClient) {
    setAccountStatus(accountSetupMessage(), true);
  } else {
    supabaseClient.auth.onAuthStateChange((event, session) => {
      dispatchAccountChange(session?.user || null);
      if (event === "PASSWORD_RECOVERY") {
        openAccountModal();
        accountAuthFields.hidden = false;
        accountProfile.hidden = true;
        setAccountMode("newPassword");
        setAccountStatus(currentAccountText("enterNewPassword"));
        accountForm.querySelector("#account-password").focus();
      }
    });
    supabaseClient.auth.getSession().then(({ data, error }) => {
      if (error) {
        setAccountStatus(friendlyAuthError(error), true);
        return;
      }
      dispatchAccountChange(data.session?.user || null);
    });
  }

  setAccountMode("login");
  renderAccountLanguage();
  updateProgramAccess();
}

window.DEVELOPEX_AUTH = {
  client: supabaseClient,
  getUser: () => accountUser,
  openModal: openAccountModal
};