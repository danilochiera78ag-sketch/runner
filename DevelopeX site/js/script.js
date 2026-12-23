
/* =========================================
   DEVELOPEX — SCRIPT PRINCIPALE
   Menu, traduzioni, animazioni e contatti
========================================= */

/* =========================================
   1. ELEMENTI E CONFIGURAZIONE
========================================= */

const header = document.querySelector("#header");
const menuToggle = document.querySelector("#menu-toggle");
const navMenu = document.querySelector("#nav-menu");
const languageSelect = document.querySelector("#language-select");

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#contact-form-status");
const footerYear = document.querySelector("#footer-year");
const heroSection = document.querySelector("#home");

const SITE_CONFIG = {
    instagram: "danilo_chiera_pt"
};

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}


/* =========================================
   2. MENU MOBILE
========================================= */

function closeMenu() {
    if (!navMenu || !menuToggle) return;

    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", getLanguageDictionary().menu_open || "Apri il menu");
}

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? (getLanguageDictionary().menu_close || "Chiudi il menu")
                : (getLanguageDictionary().menu_open || "Apri il menu")
        );
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeMenu();
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 1000) {
            closeMenu();
        }
    });
}


/* =========================================
   3. SCORRIMENTO DEL MENU SENZA #
========================================= */

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");

        if (!href || href === "#") return;

        const target = document.getElementById(href.slice(1));

        if (!target) return;

        event.preventDefault();

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        target.scrollIntoView({
            behavior: reduceMotion ? "auto" : "smooth",
            block: "start"
        });

        closeMenu();
    });
});


/* =========================================
   4. HEADER DINAMICO
========================================= */

function updateHeader() {
    if (!header) return;

    header.classList.toggle("scrolled", window.scrollY > 30);
}

window.addEventListener("scroll", updateHeader, {
    passive: true
});

updateHeader();


/* =========================================
   5. ANIMAZIONI ALLO SCROLL
========================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -35px 0px"
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach((element) => {
        element.classList.add("visible");
    });
}


/* =========================================
   6. TRADUZIONI
========================================= */

const translations = {

    /* -------------------------------------
       ITALIANO
    ------------------------------------- */

    it: {
        page_title: "Personal Trainer | Danilo",
        title_fondamenta: "Fondamenta | DevelopeX",
        title_sviluppo: "Sviluppo | DevelopeX",
        title_avanzato: "Avanzato | DevelopeX",
        title_sviluppox: "Sviluppo X Casa | Allenamento funzionale - DevelopeX",
        title_sviluppox2: "SviluppoX2 | Programma palestra 3 giorni - DevelopeX",
        title_running: "Running | DevelopeX",
        nav_leaderboard: "Classifica",

        nav_home: "Home",
        nav_about: "Chi sono",
        nav_services: "Servizi",
        nav_method: "Il metodo",
        nav_gallery: "Galleria",
        nav_gallery_link: "Vai alla Galleria",
        nav_sviluppox: "SviluppoX",
        nav_credentials: "Formazione",
    nav_login: "Accedi",
        nav_contact: "Contattami",
        nav_running: "Running",
        service_running_category: "DEVELOPEX RUNNING",
        service_running_title: "CORSA. GPS. PROGRESSI.",
        service_running_description: "Registra le tue corse, segui il percorso GPS e monitora distanza, tempo, passo e calorie stimate.",
        service_running_link: "APRI RUNNING",
        service_running_alt: "Corsa all'aperto e monitoraggio delle prestazioni",
        lb_tag: "04 / CLASSIFICA RUNNING",
        lb_title_start: "CHI HA CORSO",
        lb_title_accent: "DI PIÙ.",
        lb_subtitle: "Ogni chilometro salvato in DevelopeX Running fa salire la tua posizione. Allenati, brucia kcal e scala la classifica insieme alla community.",
        lb_period_all: "Totale",
        lb_period_month: "30 giorni",
        lb_period_week: "7 giorni",
        lb_cta_copy: "Vuoi entrare in classifica? Registrati, avvia il GPS e salva la tua prossima corsa.",
        lb_cta_login: "Accedi / Registrati",
        lb_cta_open: "Apri Running ↗",
        privacy_running_title: "Dati GPS e classifica Running",
        privacy_running_text: "Nel modulo DevelopeX Running le coordinate GPS vengono registrate solo dopo il permesso esplicito del browser per calcolare distanza, percorso e split. Le tracce GPS sono private, associate al tuo account e protette da Row Level Security: non sono mai visibili ad altri utenti e puoi eliminare ogni corsa in qualsiasi momento. Nella classifica pubblica compaiono soltanto il nome pubblico scelto (o il nome del profilo) e i totali aggregati (km, corse, tempo, kcal). È possibile disattivare la propria presenza in classifica dalle preferenze del profilo Running.",

        hero_eyebrow: "PERSONAL TRAINING · IL TUO PERCORSO",
        hero_line1: "COSTRUISCI",
        hero_line2: "LA TUA",
        hero_line3: "FORZA.",
        hero_description: "Ogni obiettivo inizia con una scelta. Costruiamo insieme un percorso di allenamento pensato intorno a te.",
        hero_cover_coaching: "PERSONAL TRAINING PROFESSIONALE",
        hero_cover_body: "IL TUO CORPO.",
        hero_cover_potential: "IL TUO POTENZIALE.",
        hero_cover_path: "IL TUO PERCORSO.",
        hero_cover_description: "Sono Danilo Chiera, Personal Trainer. Ti accompagno in un percorso di allenamento costruito sui tuoi obiettivi, sulle tue capacità e sui tuoi progressi.",
        hero_button: "INIZIA IL TUO PERCORSO",
        hero_secondary: "SCOPRI I SERVIZI",
        hero_bottom: "DISCIPLINA. COSTANZA. PROGRESSO.",
        image_label: "IL TUO NUOVO INIZIO",
        badge_text: "IL TUO OBIETTIVO. IL TUO PERCORSO.",
        scroll_text: "SCORRI PER SCOPRIRE",

        hero_experience_number: "+10 ANNI",
        hero_experience_label: "ESPERIENZA",
        hero_results_number: "100%",
        hero_results_label: "IMPEGNO",

        about_tag: "01 / CHI SONO",
        about_title: "IL TUO OBIETTIVO. LA MIA DEDIZIONE.",
        about_image_caption: "ALLENATI CON INTENZIONE",
        about_subtitle: "IL MOVIMENTO È IL PUNTO DI PARTENZA.",
        about_paragraph1: "Credo in un allenamento costruito sulla persona, sui suoi obiettivi e sul suo punto di partenza.",
        about_paragraph2: "Il mio obiettivo è accompagnarti in un percorso basato su costanza, attenzione e progressione, rispettando le tue esigenze individuali.",
        about_link: "PARLIAMO DEI TUOI OBIETTIVI",

        services_tag: "01 / I MIEI SERVIZI",
        services_title: "ALLENATI A MODO TUO.",
        services_intro: "Ogni persona ha obiettivi diversi. Troviamo insieme il percorso di allenamento più adatto a te.",
        services_bottom: "UN PERCORSO COSTRUITO INTORNO A TE.",
        services_title_start_2: "ALLENATI.",
        services_title_accent_2: "EVOLVI.",

        service1_title: "IN PALESTRA",
        service1_description: "Allenamenti individuali in palestra, con attenzione alla tecnica, alla progressione e agli obiettivi concordati.",
        service2_title: "A DOMICILIO",
        service2_description: "Un percorso personalizzato nel tuo ambiente, organizzato in base allo spazio disponibile e alle tue esigenze.",
        service3_title: "ALL'APERTO",
        service3_description: "Allenamenti all'aperto per vivere il movimento in modo dinamico, sfruttando lo spazio e le possibilità offerte dall'ambiente.",
        service_link: "PARLIAMONE",

        method_tag: "02 / IL MIO METODO",
        method_title: "IL PROGRESSO NON È CASUALE.",
        method_intro: "Un percorso efficace parte dall'ascolto e si sviluppa attraverso obiettivi chiari.",
        method1_title: "ASCOLTO",
        method1_description: "Comprendiamo i tuoi obiettivi, le tue abitudini e il tuo punto di partenza.",
        method2_title: "PROGRAMMAZIONE",
        method2_description: "Organizziamo un percorso coerente con le tue esigenze e possibilità.",
        method3_title: "PROGRESSIONE",
        method3_description: "Valutiamo i progressi e adattiamo il percorso quando necessario.",

        credentials_tag: "05 / FORMAZIONE",
       credential_label: "QUALIFICA PROFESSIONALE",
credential_title: "Qualifica Personal Trainer",
credential_description: "Personal Trainer qualificato",
credential_status: "QUALIFICA CONSEGUITA · 2026",

credential2_label: "QUALIFICA PROFESSIONALE",
credential2_title: "Qualifica Istruttore di Zumba Fitness",
credential2_description: "Istruttore di Zumba Fitness qualificato",
credential2_status: "QUALIFICA CONSEGUITA · 2013",

        gallery_tag: "03 / IL PROGRAMMA",
        gallery_title: "SCOPRI SVILUPPO X.",
        gallery_sviluppox_aria: "Apri il programma di allenamento SviluppoX",
        gallery_sviluppox_caption: "PROGRAMMA PROGRESSIVO A CORPO LIBERO",
        gallery_superset_aria: "Apri Sviluppo X2 Superset",
        gallery_superset_caption: "ALLENAMENTO IN SUPERSET · TRE LIVELLI",
        gallery_caption1: "ALLENAMENTO",
        gallery_caption2: "FORZA",
        gallery_caption3: "COSTANZA",

        about_title_name: "DANILO CHIERA.",
        about_title_role: "Personal Trainer.",
        about_image_alt: "Danilo, personal trainer",
        about_photo_caption: "Dopo la mia trasformazione",
        about_photo_role: "PERSONAL TRAINER",
        about_eyebrow: "04 / CHI SONO",

        about_p1: "La mia passione per lo sport parte da lontano, ma la vera svolta è arrivata quando ho deciso di trasformare la mia forma fisica. Grazie alla costanza negli allenamenti e a un'alimentazione bilanciata, ho abbandonato la sedentarietà per abbracciare uno stile di vita dinamico. Questo percorso mi ha permesso di riscoprire il benessere del corpo, il piacere dell'attività all'aria aperta e il contatto con la natura. Forte dell'esperienza maturata in diverse discipline, ho deciso di dedicare i miei studi all'allenamento e alla promozione di uno stile di vita sano.",

        about_p2: "Il mio percorso da Personal Trainer nasce da una passione personale e dalla voglia di migliorarmi ogni giorno. Ho scelto questa strada perché voglio trasmettere agli altri ciò che il fitness ha dato a me: disciplina, determinazione e fiducia in sé stessi. Il mio obiettivo è crescere, mettermi alla prova e aiutare le persone a raggiungere la versione migliore di sé, dentro e fuori dalla palestra.",

        about_cta: "INIZIAMO A PARLARNE",

        contact_tag: "05 / CONTATTI",
        contact_title: "IL TUO PROSSIMO PASSO INIZIA QUI.",
        contact_description: "Raccontami i tuoi obiettivi. Possiamo capire insieme quale percorso sia più adatto a te.",
        contact_intro: "Hai un obiettivo in mente? Raccontami cosa vorresti migliorare e parliamo del percorso più adatto a te.",
        contact_direct: "ENTRIAMO IN CONTATTO",
        contact_subtitle: "Cominciamo da una conversazione.",
        contact_text: "Scrivimi per informazioni sugli allenamenti individuali, in palestra, a domicilio o all'aperto.",
        contact_note: "Un primo contatto per conoscere i tuoi obiettivi.",
        instagram_label: "SEGUIMI SU INSTAGRAM",

        form_name_label: "Nome e cognome",
        form_name_placeholder: "Il tuo nome",
        form_email_label: "Email",
        form_email_placeholder: "La tua email",
        form_service_label: "Servizio di interesse",
        form_service_default: "Seleziona un servizio",
        form_service_placeholder: "Seleziona un servizio",
        form_service_gym: "Personal training in palestra",
        form_service_home: "Personal training a domicilio",
        form_service_outdoor: "Allenamento all'aperto",
        form_service_other: "Altro",
        form_gym: "Allenamento in palestra",
        form_home: "Personal training a domicilio",
        form_outdoor: "Allenamento all'aperto",
        form_other: "Vorrei maggiori informazioni",
        form_message_label: "Parlami dei tuoi obiettivi",
        form_message_placeholder: "Scrivi qui il tuo messaggio...",
        form_submit: "INVIA LA RICHIESTA",
        form_sending: "Invio della richiesta in corso...",
        form_success: "Richiesta inviata correttamente. Ti risponderò appena possibile.",
        form_error: "Invio non riuscito. Riprova tra poco.",

        footer_description: "Personal training. Un percorso alla volta.",
        footer_phrase: "DISCIPLINA. COSTANZA. PROGRESSO.",
        footer_follow: "SEGUIMI SU INSTAGRAM",
        footer_navigation: "NAVIGAZIONE",
        footer_contact_label: "IL PROSSIMO PASSO",
        footer_contact_text: "Hai un obiettivo? Parliamone.",
        footer_contact_cta: "CONTATTAMI",
        footer_rights: "Tutti i diritti riservati.",
        footer_back_top: "TORNA SU ↑",
        footer_back: "TORNA SU ↑"
    },


    /* -------------------------------------
       INGLESE
    ------------------------------------- */

    en: {
        page_title: "Personal Trainer | Danilo",
        title_fondamenta: "Foundations | DevelopeX",
        title_sviluppo: "Progression | DevelopeX",
        title_avanzato: "Advanced | DevelopeX",
        title_sviluppox: "Sviluppo X Home | Bodyweight Training - DevelopeX",
        title_sviluppox2: "SviluppoX2 | 3-Day Gym Program - DevelopeX",
        title_running: "Running | DevelopeX",
        nav_leaderboard: "Leaderboard",

        nav_home: "Home",
        nav_about: "About me",
        nav_services: "Services",
        nav_method: "My approach",
        nav_gallery: "Gallery",
        nav_gallery_link: "Open gallery",
        nav_sviluppox: "SviluppoX",
        nav_contact: "Contact me",
        nav_running: "Running",
        service_running_category: "DEVELOPEX RUNNING",
        service_running_title: "RUN. GPS. PROGRESS.",
        service_running_description: "Log your runs, follow the GPS route and track distance, time, pace and estimated calories.",
        service_running_link: "OPEN RUNNING",
        service_running_alt: "Outdoor running and performance tracking",
        lb_tag: "04 / RUNNING LEADERBOARD",
        lb_title_start: "WHO RAN",
        lb_title_accent: "THE MOST.",
        lb_subtitle: "Every kilometer saved in DevelopeX Running boosts your rank. Train, burn kcal and climb the community leaderboard.",
        lb_period_all: "All time",
        lb_period_month: "30 days",
        lb_period_week: "7 days",
        lb_cta_copy: "Want to join the leaderboard? Sign up, start GPS and save your next run.",
        lb_cta_login: "Sign in / Register",
        lb_cta_open: "Open Running ↗",
        privacy_running_title: "GPS Data & Running Leaderboard",
        privacy_running_text: "In DevelopeX Running, GPS coordinates are recorded only after explicit browser permission to calculate distance, route and splits. GPS tracks are private to your account and protected by Row Level Security. Only your chosen display name and aggregated totals (km, runs, time, kcal) appear on the public leaderboard, and you can opt out anytime in your Running profile.",
        nav_credentials: "Qualifications",
        nav_login: "Sign in",

        hero_eyebrow: "PERSONAL TRAINING · YOUR JOURNEY",
        hero_line1: "BUILD",
        hero_line2: "YOUR",
        hero_line3: "STRENGTH.",
        hero_description: "Every goal starts with a choice. Let's build a training journey designed around you.",
        hero_cover_coaching: "PROFESSIONAL COACHING",
        hero_cover_body: "YOUR BODY.",
        hero_cover_potential: "YOUR POTENTIAL.",
        hero_cover_path: "YOUR JOURNEY.",
        hero_cover_description: "I'm Danilo Chiera, Personal Trainer. I guide you through a training journey built around your goals, abilities and progress.",
        hero_button: "START YOUR JOURNEY",
        hero_secondary: "EXPLORE SERVICES",
        hero_bottom: "DISCIPLINE. CONSISTENCY. PROGRESS.",
        image_label: "YOUR NEW BEGINNING",
        badge_text: "YOUR GOAL. YOUR JOURNEY.",
        scroll_text: "SCROLL TO DISCOVER",

        hero_experience_number: "+10 YEARS",
        hero_experience_label: "EXPERIENCE",
        hero_results_number: "100%",
        hero_results_label: "COMMITMENT",

        about_tag: "01 / ABOUT ME",
        about_title: "YOUR GOAL. MY DEDICATION.",
        about_image_caption: "TRAIN WITH PURPOSE",
        about_subtitle: "MOVEMENT IS THE STARTING POINT.",
        about_paragraph1: "I believe in training built around each person, their goals and their starting point.",
        about_paragraph2: "My goal is to guide you through a journey based on consistency, attention and progression, respecting your individual needs.",
        about_link: "LET'S DISCUSS YOUR GOALS",

        services_tag: "01 / MY SERVICES",
        services_title: "TRAIN YOUR WAY.",
        services_intro: "Everyone has different goals. Let's find the training approach that suits you best.",
        services_bottom: "A JOURNEY BUILT AROUND YOU.",
        services_title_start_2: "TRAIN.",
        services_title_accent_2: "EVOLVE.",

        service1_title: "AT THE GYM",
        service1_description: "One-to-one gym training focused on technique, progression and agreed goals.",
        service2_title: "AT HOME",
        service2_description: "A personalised training journey in your own space, adapted to your needs and available equipment.",
        service3_title: "OUTDOOR",
        service3_description: "Outdoor workouts that make the most of your surroundings and available space.",
        service_link: "LET'S TALK",

        method_tag: "02 / MY METHOD",
        method_title: "PROGRESS IS NOT RANDOM.",
        method_intro: "An effective journey starts with listening and develops through clear goals.",
        method1_title: "UNDERSTANDING",
        method1_description: "We discuss your goals, habits and starting point.",
        method2_title: "PLANNING",
        method2_description: "We build a plan around your needs and possibilities.",
        method3_title: "PROGRESSION",
        method3_description: "We assess progress and adapt the plan when needed.",

        services_eyebrow: "05 / EDUCATION",
        credential_label: "PROFESSIONAL QUALIFICATION",
credential_title: "Personal Trainer Qualification",
credential_description: "Qualified Personal Trainer",
credential_status: "QUALIFICATION OBTAINED · 2026",

credential2_label: "PROFESSIONAL QUALIFICATION",
credential2_title: "Zumba Fitness Instructor Qualification",
credential2_description: "Qualified Zumba Fitness Instructor",
credential2_status: "QUALIFICATION OBTAINED · 2013",

        gallery_tag: "03 / THE PROGRAM",
        gallery_title: "DISCOVER SVILUPPO X.",
        gallery_sviluppox_aria: "Open the SviluppoX training program",
        gallery_sviluppox_caption: "PROGRESSIVE BODYWEIGHT PROGRAM",
        gallery_superset_aria: "Open Sviluppo X2 Superset",
        gallery_superset_caption: "SUPERSET WORKOUT · THREE LEVELS",
        gallery_caption1: "TRAINING",
        gallery_caption2: "STRENGTH",
        gallery_caption3: "CONSISTENCY",

        contact_tag: "05 / CONTACT",
        contact_title: "YOUR NEXT STEP STARTS HERE.",
        contact_description: "Tell me about your goals. Together we can explore the journey that suits you best.",
        instagram_label: "FOLLOW ME ON INSTAGRAM",

        form_name_label: "Full name",
        form_name_placeholder: "Your name",
        form_email_label: "Email",
        form_email_placeholder: "Your email",
        form_service_label: "Service of interest",
        form_service_default: "Select a service",
        form_service_placeholder: "Select a service",
        form_service_gym: "Personal training at the gym",
        form_service_home: "Personal training at home",
        form_service_outdoor: "Outdoor training",
        form_service_other: "Other",
        form_gym: "Gym training",
        form_home: "Personal training at home",
        form_outdoor: "Outdoor training",
        form_other: "I would like more information",
        form_message_label: "Tell me about your goals",
        form_message_placeholder: "Write your message here...",
        form_submit: "SEND YOUR REQUEST",
        form_sending: "Sending your request...",
        form_success: "Your request was sent. I will get back to you as soon as possible.",
        form_error: "The request could not be sent. Please try again shortly.",

        footer_phrase: "DISCIPLINE. CONSISTENCY. PROGRESS.",
        footer_description: "Personal training. One journey at a time.",
        footer_follow: "FOLLOW ME ON INSTAGRAM",
        footer_navigation: "NAVIGATION",
        footer_contact_label: "THE NEXT STEP",
        footer_contact_text: "Have a goal? Let's talk.",
        footer_contact_cta: "CONTACT ME",
        footer_rights: "All rights reserved.",
        footer_back: "BACK TO TOP ↑",
        footer_back_top: "BACK TO TOP ↑",

        about_title_name: "DANILO CHIERA.",
        about_title_role: "Personal Trainer.",
        about_image_alt: "Danilo, personal trainer",
        about_photo_caption: "After my transformation",
        about_photo_role: "PERSONAL TRAINER",
        about_eyebrow: "04 / ABOUT ME",
        about_p1: "My passion for sport goes back a long way, but the real turning point came when I decided to transform my physical fitness. Through consistent training and a balanced diet, I left a sedentary lifestyle behind and embraced a more active way of living. This journey helped me rediscover physical well-being, the joy of outdoor activities and a deeper connection with nature. Drawing on my experience in different disciplines, I decided to focus my studies on training and promoting a healthy lifestyle.",
        about_p2: "My journey as a personal trainer began with a personal passion and a desire to improve myself every day. I chose this path because I want to share with others what fitness has given me: discipline, determination, and self-confidence. My goal is to grow, push myself, and help people become the best versions of themselves—both at the gym and in everyday life.",
        about_cta: "LET'S TALK ABOUT IT"
    },


    /* -------------------------------------
       TEDESCO
    ------------------------------------- */

    de: {
        page_title: "Personal Trainer | Danilo",
        title_fondamenta: "Grundlagen | DevelopeX",
        title_sviluppo: "Entwicklung | DevelopeX",
        title_avanzato: "Fortgeschritten | DevelopeX",
        title_sviluppox: "Sviluppo X Zuhause | Funktionelles Training - DevelopeX",
        title_sviluppox2: "SviluppoX2 | 3-Tage-Trainingsplan - DevelopeX",
        title_running: "Running | DevelopeX",
        nav_leaderboard: "Rangliste",

        nav_home: "Startseite",
        nav_services: "Angebote",
        nav_method: "Meine Methode",
        nav_about: "Über mich",
        nav_gallery: "Galerie",
        nav_gallery_link: "Zur Galerie",
        nav_sviluppox: "SviluppoX",
        nav_credentials: "Ausbildung",
        nav_login: "Anmelden",
        nav_contact: "Kontakt",
        nav_running: "Running",
        service_running_category: "DEVELOPEX RUNNING",
        service_running_title: "LAUFEN. GPS. FORTSCHRITT.",
        service_running_description: "Zeichne deine Läufe auf, verfolge die GPS-Strecke und beobachte Distanz, Zeit, Pace und geschätzte Kalorien.",
        service_running_link: "RUNNING ÖFFNEN",
        service_running_alt: "Laufen im Freien und Leistungskontrolle",
        lb_tag: "04 / RUNNING-RANGLISTE",
        lb_title_start: "WER IST AM MEISTEN",
        lb_title_accent: "GELAUFEN.",
        lb_subtitle: "Jeder gespeicherte Kilometer in DevelopeX Running bringt dich nach vorne. Trainiere, verbrenne kcal und steige in der Community-Rangliste auf.",
        lb_period_all: "Gesamt",
        lb_period_month: "30 Tage",
        lb_period_week: "7 Tage",
        lb_cta_copy: "Du willst in die Rangliste? Registriere dich, starte GPS und speichere deinen nächsten Lauf.",
        lb_cta_login: "Anmelden / Registrieren",
        lb_cta_open: "Running öffnen ↗",
        privacy_running_title: "GPS-Daten & Running-Rangliste",
        privacy_running_text: "In DevelopeX Running werden GPS-Koordinaten nur nach ausdrücklicher Browser-Freigabe erfasst. Die Strecken sind privat und durch Row Level Security geschützt. In der öffentlichen Rangliste erscheinen nur dein Anzeigename und Gesamtwerte (km, Läufe, Zeit, kcal). Du kannst die Anzeige jederzeit in deinem Profil deaktivieren.",

        hero_eyebrow: "PERSONAL TRAINING · DEIN WEG",
        hero_line1: "BAUE",
        hero_line2: "DEINE",
        hero_line3: "STÄRKE AUF.",
        hero_description: "Jedes Ziel beginnt mit einer Entscheidung. Gemeinsam entwickeln wir einen Trainingsweg, der zu dir passt.",
        hero_cover_coaching: "PROFESSIONELLES PERSONAL TRAINING",
        hero_cover_body: "DEIN KÖRPER.",
        hero_cover_potential: "DEIN POTENTIAL.",
        hero_cover_path: "DEIN WEG.",
        hero_cover_description: "Ich bin Danilo Chiera, Personal Trainer. Ich begleite dich auf einem Trainingsweg, der auf deine Ziele, deine Fähigkeiten und deinen Fortschritt abgestimmt ist.",
        hero_button: "STARTE DEINEN WEG",
        hero_secondary: "ANGEBOTE ENTDECKEN",
        hero_bottom: "DISZIPLIN. KONSEQUENZ. FORTSCHRITT.",
        image_label: "DEIN NEUER ANFANG",
        badge_text: "DEIN ZIEL. DEIN WEG.",
        scroll_text: "WEITER ENTDECKEN",

        hero_experience_number: "+10 JAHRE",
        hero_experience_label: "ERFAHRUNG",
        hero_results_number: "100%",
        hero_results_label: "EINSATZ",

        about_tag: "01 / ÜBER MICH",
        about_title: "DEIN ZIEL. MEIN ENGAGEMENT.",
        about_image_caption: "MIT ZIEL TRAINIEREN",
        about_subtitle: "BEWEGUNG IST DER ANFANG.",
        about_paragraph1: "Ich glaube an ein Training, das auf die Person, ihre Ziele und ihren Ausgangspunkt abgestimmt ist.",
        about_paragraph2: "Ich begleite dich auf einem Weg, der auf Konsequenz, Aufmerksamkeit und Fortschritt basiert und deine individuellen Bedürfnisse berücksichtigt.",
        about_link: "SPRECHEN WIR ÜBER DEINE ZIELE",

        services_tag: "01 / MEINE ANGEBOTE",
        services_title: "TRAINIERE AUF DEINE WEISE.",
        services_intro: "Jeder Mensch hat andere Ziele. Gemeinsam finden wir den passenden Trainingsweg.",
        services_bottom: "EIN WEG, DER ZU DIR PASST.",
        services_title_start_2: "TRAINIERE.",
        services_title_accent_2: "ENTWICKLE DICH.",

        service1_title: "IM FITNESSSTUDIO",
        service1_description: "Individuelles Training im Fitnessstudio mit Fokus auf Technik, Fortschritt und vereinbarte Ziele.",
        service2_title: "BEI DIR ZU HAUSE",
        service2_description: "Ein persönlicher Trainingsweg in deiner Umgebung, abgestimmt auf deine Bedürfnisse und den verfügbaren Platz.",
        service3_title: "OUTDOOR",
        service3_description: "Training im Freien, bei dem wir die Umgebung und den verfügbaren Platz optimal nutzen.",
        service_link: "LASS UNS REDEN",

        method_tag: "02 / MEINE METHODE",
        method_title: "FORTSCHRITT IST KEIN ZUFALL.",
        method_intro: "Ein wirksamer Trainingsweg beginnt mit Zuhören und entwickelt sich durch klare Ziele.",
        method1_title: "ZUHÖREN",
        method1_description: "Wir besprechen deine Ziele, Gewohnheiten und deinen Ausgangspunkt.",
        method2_title: "PLANUNG",
        method2_description: "Wir entwickeln einen Plan, der zu deinen Bedürfnissen und Möglichkeiten passt.",
        method3_title: "FORTSCHRITT",
        method3_description: "Wir überprüfen deine Entwicklung und passen den Plan bei Bedarf an.",

        services_eyebrow: "05 / AUSBILDUNG",
       credential_label: "BERUFLICHE QUALIFIKATION",
credential_title: "Qualifikation als Personal Trainer",
credential_description: "Qualifizierter Personal Trainer",
credential_status: "QUALIFIKATION ERWORBEN · 2026",

credential2_label: "BERUFLICHE QUALIFIKATION",
credential2_title: "Qualifikation als Zumba-Fitness-Instruktor",
credential2_description: "Qualifizierter Zumba-Fitness-Instruktor",
credential2_status: "QUALIFIKATION ERWORBEN · 2013",



        gallery_tag: "03 / DAS PROGRAMM",
        gallery_title: "ENTDECKE SVILUPPO X.",
        gallery_sviluppox_aria: "Das SviluppoX-Trainingsprogramm öffnen",
        gallery_sviluppox_caption: "PROGRESSIVES EIGENGEWICHTSPROGRAMM",
        gallery_superset_aria: "Sviluppo X2 Superset öffnen",
        gallery_superset_caption: "SUPERSET-TRAINING · DREI STUFEN",
        gallery_caption1: "TRAINING",
        gallery_caption2: "KRAFT",
        gallery_caption3: "KONSTANZ",

        contact_tag: "05 / KONTAKT",
        contact_title: "DEIN NÄCHSTER SCHRITT BEGINNT HIER.",
        contact_description: "Erzähl mir von deinen Zielen. Gemeinsam finden wir heraus, welcher Trainingsweg am besten zu dir passt.",
        instagram_label: "FOLGE MIR AUF INSTAGRAM",

        form_name_label: "Vor- und Nachname",
        form_name_placeholder: "Dein Name",
        form_email_label: "E-Mail",
        form_email_placeholder: "Deine E-Mail",
        form_service_label: "Gewünschtes Angebot",
        form_service_default: "Angebot auswählen",
        form_service_placeholder: "Angebot auswählen",
        form_service_gym: "Personal Training im Fitnessstudio",
        form_service_home: "Personal Training zu Hause",
        form_service_outdoor: "Outdoor-Training",
        form_service_other: "Andere",
        form_gym: "Training im Fitnessstudio",
        form_home: "Personal Training zu Hause",
        form_outdoor: "Outdoor-Training",
        form_other: "Ich möchte weitere Informationen",
        form_message_label: "Erzähl mir von deinen Zielen",
        form_message_placeholder: "Schreibe hier deine Nachricht...",
        form_submit: "ANFRAGE SENDEN",
        form_sending: "Anfrage wird gesendet...",
        form_success: "Deine Anfrage wurde gesendet. Ich melde mich so bald wie möglich.",
        form_error: "Die Anfrage konnte nicht gesendet werden. Bitte versuche es gleich noch einmal.",

        footer_phrase: "DISZIPLIN. KONSEQUENZ. FORTSCHRITT.",
        footer_description: "Personal Training. Ein Weg nach dem anderen.",
        footer_follow: "FOLGE MIR AUF INSTAGRAM",
        footer_navigation: "NAVIGATION",
        footer_contact_label: "DER NÄCHSTE SCHRITT",
        footer_contact_text: "Hast du ein Ziel? Lass uns darüber sprechen.",
        footer_contact_cta: "KONTAKT",
        footer_rights: "Alle Rechte vorbehalten.",
        footer_back: "NACH OBEN ↑",
        footer_back_top: "NACH OBEN ↑",

        about_title_name: "DANILO CHIERA.",
        about_title_role: "Personal Trainer.",
        about_image_alt: "Danilo, Personal Trainer",
        about_photo_caption: "Nach meiner Transformation",
        about_photo_role: "PERSONAL TRAINER",
        about_eyebrow: "04 / ÜBER MICH",
        about_p1: "Meine Leidenschaft für Sport reicht weit zurück. Der entscheidende Wendepunkt kam jedoch, als ich beschloss, meine körperliche Fitness grundlegend zu verändern. Durch konsequentes Training und eine ausgewogene Ernährung verabschiedete ich mich von einem bewegungsarmen Alltag und entschied mich für einen aktiven Lebensstil. Auf diesem Weg entdeckte ich das Wohlbefinden des Körpers, die Freude an Aktivitäten im Freien und die Nähe zur Natur neu. Aufbauend auf meinen Erfahrungen in verschiedenen Disziplinen beschloss ich, mich in meinem Studium auf Training und die Förderung eines gesunden Lebensstils zu konzentrieren.",
        about_p2: "Mein Werdegang als Personal Trainer entspringt einer persönlichen Leidenschaft und dem Wunsch, mich jeden Tag weiterzuentwickeln. Ich habe diesen Weg eingeschlagen, weil ich anderen das weitergeben möchte, was mir das Fitnesstraining gegeben hat: Disziplin, Entschlossenheit und Selbstvertrauen. Mein Ziel ist es, mich weiterzuentwickeln, mich selbst auf die Probe zu stellen und Menschen dabei zu helfen, die beste Version ihrer selbst zu werden – sowohl im Fitnessstudio als auch außerhalb.",
        about_cta: "LASS UNS DARÜBER SPRECHEN"
    },


    /* -------------------------------------
       FRANCESE
    ------------------------------------- */

    fr: {
        page_title: "Personal Trainer | Danilo",
        title_fondamenta: "Fondations | DevelopeX",
        title_sviluppo: "Progression | DevelopeX",
        title_avanzato: "Avancé | DevelopeX",
        title_sviluppox: "Sviluppo X Maison | Entraînement fonctionnel - DevelopeX",
        title_sviluppox2: "SviluppoX2 | Programme de musculation sur 3 jours - DevelopeX",
        title_running: "Running | DevelopeX",
        nav_leaderboard: "Classement",

        nav_home: "Accueil",
        nav_services: "Services",
        nav_method: "Ma méthode",
        nav_gallery: "Galerie",
        nav_gallery_link: "Voir la galerie",
        nav_sviluppox: "SviluppoX",
        nav_about: "À propos",
        nav_credentials: "Formation",
        nav_login: "Connexion",
        nav_contact: "Contact",
        nav_running: "Running",
        service_running_category: "DEVELOPEX RUNNING",
        service_running_title: "COURSE. GPS. PROGRÈS.",
        service_running_description: "Enregistre tes courses, suis le parcours GPS et suis distance, temps, allure et calories estimées.",
        service_running_link: "OUVRIR RUNNING",
        service_running_alt: "Course en extérieur et suivi des performances",
        lb_tag: "04 / CLASSEMENT RUNNING",
        lb_title_start: "QUI A COURU",
        lb_title_accent: "LE PLUS.",
        lb_subtitle: "Chaque kilomètre enregistré dans DevelopeX Running améliore ton classement. Entraîne-toi, brûle des kcal et grimpe dans le classement.",
        lb_period_all: "Total",
        lb_period_month: "30 jours",
        lb_period_week: "7 jours",
        lb_cta_copy: "Tu veux apparaître dans le classement ? Inscris-toi, lance le GPS et enregistre ta prochaine course.",
        lb_cta_login: "Connexion / Inscription",
        lb_cta_open: "Ouvrir Running ↗",
        privacy_running_title: "Données GPS et classement Running",
        privacy_running_text: "Dans DevelopeX Running, les coordonnées GPS ne sont enregistrées qu'après autorisation explicite du navigateur. Vos tracés GPS restent privés et protégés par Row Level Security. Seuls votre nom public et vos totaux agrégés (km, courses, temps, kcal) apparaissent dans le classement, désactivable à tout moment depuis votre profil.",

        hero_eyebrow: "PERSONAL TRAINING · VOTRE PARCOURS",
        hero_line1: "CONSTRUISEZ",
        hero_line2: "VOTRE",
        hero_line3: "FORCE.",
        hero_description: "Chaque objectif commence par une décision. Construisons ensemble un parcours d'entraînement adapté à vos besoins.",
        hero_cover_coaching: "COACHING PROFESSIONNEL",
        hero_cover_body: "VOTRE CORPS.",
        hero_cover_potential: "VOTRE POTENTIEL.",
        hero_cover_path: "VOTRE PARCOURS.",
        hero_cover_description: "Je suis Danilo Chiera, Personal Trainer. Je vous accompagne dans un parcours d'entraînement construit autour de vos objectifs, vos capacités et vos progrès.",
        hero_button: "COMMENCEZ VOTRE PARCOURS",
        hero_secondary: "DÉCOUVRIR LES SERVICES",
        hero_bottom: "DISCIPLINE. RÉGULARITÉ. PROGRÈS.",
        image_label: "VOTRE NOUVEAU DÉPART",
        badge_text: "VOTRE OBJECTIF. VOTRE PARCOURS.",
        scroll_text: "DÉFILER POUR DÉCOUVRIR",

        hero_experience_number: "+10 ANS",
        hero_experience_label: "EXPÉRIENCE",
        hero_results_number: "100%",
        hero_results_label: "ENGAGEMENT",

        about_tag: "01 / À PROPOS",
        about_title: "VOTRE OBJECTIF. MON ENGAGEMENT.",
        about_image_caption: "ENTRAÎNEZ-VOUS AVEC UN OBJECTIF",
        about_subtitle: "LE MOUVEMENT EST LE POINT DE DÉPART.",
        about_paragraph1: "Je crois en un entraînement construit autour de chaque personne, de ses objectifs et de son point de départ.",
        about_paragraph2: "Mon objectif est de vous accompagner dans un parcours fondé sur la régularité, l'attention et la progression, en respectant vos besoins individuels.",
        about_link: "PARLONS DE VOS OBJECTIFS",

        services_tag: "01 / MES SERVICES",
        services_title: "ENTRAÎNEZ-VOUS À VOTRE FAÇON.",
        services_intro: "Chaque personne a des objectifs différents. Trouvons ensemble le parcours qui vous convient.",
        services_bottom: "UN PARCOURS CONSTRUIT AUTOUR DE VOUS.",
        services_title_start_2: "ENTRAÎNE-TOI.",
        services_title_accent_2: "ÉVOLUE.",

        service1_title: "EN SALLE",
        service1_description: "Des séances individuelles en salle, axées sur la technique, la progression et les objectifs définis ensemble.",
        service2_title: "À DOMICILE",
        service2_description: "Un parcours personnalisé dans votre environnement, adapté à vos besoins et à l'espace disponible.",
        service3_title: "EN EXTÉRIEUR",
        service3_description: "Des entraînements en plein air qui tirent parti de votre environnement et de l'espace disponible.",
        service_link: "PARLONS-EN",

        method_tag: "02 / MA MÉTHODE",
        method_title: "LE PROGRÈS N'EST PAS UN HASARD.",
        method_intro: "Un parcours efficace commence par l'écoute et se construit autour d'objectifs clairs.",
        method1_title: "ÉCOUTE",
        method1_description: "Nous définissons vos objectifs, vos habitudes et votre point de départ.",
        method2_title: "PLANIFICATION",
        method2_description: "Nous construisons un programme adapté à vos besoins et à vos possibilités.",
        method3_title: "PROGRESSION",
        method3_description: "Nous évaluons vos progrès et adaptons le programme si nécessaire.",

        services_eyebrow: "05 / FORMATION",
       credential_label: "QUALIFICATION PROFESSIONNELLE",
credential_title: "Qualification de Personal Trainer",
credential_description: "Personal Trainer qualifié",
credential_status: "QUALIFICATION OBTENUE · 2026",

credential2_label: "QUALIFICATION PROFESSIONNELLE",
credential2_title: "Qualification d’instructeur de Zumba Fitness",
credential2_description: "Instructeur de Zumba Fitness qualifié",
credential2_status: "QUALIFICATION OBTENUE · 2013",

        gallery_tag: "03 / LE PROGRAMME",
        gallery_title: "DÉCOUVREZ SVILUPPO X.",
        gallery_sviluppox_aria: "Ouvrir le programme d’entraînement SviluppoX",
        gallery_sviluppox_caption: "PROGRAMME PROGRESSIF AU POIDS DU CORPS",
        gallery_superset_aria: "Ouvrir Sviluppo X2 Superset",
        gallery_superset_caption: "ENTRAÎNEMENT EN SUPERSET · TROIS NIVEAUX",
        gallery_caption1: "ENTRAÎNEMENT",
        gallery_caption2: "FORCE",
        gallery_caption3: "RÉGULARITÉ",

        contact_tag: "05 / CONTACT",
        contact_title: "VOTRE PROCHAINE ÉTAPE COMMENCE ICI.",
        contact_description: "Parlez-moi de vos objectifs. Ensemble, nous pourrons trouver le parcours qui vous convient le mieux.",
        instagram_label: "SUIVEZ-MOI SUR INSTAGRAM",

        form_name_label: "Nom et prénom",
        form_name_placeholder: "Votre nom",
        form_email_label: "E-mail",
        form_email_placeholder: "Votre adresse e-mail",
        form_service_label: "Service souhaité",
        form_service_default: "Choisissez un service",
        form_service_placeholder: "Choisissez un service",
        form_service_gym: "Personal training en salle",
        form_service_home: "Personal training à domicile",
        form_service_outdoor: "Entraînement en extérieur",
        form_service_other: "Autre",
        form_gym: "Entraînement en salle",
        form_home: "Personal training à domicile",
        form_outdoor: "Entraînement en extérieur",
        form_other: "Je souhaite plus d'informations",
        form_message_label: "Parlez-moi de vos objectifs",
        form_message_placeholder: "Écrivez votre message ici...",
        form_submit: "ENVOYER LA DEMANDE",
        form_sending: "Envoi de votre demande...",
        form_success: "Votre demande a été envoyée. Je vous répondrai dès que possible.",
        form_error: "L'envoi a échoué. Veuillez réessayer dans un instant.",

        footer_phrase: "DISCIPLINE. RÉGULARITÉ. PROGRÈS.",
        footer_description: "Personal training. Un parcours à la fois.",
        footer_follow: "SUIVEZ-MOI SUR INSTAGRAM",
        footer_navigation: "NAVIGATION",
        footer_contact_label: "LA PROCHAINE ÉTAPE",
        footer_contact_text: "Vous avez un objectif ? Parlons-en.",
        footer_contact_cta: "CONTACTEZ-MOI",
        footer_rights: "Tous droits réservés.",
        footer_back: "RETOUR EN HAUT ↑",
        footer_back_top: "RETOUR EN HAUT ↑",

        about_title_name: "DANILO CHIERA.",
        about_title_role: "Personal Trainer.",
        about_image_alt: "Danilo, coach sportif",
        about_photo_caption: "Après ma transformation",
        about_photo_role: "PERSONAL TRAINER",
        about_eyebrow: "04 / À PROPOS DE MOI",
        about_p1: "Ma passion pour le sport remonte à longtemps, mais le véritable tournant est arrivé lorsque j'ai décidé de transformer ma condition physique. Grâce à la régularité de mes entraînements et à une alimentation équilibrée, j'ai abandonné un mode de vie sédentaire pour adopter un quotidien plus dynamique. Ce parcours m'a permis de redécouvrir le bien-être physique, le plaisir des activités en plein air et le contact avec la nature. Fort de mon expérience dans différentes disciplines, j'ai décidé de consacrer mes études à l'entraînement et à la promotion d'un mode de vie sain.",
        about_p2: "Mon parcours de coach personnel est né d'une passion personnelle et de l'envie de m'améliorer chaque jour. J'ai choisi cette voie parce que je souhaite transmettre aux autres ce que le fitness m'a apporté : la discipline, la détermination et la confiance en soi. Mon objectif est d'évoluer, de me dépasser et d'aider les gens à devenir la meilleure version d'eux-mêmes, à la salle de sport comme dans la vie de tous les jours.",
        about_cta: "PARLONS-EN"
    }
};


const trainingTranslations = {
    it: {
    language_label: "Seleziona la lingua",
    nav_main_label: "Navigazione principale",
    menu_open: "Apri il menu",
    menu_close: "Chiudi il menu",
    casa_kicker: "DEVELOPEX / ALLENAMENTO FUNZIONALE",
    casa_title: "SVILUPPO X",
    casa_subtitle: "CIRCUITO A CASA",
    casa_lead: "Il tuo corpo è il tuo primo strumento di allenamento.",
    casa_start_link: "INIZIA IL CIRCUITO",
    casa_objective: "OBIETTIVO",
    casa_objective_title: "FORZA. RESISTENZA. CONTROLLO.",
    casa_objective_text: "Un allenamento completo per sviluppare forza, resistenza e controllo muscolare attraverso esercizi a corpo libero e piccoli attrezzi facilmente reperibili in casa. Allenati ovunque, anche senza palestra e senza attrezzatura.",
    casa_rounds: "GIRI COMPLETATI",
    casa_next_timer: "PROSSIMO TIMER",
    casa_start: "INIZIA CIRCUITO",
    casa_complete: "COMPLETA GIRO",
    casa_calendar_tag: "REGISTRAZIONE GIORNALIERA",
    casa_calendar_title: "CALENDARIO ALLENAMENTI",
    casa_calendar_notice: "Registrazione reale consentita solo per oggi. I giorni passati rimangono consultabili senza modifica e i giorni futuri non sono utilizzabili.",
    casa_calendar_training: "allenamenti questa settimana",
    casa_calendar_recovery: "giorni di recupero",
    casa_calendar_streak: "giorni consecutivi",
    casa_calendar_register: "REGISTRA OGGI",
    casa_day_type: "Tipo di giornata",
    casa_training: "Allenamento",
    casa_recovery: "RECUPERO E DEFATICAMENTO",
    casa_recovery_day: "Recupero",
    x2_hero_kicker: "DEVELOPEX / IPERTROFIA",
    x2_hero_title: "PALESTRA 3 GIORNI",
    x2_hero_lead: "Programma di ipertrofia per atleta intermedio: bilancieri, manubri, macchinari e cavi organizzati in tre giornate ad alta sostenibilità.",
    x2_session_done: "Sessione completata",
    x2_days: "giorni",
    x2_timer: "Timer",
    x2_start: "INIZIA SESSIONE",
    x2_complete: "COMPLETA GIORNO",
    x2_calendar_notice: "La registrazione è disponibile solo agli account autenticati. Puoi modificare soltanto la giornata reale di oggi.",
    x2_calendar: "Calendario",
    x2_previous_month: "Mese precedente",
    x2_next_month: "Mese successivo",
    x2_today: "OGGI",
    x2_guest_notice: "Accedi o crea un account per salvare le tue giornate.",
    x2_week_plan_tag: "PIANO SETTIMANALE",
    x2_week_plan_title: "3 GIORNATE",
    x2_week_plan_accent: "DI IPERTROFIA",
    x2_minutes: "minuti",
    x2_frequency: "frequenza",
    x2_day_a: "GIORNO A", x2_day_a_title: "PETTO · SPALLE · TRICIPITI · QUADRICIPITI",
    x2_day_b: "GIORNO B", x2_day_b_title: "SCHIENA · BICIPITI · FEMORALI · GLUTEI",
    x2_day_c: "GIORNO C", x2_day_c_title: "FULL BODY · RICHIAMI MULTIMUSCOLARI",
    x2_volume_tag: "ANALISI DEL VOLUME", x2_volume_title: "VOLUME", x2_volume_accent: "SETTIMANALE",
    x2_warmup_title: "Riscaldamento", x2_progress_title: "Progressione doppia", x2_recovery_title: "Recupero e tecnica", x2_errors_title: "Errori da evitare",
    x2_mon: "LUN", x2_tue: "MAR", x2_wed: "MER", x2_thu: "GIO", x2_fri: "VEN", x2_sat: "SAB", x2_sun: "DOM",
    x2_gallery_caption: "Scheda allenamento palestra in 3 giorni",
    casa_duration: "Durata (minuti)",
    casa_effort: "Sforzo percepito",
    casa_effort_light: "Leggero",
    casa_effort_moderate: "Moderato",
    casa_effort_high: "Alto",
    casa_effort_max: "Molto alto",
    casa_note: "Nota",
    casa_note_placeholder: "Sensazioni, esercizi o recupero...",
    casa_save: "SALVA GIORNATA",
    casa_remove: "RIMUOVI REGISTRAZIONE",
    casa_warmup: "RISCALDAMENTO",
    casa_main_circuit: "CIRCUITO PRINCIPALE",
    casa_core_circuit: "CIRCUITO ADDOMINALE",
    casa_recovery: "RECUPERO E DEFATICAMENTO",
    casa_motivational: "Non servono una palestra, grandi attrezzature o condizioni perfette. Servono costanza, disciplina e voglia di migliorarsi. Il cambiamento parte da te.",
    casa_motto: "SVILUPPO X ALLENA IL TUO POTENZIALE.",
    gallery_example: "Scheda allenamento casa",
    about_short: "Accompagno le persone in percorsi costruiti sulle loro capacità, sui loro obiettivi e sulla progressione nel tempo.",
    about_sviluppox: "Accanto al Personal Training, ho sviluppato SviluppoX: un percorso digitale a corpo libero organizzato in tre livelli progressivi.",
    bmi_disclaimer: "Questo valore è approssimativo per chi inizia in palestra. Il peso cambia se hai molta muscolatura: una persona allenata può risultare in sovrappeso secondo il solo BMI. Allo stesso modo, se fai poca attività fisica hai un punto di partenza utile per iniziare.",
    bmi_motto: "Dai al tuo corpo un modo per iniziare a fare sport dovunque ti trovi.",
    bmi_under: "Sotto il range indicativo", bmi_normal: "Range indicativo di normalità", bmi_over: "Sovrappeso indicativo", bmi_obesity: "Obesità indicativa: usa una valutazione professionale",
    casa_warm_arm: "Movimenti ampi e controllati.", casa_warm_shoulder: "Alza e porta le spalle indietro.", casa_warm_leg: "Alterna gli arti con busto stabile.", casa_warm_march: "Ritmo continuo e appoggio morbido.", casa_warm_hip: "Compie cerchi ampi senza forzare.", casa_warm_squat: "Scendi lentamente mantenendo i talloni a terra.",
    plan_kicker: "METODOLOGIA DEVELOPEX", plan_title: "SCHEDA X", plan_lead: "Il tuo allenamento su misura per te.", plan_heading: "Scrivo il tuo allenamento su misura per te.", plan_copy: "Creo una scheda personalizzata con la metodologia DevelopeX. Il percorso viene costruito in base ai tuoi obiettivi, al tuo livello e alle tue esigenze.", plan_where_title: "DOVE TI ALLENI", plan_where: "A casa, all'aperto o in palestra.", plan_start_title: "DOVE PARTI", plan_start: "Livello principiante, intermedio o avanzato.", plan_evolve_title: "COME EVOLVI", plan_evolve: "Una metodologia costruita da me e adattata ai tuoi obiettivi.", plan_trial: "PROVA GRATUITA DI 6 MESI", plan_trial_copy: "Parti dal contatto, poi costruiamo insieme il primo passo verso il tuo obiettivo.", plan_contact: "CONTATTAMI PER LA TUA SCHEDA", bmi_tag: "CALCOLO INDICATIVO", bmi_title: "BMI DI PARTENZA", bmi_intro: "Hai un primo punto di riferimento per iniziare. Non sostituisce una valutazione professionale.", bmi_weight: "Peso (kg)", bmi_height: "Altezza (cm)", bmi_calculate: "CALCOLA BMI",
    faq_tag: "DOMANDE FREQUENTI", faq_title: "INIZIA CON CHIAREZZA.", faq_q1: "Come iniziare un percorso di Personal Training?", faq_a1: "Usa il modulo contatti per descrivere i tuoi obiettivi e il servizio di interesse. Il primo passo è capire insieme punto di partenza, esigenze e modalità di allenamento.", faq_q2: "Come funziona SviluppoX?", faq_a2: "SviluppoX propone tre livelli progressivi di allenamento a corpo libero. Puoi consultare gli esercizi, utilizzare il timer, registrare la sessione e monitorare misure e record attraverso il tuo account.", faq_q3: "Quale livello scegliere?", faq_a3: "Fondamenta è pensato per chi vuole iniziare dai movimenti base; Sviluppo per chi ha già familiarità con l'allenamento; Avanzato per chi cerca richieste maggiori di forza, tecnica e controllo.", faq_q4: "Quante volte allenarsi a settimana?", faq_a4: "La frequenza deve adattarsi alla tua esperienza, alle tue capacità e al tempo disponibile. Nell'area SviluppoX puoi impostare il tuo obiettivo settimanale personale.", faq_q5: "È necessaria attrezzatura?", faq_a5: "Molti programmi utilizzano il peso corporeo e alcuni esercizi sono adattabili a casa, all'aperto o in palestra. Ogni scheda indica le attrezzature o i supporti pertinenti.",
    privacy_tag: "INFORMATIVA PRIVACY",
    privacy_title: "Privacy e trattamento dei dati",
    privacy_intro: "Questa informativa descrive il trattamento dei dati effettuato dal sito DevelopeX. Prima della pubblicazione definitiva, finalità, base giuridica e periodi di conservazione devono essere verificati dal titolare.",
    privacy_account_title: "Dati dell'account",
    privacy_account_text: "DevelopeX utilizza Supabase per autenticazione, sessioni e dati personali. Email, nome utente e dati salvati nel profilo sono accessibili all'utente autorizzato e protetti dalle regole RLS configurate nel database.",
    privacy_measures_title: "Misure e record",
    privacy_measures_text: "Peso corporeo, circonferenze, record personali, allenamenti e note vengono associati all'identità dell'account. Questi dati non vengono utilizzati per pubblicità o analytics.",
    privacy_rights_title: "Diritti dell'utente",
    privacy_rights_text: "Il sistema consente l'esportazione dei dati del calendario e la cancellazione dell'account dopo l'applicazione della procedura dedicata. È possibile richiedere rettifica o chiarimenti tramite i recapiti pubblicati sul sito.",
    privacy_cookies_title: "Cookie e memorizzazione locale",
    privacy_cookies_text: "Il sito non utilizza cookie pubblicitari o analytics. Sono utilizzati memorizzazione locale e sessioni Supabase per lingua, preferenze e autenticazione. Il service worker può conservare file statici per il funzionamento offline.",
    privacy_contact_title: "Contatti",
    privacy_contact_text: "Per richieste relative ai dati personali utilizza i recapiti pubblicati nella homepage. Questa pagina non sostituisce una consulenza legale.",
    privacy_back: "Torna alla homepage",
    dashboard_kicker: "SVILUPPOX · IL TUO PROGRESSO",
    dashboard_title: "IL MIO PERCORSO",
    dashboard_greeting: "Accedi per visualizzare i tuoi dati.",
    dashboard_account: "Il mio account",
    dashboard_export: "Esporta dati",
    dashboard_completed: "Allenamenti completati",
    dashboard_weeks: "Settimane consecutive",
    dashboard_records: "Record personali",
    dashboard_goal: "Obiettivo settimanale",
    dashboard_next: "PROSSIMO PASSO",
    dashboard_next_empty: "Nessun allenamento programmato",
    dashboard_next_detail: "Programma una sessione dal calendario SviluppoX.",
    dashboard_open_calendar: "Apri il calendario",
    dashboard_last: "ULTIMA SESSIONE",
    dashboard_last_empty: "Nessuna sessione completata",
    dashboard_last_detail: "Il tuo storico apparirà qui dopo il primo allenamento registrato.",
    dashboard_level: "LIVELLO ATTIVO",
    dashboard_level_empty: "Nessun livello",
    dashboard_level_detail: "Scegli il percorso più adatto tra Fondamenta, Sviluppo e Avanzato.",
    dashboard_explore: "Esplora i livelli",
    dashboard_progress: "PROGRESSI",
    dashboard_weekly: "Andamento settimanale",
    dashboard_weekly_detail: "Completa le tue sessioni per aggiornare il ritmo settimanale.",
    dashboard_paths: "PERCORSI SVILUPPOX",
    dashboard_choose_level: "Scegli il tuo livello",
    dashboard_history: "STORICO",
    dashboard_history_title: "Ultime attività",
    dashboard_history_empty: "Nessuna attività registrata.",
    dashboard_start: "Inizia",
    dashboard_foundation_desc: "Movimenti fondamentali e costruzione della base.",
    dashboard_progression_desc: "Forza, tecnica, resistenza e controllo.",
    dashboard_advanced_desc: "Movimenti complessi e maggiore controllo.",
    footer_follow: "Seguimi su Instagram",
    footer_nav_label: "Navigazione footer",
    home_link_label: "Torna alla home",
    logo_alt: "Logo spartano DevelopeX",
    sx_meta_description: "SviluppoX è un percorso di allenamento a corpo libero in tre livelli progressivi, con esercizi e strumenti per la sessione.",
    sx_program_summary_kicker: "REPORT DEL PROGRAMMA",
    sx_program_summary_title: "IL TOTALE DEL TUO PERCORSO",
    sx_program_summary_description: "Registra ogni sessione completata per aggiornare il totale delle calorie stimate.",
    sx_total_calories: "Calorie stimate",
    sx_completed_sessions: "Sessioni completate",
    sx_meta_foundations: "Livello Fondamenta di SviluppoX: impara i movimenti base a corpo libero e costruisci una routine di allenamento graduale.",
    sx_meta_progression: "Livello Sviluppo di DevelopeX: consolida la tecnica, aumenta la forza e migliora il controllo con esercizi a corpo libero.",
    sx_meta_advanced: "Livello Avanzato di DevelopeX: esercizi a corpo libero per allenare forza, coordinazione e controllo con varianti complesse.",
    sx_pose_start_label: "Inizio",
    sx_pose_end_label: "Fine",
        sx_nav_foundations: "Fondamenta",
        sx_nav_progression: "Sviluppo",
        sx_nav_advanced: "Avanzato",
        sx_kicker: "Disciplina · Costanza · Progressione",
        sx_lead: "Il tuo corpo. Il tuo percorso. La tua evoluzione.",
        sx_intro: "Una metodologia di allenamento a corpo libero, pensata per essere praticata a casa, all'aperto o in palestra.",
        sx_begin: "Inizia il percorso",
        sx_method_title: "Un metodo. Tre livelli.",
        sx_method_intro: "Ogni livello propone esercizi differenti e una progressione specifica. Non cambia soltanto il numero delle ripetizioni: cambia il tipo di movimento e il controllo richiesto.",
        sx_foundation_title: "Fondamenta",
        sx_foundation_desc: "Costruisci le basi, impara i movimenti principali e sviluppa una routine.",
        sx_progression_title: "Sviluppo",
        sx_progression_desc: "Migliora forza e controllo con varianti intermedie e maggiore volume.",
        sx_advanced_title: "Avanzato",
        sx_advanced_desc: "Affronta movimenti più complessi e lavora sulla capacità di controllare il corpo.",
        sx_discover: "Scopri il livello",
        sx_awareness_title: "Allenati con consapevolezza",
        sx_awareness_p1: "La progressione si basa su tecnica, costanza e recupero. Non è necessario allenarsi sempre fino al cedimento.",
        sx_awareness_p2: "Ogni sessione include strumenti per gestire il recupero, registrare le sensazioni e ottenere una stima indicativa delle calorie.",
        sx_principle: "Il principio di Sviluppo X:",
        sx_principle_text: "migliorare gradualmente, mantenendo la qualità del movimento.",
        sx_level_1: "SVILUPPO X · LIVELLO 01",
        sx_level_2: "SVILUPPO X · LIVELLO 02",
        sx_level_3: "SVILUPPO X · LIVELLO 03",
        sx_level_tag_1: "LIVELLO 01",
        sx_level_tag_2: "LIVELLO 02",
        sx_level_tag_3: "LIVELLO 03",
        sx_title_1: "FONDAMENTA",
        sx_title_2: "SVILUPPO",
        sx_title_3: "AVANZATO",
        sx_lead_1: "Costruisci le basi. Impara a controllare il tuo corpo e sviluppa una routine.",
        sx_lead_2: "Un programma total body per forza, ipertrofia, resistenza muscolare e stabilità.",
        sx_lead_3: "Metti alla prova forza, coordinazione e controllo attraverso movimenti più complessi.",
        sx_schedule_1: "2–3 sedute a settimana · 2 serie per esercizio",
        sx_schedule_2: "3 × 12 · 13 esercizi · durata indicativa 75–90 minuti",
        sx_schedule_3: "3 sedute a settimana · 3 serie per esercizio",
        sx_workout: "Riscaldamento e allenamento principale",
        sx_tools_title: "Calorie e diario della sessione",
        sx_timer: "Timer recupero",
        sx_seconds: "Secondi",
        sx_start: "Avvia",
        sx_reset: "Reset",
        sx_ready: "Pronto",
        sx_calories: "Calorie della sessione",
        sx_weight: "Peso (kg)",
        sx_duration: "Durata (minuti)",
        sx_calculate: "Calcola",
        sx_calorie_estimate: "Calorie stimate: — kcal",
        sx_diary: "Diario allenamento",
        sx_notes: "Le tue note",
        sx_save: "Salva sessione",
        sx_note_placeholder: "Progressi e sensazioni...",
        sx_notes_saved: "Le note saranno salvate nel browser.",
        sx_objective: "Obiettivo del livello:",
        sx_objective_1: "imparare a eseguire i movimenti con controllo, costruendo una base solida prima di passare al livello successivo.",
        sx_objective_2: "sviluppare forza, ipertrofia, resistenza muscolare e stabilità mantenendo una tecnica controllata.",
        sx_objective_3: "eseguire movimenti complessi con stabilità, controllo e recupero adeguato. Non sacrificare la tecnica per completare le ripetizioni.",
        sx_pose_start: "Posizione iniziale dell'esercizio",
        sx_pose_end: "Posizione finale dell'esercizio",
        fx_1: '<span class="tag">ESERCIZIO 01</span><h3>Squat verso una sedia</h3><p class="exercise-meta">2 × 10–15 · Quadricipiti e glutei</p><p>Porta il bacino indietro e piega le ginocchia fino a sfiorare una seduta stabile. Risali spingendo il pavimento con entrambi i piedi.</p>',
        fx_2: '<span class="tag">ESERCIZIO 02</span><h3>Push-up al muro</h3><p class="exercise-meta">2 × 8–12 · Pettorali, tricipiti e spalle</p><p>Appoggia le mani al muro all’altezza del petto. Piega i gomiti avvicinando il corpo alla parete, poi spingi per tornare alla posizione iniziale.</p>',
        fx_3: '<span class="tag">ESERCIZIO 03</span><h3>Affondo indietro assistito</h3><p class="exercise-meta">2 × 8–10 per lato · Glutei e cosce</p><p>Fai un passo indietro e piega entrambe le ginocchia in modo controllato. Puoi utilizzare un appoggio stabile per mantenere l’equilibrio.</p>',
        fx_4: '<span class="tag">ESERCIZIO 04</span><h3>Ponte glutei</h3><p class="exercise-meta">2 × 12–15 · Glutei e posteriori coscia</p><p>Da supino, con le ginocchia piegate, solleva il bacino contraendo i glutei. Scendi lentamente senza inarcare la zona lombare.</p>',
        fx_5: '<span class="tag">ESERCIZIO 05</span><h3>Rematore auto-resistito</h3><p class="exercise-meta">2 × 10–12 per braccio · Dorso e braccia</p><p class="exercise-illustration-note">L’immagine mostra una variante con asciugamano ancorato; qui la resistenza è data dall’altra mano.</p><p>Una mano crea resistenza mentre l’altro braccio tira il gomito indietro. Mantieni le spalle basse e il busto fermo.</p>',
        fx_6: '<span class="tag">ESERCIZIO 06</span><h3>Sollevamento polpacci</h3><p class="exercise-meta">2 × 15–20 · Polpacci</p><p>Sali sulle punte, mantieni brevemente la posizione e abbassa lentamente i talloni. Puoi usare un appoggio per l’equilibrio.</p>',
        fx_7: '<span class="tag">ESERCIZIO 07</span><h3>Dead bug</h3><p class="exercise-meta">2 × 8 per lato · Addome e stabilità</p><p>Da supino, allontana lentamente braccio e gamba opposti. Mantieni stabile il bacino e controlla la zona lombare.</p>',
        dx_1: '<span class="tag">ESERCIZIO 01</span><h3>Squat con discesa lenta</h3><p class="exercise-meta">3 × 10–15 · Quadricipiti e glutei</p><p>Scendi in circa tre secondi, mantieni i piedi ben appoggiati e risali senza rimbalzo. Controlla tutto il movimento.</p>',
        dx_2: '<span class="tag">ESERCIZIO 02</span><h3>Push-up a terra</h3><p class="exercise-meta">3 × 8–12 · Pettorali, tricipiti e spalle</p><p>Mantieni testa, bacino e talloni in linea. Porta il petto verso il pavimento e spingi con controllo.</p>',
        dx_3: '<span class="tag">ESERCIZIO 03</span><h3>Affondo indietro completo</h3><p class="exercise-meta">3 × 8–12 per lato · Glutei e cosce</p><p>Fai un passo indietro e scendi mantenendo il busto stabile. Risali spingendo soprattutto con il piede anteriore.</p>',
        dx_4: '<span class="tag">ESERCIZIO 04</span><h3>Ponte glutei a una gamba</h3><p class="exercise-meta">3 × 8–12 per lato · Glutei e posteriori coscia</p><p>Solleva una gamba e spingi il bacino verso l’alto con l’altra. Mantieni il bacino orizzontale e non ruotare il busto.</p>',
        dx_5: '<span class="tag">ESERCIZIO 05</span><h3>Rematore auto-resistito</h3><p class="exercise-meta">3 × 10–15 per braccio · Dorso e braccia</p><p class="exercise-illustration-note">L’immagine mostra una variante con asciugamano ancorato; qui la resistenza è data dall’altra mano.</p><p>La mano opposta offre resistenza continua. Tira il gomito verso il fianco e ritorna lentamente.</p>',
        dx_6: '<span class="tag">ESERCIZIO 06</span><h3>Pike push-up</h3><p class="exercise-meta">2 × 6–10 · Spalle e tricipiti</p><p>Forma una V rovesciata con il bacino alto. Piega i gomiti portando la testa verso il pavimento tra le mani.</p>',
        dx_7: '<span class="tag">ESERCIZIO 07</span><h3>Plank laterale</h3><p class="exercise-meta">3 × 20–35 secondi per lato · Obliqui e stabilizzatori</p><p>Allinea spalla, bacino e caviglie. Solleva il bacino e mantieni la posizione respirando regolarmente.</p>',
        dx_8: '<span class="tag">ESERCIZIO 08</span><h3>Polpacci a una gamba</h3><p class="exercise-meta">3 × 10–15 per lato · Polpacci</p><p>Sali e scendi su una gamba con una breve pausa in alto. Usa un appoggio leggero se necessario.</p>',
        ax_1: '<span class="tag">ESERCIZIO 01</span><h3>Squat monopodalico assistito</h3><p class="exercise-meta">3 × 6–10 per lato · Quadricipiti e glutei</p><p>Utilizza un appoggio stabile. Scendi su una gamba mantenendo il ginocchio in linea con il piede. Risali senza slancio.</p>',
        ax_2: '<span class="tag">ESERCIZIO 02</span><h3>Push-up con discesa lenta e pausa</h3><p class="exercise-meta">3 × 8–15 · Pettorali, tricipiti e spalle</p><p>Scendi in tre secondi, fai una breve pausa vicino al pavimento e risali mantenendo il corpo allineato.</p>',
        ax_3: '<span class="tag">ESERCIZIO 03</span><h3>Affondo con ripetizione e mezza</h3><p class="exercise-meta">3 × 8–12 per lato · Glutei e cosce</p><p>Scendi, risali a metà, torna in basso e poi risali completamente. Questo costituisce una ripetizione.</p>',
        ax_4: '<span class="tag">ESERCIZIO 04</span><h3>Hamstring walkout</h3><p class="exercise-meta">3 × 6–10 · Posteriori coscia e glutei</p><p>Parti da un ponte alto. Fai piccoli passi alternati con i talloni, allontanandoli e riavvicinandoli, mantenendo il bacino sollevato.</p>',
        ax_5: '<span class="tag">ESERCIZIO 05</span><h3>Rematore auto-resistito con tenuta</h3><p class="exercise-meta">3 × 12–15 per braccio · Dorso e braccia</p><p class="exercise-illustration-note">L’immagine mostra una variante con asciugamano ancorato; qui la resistenza è data dall’altra mano.</p><p>Tira il gomito contro la resistenza della mano opposta. Mantieni la contrazione per due secondi prima di tornare lentamente.</p>',
        ax_6: '<span class="tag">ESERCIZIO 06</span><h3>Pike push-up completo</h3><p class="exercise-meta">3 × 6–10 · Spalle e tricipiti</p><p>Da una posizione a V rovesciata, piega i gomiti e porta la testa verso il pavimento. Interrompi in caso di fastidio a polsi o spalle.</p>',
        ax_7: '<span class="tag">ESERCIZIO 07</span><h3>Hollow body hold</h3><p class="exercise-meta">3 × 20–40 secondi · Addome e controllo del tronco</p><p>Da supino, avvicina costole e bacino e solleva leggermente spalle e gambe. Piega le ginocchia se la zona lombare si inarca.</p>',
        ax_8: '<span class="tag">ESERCIZIO 08</span><h3>Polpacci monopodalici con pausa</h3><p class="exercise-meta">3 × 12–20 per lato · Polpacci</p><p>Sali su una gamba, mantieni la posizione alta per due secondi e scendi lentamente senza rimbalzi.</p>'
    },
    en: {
        language_label: "Select language",
        nav_main_label: "Main navigation",
        menu_open: "Open menu",
        menu_close: "Close menu",
        casa_kicker: "DEVELOPEX / FUNCTIONAL TRAINING",
        casa_title: "SVILUPPO X",
        casa_subtitle: "AT-HOME CIRCUIT",
        casa_lead: "Your body is your first training tool.",
        casa_start_link: "START THE CIRCUIT",
        casa_objective: "GOAL",
        casa_objective_title: "STRENGTH. ENDURANCE. CONTROL.",
        casa_objective_text: "A complete workout to develop strength, endurance and muscular control through bodyweight exercises and small items easily found at home. Train anywhere, with or without equipment.",
        casa_rounds: "ROUNDS COMPLETED",
        casa_next_timer: "NEXT TIMER",
        casa_start: "START CIRCUIT",
        casa_complete: "COMPLETE ROUND",
        casa_calendar_tag: "DAILY LOG",
        casa_calendar_title: "TRAINING CALENDAR",
        casa_calendar_notice: "Registration is available only for today. Past days can be viewed but not changed; future days cannot be used.",
        casa_calendar_training: "workouts this week",
        casa_calendar_recovery: "recovery days",
        casa_calendar_streak: "consecutive days",
        casa_calendar_register: "LOG TODAY",
        casa_day_type: "Day type",
        casa_training: "Training",
        casa_recovery: "Recovery",
        casa_duration: "Duration (minutes)",
        casa_effort: "Perceived effort",
        casa_effort_light: "Light",
        casa_effort_moderate: "Moderate",
        casa_effort_high: "High",
        casa_effort_max: "Very high",
        casa_note: "Note",
        casa_note_placeholder: "Progress and how you felt...",
        casa_save: "SAVE DAY",
        casa_remove: "REMOVE ENTRY",
        casa_warmup: "WARM-UP",
        casa_main_circuit: "MAIN CIRCUIT",
        casa_core_circuit: "CORE CIRCUIT",
        casa_recovery: "RECOVERY AND COOL-DOWN",
        casa_recovery_day: "Recovery",
        x2_hero_kicker: "DEVELOPEX / HYPERTROPHY",
        x2_hero_title: "GYM 3-DAY SPLIT",
        x2_hero_lead: "Hypertrophy programme for intermediate athletes: barbells, dumbbells, machines and cables organised across three sustainable sessions.",
        x2_session_done: "Session completed",
        x2_days: "days",
        x2_timer: "Timer",
        x2_start: "START SESSION",
        x2_complete: "COMPLETE DAY",
        x2_calendar_notice: "Registration is available only to authenticated accounts. You can change only today's real date.",
        x2_calendar: "Calendar",
        x2_previous_month: "Previous month",
        x2_next_month: "Next month",
        x2_today: "TODAY",
        x2_guest_notice: "Sign in or create an account to save your training days.",
        x2_week_plan_tag: "WEEKLY PLAN",
        x2_week_plan_title: "3 DAYS",
        x2_week_plan_accent: "OF HYPERTROPHY",
        x2_minutes: "minutes",
        x2_frequency: "frequency",
        x2_day_a: "DAY A", x2_day_a_title: "CHEST · SHOULDERS · TRICEPS · QUADRICEPS",
        x2_day_b: "DAY B", x2_day_b_title: "BACK · BICEPS · HAMSTRINGS · GLUTES",
        x2_day_c: "DAY C", x2_day_c_title: "FULL BODY · MUSCLE RECALLS",
        x2_volume_tag: "VOLUME ANALYSIS", x2_volume_title: "WEEKLY", x2_volume_accent: "VOLUME",
        x2_warmup_title: "Warm-up", x2_progress_title: "Double progression", x2_recovery_title: "Recovery and technique", x2_errors_title: "Mistakes to avoid",
        x2_mon: "MON", x2_tue: "TUE", x2_wed: "WED", x2_thu: "THU", x2_fri: "FRI", x2_sat: "SAT", x2_sun: "SUN",
        x2_gallery_caption: "3-day gym workout plan",
        casa_motivational: "You do not need a gym, expensive equipment or perfect conditions. You need consistency, discipline and the desire to improve. The change starts with you.",
        casa_motto: "SVILUPPO X BUILDS YOUR POTENTIAL.",
        gallery_example: "At-home workout plan",
        about_short: "I guide people through programmes built around their abilities, goals and progress over time.",
        about_sviluppox: "Alongside Personal Training, I developed SviluppoX: a digital bodyweight programme organised into three progressive levels.",
        bmi_disclaimer: "This is an approximate starting reference for gym beginners. Weight varies with muscle mass: an athletic person may appear overweight according to BMI alone.",
        bmi_motto: "Give your body a way to start moving, wherever you are.",
        bmi_under: "Below the indicative range", bmi_normal: "Indicative normal range", bmi_over: "Indicative overweight range", bmi_obesity: "Indicative obesity: seek a professional assessment",
        casa_warm_arm: "Wide, controlled movements.", casa_warm_shoulder: "Raise and move your shoulders backward.", casa_warm_leg: "Alternate the limbs with a stable torso.", casa_warm_march: "Keep a steady rhythm and soft foot placement.", casa_warm_hip: "Make wide circles without forcing the movement.", casa_warm_squat: "Lower slowly while keeping your heels down.",
        plan_kicker: "DEVELOPEX METHODOLOGY", plan_title: "X PLAN", plan_lead: "Your training plan built for you.", plan_heading: "I write a personalised workout for you.", plan_copy: "I create a personalised plan using the DevelopeX method, based on your goals, level and needs.", plan_where_title: "WHERE YOU TRAIN", plan_where: "At home, outdoors or at the gym.", plan_start_title: "WHERE YOU START", plan_start: "Beginner, intermediate or advanced level.", plan_evolve_title: "HOW YOU PROGRESS", plan_evolve: "A method built by me and adapted to your goals.", plan_trial: "6-Month Free Trial", plan_trial_copy: "Start with a conversation, then build the first step towards your goal together.", plan_contact: "CONTACT ME ABOUT YOUR PLAN", bmi_tag: "INDICATIVE CALCULATOR", bmi_title: "STARTING BMI", bmi_intro: "This gives you a starting reference. It does not replace a professional assessment.", bmi_weight: "Weight (kg)", bmi_height: "Height (cm)", bmi_calculate: "CALCULATE BMI",
        faq_tag: "FREQUENTLY ASKED QUESTIONS", faq_title: "START WITH CLARITY.", faq_q1: "How do I start Personal Training?", faq_a1: "Use the contact form to describe your goals and preferred service. The first step is understanding your starting point, needs and training format.", faq_q2: "How does SviluppoX work?", faq_a2: "SviluppoX offers three progressive bodyweight levels. You can review exercises, use the timer, log sessions and track measurements and records through your account.", faq_q3: "Which level should I choose?", faq_a3: "Foundations is for those beginning with basic movements; Progression suits people familiar with training; Advanced is for greater strength, technique and control demands.", faq_q4: "How often should I train per week?", faq_a4: "Frequency should match your experience, ability and available time. In SviluppoX you can set your own weekly goal.", faq_q5: "Is equipment necessary?", faq_a5: "Many programs use bodyweight, and some exercises can be adapted at home, outdoors or in the gym. Each plan indicates the relevant equipment or supports.",
        privacy_tag: "PRIVACY NOTICE",
        privacy_title: "Privacy and personal data",
        privacy_intro: "This notice describes how DevelopeX handles personal data. Legal basis, detailed purposes and retention periods should be reviewed before final publication.",
        privacy_account_title: "Account data",
        privacy_account_text: "DevelopeX uses Supabase for authentication, sessions and personal data. Email, username and profile data are available only to the authorized user and protected by configured RLS policies.",
        privacy_measures_title: "Measurements and records",
        privacy_measures_text: "Body weight, measurements, personal records, workouts and notes are associated with the account identity. These data are not used for advertising or analytics.",
        privacy_rights_title: "User rights",
        privacy_rights_text: "The system allows calendar data export and account deletion after the dedicated procedure is applied. You can request correction or clarification through the contact details published on this site.",
        privacy_cookies_title: "Cookies and local storage",
        privacy_cookies_text: "The site does not use advertising or analytics cookies. Local storage and Supabase sessions are used for language, preferences and authentication. The service worker may cache static files for offline use.",
        privacy_contact_title: "Contact",
        privacy_contact_text: "For personal data requests, use the contact details published on the homepage. This page does not replace professional legal advice.",
        privacy_back: "Back to the homepage",
        dashboard_kicker: "SVILUPPOX · PERSONAL AREA",
        dashboard_title: "MY JOURNEY",
        dashboard_greeting: "Sign in to view your data.",
        dashboard_account: "My account",
        dashboard_export: "Export data",
        dashboard_completed: "Completed workouts",
        dashboard_weeks: "Consecutive weeks",
        dashboard_records: "Personal records",
        dashboard_goal: "Weekly goal",
        dashboard_next: "NEXT STEP",
        dashboard_next_empty: "No workout planned",
        dashboard_next_detail: "Schedule a session from the SviluppoX calendar.",
        dashboard_open_calendar: "Open calendar",
        dashboard_last: "LAST SESSION",
        dashboard_last_empty: "No completed session",
        dashboard_last_detail: "Your history will appear here after your first recorded workout.",
        dashboard_level: "ACTIVE LEVEL",
        dashboard_level_empty: "No level",
        dashboard_level_detail: "Choose between Foundations, Progression and Advanced.",
        dashboard_explore: "Explore levels",
        dashboard_progress: "PROGRESS",
        dashboard_weekly: "Weekly overview",
        dashboard_weekly_detail: "Complete your sessions to update your weekly pace.",
        dashboard_paths: "SVILUPPOX LEVELS",
        dashboard_choose_level: "Choose your level",
        dashboard_history: "HISTORY",
        dashboard_history_title: "Recent activity",
        dashboard_history_empty: "No activity recorded.",
        dashboard_start: "Start",
        dashboard_foundation_desc: "Fundamental movements and foundation building.",
        dashboard_progression_desc: "Strength, technique, endurance and control.",
        dashboard_advanced_desc: "Complex movements and greater control.",
        footer_follow: "Follow me on Instagram",
        footer_nav_label: "Footer navigation",
        home_link_label: "Back to homepage",
        logo_alt: "DevelopeX Spartan logo",
        sx_meta_description: "SviluppoX is a progressive three-level bodyweight training program with exercises and session tools.",
        sx_program_summary_kicker: "PROGRAM SUMMARY",
        sx_program_summary_title: "YOUR TOTAL PROGRESS",
        sx_program_summary_description: "Save each completed workout to update your estimated calorie total.",
        sx_total_calories: "Estimated calories",
        sx_completed_sessions: "Completed workouts",
        sx_meta_foundations: "SviluppoX Foundations: learn basic bodyweight movements and build a gradual training routine.",
        sx_meta_progression: "DevelopeX Progression: refine your technique, build strength and improve control with bodyweight exercises.",
        sx_meta_advanced: "DevelopeX Advanced: bodyweight exercises with challenging variations to train strength, coordination and control.",
        sx_pose_start_label: "Start",
        sx_pose_end_label: "Finish",
        sx_nav_foundations: "Foundations", sx_nav_progression: "Progression", sx_nav_advanced: "Advanced",
        sx_kicker: "Discipline · Consistency · Progression", sx_lead: "Your body. Your journey. Your evolution.",
        sx_intro: "A bodyweight training method designed for home, outdoors or the gym.", sx_begin: "Start your journey",
        sx_method_title: "One method. Three levels.", sx_method_intro: "Each level offers different exercises and a specific progression. It is not just the number of reps that changes: the movement and the control required change too.",
        sx_foundation_title: "Foundations", sx_foundation_desc: "Build a solid base, learn the main movements and establish a routine.",
        sx_progression_title: "Progression", sx_progression_desc: "Improve strength and control with intermediate variations and more training volume.",
        sx_advanced_title: "Advanced", sx_advanced_desc: "Take on more complex movements and develop greater body control.", sx_discover: "Explore this level",
        sx_awareness_title: "Train with awareness", sx_awareness_p1: "Progress depends on technique, consistency and recovery. You do not need to train to failure every time.",
        sx_awareness_p2: "Each session includes tools to manage rest, record how you feel and get an approximate calorie estimate.",
        sx_principle: "The Sviluppo X principle:", sx_principle_text: "make gradual progress while maintaining movement quality.",
        sx_level_1: "SVILUPPO X · LEVEL 01", sx_level_2: "SVILUPPO X · LEVEL 02", sx_level_3: "SVILUPPO X · LEVEL 03",
        sx_level_tag_1: "LEVEL 01", sx_level_tag_2: "LEVEL 02", sx_level_tag_3: "LEVEL 03",
        sx_title_1: "FOUNDATIONS", sx_title_2: "PROGRESSION", sx_title_3: "ADVANCED",
        sx_lead_1: "Build a foundation. Learn to control your body and establish a routine.",
        sx_lead_2: "A total-body program for strength, hypertrophy, muscular endurance and stability.",
        sx_lead_3: "Challenge your strength, coordination and control with more complex movements.",
        sx_schedule_1: "2–3 sessions per week · 2 sets per exercise", sx_schedule_2: "3 × 12 · 13 exercises · 75–90 min", sx_schedule_3: "3 sessions per week · 3 sets per exercise",
        sx_workout: "Warm-up and main workout", sx_tools_title: "Workout calories and log", sx_timer: "Rest timer", sx_seconds: "Seconds", sx_start: "Start", sx_reset: "Reset", sx_ready: "Ready",
        sx_calories: "Calories for this workout", sx_weight: "Weight (kg)", sx_duration: "Duration (minutes)", sx_calculate: "Calculate", sx_calorie_estimate: "Estimated calories: — kcal",
        sx_diary: "Training log", sx_notes: "Your notes", sx_save: "Save session", sx_note_placeholder: "Progress and how you felt...", sx_notes_saved: "Your notes will be saved in this browser.",
        sx_objective: "Level goal:", sx_objective_1: "learn to perform each movement with control, building a solid base before moving to the next level.",
        sx_objective_2: "develop strength, hypertrophy, muscular endurance and stability with controlled technique.",
        sx_objective_3: "perform complex movements with stability, control and adequate recovery. Do not sacrifice technique to complete your reps.",
        sx_pose_start: "Exercise starting position", sx_pose_end: "Exercise finishing position",
        fx_1: '<span class="tag">EXERCISE 01</span><h3>Chair squat</h3><p class="exercise-meta">2 × 10–15 · Quadriceps and glutes</p><p>Push your hips back and bend your knees until you lightly touch a stable seat. Stand by pushing the floor away with both feet.</p>',
        fx_2: '<span class="tag">EXERCISE 02</span><h3>Wall push-up</h3><p class="exercise-meta">2 × 8–12 · Chest, triceps and shoulders</p><p>Place your hands on the wall at chest height. Bend your elbows to bring your body towards the wall, then push back to the starting position.</p>',
        fx_3: '<span class="tag">EXERCISE 03</span><h3>Assisted reverse lunge</h3><p class="exercise-meta">2 × 8–10 per side · Glutes and thighs</p><p>Step back and bend both knees with control. Use a stable support if you need help with balance.</p>',
        fx_4: '<span class="tag">EXERCISE 04</span><h3>Glute bridge</h3><p class="exercise-meta">2 × 12–15 · Glutes and hamstrings</p><p>Lie on your back with your knees bent and lift your hips by squeezing your glutes. Lower slowly without arching your lower back.</p>',
        fx_5: '<span class="tag">EXERCISE 05</span><h3>Self-resisted row</h3><p class="exercise-meta">2 × 10–12 per arm · Back and arms</p><p class="exercise-illustration-note">The image shows a towel-anchored variation; here, resistance comes from your other hand.</p><p>One hand provides resistance as the other arm pulls its elbow back. Keep your shoulders low and your torso still.</p>',
        fx_6: '<span class="tag">EXERCISE 06</span><h3>Calf raise</h3><p class="exercise-meta">2 × 15–20 · Calves</p><p>Rise onto your toes, pause briefly, then lower your heels slowly. Use support for balance if needed.</p>',
        fx_7: '<span class="tag">EXERCISE 07</span><h3>Dead bug</h3><p class="exercise-meta">2 × 8 per side · Core and stability</p><p>Lie on your back and slowly extend opposite arm and leg. Keep your pelvis stable and control your lower back.</p>',
        dx_1: '<span class="tag">EXERCISE 01</span><h3>Slow-tempo squat</h3><p class="exercise-meta">3 × 10–15 · Quadriceps and glutes</p><p>Lower for about three seconds, keep both feet grounded and stand without bouncing. Control the entire movement.</p>',
        dx_2: '<span class="tag">EXERCISE 02</span><h3>Floor push-up</h3><p class="exercise-meta">3 × 8–12 · Chest, triceps and shoulders</p><p>Keep your head, hips and heels in line. Lower your chest towards the floor and push back with control.</p>',
        dx_3: '<span class="tag">EXERCISE 03</span><h3>Full reverse lunge</h3><p class="exercise-meta">3 × 8–12 per side · Glutes and thighs</p><p>Step back and lower with a steady torso. Push mainly through your front foot to return to standing.</p>',
        dx_4: '<span class="tag">EXERCISE 04</span><h3>Single-leg glute bridge</h3><p class="exercise-meta">3 × 8–12 per side · Glutes and hamstrings</p><p>Lift one leg and drive your hips up with the other. Keep your pelvis level and avoid rotating your torso.</p>',
        dx_5: '<span class="tag">EXERCISE 05</span><h3>Self-resisted row</h3><p class="exercise-meta">3 × 10–15 per arm · Back and arms</p><p class="exercise-illustration-note">The image shows a towel-anchored variation; here, resistance comes from your other hand.</p><p>Your opposite hand provides continuous resistance. Pull your elbow towards your side and return slowly.</p>',
        dx_6: '<span class="tag">EXERCISE 06</span><h3>Pike push-up</h3><p class="exercise-meta">2 × 6–10 · Shoulders and triceps</p><p>Form an inverted V with your hips high. Bend your elbows, lowering your head towards the floor between your hands.</p>',
        dx_7: '<span class="tag">EXERCISE 07</span><h3>Side plank</h3><p class="exercise-meta">3 × 20–35 seconds per side · Obliques and stabilisers</p><p>Align your shoulder, hip and ankle. Lift your hips and hold the position while breathing steadily.</p>',
        dx_8: '<span class="tag">EXERCISE 08</span><h3>Single-leg calf raise</h3><p class="exercise-meta">3 × 10–15 per side · Calves</p><p>Raise and lower on one leg, pausing briefly at the top. Use light support if needed.</p>',
        ax_1: '<span class="tag">EXERCISE 01</span><h3>Assisted pistol squat</h3><p class="exercise-meta">3 × 6–10 per side · Quadriceps and glutes</p><p>Use a stable support. Lower on one leg, keeping your knee aligned with your foot. Stand without using momentum.</p>',
        ax_2: '<span class="tag">EXERCISE 02</span><h3>Slow push-up with pause</h3><p class="exercise-meta">3 × 8–15 · Chest, triceps and shoulders</p><p>Lower for three seconds, pause briefly near the floor, then push up while keeping your body aligned.</p>',
        ax_3: '<span class="tag">EXERCISE 03</span><h3>1.5-rep lunge</h3><p class="exercise-meta">3 × 8–12 per side · Glutes and thighs</p><p>Lower, rise halfway, lower again, then stand fully. That counts as one repetition.</p>',
        ax_4: '<span class="tag">EXERCISE 04</span><h3>Hamstring walkout</h3><p class="exercise-meta">3 × 6–10 · Hamstrings and glutes</p><p>Start in a high bridge. Take small alternating heel steps away from and back towards your body while keeping your hips lifted.</p>',
        ax_5: '<span class="tag">EXERCISE 05</span><h3>Self-resisted row with hold</h3><p class="exercise-meta">3 × 12–15 per arm · Back and arms</p><p class="exercise-illustration-note">The image shows a towel-anchored variation; here, resistance comes from your other hand.</p><p>Pull your elbow against the resistance of your opposite hand. Hold the contraction for two seconds, then return slowly.</p>',
        ax_6: '<span class="tag">EXERCISE 06</span><h3>Full pike push-up</h3><p class="exercise-meta">3 × 6–10 · Shoulders and triceps</p><p>From an inverted V, bend your elbows and lower your head towards the floor. Stop if your wrists or shoulders hurt.</p>',
        ax_7: '<span class="tag">EXERCISE 07</span><h3>Hollow-body hold</h3><p class="exercise-meta">3 × 20–40 seconds · Core and trunk control</p><p>Lie on your back, bring your ribs and pelvis together, and slightly lift your shoulders and legs. Bend your knees if your lower back arches.</p>',
        ax_8: '<span class="tag">EXERCISE 08</span><h3>Single-leg calf raise with pause</h3><p class="exercise-meta">3 × 12–20 per side · Calves</p><p>Rise onto one leg, hold at the top for two seconds, then lower slowly without bouncing.</p>'
    },
    de: {
        language_label: "Sprache auswählen",
        nav_main_label: "Hauptnavigation",
        menu_open: "Menü öffnen",
        menu_close: "Menü schließen",
        casa_kicker: "DEVELOPEX / FUNKTIONALES TRAINING",
        casa_title: "SVILUPPO X",
        casa_subtitle: "TRAINING ZU HAUSE",
        casa_lead: "Dein Körper ist dein erstes Trainingsgerät.",
        casa_start_link: "CIRCUIT STARTEN",
        casa_objective: "ZIEL",
        casa_objective_title: "KRAFT. AUSDAUER. KONTROLLE.",
        casa_objective_text: "Ein komplettes Training für Kraft, Ausdauer und Muskelkontrolle mit Eigengewichtsübungen und kleinen, leicht verfügbaren Haushaltsgegenständen. Trainiere überall, mit oder ohne Geräte.",
        casa_rounds: "ABGESCHLOSSENE RUNDEN",
        casa_next_timer: "NÄCHSTER TIMER",
        casa_start: "CIRCUIT STARTEN",
        casa_complete: "RUNDE ABSCHLIESSEN",
        casa_calendar_tag: "TAGESPROTOKOLL",
        casa_calendar_title: "TRAININGSKALENDER",
        casa_calendar_notice: "Einträge sind nur für heute möglich. Vergangene Tage können angesehen, aber nicht geändert werden; zukünftige Tage sind gesperrt.",
        casa_calendar_training: "Trainingseinheiten diese Woche",
        casa_calendar_recovery: "Erholungstage",
        casa_calendar_streak: "aufeinanderfolgende Tage",
        casa_calendar_register: "HEUTE EINTRAGEN",
        casa_day_type: "Art des Tages",
        casa_training: "Training",
        casa_recovery: "Erholung",
        casa_duration: "Dauer (Minuten)",
        casa_effort: "Anstrengung",
        casa_effort_light: "Leicht",
        casa_effort_moderate: "Mittel",
        casa_effort_high: "Hoch",
        casa_effort_max: "Sehr hoch",
        casa_note: "Notiz",
        casa_note_placeholder: "Empfindungen, Übungen oder Erholung...",
        casa_save: "TAG SPEICHERN",
        casa_remove: "EINTRAG ENTFERNEN",
        casa_warmup: "AUFWÄRMEN",
        casa_main_circuit: "HAUPTCIRCUIT",
        casa_core_circuit: "BAUCHMUSKEL-CIRCUIT",
        casa_recovery: "ERHOLUNG UND AUSKLINGEN",
        casa_recovery_day: "Erholung",
        x2_hero_kicker: "DEVELOPEX / HYPERTROPHIE",
        x2_hero_title: "STUDIOPLAN 3 TAGE",
        x2_hero_lead: "Hypertrophieprogramm für fortgeschrittene Anfänger: Langhantel, Kurzhantel, Maschinen und Kabelzüge auf drei nachhaltige Trainingstage verteilt.",
        x2_session_done: "Einheit abgeschlossen",
        x2_days: "Tage",
        x2_timer: "Timer",
        x2_start: "EINHEIT STARTEN",
        x2_complete: "TAG ABSCHLIESSEN",
        x2_calendar_notice: "Die Registrierung ist nur für authentifizierte Konten möglich. Nur der reale heutige Tag kann geändert werden.",
        x2_calendar: "Kalender",
        x2_previous_month: "Vorheriger Monat",
        x2_next_month: "Nächster Monat",
        x2_today: "HEUTE",
        x2_guest_notice: "Melde dich an oder erstelle ein Konto, um deine Tage zu speichern.",
        x2_week_plan_tag: "WOCHENPLAN",
        x2_week_plan_title: "3 TAGE",
        x2_week_plan_accent: "HYPERTROPHIE",
        x2_minutes: "Minuten",
        x2_frequency: "Frequenz",
        x2_day_a: "TAG A", x2_day_a_title: "BRUST · SCHULTERN · TRIZEPS · OBERSCHENKEL",
        x2_day_b: "TAG B", x2_day_b_title: "RÜCKEN · BIZEPS · BEINBIEGER · GESÄSS",
        x2_day_c: "TAG C", x2_day_c_title: "FULL BODY · MUSKELRICHTUNG",
        x2_volume_tag: "VOLUMENANALYSE", x2_volume_title: "WOCHEN", x2_volume_accent: "VOLUMEN",
        x2_warmup_title: "Aufwärmen", x2_progress_title: "Doppelte Progression", x2_recovery_title: "Erholung und Technik", x2_errors_title: "Fehler vermeiden",
        x2_mon: "MO", x2_tue: "DI", x2_wed: "MI", x2_thu: "DO", x2_fri: "FR", x2_sat: "SA", x2_sun: "SO",
        x2_gallery_caption: "3-Tage-Trainingsplan für das Studio",
        casa_motivational: "Du brauchst kein Studio, keine große Ausrüstung und keine perfekten Bedingungen. Du brauchst Konsequenz, Disziplin und den Wunsch, dich zu verbessern. Die Veränderung beginnt bei dir.",
        casa_motto: "SVILUPPO X TRAINIERT DEIN POTENTIAL.",
        gallery_example: "Heimtrainingsplan",
        about_short: "Ich begleite Menschen auf Trainingswegen, die auf ihre Fähigkeiten, Ziele und Fortschritte abgestimmt sind.",
        about_sviluppox: "Neben dem Personal Training habe ich SviluppoX entwickelt: ein digitales Eigengewichtprogramm in drei progressiven Stufen.",
        bmi_disclaimer: "Dieser Wert ist eine ungefähre Orientierung für Trainingsanfänger. Das Gewicht hängt von der Muskelmasse ab: Eine trainierte Person kann allein nach BMI als übergewichtig erscheinen.",
        bmi_motto: "Gib deinem Körper einen Weg, überall mit dem Sport anzufangen.",
        bmi_under: "Unterhalb des Richtbereichs", bmi_normal: "Richtbereich Normalgewicht", bmi_over: "Indikatives Übergewicht", bmi_obesity: "Indikative Adipositas: professionelle Bewertung nutzen",
        casa_warm_arm: "Weite, kontrollierte Bewegungen.", casa_warm_shoulder: "Hebe die Schultern und ziehe sie nach hinten.", casa_warm_leg: "Wechsle die Beine bei stabilem Oberkörper.", casa_warm_march: "Konstantes Tempo und weiches Auftreten.", casa_warm_hip: "Große Kreise ausführen, ohne zu erzwingen.", casa_warm_squat: "Langsam absenken und die Fersen am Boden halten.",
        plan_kicker: "DEVELOPEX-METHODE", plan_title: "X-PLAN", plan_lead: "Dein Trainingsplan genau für dich.", plan_heading: "Ich erstelle ein individuelles Training für dich.", plan_copy: "Ich erstelle einen personalisierten Plan mit der DevelopeX-Methode, angepasst an deine Ziele, dein Niveau und deine Bedürfnisse.", plan_where_title: "WO DU TRAINIERST", plan_where: "Zu Hause, draußen oder im Studio.", plan_start_title: "WO DU STARTEST", plan_start: "Anfänger-, Mittel- oder Fortgeschrittenenniveau.", plan_evolve_title: "WIE DU DICH ENTWICKELST", plan_evolve: "Eine von mir entwickelte und an deine Ziele angepasste Methode.", plan_trial: "6 MONATE GRATIS TESTEN", plan_trial_copy: "Beginne mit einer Kontaktaufnahme, dann entwickeln wir gemeinsam den ersten Schritt.", plan_contact: "KONTAKT FÜR DEINEN PLAN", bmi_tag: "UNGEFÄHRE BERECHNUNG", bmi_title: "BMI ALS AUSgangspunkt", bmi_intro: "Dieser Wert ist ein Ausgangspunkt und ersetzt keine professionelle Bewertung.", bmi_weight: "Gewicht (kg)", bmi_height: "Größe (cm)", bmi_calculate: "BMI BERECHNEN",
        faq_tag: "HÄUFIGE FRAGEN", faq_title: "KLAR STARTEN.", faq_q1: "Wie beginne ich ein Personal-Training?", faq_a1: "Nutze das Kontaktformular für deine Ziele und dein gewünschtes Angebot. Der erste Schritt ist, Ausgangspunkt, Bedürfnisse und Trainingsart gemeinsam zu klären.", faq_q2: "Wie funktioniert SviluppoX?", faq_a2: "SviluppoX bietet drei progressive Eigengewichtsstufen. Du kannst Übungen ansehen, den Timer nutzen, Einheiten speichern und Maße sowie Rekorde in deinem Konto verfolgen.", faq_q3: "Welche Stufe soll ich wählen?", faq_a3: "Grundlagen eignet sich für den Einstieg in grundlegende Bewegungen; Aufbau für bereits erfahrene Personen; Fortgeschritten für höhere Anforderungen an Kraft, Technik und Kontrolle.", faq_q4: "Wie oft sollte ich pro Woche trainieren?", faq_a4: "Die Häufigkeit sollte Erfahrung, Leistungsfähigkeit und verfügbarer Zeit entsprechen. In SviluppoX kannst du dein persönliches Wochenziel festlegen.", faq_q5: "Brauche ich Geräte?", faq_a5: "Viele Programme nutzen das Eigengewicht und können zu Hause, draußen oder im Studio angepasst werden. Jeder Plan zeigt die passenden Geräte oder Hilfsmittel.",
        privacy_tag: "DATENSCHUTZHINWEIS",
        privacy_title: "Datenschutz und personenbezogene Daten",
        privacy_intro: "Diese Datenschutzerklärung beschreibt die Datenverarbeitung auf der DevelopeX-Webseite. Rechtsgrundlagen, Zwecke und Aufbewahrungsfristen sollten vor der Veröffentlichung geprüft werden.",
        privacy_account_title: "Kontodaten",
        privacy_account_text: "DevelopeX verwendet Supabase für Anmeldung, Sitzungen und persönliche Daten. E-Mail, Benutzername und Profildaten sind nur für den autorisierten Benutzer zugänglich und durch RLS-Regeln geschützt.",
        privacy_measures_title: "Messwerte und Rekorde",
        privacy_measures_text: "Körpergewicht, Maße, persönliche Rekorde, Trainingseinheiten und Notizen werden der Kontoidentität zugeordnet. Diese Daten werden nicht für Werbung oder Analytics verwendet.",
        privacy_rights_title: "Rechte der Nutzer",
        privacy_rights_text: "Das System ermöglicht den Kalenderdatenexport und die Löschung des Kontos über die vorgesehene Funktion. Anpassungen oder Fragen sind über die auf der Website veröffentlichten Kontaktdaten möglich.",
        privacy_cookies_title: "Cookies und lokaler Speicher",
        privacy_cookies_text: "Die Website verwendet keine Werbe- oder Analytics-Cookies. Lokaler Speicher und Supabase-Sitzungen werden für Sprache, Einstellungen und Authentifizierung verwendet. Der Service Worker kann statische Dateien für die Offline-Nutzung speichern.",
        privacy_contact_title: "Kontakt",
        privacy_contact_text: "Für Fragen zum Datenschutz verwenden Sie bitte die auf der Homepage veröffentlichten Kontaktdaten. Diese Seite ersetzt keine Rechtsberatung.",
        privacy_back: "Zurück zur Homepage",
        dashboard_kicker: "SVILUPPOX · PERSÖNLICHER BEREICH",
        dashboard_title: "MEIN WEG",
        dashboard_greeting: "Melde dich an, um deine Daten zu sehen.",
        dashboard_account: "Mein Konto",
        dashboard_export: "Daten exportieren",
        dashboard_completed: "Abgeschlossene Einheiten",
        dashboard_weeks: "Aufeinanderfolgende Wochen",
        dashboard_records: "Persönliche Rekorde",
        dashboard_goal: "Wochenziel",
        dashboard_next: "NÄCHSTER SCHRITT",
        dashboard_next_empty: "Keine Trainingseinheit geplant",
        dashboard_next_detail: "Plane eine Einheit im SviluppoX-Kalender.",
        dashboard_open_calendar: "Kalender öffnen",
        dashboard_last: "LETZTE EINHEIT",
        dashboard_last_empty: "Keine abgeschlossene Einheit",
        dashboard_last_detail: "Deine Historie erscheint nach der ersten gespeicherten Trainingseinheit.",
        dashboard_level: "AKTIVE STUFE",
        dashboard_level_empty: "Keine Stufe",
        dashboard_level_detail: "Wähle zwischen Grundlagen, Aufbau und Fortgeschritten.",
        dashboard_explore: "Stufen entdecken",
        dashboard_progress: "FORTSCHRITT",
        dashboard_weekly: "Wöchentlicher Überblick",
        dashboard_weekly_detail: "Schließe deine Einheiten ab, um deinen wöchentlichen Rhythmus zu aktualisieren.",
        dashboard_paths: "SVILUPPOX-STUFEN",
        dashboard_choose_level: "Wähle deine Stufe",
        dashboard_history: "VERLAUF",
        dashboard_history_title: "Letzte Aktivitäten",
        dashboard_history_empty: "Keine Aktivitäten registriert.",
        dashboard_start: "Start",
        dashboard_foundation_desc: "Grundlegende Bewegungen und Aufbau einer Basis.",
        dashboard_progression_desc: "Kraft, Technik, Ausdauer und Kontrolle.",
        dashboard_advanced_desc: "Komplexe Bewegungen und mehr Kontrolle.",
        footer_follow: "Folge mir auf Instagram",
        footer_nav_label: "Footer-Navigation",
        home_link_label: "Zur Startseite",
        logo_alt: "DevelopeX-Spartan-Logo",
        sx_meta_description: "SviluppoX ist ein progressives Eigengewichtstrainingsprogramm mit drei Stufen, Übungen und Tools für jede Trainingseinheit.",
        sx_program_summary_kicker: "PROGRAMMÜBERSICHT",
        sx_program_summary_title: "DEIN GESAMTFORTSCHRITT",
        sx_program_summary_description: "Speichere jede abgeschlossene Trainingseinheit, um die geschätzten Kalorien zu addieren.",
        sx_total_calories: "Geschätzte Kalorien",
        sx_completed_sessions: "Abgeschlossene Einheiten",
        sx_meta_foundations: "SviluppoX Grundlagen: Lerne grundlegende Eigengewichtsübungen und baue schrittweise eine Trainingsroutine auf.",
        sx_meta_progression: "DevelopeX Aufbau: Festige deine Technik, steigere deine Kraft und verbessere deine Kontrolle mit Eigengewichtsübungen.",
        sx_meta_advanced: "DevelopeX Fortgeschritten: Anspruchsvolle Eigengewichtsvarianten für Kraft, Koordination und Körperkontrolle.",
        sx_pose_start_label: "Start",
        sx_pose_end_label: "Ende",
        sx_nav_foundations: "Grundlagen", sx_nav_progression: "Aufbau", sx_nav_advanced: "Fortgeschritten",
        sx_kicker: "Disziplin · Konsequenz · Fortschritt", sx_lead: "Dein Körper. Dein Weg. Deine Entwicklung.",
        sx_intro: "Ein Eigengewichtstrainingsprogramm für zu Hause, draußen oder im Fitnessstudio.", sx_begin: "Starte deinen Weg",
        sx_method_title: "Eine Methode. Drei Stufen.", sx_method_intro: "Jede Stufe bietet andere Übungen und eine gezielte Progression. Nicht nur die Wiederholungszahl verändert sich, sondern auch die Bewegung und die erforderliche Kontrolle.",
        sx_foundation_title: "Grundlagen", sx_foundation_desc: "Schaffe eine Basis, lerne die wichtigsten Bewegungen und entwickle eine Routine.",
        sx_progression_title: "Aufbau", sx_progression_desc: "Verbessere Kraft und Kontrolle mit anspruchsvolleren Varianten und mehr Trainingsumfang.",
        sx_advanced_title: "Fortgeschritten", sx_advanced_desc: "Meistere komplexere Bewegungen und verbessere die Kontrolle über deinen Körper.", sx_discover: "Stufe entdecken",
        sx_awareness_title: "Bewusst trainieren", sx_awareness_p1: "Fortschritt basiert auf Technik, Konsequenz und Erholung. Du musst nicht jedes Mal bis zum Muskelversagen trainieren.",
        sx_awareness_p2: "Jede Einheit enthält Tools zur Steuerung der Pausen, zum Festhalten deines Befindens und für eine ungefähre Kalorienschätzung.",
        sx_principle: "Das Prinzip von Sviluppo X:", sx_principle_text: "schrittweise besser werden und dabei die Bewegungsqualität erhalten.",
        sx_level_1: "SVILUPPO X · STUFE 01", sx_level_2: "SVILUPPO X · STUFE 02", sx_level_3: "SVILUPPO X · STUFE 03",
        sx_level_tag_1: "STUFE 01", sx_level_tag_2: "STUFE 02", sx_level_tag_3: "STUFE 03",
        sx_title_1: "GRUNDLAGEN", sx_title_2: "AUFBAU", sx_title_3: "FORTGESCHRITTEN",
        sx_lead_1: "Schaffe eine Basis. Lerne, deinen Körper zu kontrollieren und eine Routine aufzubauen.",
        sx_lead_2: "Ein Ganzkörperprogramm für Kraft, Hypertrophie, Muskelausdauer und Stabilität.",
        sx_lead_3: "Fordere Kraft, Koordination und Kontrolle mit komplexeren Bewegungen heraus.",
        sx_schedule_1: "2–3 Einheiten pro Woche · 2 Sätze je Übung", sx_schedule_2: "3 × 12 · 13 Übungen · 75–90 Min.", sx_schedule_3: "3 Einheiten pro Woche · 3 Sätze je Übung",
        sx_workout: "Aufwärmen und Haupttraining", sx_tools_title: "Kalorien und Trainingsnotizen", sx_timer: "Pausentimer", sx_seconds: "Sekunden", sx_start: "Start", sx_reset: "Zurücksetzen", sx_ready: "Bereit",
        sx_calories: "Kalorien für diese Einheit", sx_weight: "Gewicht (kg)", sx_duration: "Dauer (Minuten)", sx_calculate: "Berechnen", sx_calorie_estimate: "Geschätzte Kalorien: — kcal",
        sx_diary: "Trainingstagebuch", sx_notes: "Deine Notizen", sx_save: "Einheit speichern", sx_note_placeholder: "Fortschritte und Befinden...", sx_notes_saved: "Deine Notizen werden in diesem Browser gespeichert.",
        sx_objective: "Ziel dieser Stufe:", sx_objective_1: "die Bewegungen kontrolliert auszuführen und eine solide Basis aufzubauen, bevor du zur nächsten Stufe wechselst.",
        sx_objective_2: "Kraft, Hypertrophie, Muskelausdauer und Stabilität mit kontrollierter Technik entwickeln.",
        sx_objective_3: "komplexe Bewegungen stabil und kontrolliert auszuführen und ausreichend zu regenerieren. Opfere nicht die Technik, um Wiederholungen zu schaffen.",
        sx_pose_start: "Ausgangsposition der Übung", sx_pose_end: "Endposition der Übung",
        fx_1: '<span class="tag">ÜBUNG 01</span><h3>Kniebeuge zum Stuhl</h3><p class="exercise-meta">2 × 10–15 · Quadrizeps und Gesäß</p><p>Schiebe die Hüfte nach hinten und beuge die Knie, bis du eine stabile Sitzfläche leicht berührst. Drücke dich mit beiden Füßen wieder nach oben.</p>',
        fx_2: '<span class="tag">ÜBUNG 02</span><h3>Liegestütz an der Wand</h3><p class="exercise-meta">2 × 8–12 · Brust, Trizeps und Schultern</p><p>Stütze die Hände auf Brusthöhe an der Wand ab. Beuge die Ellbogen und bringe den Körper näher zur Wand. Drücke dich zurück in die Ausgangsposition.</p>',
        fx_3: '<span class="tag">ÜBUNG 03</span><h3>Unterstützter Rückwärtsausfallschritt</h3><p class="exercise-meta">2 × 8–10 je Seite · Gesäß und Oberschenkel</p><p>Setze einen Schritt zurück und beuge beide Knie kontrolliert. Nutze bei Bedarf eine stabile Stütze für das Gleichgewicht.</p>',
        fx_4: '<span class="tag">ÜBUNG 04</span><h3>Glute Bridge</h3><p class="exercise-meta">2 × 12–15 · Gesäß und hintere Oberschenkel</p><p>Hebe in Rückenlage mit gebeugten Knien die Hüfte an und spanne das Gesäß an. Senke langsam ab, ohne den unteren Rücken zu überstrecken.</p>',
        fx_5: '<span class="tag">ÜBUNG 05</span><h3>Selbstwiderstands-Rudern</h3><p class="exercise-meta">2 × 10–12 je Arm · Rücken und Arme</p><p class="exercise-illustration-note">Das Bild zeigt eine Variante mit fixiertem Handtuch; hier erzeugt die andere Hand den Widerstand.</p><p>Eine Hand gibt Widerstand, während der andere Arm den Ellbogen nach hinten zieht. Halte die Schultern tief und den Oberkörper ruhig.</p>',
        fx_6: '<span class="tag">ÜBUNG 06</span><h3>Wadenheben</h3><p class="exercise-meta">2 × 15–20 · Waden</p><p>Stelle dich auf die Zehenspitzen, halte kurz und senke die Fersen langsam ab. Nutze bei Bedarf eine Stütze für das Gleichgewicht.</p>',
        fx_7: '<span class="tag">ÜBUNG 07</span><h3>Dead Bug</h3><p class="exercise-meta">2 × 8 je Seite · Rumpf und Stabilität</p><p>Strecke in Rückenlage langsam den gegenüberliegenden Arm und das Bein aus. Halte das Becken stabil und kontrolliere den unteren Rücken.</p>',
        dx_1: '<span class="tag">ÜBUNG 01</span><h3>Kniebeuge mit langsamer Abwärtsbewegung</h3><p class="exercise-meta">3 × 10–15 · Quadrizeps und Gesäß</p><p>Senke dich in etwa drei Sekunden ab, lasse beide Füße fest am Boden und richte dich ohne Schwung auf. Kontrolliere die gesamte Bewegung.</p>',
        dx_2: '<span class="tag">ÜBUNG 02</span><h3>Liegestütz am Boden</h3><p class="exercise-meta">3 × 8–12 · Brust, Trizeps und Schultern</p><p>Halte Kopf, Becken und Fersen in einer Linie. Senke die Brust zum Boden und drücke dich kontrolliert hoch.</p>',
        dx_3: '<span class="tag">ÜBUNG 03</span><h3>Vollständiger Rückwärtsausfallschritt</h3><p class="exercise-meta">3 × 8–12 je Seite · Gesäß und Oberschenkel</p><p>Setze einen Schritt zurück und senke dich mit stabilem Oberkörper ab. Drücke dich vor allem mit dem vorderen Fuß wieder hoch.</p>',
        dx_4: '<span class="tag">ÜBUNG 04</span><h3>Einbeinige Glute Bridge</h3><p class="exercise-meta">3 × 8–12 je Seite · Gesäß und hintere Oberschenkel</p><p>Hebe ein Bein an und drücke die Hüfte mit dem anderen nach oben. Halte das Becken waagerecht und drehe den Oberkörper nicht.</p>',
        dx_5: '<span class="tag">ÜBUNG 05</span><h3>Selbstwiderstands-Rudern</h3><p class="exercise-meta">3 × 10–15 je Arm · Rücken und Arme</p><p class="exercise-illustration-note">Das Bild zeigt eine Variante mit fixiertem Handtuch; hier erzeugt die andere Hand den Widerstand.</p><p>Die gegenüberliegende Hand gibt gleichmäßigen Widerstand. Ziehe den Ellbogen zur Seite und kehre langsam zurück.</p>',
        dx_6: '<span class="tag">ÜBUNG 06</span><h3>Pike Push-up</h3><p class="exercise-meta">2 × 6–10 · Schultern und Trizeps</p><p>Bilde mit erhöhter Hüfte ein umgekehrtes V. Beuge die Ellbogen und senke den Kopf zwischen den Händen Richtung Boden.</p>',
        dx_7: '<span class="tag">ÜBUNG 07</span><h3>Seitstütz</h3><p class="exercise-meta">3 × 20–35 Sekunden je Seite · Schräge Bauchmuskeln und Stabilisatoren</p><p>Bringe Schulter, Becken und Knöchel in eine Linie. Hebe das Becken und halte die Position bei gleichmäßiger Atmung.</p>',
        dx_8: '<span class="tag">ÜBUNG 08</span><h3>Einbeiniges Wadenheben</h3><p class="exercise-meta">3 × 10–15 je Seite · Waden</p><p>Hebe und senke dich auf einem Bein und pausiere kurz oben. Nutze bei Bedarf eine leichte Stütze.</p>',
        ax_1: '<span class="tag">ÜBUNG 01</span><h3>Unterstützte einbeinige Kniebeuge</h3><p class="exercise-meta">3 × 6–10 je Seite · Quadrizeps und Gesäß</p><p>Nutze eine stabile Stütze. Senke dich auf einem Bein ab und halte das Knie in einer Linie mit dem Fuß. Richte dich ohne Schwung auf.</p>',
        ax_2: '<span class="tag">ÜBUNG 02</span><h3>Langsamer Liegestütz mit Pause</h3><p class="exercise-meta">3 × 8–15 · Brust, Trizeps und Schultern</p><p>Senke dich in drei Sekunden ab, pausiere kurz nahe am Boden und drücke dich mit ausgerichtetem Körper hoch.</p>',
        ax_3: '<span class="tag">ÜBUNG 03</span><h3>Ausfallschritt mit anderthalb Wiederholungen</h3><p class="exercise-meta">3 × 8–12 je Seite · Gesäß und Oberschenkel</p><p>Senke dich ab, richte dich halb auf, gehe wieder nach unten und richte dich vollständig auf. Das zählt als eine Wiederholung.</p>',
        ax_4: '<span class="tag">ÜBUNG 04</span><h3>Hamstring Walkout</h3><p class="exercise-meta">3 × 6–10 · Hintere Oberschenkel und Gesäß</p><p>Beginne in einer hohen Brücke. Setze mit den Fersen abwechselnd kleine Schritte vor und zurück und halte dabei das Becken angehoben.</p>',
        ax_5: '<span class="tag">ÜBUNG 05</span><h3>Selbstwiderstands-Rudern mit Halten</h3><p class="exercise-meta">3 × 12–15 je Arm · Rücken und Arme</p><p class="exercise-illustration-note">Das Bild zeigt eine Variante mit fixiertem Handtuch; hier erzeugt die andere Hand den Widerstand.</p><p>Ziehe den Ellbogen gegen den Widerstand der anderen Hand. Halte die Spannung zwei Sekunden und kehre langsam zurück.</p>',
        ax_6: '<span class="tag">ÜBUNG 06</span><h3>Vollständiger Pike Push-up</h3><p class="exercise-meta">3 × 6–10 · Schultern und Trizeps</p><p>Beuge aus dem umgekehrten V die Ellbogen und senke den Kopf zum Boden. Brich ab, wenn Handgelenke oder Schultern schmerzen.</p>',
        ax_7: '<span class="tag">ÜBUNG 07</span><h3>Hollow-Body-Halten</h3><p class="exercise-meta">3 × 20–40 Sekunden · Rumpf und Rumpfkontrolle</p><p>Ziehe in Rückenlage Rippen und Becken zueinander und hebe Schultern und Beine leicht an. Beuge die Knie, wenn der untere Rücken ins Hohlkreuz geht.</p>',
        ax_8: '<span class="tag">ÜBUNG 08</span><h3>Einbeiniges Wadenheben mit Pause</h3><p class="exercise-meta">3 × 12–20 je Seite · Waden</p><p>Stelle dich auf ein Bein, halte die obere Position zwei Sekunden und senke dich langsam ohne Schwung ab.</p>'
    },
    fr: {
        language_label: "Choisir la langue",
        nav_main_label: "Navigation principale",
        menu_open: "Ouvrir le menu",
        menu_close: "Fermer le menu",
        casa_kicker: "DEVELOPEX / ENTRAÎNEMENT FONCTIONNEL",
        casa_title: "SVILUPPO X",
        casa_subtitle: "CIRCUIT À DOMICILE",
        casa_lead: "Votre corps est votre premier outil d'entraînement.",
        casa_start_link: "COMMENCER LE CIRCUIT",
        casa_objective: "OBJECTIF",
        casa_objective_title: "FORCE. ENDURANCE. CONTRÔLE.",
        casa_objective_text: "Un entraînement complet pour développer la force, l'endurance et le contrôle musculaire grâce au poids du corps et à des accessoires facilement disponibles à domicile. Entraînez-vous partout, avec ou sans matériel.",
        casa_rounds: "TOURS TERMINÉS",
        casa_next_timer: "PROCHAIN MINUTEUR",
        casa_start: "COMMENCER LE CIRCUIT",
        casa_complete: "TERMINER LE TOUR",
        casa_calendar_tag: "ENREGISTREMENT JOURNALIER",
        casa_calendar_title: "CALENDRIER D'ENTRAÎNEMENT",
        casa_calendar_notice: "L'enregistrement n'est possible que pour aujourd'hui. Les jours passés restent consultables sans modification; les jours futurs sont inutilisables.",
        casa_calendar_training: "séances cette semaine",
        casa_calendar_recovery: "jours de récupération",
        casa_calendar_streak: "jours consécutifs",
        casa_calendar_register: "ENREGISTRER AUJOURD'HUI",
        casa_day_type: "Type de journée",
        casa_training: "Entraînement",
        casa_recovery: "Récupération",
        casa_duration: "Durée (minutes)",
        casa_effort: "Effort ressenti",
        casa_effort_light: "Léger",
        casa_effort_moderate: "Modéré",
        casa_effort_high: "Élevé",
        casa_effort_max: "Très élevé",
        casa_note: "Note",
        casa_note_placeholder: "Sensations, exercices ou récupération...",
        casa_save: "ENREGISTRER LA JOURNÉE",
        casa_remove: "SUPPRIMER L'ENREGISTREMENT",
        casa_warmup: "ÉCHAUFFEMENT",
        casa_main_circuit: "CIRCUIT PRINCIPAL",
        casa_core_circuit: "CIRCUIT ABDOMINAL",
        casa_recovery: "RÉCUPÉRATION ET RETOUR AU CALME",
        casa_recovery_day: "Récupération",
        x2_hero_kicker: "DEVELOPEX / HYPERTROPHIE",
        x2_hero_title: "3 JOURS EN SALLE",
        x2_hero_lead: "Programme d'hypertrophie pour athlète intermédiaire : barres, haltères, machines et câbles répartis sur trois séances durables.",
        x2_session_done: "Séance terminée",
        x2_days: "jours",
        x2_timer: "Minuteur",
        x2_start: "COMMENCER LA SÉANCE",
        x2_complete: "TERMINER LE JOUR",
        x2_calendar_notice: "La saisie est réservée aux comptes authentifiés. Vous ne pouvez modifier que la journée réelle d'aujourd'hui.",
        x2_calendar: "Calendrier",
        x2_previous_month: "Mois précédent",
        x2_next_month: "Mois suivant",
        x2_today: "AUJOURD'HUI",
        x2_guest_notice: "Connectez-vous ou créez un compte pour enregistrer vos journées.",
        x2_week_plan_tag: "PLAN HEBDOMADAIRE",
        x2_week_plan_title: "3 JOURNÉES",
        x2_week_plan_accent: "D'HYPERTROPHIE",
        x2_minutes: "minutes",
        x2_frequency: "fréquence",
        x2_day_a: "JOUR A", x2_day_a_title: "PECTORAUX · ÉPAULES · TRICEPS · QUADRICEPS",
        x2_day_b: "JOUR B", x2_day_b_title: "DOS · BICEPS · ISCHIO-JAMBIERS · FESSIERS",
        x2_day_c: "JOUR C", x2_day_c_title: "FULL BODY · RAPPELS MUSCULAIRES",
        x2_volume_tag: "ANALYSE DU VOLUME", x2_volume_title: "VOLUME", x2_volume_accent: "HEBDOMADAIRE",
        x2_warmup_title: "Échauffement", x2_progress_title: "Double progression", x2_recovery_title: "Récupération et technique", x2_errors_title: "Erreurs à éviter",
        x2_mon: "LUN", x2_tue: "MAR", x2_wed: "MER", x2_thu: "JEU", x2_fri: "VEN", x2_sat: "SAM", x2_sun: "DIM",
        x2_gallery_caption: "Programme d'entraînement en salle sur 3 jours",
        casa_motivational: "Pas besoin de salle, de gros équipements ou de conditions parfaites. Il faut de la régularité, de la discipline et l'envie de progresser. Le changement commence avec vous.",
        casa_motto: "SVILUPPO X DÉVELOPPE VOTRE POTENTIEL.",
        gallery_example: "Programme d'entraînement à domicile",
        about_short: "J'accompagne les personnes avec des programmes adaptés à leurs capacités, leurs objectifs et leurs progrès dans le temps.",
        about_sviluppox: "À côté du Personal Training, j'ai développé SviluppoX : un parcours numérique au poids du corps organisé en trois niveaux progressifs.",
        bmi_disclaimer: "Cette valeur est une référence approximative pour les débutants en salle. Le poids varie selon la masse musculaire : une personne entraînée peut sembler en surpoids selon le seul indice BMI.",
        bmi_motto: "Offrez à votre corps un moyen de commencer le sport, où que vous soyez.",
        bmi_under: "Sous la plage indicative", bmi_normal: "Plage normale indicative", bmi_over: "Surpoids indicatif", bmi_obesity: "Obésité indicative : demandez une évaluation professionnelle",
        casa_warm_arm: "Mouvements amples et contrôlés.", casa_warm_shoulder: "Levez les épaules puis ramenez-les vers l'arrière.", casa_warm_leg: "Alternez les jambes avec le buste stable.", casa_warm_march: "Gardez un rythme continu et posez doucement les pieds.", casa_warm_hip: "Faites de grands cercles sans forcer.", casa_warm_squat: "Descendez lentement en gardant les talons au sol.",
        plan_kicker: "MÉTHODOLOGIE DEVELOPEX", plan_title: "PLAN X", plan_lead: "Votre entraînement conçu pour vous.", plan_heading: "Je rédige un entraînement personnalisé pour vous.", plan_copy: "Je crée un programme personnalisé avec la méthodologie DevelopeX, adapté à vos objectifs, votre niveau et vos besoins.", plan_where_title: "OÙ VOUS VOUS ENTRAÎNEZ", plan_where: "À domicile, en extérieur ou en salle.", plan_start_title: "VOTRE POINT DE DÉPART", plan_start: "Niveau débutant, intermédiaire ou avancé.", plan_evolve_title: "COMMENT VOUS PROGRESSEZ", plan_evolve: "Une méthode construite par moi et adaptée à vos objectifs.", plan_trial: "ESSAI GRATUIT DE 6 MOIS", plan_trial_copy: "Commencez par me contacter, puis construisons ensemble la première étape.", plan_contact: "CONTACTEZ-MOI POUR VOTRE PLAN", bmi_tag: "CALCUL INDICATIF", bmi_title: "IMC DE DÉPART", bmi_intro: "Cette valeur fournit un repère de départ et ne remplace pas une évaluation professionnelle.", bmi_weight: "Poids (kg)", bmi_height: "Taille (cm)", bmi_calculate: "CALCULER L'IMC",
        faq_tag: "QUESTIONS FRÉQUENTES", faq_title: "COMMENCEZ AVEC CLARTÉ.", faq_q1: "Comment commencer un parcours de Personal Training?", faq_a1: "Utilisez le formulaire pour décrire vos objectifs et le service souhaité. La première étape consiste à définir ensemble votre point de départ, vos besoins et votre mode d'entraînement.", faq_q2: "Comment fonctionne SviluppoX?", faq_a2: "SviluppoX propose trois niveaux progressifs au poids du corps. Vous pouvez consulter les exercices, utiliser le minuteur, enregistrer les séances et suivre mesures et records depuis votre compte.", faq_q3: "Quel niveau choisir?", faq_a3: "Fondations convient aux débutants; Progression aux personnes déjà familières avec l'entraînement; Avancé exige davantage de force, de technique et de contrôle.", faq_q4: "Combien de fois s'entraîner par semaine?", faq_a4: "La fréquence doit correspondre à votre expérience, vos capacités et le temps disponible. Dans SviluppoX, vous pouvez définir votre objectif hebdomadaire.", faq_q5: "Le matériel est-il nécessaire?", faq_a5: "Beaucoup de programmes utilisent le poids du corps et peuvent être adaptés à domicile, en extérieur ou en salle. Chaque fiche indique les équipements ou supports utiles.",
        privacy_tag: "INFORMATION CONFIDENTIALITÉ",
        privacy_title: "Confidentialité et données personnelles",
        privacy_intro: "Cette notice décrit le traitement des données effectué sur le site DevelopeX. Les bases juridiques, les finalités détaillées et les durées de conservation doivent être vérifiées avant publication définitive.",
        privacy_account_title: "Données du compte",
        privacy_account_text: "DevelopeX utilise Supabase pour l'authentification, les sessions et les données personnelles. E-mail, nom d'utilisateur et données de profil sont accessibles uniquement à l'utilisateur autorisé et protégés par les règles RLS.",
        privacy_measures_title: "Mesures et records",
        privacy_measures_text: "Poids, mensurations, records personnels, entraînements et notes sont associés à l'identité du compte. Ces données ne sont pas utilisées à des fins publicitaires ou analytiques.",
        privacy_rights_title: "Droits de l'utilisateur",
        privacy_rights_text: "Le système permet l'exportation des données du calendrier et la suppression du compte via la procédure dédiée. Vous pouvez demander une rectification ou des informations via les coordonnées publiées sur le site.",
        privacy_cookies_title: "Cookies et stockage local",
        privacy_cookies_text: "Le site n'utilise pas de cookies publicitaires ni d'outils d'analytics. Le stockage local et les sessions Supabase servent à la langue, aux préférences et à l'authentification. Le service worker peut conserver des fichiers statiques pour le mode hors ligne.",
        privacy_contact_title: "Contact",
        privacy_contact_text: "Pour toute demande concernant les données personnelles, utilisez les coordonnées publiées sur la page d'accueil. Cette page ne remplace pas un conseil juridique.",
        privacy_back: "Retour à la page d'accueil",
        dashboard_kicker: "SVILUPPOX · ESPACE PERSONNEL",
        dashboard_title: "MON PARCOURS",
        dashboard_greeting: "Connectez-vous pour consulter vos données.",
        dashboard_account: "Mon compte",
        dashboard_export: "Exporter les données",
        dashboard_completed: "Séances terminées",
        dashboard_weeks: "Semaines consécutives",
        dashboard_records: "Records personnels",
        dashboard_goal: "Objectif hebdomadaire",
        dashboard_next: "PROCHAINE ÉTAPE",
        dashboard_next_empty: "Aucune séance planifiée",
        dashboard_next_detail: "Programmez une séance depuis le calendrier SviluppoX.",
        dashboard_open_calendar: "Ouvrir le calendrier",
        dashboard_last: "DERNIÈRE SÉANCE",
        dashboard_last_empty: "Aucune séance terminée",
        dashboard_last_detail: "Votre historique apparaîtra ici après votre première séance enregistrée.",
        dashboard_level: "NIVEAU ACTIF",
        dashboard_level_empty: "Aucun niveau",
        dashboard_level_detail: "Choisissez entre Fondations, Progression et Avancé.",
        dashboard_explore: "Voir les niveaux",
        dashboard_progress: "PROGRÈS",
        dashboard_weekly: "Bilan hebdomadaire",
        dashboard_weekly_detail: "Terminez vos séances pour mettre à jour votre rythme hebdomadaire.",
        dashboard_paths: "NIVEAUX SVILUPPOX",
        dashboard_choose_level: "Choisissez votre niveau",
        dashboard_history: "HISTORIQUE",
        dashboard_history_title: "Activités récentes",
        dashboard_history_empty: "Aucune activité enregistrée.",
        dashboard_start: "Commencer",
        dashboard_foundation_desc: "Mouvements fondamentaux et construction de la base.",
        dashboard_progression_desc: "Force, technique, endurance et contrôle.",
        dashboard_advanced_desc: "Mouvements complexes et meilleur contrôle.",
        footer_follow: "Suivez-moi sur Instagram",
        footer_nav_label: "Navigation de pied de page",
        home_link_label: "Retour à l’accueil",
        logo_alt: "Logo spartiate DevelopeX",
        sx_meta_description: "SviluppoX est un programme progressif de musculation au poids du corps en trois niveaux, avec des exercices et des outils de séance.",
        sx_program_summary_kicker: "BILAN DU PROGRAMME",
        sx_program_summary_title: "VOTRE PROGRESSION TOTALE",
        sx_program_summary_description: "Enregistrez chaque séance terminée pour mettre à jour le total estimé des calories.",
        sx_total_calories: "Calories estimées",
        sx_completed_sessions: "Séances terminées",
        sx_meta_foundations: "SviluppoX Fondations : apprenez les mouvements de base au poids du corps et construisez une routine progressive.",
        sx_meta_progression: "DevelopeX Progression : consolidez votre technique, développez votre force et améliorez votre contrôle avec des exercices au poids du corps.",
        sx_meta_advanced: "DevelopeX Avancé : des variantes exigeantes au poids du corps pour travailler la force, la coordination et le contrôle.",
        sx_pose_start_label: "Départ",
        sx_pose_end_label: "Fin",
        sx_nav_foundations: "Fondations", sx_nav_progression: "Progression", sx_nav_advanced: "Avancé",
        sx_kicker: "Discipline · Régularité · Progression", sx_lead: "Votre corps. Votre parcours. Votre évolution.",
        sx_intro: "Une méthode d'entraînement au poids du corps, à pratiquer chez vous, en extérieur ou en salle.", sx_begin: "Commencer le parcours",
        sx_method_title: "Une méthode. Trois niveaux.", sx_method_intro: "Chaque niveau propose des exercices différents et une progression spécifique. Le nombre de répétitions n'est pas le seul élément qui change : le mouvement et le contrôle demandé évoluent aussi.",
        sx_foundation_title: "Fondations", sx_foundation_desc: "Construisez une base solide, apprenez les mouvements essentiels et installez une routine.",
        sx_progression_title: "Progression", sx_progression_desc: "Améliorez votre force et votre contrôle avec des variantes intermédiaires et davantage de volume.",
        sx_advanced_title: "Avancé", sx_advanced_desc: "Relevez le défi de mouvements plus complexes et développez le contrôle de votre corps.", sx_discover: "Découvrir le niveau",
        sx_awareness_title: "Entraînez-vous en conscience", sx_awareness_p1: "La progression repose sur la technique, la régularité et la récupération. Il n'est pas nécessaire de s'entraîner jusqu'à l'échec à chaque séance.",
        sx_awareness_p2: "Chaque séance comprend des outils pour gérer le repos, noter vos sensations et obtenir une estimation indicative des calories.",
        sx_principle: "Le principe de Sviluppo X :", sx_principle_text: "progresser graduellement tout en préservant la qualité du mouvement.",
        sx_level_1: "SVILUPPO X · NIVEAU 01", sx_level_2: "SVILUPPO X · NIVEAU 02", sx_level_3: "SVILUPPO X · NIVEAU 03",
        sx_level_tag_1: "NIVEAU 01", sx_level_tag_2: "NIVEAU 02", sx_level_tag_3: "NIVEAU 03",
        sx_title_1: "FONDATIONS", sx_title_2: "PROGRESSION", sx_title_3: "AVANCÉ",
        sx_lead_1: "Construisez vos bases. Apprenez à contrôler votre corps et installez une routine.",
        sx_lead_2: "Un programme total du corps pour la force, l’hypertrophie, l’endurance musculaire et la stabilité.",
        sx_lead_3: "Mettez votre force, votre coordination et votre contrôle à l'épreuve avec des mouvements plus complexes.",
        sx_schedule_1: "2–3 séances par semaine · 2 séries par exercice", sx_schedule_2: "3 × 12 · 13 exercices · 75–90 min", sx_schedule_3: "3 séances par semaine · 3 séries par exercice",
        sx_workout: "Échauffement et entraînement principal", sx_tools_title: "Calories et notes de séance", sx_timer: "Minuteur de repos", sx_seconds: "Secondes", sx_start: "Démarrer", sx_reset: "Réinitialiser", sx_ready: "Prêt",
        sx_calories: "Calories de cette séance", sx_weight: "Poids (kg)", sx_duration: "Durée (minutes)", sx_calculate: "Calculer", sx_calorie_estimate: "Calories estimées : — kcal",
        sx_diary: "Journal d'entraînement", sx_notes: "Vos notes", sx_save: "Enregistrer la séance", sx_note_placeholder: "Progrès et sensations...", sx_notes_saved: "Vos notes seront enregistrées dans ce navigateur.",
        sx_objective: "Objectif du niveau :", sx_objective_1: "apprendre à exécuter les mouvements avec contrôle et construire une base solide avant de passer au niveau suivant.",
        sx_objective_2: "développer la force, l’hypertrophie, l’endurance musculaire et la stabilité avec une technique contrôlée.",
        sx_objective_3: "réaliser des mouvements complexes avec stabilité, contrôle et récupération adaptée. Ne sacrifiez pas la technique pour terminer vos répétitions.",
        sx_pose_start: "Position de départ de l'exercice", sx_pose_end: "Position finale de l'exercice",
        fx_1: '<span class="tag">EXERCICE 01</span><h3>Squat vers une chaise</h3><p class="exercise-meta">2 × 10–15 · Quadriceps et fessiers</p><p>Reculez le bassin et pliez les genoux jusqu’à effleurer un siège stable. Remontez en poussant le sol avec les deux pieds.</p>',
        fx_2: '<span class="tag">EXERCICE 02</span><h3>Pompe au mur</h3><p class="exercise-meta">2 × 8–12 · Pectoraux, triceps et épaules</p><p>Placez les mains contre le mur à hauteur de poitrine. Pliez les coudes pour rapprocher le corps du mur, puis repoussez pour revenir au départ.</p>',
        fx_3: '<span class="tag">EXERCICE 03</span><h3>Fente arrière assistée</h3><p class="exercise-meta">2 × 8–10 de chaque côté · Fessiers et cuisses</p><p>Faites un pas en arrière et pliez les deux genoux de façon contrôlée. Utilisez un appui stable si nécessaire pour garder l’équilibre.</p>',
        fx_4: '<span class="tag">EXERCICE 04</span><h3>Pont fessier</h3><p class="exercise-meta">2 × 12–15 · Fessiers et ischio-jambiers</p><p>Allongé sur le dos, genoux fléchis, soulevez le bassin en contractant les fessiers. Redescendez lentement sans cambrer le bas du dos.</p>',
        fx_5: '<span class="tag">EXERCICE 05</span><h3>Rowing avec résistance de la main</h3><p class="exercise-meta">2 × 10–12 par bras · Dos et bras</p><p class="exercise-illustration-note">L’image montre une variante avec une serviette fixée ; ici, l’autre main crée la résistance.</p><p>Une main oppose une résistance pendant que l’autre bras tire le coude vers l’arrière. Gardez les épaules basses et le buste immobile.</p>',
        fx_6: '<span class="tag">EXERCICE 06</span><h3>Élévation des mollets</h3><p class="exercise-meta">2 × 15–20 · Mollets</p><p>Montez sur la pointe des pieds, marquez une courte pause puis abaissez lentement les talons. Utilisez un appui pour l’équilibre si besoin.</p>',
        fx_7: '<span class="tag">EXERCICE 07</span><h3>Dead bug</h3><p class="exercise-meta">2 × 8 de chaque côté · Sangle abdominale et stabilité</p><p>Allongé sur le dos, tendez lentement le bras et la jambe opposés. Gardez le bassin stable et contrôlez le bas du dos.</p>',
        dx_1: '<span class="tag">EXERCICE 01</span><h3>Squat avec descente lente</h3><p class="exercise-meta">3 × 10–15 · Quadriceps et fessiers</p><p>Descendez en environ trois secondes, gardez les pieds bien ancrés et remontez sans rebond. Contrôlez tout le mouvement.</p>',
        dx_2: '<span class="tag">EXERCICE 02</span><h3>Pompe au sol</h3><p class="exercise-meta">3 × 8–12 · Pectoraux, triceps et épaules</p><p>Gardez la tête, le bassin et les talons alignés. Descendez la poitrine vers le sol puis repoussez avec contrôle.</p>',
        dx_3: '<span class="tag">EXERCICE 03</span><h3>Fente arrière complète</h3><p class="exercise-meta">3 × 8–12 de chaque côté · Fessiers et cuisses</p><p>Faites un pas en arrière et descendez en gardant le buste stable. Remontez en poussant principalement avec le pied avant.</p>',
        dx_4: '<span class="tag">EXERCICE 04</span><h3>Pont fessier sur une jambe</h3><p class="exercise-meta">3 × 8–12 de chaque côté · Fessiers et ischio-jambiers</p><p>Levez une jambe et poussez le bassin vers le haut avec l’autre. Gardez le bassin horizontal et évitez de tourner le buste.</p>',
        dx_5: '<span class="tag">EXERCICE 05</span><h3>Rowing avec résistance de la main</h3><p class="exercise-meta">3 × 10–15 par bras · Dos et bras</p><p class="exercise-illustration-note">L’image montre une variante avec une serviette fixée ; ici, l’autre main crée la résistance.</p><p>La main opposée exerce une résistance continue. Tirez le coude vers le flanc puis revenez lentement.</p>',
        dx_6: '<span class="tag">EXERCICE 06</span><h3>Pompe pike</h3><p class="exercise-meta">2 × 6–10 · Épaules et triceps</p><p>Formez un V inversé avec le bassin haut. Pliez les coudes en dirigeant la tête vers le sol, entre les mains.</p>',
        dx_7: '<span class="tag">EXERCICE 07</span><h3>Gainage latéral</h3><p class="exercise-meta">3 × 20–35 secondes de chaque côté · Obliques et muscles stabilisateurs</p><p>Alignez l’épaule, le bassin et les chevilles. Soulevez le bassin et maintenez la position en respirant régulièrement.</p>',
        dx_8: '<span class="tag">EXERCICE 08</span><h3>Élévation des mollets sur une jambe</h3><p class="exercise-meta">3 × 10–15 de chaque côté · Mollets</p><p>Montez et descendez sur une jambe avec une courte pause en haut. Utilisez un appui léger si nécessaire.</p>',
        ax_1: '<span class="tag">EXERCICE 01</span><h3>Pistol squat assisté</h3><p class="exercise-meta">3 × 6–10 de chaque côté · Quadriceps et fessiers</p><p>Utilisez un appui stable. Descendez sur une jambe en gardant le genou aligné avec le pied. Remontez sans élan.</p>',
        ax_2: '<span class="tag">EXERCICE 02</span><h3>Pompe lente avec pause</h3><p class="exercise-meta">3 × 8–15 · Pectoraux, triceps et épaules</p><p>Descendez en trois secondes, faites une courte pause près du sol puis remontez en gardant le corps aligné.</p>',
        ax_3: '<span class="tag">EXERCICE 03</span><h3>Fente avec répétition et demie</h3><p class="exercise-meta">3 × 8–12 de chaque côté · Fessiers et cuisses</p><p>Descendez, remontez à mi-hauteur, redescendez puis remontez complètement. Cela compte pour une répétition.</p>',
        ax_4: '<span class="tag">EXERCICE 04</span><h3>Hamstring walkout</h3><p class="exercise-meta">3 × 6–10 · Ischio-jambiers et fessiers</p><p>Partez d’un pont haut. Faites de petits pas alternés avec les talons pour les éloigner puis les rapprocher, en gardant le bassin levé.</p>',
        ax_5: '<span class="tag">EXERCICE 05</span><h3>Rowing avec résistance et maintien</h3><p class="exercise-meta">3 × 12–15 par bras · Dos et bras</p><p class="exercise-illustration-note">L’image montre une variante avec une serviette fixée ; ici, l’autre main crée la résistance.</p><p>Tirez le coude contre la résistance de la main opposée. Maintenez la contraction deux secondes avant de revenir lentement.</p>',
        ax_6: '<span class="tag">EXERCICE 06</span><h3>Pompe pike complète</h3><p class="exercise-meta">3 × 6–10 · Épaules et triceps</p><p>Depuis un V inversé, pliez les coudes et dirigez la tête vers le sol. Arrêtez en cas de douleur aux poignets ou aux épaules.</p>',
        ax_7: '<span class="tag">EXERCICE 07</span><h3>Hollow body hold</h3><p class="exercise-meta">3 × 20–40 secondes · Sangle abdominale et contrôle du tronc</p><p>Allongé sur le dos, rapprochez les côtes et le bassin puis levez légèrement les épaules et les jambes. Pliez les genoux si le bas du dos se cambre.</p>',
        ax_8: '<span class="tag">EXERCICE 08</span><h3>Élévation des mollets sur une jambe avec pause</h3><p class="exercise-meta">3 × 12–20 de chaque côté · Mollets</p><p>Montez sur une jambe, maintenez la position haute deux secondes puis redescendez lentement sans rebond.</p>'
    }
};


function getLanguageDictionary(language = document.documentElement.lang) {
    const selectedLanguage = translations[language] ? language : "it";

    return {
        ...translations[selectedLanguage],
        ...trainingTranslations[selectedLanguage]
    };
}


/* =========================================
   7. APPLICA LE TRADUZIONI
========================================= */

function setLanguage(language) {
    const selectedLanguage = translations[language] ? language : "it";
    const dictionary = getLanguageDictionary(selectedLanguage);

    document.documentElement.lang = selectedLanguage;
    const pageTitleKey = document.body.dataset.pageTitle;
    const dashboardTitle = document.body.classList.contains("dashboard-page")
        ? "Il mio percorso | DevelopeX"
        : "";
    document.title = dashboardTitle || dictionary[pageTitleKey] || (pageTitleKey ? dictionary.page_title : document.title) || "Personal Trainer | Danilo";

    // Testi HTML.
    document.querySelectorAll("[data-i18n]").forEach((element) => {
        const key = element.dataset.i18n;

        if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
            element.textContent = dictionary[key];
        }
    });

    // Placeholder.
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
        const key = element.dataset.i18nPlaceholder;

        if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
            element.placeholder = dictionary[key];
        }
    });

    // Aggiorna gli attributi alt delle immagini.
    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
        const key = element.dataset.i18nAlt;

        if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
            element.alt = dictionary[key];
        }
    });

    // Aggiorna i titoli accessibili.
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
        const key = element.dataset.i18nAriaLabel;

        if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
            element.setAttribute("aria-label", dictionary[key]);
        }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
        const key = element.dataset.i18nHtml;

        if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
            element.innerHTML = dictionary[key];
        }
    });

    document.querySelectorAll(".exercise-pose[role='img']").forEach((element) => {
        const captionKey = element.classList.contains("pose-start")
            ? "sx_pose_start_label"
            : "sx_pose_end_label";
        const caption = element.querySelector("figcaption");
        const exerciseTitle = element.closest(".exercise")?.querySelector("h3")?.textContent;

        if (caption) caption.textContent = dictionary[captionKey];
        element.setAttribute(
            "aria-label",
            [exerciseTitle, dictionary[captionKey]].filter(Boolean).join(": ")
        );
    });

    document.querySelectorAll("[data-i18n-content]").forEach((element) => {
        const key = element.dataset.i18nContent;

        if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
            element.setAttribute("content", dictionary[key]);
        }
    });

    if (languageSelect) {
        languageSelect.value = selectedLanguage;
    }

    if (menuToggle) {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? dictionary.menu_close : dictionary.menu_open
        );
    }

    try {
        localStorage.setItem("preferred-language", selectedLanguage);
    } catch (error) {
        // La traduzione funziona anche senza localStorage.
    }

    if (formFeedback?.dataset.state) {
        formFeedback.textContent = dictionary[`form_${formFeedback.dataset.state}`] || "";
    }

    document.dispatchEvent(new Event("developex:languagechange"));
}

if (languageSelect) {
    languageSelect.addEventListener("change", (event) => {
        setLanguage(event.target.value);
    });
}

// Ripristina la lingua scelta precedentemente.
let preferredLanguage = "it";

try {
    preferredLanguage =
        localStorage.getItem("preferred-language") || "it";
} catch (error) {
    // Italiano come lingua predefinita.
}

setLanguage(preferredLanguage);


/* =========================================
   8. LINK INSTAGRAM AUTOMATICO
========================================= */

function configureSocialLinks() {
    const username = SITE_CONFIG.instagram.trim().replace(/^@/, "");

    const instagramLinks = [
        document.querySelector("#contact-instagram"),
        document.querySelector("#contact-instagram-link"),
        document.querySelector("#footer-instagram")
    ];

    const validUsername = /^[A-Za-z0-9._]{1,30}$/.test(username);

    instagramLinks.forEach((link) => {
        if (!link) return;

        if (validUsername) {
            link.href = `https://www.instagram.com/${username}/`;
            link.hidden = false;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        } else {
            link.hidden = true;
            link.removeAttribute("href");
        }
    });
}

configureSocialLinks();


/* =========================================
   9. MODULO CONTATTI — INVIO TRAMITE EMAIL
========================================= */

if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("/sw.js").catch(() => {});
    });
}

if (contactForm) {
    const submitButton = contactForm.querySelector('[type="submit"]');
    let isSubmitting = false;

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (isSubmitting || !contactForm.reportValidity()) return;

        const currentLanguage = languageSelect?.value || "it";
        const dictionary = translations[currentLanguage] || translations.it;

        isSubmitting = true;
        if (submitButton) submitButton.disabled = true;
        if (formFeedback) {
            formFeedback.dataset.state = "sending";
            formFeedback.textContent = dictionary.form_sending;
        }

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
                    Accept: "application/json"
                },
                body: new URLSearchParams(new FormData(contactForm))
            });
            const result = await response.json().catch(() => null);

            if (!response.ok || !result?.success) {
                throw new Error("Contact form submission failed");
            }

            contactForm.reset();
            if (formFeedback) {
                formFeedback.dataset.state = "success";
                formFeedback.textContent = dictionary.form_success;
            }
        } catch (error) {
            if (formFeedback) {
                formFeedback.dataset.state = "error";
                formFeedback.textContent = dictionary.form_error;
            }
        } finally {
            isSubmitting = false;
            if (submitButton) submitButton.disabled = false;
        }
    });
}
