(function () {
  "use strict";

  const movement = (image, home, outdoor, gym) => ({
    image,
    variants: { home, outdoor, gym }
  });

  const movements = {
    "wall-push": movement("wall-push-up",
      ["Push-up al muro", "Parete libera e stabile"],
      ["Push-up al muro o su un muretto stabile", "Parete o muretto verificato"],
      ["Push-up al muro oppure chest press leggera", "Parete libera o macchina regolata"]),
    "knee-push": movement("push-up",
      ["Push-up sulle ginocchia", "Tappetino"],
      ["Push-up sulle ginocchia", "Tappetino opzionale"],
      ["Push-up sulle ginocchia o chest press leggera", "Tappetino o macchina"]),
    "floor-press": movement("push-up",
      ["Spinte da terra con bottiglie", "Bottiglie chiuse e tappetino"],
      ["Spinte da terra con zaino leggero", "Zaino chiuso e tappetino opzionale"],
      ["Distensioni con manubri da terra", "Manubri e tappetino"]),
    "push-up": movement("push-up",
      ["Push-up classici", "Tappetino opzionale"],
      ["Push-up classici", "Peso corporeo"],
      ["Push-up classici o chest press", "Peso corporeo o macchina"]),
    "close-push": movement("push-up",
      ["Push-up a presa stretta", "Tappetino opzionale"],
      ["Push-up a presa stretta", "Peso corporeo"],
      ["Push-up a presa stretta o chest press stretta", "Peso corporeo o macchina"]),
    "loaded-press": movement("push-up",
      ["Spinte da terra con zaino", "Zaino leggero ben chiuso e tappetino"],
      ["Spinte da terra con zaino", "Zaino ben chiuso e tappetino opzionale"],
      ["Distensioni con manubri da terra", "Manubri e tappetino"]),
    "decline-push": movement("push-up",
      ["Push-up con piedi su un rialzo basso", "Sedia o gradino stabile"],
      ["Push-up con piedi su una panchina stabile", "Panchina verificata"],
      ["Push-up declinati o chest press", "Panca stabile o macchina"]),
    "pause-push": movement("push-up",
      ["Push-up con pausa di 2 secondi", "Tappetino opzionale"],
      ["Push-up con pausa di 2 secondi", "Peso corporeo"],
      ["Push-up con pausa o chest press controllata", "Peso corporeo o macchina"]),
    "weighted-press": movement("push-up",
      ["Spinte da terra con zaino caricato", "Zaino chiuso, carico leggero e tappetino"],
      ["Spinte da terra con zaino caricato", "Zaino ben chiuso e tappetino opzionale"],
      ["Distensioni con manubri su panca", "Manubri e panca regolata"]),

    "self-row": movement("towel-row",
      ["Remata auto-resistita con asciugamano", "Asciugamano integro; nessun ancoraggio"],
      ["Remata auto-resistita con asciugamano", "Asciugamano integro; nessun ancoraggio"],
      ["Rematore alla macchina con carico leggero", "Macchina regolata"]),
    "prone-w": movement("towel-row",
      ["Aperture prone a W", "Tappetino"],
      ["Aperture prone a W", "Tappetino opzionale"],
      ["Aperture prone a W o reverse fly leggeri", "Tappetino o manubri leggeri"]),
    "snow-angel": movement("towel-row",
      ["Angelo inverso da prono", "Tappetino"],
      ["Angelo inverso da prono", "Tappetino opzionale"],
      ["Angelo inverso da prono ai cavi leggeri", "Tappetino o cavi regolati"]),
    "bent-row": movement("towel-row",
      ["Rematore piegato con bottiglie", "Bottiglie ben chiuse"],
      ["Rematore piegato con zaino", "Zaino chiuso e carico moderato"],
      ["Rematore con manubri", "Manubri e schiena neutra"]),
    "towel-row": movement("towel-row",
      ["Remata auto-resistita con asciugamano", "Asciugamano integro; nessun ancoraggio"],
      ["Rematore con elastico", "Elastico integro e fissato a supporto idoneo"],
      ["Rematore seduto al cavo", "Cavo e fermo regolati"]),
    "swimmer": movement("towel-row",
      ["Nuotatore da prono", "Tappetino"],
      ["Nuotatore da prono", "Tappetino opzionale"],
      ["Nuotatore da prono o pulley leggero", "Tappetino o macchina"]),
    "loaded-row": movement("towel-row",
      ["Rematore piegato con zaino", "Zaino ben chiuso e carico controllato"],
      ["Rematore piegato con zaino", "Zaino ben chiuso e carico controllato"],
      ["Rematore con bilanciere o manubri", "Carico adatto e schiena neutra"]),
    "one-arm-row": movement("towel-row",
      ["Rematore a un braccio con zaino", "Zaino ben chiuso; appoggio stabile"],
      ["Rematore a un braccio con zaino", "Zaino ben chiuso; panchina stabile opzionale"],
      ["Rematore a un braccio con manubrio", "Manubrio e panca stabile"]),
    "ytw": movement("towel-row",
      ["Sequenza prona Y-T-W", "Tappetino"],
      ["Sequenza prona Y-T-W", "Tappetino opzionale"],
      ["Sequenza prona Y-T-W o cavi leggeri", "Tappetino o cavi regolati"]),

    "scapular": movement("pike-push-up",
      ["Push-up scapolare al muro", "Parete stabile"],
      ["Push-up scapolare al muro", "Parete stabile"],
      ["Push-up scapolare o shoulder press leggera", "Parete o macchina"]),
    "seated-press": movement("pike-push-up",
      ["Spinte sopra la testa da seduto", "Bottiglie chiuse e sedia stabile"],
      ["Spinte sopra la testa", "Bottiglie o zaino ben chiuso"],
      ["Shoulder press con manubri", "Manubri e panca stabile"]),
    "lateral-raise": movement("pike-push-up",
      ["Alzate laterali", "Bottiglie piccole o senza carico"],
      ["Alzate laterali", "Bottiglie piccole o senza carico"],
      ["Alzate laterali ai cavi o con manubri", "Cavi regolati o manubri leggeri"]),
    "pike": movement("pike-push-up",
      ["Push-up a V (pike)", "Tappetino opzionale"],
      ["Push-up a V (pike)", "Peso corporeo"],
      ["Push-up a V o shoulder press leggera", "Peso corporeo o manubri"]),
    "elevated-pike": movement("pike-push-up",
      ["Pike push-up con mani su rialzo stabile", "Panca bassa stabile"],
      ["Pike push-up con mani su panchina stabile", "Panchina verificata"],
      ["Pike push-up o shoulder press", "Panca stabile o manubri"]),
    "bottle-raise": movement("pike-push-up",
      ["Alzate laterali controllate", "Bottiglie chiuse e leggere"],
      ["Alzate laterali controllate", "Bottiglie o elastico integro"],
      ["Alzate laterali ai cavi", "Cavi regolati e carico leggero"]),
    "decline-pike": movement("pike-push-up",
      ["Pike push-up con piedi rialzati", "Sedia o gradino stabile"],
      ["Pike push-up con piedi su panchina", "Panchina verificata"],
      ["Pike push-up declinato o shoulder press", "Appoggio stabile o manubri"]),
    "paused-pike": movement("pike-push-up",
      ["Pike push-up con pausa di 2 secondi", "Tappetino opzionale"],
      ["Pike push-up con pausa di 2 secondi", "Peso corporeo"],
      ["Pike push-up controllato o shoulder press", "Peso corporeo o manubri"]),
    "loaded-overhead": movement("pike-push-up",
      ["Spinte sopra la testa con zaino", "Zaino leggero ben chiuso"],
      ["Spinte sopra la testa con zaino", "Zaino ben chiuso e carico controllato"],
      ["Shoulder press con manubri", "Manubri e panca stabile"]),

    "towel-curl": movement("towel-row",
      ["Curl auto-resistito con asciugamano", "Asciugamano integro; nessun ancoraggio"],
      ["Curl auto-resistito con asciugamano", "Asciugamano integro; nessun ancoraggio"],
      ["Curl al cavo con carico leggero", "Cavo e fermo regolati"]),
    "bottle-curl": movement("towel-row",
      ["Curl con bottiglie", "Bottiglie chiuse e leggere"],
      ["Curl con bottiglie o zaino", "Bottiglie chiuse o zaino integro"],
      ["Curl con manubri", "Manubri leggeri"]),
    "backpack-curl": movement("towel-row",
      ["Curl con zaino", "Zaino chiuso e presa sicura"],
      ["Curl con zaino", "Zaino chiuso e presa sicura"],
      ["Curl con manubri o al cavo", "Manubri o cavo regolato"]),
    "supinated-curl": movement("towel-row",
      ["Curl supinato con bottiglie", "Bottiglie chiuse e leggere"],
      ["Curl supinato con bottiglie", "Bottiglie chiuse o elastico integro"],
      ["Curl supinato con manubri", "Manubri leggeri"]),
    "hammer-curl": movement("towel-row",
      ["Curl a martello con bottiglie", "Bottiglie chiuse e leggere"],
      ["Curl a martello con bottiglie", "Bottiglie chiuse e presa salda"],
      ["Curl a martello con manubri", "Manubri leggeri"]),
    "concentration-curl": movement("towel-row",
      ["Curl concentrato da seduto", "Bottiglia o zaino leggero e sedia stabile"],
      ["Curl concentrato da seduto", "Bottiglia o zaino leggero e seduta stabile"],
      ["Curl concentrato con manubrio", "Manubrio e panca stabile"]),
    "slow-curl": movement("towel-row",
      ["Curl con discesa lenta di 3 secondi", "Bottiglie o zaino chiuso"],
      ["Curl con discesa lenta di 3 secondi", "Bottiglie o zaino chiuso"],
      ["Curl con discesa lenta", "Manubri o cavo regolato"]),
    "alternating-curl": movement("towel-row",
      ["Curl alternato controllato", "Bottiglie chiuse o zaino"],
      ["Curl alternato controllato", "Bottiglie o zaino ben chiuso"],
      ["Curl alternato con manubri", "Manubri leggeri"]),
    "incline-curl": movement("towel-row",
      ["Curl seduto con braccio appoggiato", "Bottiglia leggera e sedia stabile"],
      ["Curl seduto con braccio appoggiato", "Bottiglia e seduta stabile"],
      ["Curl su panca inclinata", "Panca regolata e manubri"]),

    "wall-close": movement("wall-push-up",
      ["Push-up stretto al muro", "Parete libera e stabile"],
      ["Push-up stretto al muro", "Parete stabile"],
      ["Push-down al cavo leggero", "Cavo regolato"]),
    "knee-close": movement("push-up",
      ["Push-up stretto sulle ginocchia", "Tappetino"],
      ["Push-up stretto sulle ginocchia", "Tappetino opzionale"],
      ["Push-up stretto o push-down", "Peso corporeo o cavo regolato"]),
    "overhead-extension": movement("push-up",
      ["Estensioni sopra la testa", "Bottiglia singola ben chiusa"],
      ["Estensioni sopra la testa", "Bottiglia o zaino leggero ben chiuso"],
      ["Estensioni al cavo sopra la testa", "Cavo regolato"]),
    "bottle-skullcrusher": movement("push-up",
      ["Estensioni tricipiti da terra", "Bottiglie leggere e tappetino"],
      ["Estensioni tricipiti da terra", "Bottiglie o zaino leggero"],
      ["French press con manubri", "Manubri leggeri e panca"]),
    "diamond-knee": movement("push-up",
      ["Push-up a diamante sulle ginocchia", "Tappetino"],
      ["Push-up a diamante sulle ginocchia", "Tappetino opzionale"],
      ["Push-down al cavo o push-up a diamante", "Cavo regolato o peso corporeo"]),
    "diamond-push": movement("push-up",
      ["Push-up a diamante", "Tappetino opzionale"],
      ["Push-up a diamante", "Peso corporeo"],
      ["Push-up a diamante o push-down", "Peso corporeo o cavo regolato"]),
    "loaded-extension": movement("push-up",
      ["Estensioni sopra la testa con zaino", "Zaino leggero, chiuso e impugnabile"],
      ["Estensioni sopra la testa con zaino", "Zaino chiuso e presa sicura"],
      ["Estensioni al cavo o con manubrio", "Cavo regolato o manubrio"]),
    "elevated-close": movement("push-up",
      ["Push-up stretto con piedi rialzati", "Gradino o panca stabile"],
      ["Push-up stretto con piedi rialzati", "Panchina verificata"],
      ["Push-up stretto declinato o push-down", "Panca stabile o cavo"]),

    "deadbug": movement("dead-bug",
      ["Dead bug", "Tappetino"],
      ["Dead bug", "Tappetino opzionale"],
      ["Dead bug o crunch al cavo leggero", "Tappetino o cavo regolato"]),
    "knee-plank": movement("knee-plank",
      ["Plank sulle ginocchia", "Tappetino"],
      ["Plank sulle ginocchia", "Tappetino opzionale"],
      ["Plank sulle ginocchia o plank", "Tappetino"]),
    "crunch": movement("hollow-body-hold",
      ["Crunch corto controllato", "Tappetino"],
      ["Crunch corto controllato", "Tappetino opzionale"],
      ["Crunch controllato o crunch al cavo", "Tappetino o cavo regolato"]),
    "plank": movement("plank",
      ["Plank frontale", "Tappetino opzionale"],
      ["Plank frontale", "Peso corporeo"],
      ["Plank frontale o rollout assistito", "Tappetino o ruota addominale"]),
    "sideplank": movement("side-plank",
      ["Plank laterale", "Tappetino"],
      ["Plank laterale", "Tappetino opzionale"],
      ["Plank laterale o al cavo", "Tappetino o cavo regolato"]),
    "hollow": movement("hollow-body-hold",
      ["Hollow hold", "Tappetino"],
      ["Hollow hold", "Tappetino opzionale"],
      ["Hollow hold o rollout", "Tappetino o ruota addominale"]),
    "leg-raise": movement("dead-bug",
      ["Sollevamento gambe da supino", "Tappetino"],
      ["Sollevamento gambe da supino", "Tappetino opzionale"],
      ["Sollevamento gambe alla sbarra o da supino", "Sbarra stabile opzionale o tappetino"]),
    "bicycle": movement("dead-bug",
      ["Bicycle crunch lento", "Tappetino"],
      ["Bicycle crunch lento", "Tappetino opzionale"],
      ["Bicycle crunch controllato", "Tappetino"]),
    "hollow-rock": movement("hollow-body-rock",
      ["Hollow body hold con tenuta", "Tappetino"],
      ["Hollow body hold con tenuta", "Tappetino opzionale"],
      ["Hollow rock o hollow hold", "Tappetino"]),

    "sit-stand": movement("bodyweight-squat",
      ["Alzata da sedia", "Sedia stabile appoggiata al muro"],
      ["Alzata da panchina", "Panchina stabile verificata"],
      ["Squat a corpo libero o leg press leggera", "Peso corporeo o macchina regolata"]),
    "bridge": movement("glute-bridge",
      ["Ponte glutei", "Tappetino"],
      ["Ponte glutei", "Tappetino opzionale"],
      ["Hip thrust a corpo libero", "Panca stabile e tappetino"]),
    "calf": movement("calf-raises",
      ["Sollevamenti sui polpacci", "Appoggio stabile opzionale"],
      ["Sollevamenti sui polpacci", "Gradino stabile opzionale"],
      ["Calf raise alla macchina o a corpo libero", "Macchina regolata o pavimento"]),
    "squat": movement("bodyweight-squat",
      ["Squat a corpo libero", "Peso corporeo"],
      ["Squat a corpo libero", "Peso corporeo"],
      ["Squat a corpo libero o leg press", "Peso corporeo o macchina regolata"]),
    "lunge": movement("reverse-lunge",
      ["Affondo indietro", "Peso corporeo"],
      ["Affondo indietro", "Peso corporeo"],
      ["Affondo indietro con manubri leggeri", "Peso corporeo o manubri"]),
    "single-bridge": movement("single-leg-glute-bridge",
      ["Ponte glutei a una gamba", "Tappetino"],
      ["Ponte glutei a una gamba", "Tappetino opzionale"],
      ["Hip thrust a una gamba", "Panca stabile e tappetino"]),
    "pistol": movement("pistol-squat",
      ["Squat a una gamba verso sedia", "Sedia stabile appoggiata al muro"],
      ["Squat a una gamba verso panchina", "Panchina stabile verificata"],
      ["Squat a una gamba assistito", "Palo stabile o supporto idoneo"]),
    "split-squat": movement("reverse-lunge",
      ["Split squat con piede posteriore a terra", "Peso corporeo"],
      ["Split squat con piede posteriore a terra", "Peso corporeo"],
      ["Bulgarian split squat", "Panca stabile e manubri facoltativi"]),
    "walkout": movement("hamstring-walkout",
      ["Camminata dei talloni da ponte", "Tappetino"],
      ["Camminata dei talloni da ponte", "Tappetino opzionale"],
      ["Leg curl alla macchina o walkout", "Macchina regolata o tappetino"])
  };

  const exercise = (name, movementId, dose, technique, easier, harder) => ({
    name,
    movementId,
    dose,
    technique,
    easier,
    harder
  });

  const groups = [
    {
      id: "chest", name: "Petto", plans: {
        beginner: [
          exercise("Push-up al muro", "wall-push", "10 ripetizioni", "Mani alla larghezza delle spalle; piega i gomiti avvicinando il petto alla parete e spingi senza inarcare la schiena.", "Avvicinati alla parete.", "Allontana gradualmente i piedi."),
          exercise("Push-up sulle ginocchia", "knee-push", "8 ripetizioni", "Mantieni una linea stabile da ginocchia a testa, addome attivo e gomiti inclinati; scendi solo fin dove controlli il movimento.", "Riduci la discesa.", "Esegui il push-up classico."),
          exercise("Spinte da terra", "floor-press", "12 ripetizioni", "Da sdraiato, gomiti appoggiati vicino al busto; spingi i carichi sopra il petto e abbassali lentamente senza rimbalzi.", "Usa carichi molto leggeri.", "Aumenta poco il carico mantenendo il controllo.")
        ],
        intermediate: [
          exercise("Push-up classici", "push-up", "12 ripetizioni", "Corpo in linea, mani sotto le spalle; scendi con controllo e spingi mantenendo addome e glutei attivi.", "Appoggia le ginocchia.", "Aggiungi una pausa controllata in basso."),
          exercise("Push-up a presa stretta", "close-push", "10 ripetizioni", "Avvicina le mani senza forzare i polsi; tieni i gomiti vicini al busto e interrompi se perdi l'allineamento.", "Allarga leggermente le mani.", "Rallenta la fase di discesa."),
          exercise("Spinte da terra con carico", "loaded-press", "12 ripetizioni", "Stabilizza il busto a terra e spingi il carico sopra il torace; usa solo uno zaino integro e ben chiuso.", "Riduci o togli il carico.", "Aumenta il carico in piccoli passi.")
        ],
        advanced: [
          exercise("Push-up con piedi rialzati", "decline-push", "12 ripetizioni", "Usa un rialzo basso e stabile; mantieni il corpo allineato e scendi senza perdere il controllo delle spalle.", "Tieni i piedi a terra.", "Aumenta di poco l'altezza solo se stabile."),
          exercise("Push-up con pausa", "pause-push", "10 ripetizioni · pausa 2 s", "Scendi in modo controllato, mantieni due secondi vicino al fondo senza appoggiare il torace e risali con decisione.", "Riduci la pausa o appoggia le ginocchia.", "Prolunga la discesa a 3 secondi."),
          exercise("Spinte con carico", "weighted-press", "12 ripetizioni", "Su panca o a terra, mantieni i polsi in linea e il carico sotto controllo; chiedi assistenza se il peso è impegnativo.", "Usa carico leggero.", "Aumenta gradualmente il carico.")
        ]
      }
    },
    {
      id: "back", name: "Schiena", plans: {
        beginner: [
          exercise("Remata auto-resistita", "self-row", "10 per lato", "Con asciugamano tra le mani, crea una resistenza moderata tirando i gomiti indietro; non fissarlo a porte o supporti.", "Riduci la tensione.", "Aumenta gradualmente la resistenza delle braccia."),
          exercise("Aperture prone a W", "prone-w", "10 ripetizioni", "A pancia in giù, piega i gomiti a W e avvicina le scapole senza sollevare le spalle verso le orecchie.", "Riduci l'ampiezza.", "Mantieni ogni contrazione per 2 secondi."),
          exercise("Angelo inverso", "snow-angel", "8 ripetizioni", "A pancia in giù, muovi le braccia lentamente lungo un arco; mantieni collo neutro e addome leggermente attivo.", "Muovi le braccia solo in un arco comodo.", "Rallenta la discesa.")
        ],
        intermediate: [
          exercise("Rematore piegato", "bent-row", "12 ripetizioni", "Inclina il busto con schiena neutra, porta i gomiti verso le anche e abbassa i carichi senza oscillare.", "Usa bottiglie leggere.", "Aumenta moderatamente il carico."),
          exercise("Remata con elastico o asciugamano", "towel-row", "12 ripetizioni", "Tira i gomiti indietro stringendo le scapole; se usi un elastico, controlla che sia integro e fissato a un supporto idoneo.", "Usa minore resistenza.", "Aumenta la tensione mantenendo postura stabile."),
          exercise("Nuotatore da prono", "swimmer", "10 per lato", "Alterna braccio e gamba opposti con un piccolo sollevamento; non forzare la zona lombare.", "Solleva solo le braccia.", "Aggiungi una pausa breve in alto.")
        ],
        advanced: [
          exercise("Rematore con carico", "loaded-row", "12 ripetizioni", "Mantieni il busto stabile e la schiena neutra; evita slanci e appoggia il carico in sicurezza tra le serie.", "Riduci il carico.", "Aumenta gradualmente il peso o rallenta la discesa."),
          exercise("Rematore a un braccio", "one-arm-row", "10 per lato", "Appoggiati solo a una superficie stabile; tira il gomito verso il fianco senza ruotare il busto.", "Usa bottiglia leggera.", "Aumenta poco il carico mantenendo il busto fermo."),
          exercise("Sequenza prona Y-T-W", "ytw", "8 sequenze", "Da prono, solleva le braccia con ampiezza ridotta nelle forme Y, T e W; guida il gesto con le scapole.", "Esegui solo la forma W.", "Aggiungi una pausa di 2 secondi in ogni posizione.")
        ]
      }
    },
    {
      id: "shoulders", name: "Spalle", plans: {
        beginner: [
          exercise("Push-up scapolare al muro", "scapular", "10 ripetizioni", "Braccia distese al muro; avvicina e allontana le scapole senza piegare i gomiti.", "Riduci il movimento.", "Allontana i piedi dalla parete."),
          exercise("Spinte sopra la testa da seduto", "seated-press", "10 ripetizioni", "Siediti stabile, spingi i carichi sopra la testa senza inarcare la schiena e abbassa lentamente.", "Usa bottiglie vuote.", "Esegui in piedi mantenendo il busto fermo."),
          exercise("Alzate laterali", "lateral-raise", "12 ripetizioni", "Con gomiti morbidi, solleva le braccia fino a un'altezza confortevole; evita slanci e carichi eccessivi.", "Senza carico.", "Rallenta la discesa.")
        ],
        intermediate: [
          exercise("Push-up a V", "pike", "8 ripetizioni", "Forma una V con il bacino; piega i gomiti e porta la testa in avanti tra le mani, mantenendo il movimento controllato.", "Riduci la flessione.", "Aumenta gradualmente le ripetizioni."),
          exercise("Pike push-up con mani rialzate", "elevated-pike", "10 ripetizioni", "Appoggia le mani su una superficie stabile, bacino alto; piega i gomiti senza perdere il controllo del capo.", "Esegui a terra con ampiezza ridotta.", "Abbassa gradualmente il rialzo."),
          exercise("Alzate laterali controllate", "bottle-raise", "12 ripetizioni", "Solleva lateralmente fino a circa l'altezza delle spalle; mantieni il collo rilassato e il carico leggero.", "Riduci il carico o l'ampiezza.", "Aggiungi una pausa breve in alto.")
        ],
        advanced: [
          exercise("Pike push-up con piedi rialzati", "decline-pike", "8 ripetizioni", "Usa un appoggio sicuro, mantieni il bacino alto e abbassa la testa tra le mani senza collassare sulle spalle.", "Piedi a terra.", "Aumenta le ripetizioni senza perdere la forma."),
          exercise("Pike push-up con pausa", "paused-pike", "8 ripetizioni · pausa 2 s", "Scendi lentamente, fermati due secondi nella posizione più bassa controllabile e spingi senza inarcare la schiena.", "Elimina la pausa.", "Aumenta il tempo di discesa a 3 secondi."),
          exercise("Spinte sopra la testa con carico", "loaded-overhead", "10 ripetizioni", "Stabilizza addome e glutei, spingi sopra la testa senza compensare con la schiena; usa carichi gestibili.", "Riduci il carico.", "Aumenta gradualmente il carico.")
        ]
      }
    },
    {
      id: "biceps", name: "Bicipiti", plans: {
        beginner: [
          exercise("Curl auto-resistito", "towel-curl", "10 per braccio", "Fletti un braccio mentre l'altra mano oppone una resistenza leggera; mantieni il gomito vicino al fianco.", "Usa poca resistenza.", "Rallenta la fase di ritorno."),
          exercise("Curl con bottiglie", "bottle-curl", "12 ripetizioni", "Palmi in avanti, gomiti fermi; solleva senza oscillare e abbassa lentamente le bottiglie ben chiuse.", "Usa bottiglie più leggere.", "Aumenta leggermente il carico."),
          exercise("Curl con zaino leggero", "backpack-curl", "10 ripetizioni", "Impugna solo maniglie integre e solide; tieni i gomiti vicini al corpo e non usare uno zaino troppo carico.", "Usa bottiglie leggere.", "Aumenta poco il carico.")
        ],
        intermediate: [
          exercise("Curl supinato", "supinated-curl", "12 ripetizioni", "Ruota i palmi verso l'alto durante il curl; mantieni i gomiti vicini ai fianchi e il busto fermo.", "Riduci il carico.", "Rallenta la discesa a 3 secondi."),
          exercise("Curl a martello", "hammer-curl", "10 ripetizioni", "Mantieni i palmi uno di fronte all'altro, gomiti stabili e polsi neutri; evita slanci del busto.", "Usa bottiglie più leggere.", "Aumenta di poco la resistenza."),
          exercise("Curl concentrato", "concentration-curl", "10 per lato", "Da seduto su appoggio stabile, sostieni il gomito sulla coscia e muovi l'avambraccio senza ruotare il busto.", "Riduci il carico.", "Controlla la discesa per 3 secondi.")
        ],
        advanced: [
          exercise("Curl con eccentrica lenta", "slow-curl", "10 ripetizioni · discesa 3 s", "Solleva con controllo e impiega tre secondi a scendere; interrompi la serie prima di perdere postura o presa.", "Riduci il carico.", "Allunga la fase eccentrica a 4 secondi."),
          exercise("Curl alternato", "alternating-curl", "12 totali", "Alterna le braccia mantenendo gomito vicino al fianco e busto immobile; non compensare con la schiena.", "Riduci il carico.", "Aumenta gradualmente le ripetizioni."),
          exercise("Curl con braccio appoggiato", "incline-curl", "10 per lato", "Sostieni il braccio su una panca stabile o sulla coscia; muovi l'avambraccio lentamente e senza slanci.", "Usa carico leggero.", "Aggiungi una pausa breve in allungamento.")
        ]
      }
    },
    {
      id: "triceps", name: "Tricipiti", plans: {
        beginner: [
          exercise("Push-up stretto al muro", "wall-close", "10 ripetizioni", "Mani vicine ma comode, gomiti orientati all'indietro; avvicina il petto al muro senza incurvare la schiena.", "Avvicina i piedi al muro.", "Allontana gradualmente i piedi."),
          exercise("Push-up stretto sulle ginocchia", "knee-close", "8 ripetizioni", "Mantieni il corpo stabile e i gomiti vicini al busto; usa un'apertura delle mani che non dia fastidio ai polsi.", "Allarga leggermente le mani.", "Esegui la variante classica."),
          exercise("Estensioni sopra la testa", "overhead-extension", "12 ripetizioni", "Tieni una bottiglia ben chiusa sopra la testa; piega i gomiti e distendi senza inarcare la schiena.", "Usa una bottiglia vuota.", "Rallenta la fase di discesa.")
        ],
        intermediate: [
          exercise("Push-up a presa stretta", "close-push", "10 ripetizioni", "Scendi mantenendo i gomiti vicino al busto; interrompi se perdi l'allineamento di spalle o polsi.", "Appoggia le ginocchia.", "Aggiungi una pausa controllata."),
          exercise("Estensioni tricipiti da terra", "bottle-skullcrusher", "12 ripetizioni", "Da sdraiato, piega i gomiti portando i carichi ai lati della testa; muovi gli avambracci senza aprire i gomiti.", "Usa carichi molto leggeri.", "Rallenta la discesa."),
          exercise("Push-up a diamante sulle ginocchia", "diamond-knee", "8 ripetizioni", "Mani vicine senza forzare la forma a diamante; mantieni gomiti controllati e scendi solo quanto riesci.", "Allarga le mani.", "Prova il push-up stretto completo.")
        ],
        advanced: [
          exercise("Push-up a diamante", "diamond-push", "10 ripetizioni", "Mantieni il corpo in linea e i polsi comodi; riduci l'ampiezza se la tecnica si deteriora.", "Appoggia le ginocchia.", "Aggiungi una pausa in basso."),
          exercise("Estensioni sopra la testa con carico", "loaded-extension", "10 ripetizioni", "Usa solo uno zaino chiuso e facile da impugnare; tieni i gomiti rivolti in avanti e il busto stabile.", "Riduci il carico o usa bottiglia.", "Aumenta il carico a piccoli passi."),
          exercise("Push-up stretto declinato", "elevated-close", "8 ripetizioni", "Appoggia i piedi solo su una superficie verificata; mantieni gomiti vicini e interrompi prima di perdere controllo.", "Tieni i piedi a terra.", "Aumenta le ripetizioni in modo graduale.")
        ]
      }
    },
    {
      id: "abs", name: "Addome", plans: {
        beginner: [
          exercise("Dead bug", "deadbug", "8 per lato", "Schiena bassa appoggiata, estendi lentamente braccio e gamba opposti; riduci l'ampiezza se la schiena si inarca.", "Muovi solo le gambe.", "Rallenta ogni ripetizione."),
          exercise("Plank sulle ginocchia", "knee-plank", "20 secondi", "Gomiti sotto le spalle, addome attivo e linea stabile da testa a ginocchia; respira senza trattenere.", "Riduci la durata.", "Aumenta la tenuta di 5 secondi."),
          exercise("Crunch corto", "crunch", "10 ripetizioni", "Solleva appena le scapole espirando; non tirare il collo e mantieni il movimento piccolo e controllato.", "Riduci l'ampiezza.", "Mantieni 2 secondi in alto.")
        ],
        intermediate: [
          exercise("Plank frontale", "plank", "30 secondi", "Avambracci sotto le spalle, glutei e addome attivi; mantieni una linea neutra e respira regolarmente.", "Appoggia le ginocchia.", "Aumenta la durata di 5 secondi."),
          exercise("Plank laterale", "sideplank", "20 secondi per lato", "Gomito sotto la spalla, bacino sollevato e corpo allineato; appoggia le ginocchia se serve.", "Tieni le ginocchia a terra.", "Estendi il braccio superiore."),
          exercise("Hollow hold", "hollow", "20 secondi", "Premi la zona lombare a terra e solleva spalle e gambe solo fin dove mantieni la schiena stabile.", "Piega le ginocchia.", "Allunga gradualmente gambe e braccia.")
        ],
        advanced: [
          exercise("Sollevamento gambe da supino", "leg-raise", "12 ripetizioni", "Controlla la discesa e mantieni la schiena bassa stabile; piega le ginocchia se la zona lombare si inarca.", "Piega le ginocchia.", "Rallenta la discesa a 3 secondi."),
          exercise("Bicycle crunch lento", "bicycle", "12 per lato", "Ruota il torace verso il ginocchio opposto senza tirare la testa; estendi l'altra gamba mantenendo il controllo.", "Riduci la rotazione.", "Aumenta la pausa a ogni lato."),
          exercise("Hollow hold avanzato", "hollow-rock", "25 secondi", "Mantieni la zona lombare a terra e respira; interrompi la tenuta se perdi l'appoggio della schiena.", "Piega le ginocchia.", "Aumenta la durata di 5 secondi.")
        ]
      }
    },
    {
      id: "legs", name: "Gambe e glutei", plans: {
        beginner: [
          exercise("Alzata da sedia", "sit-stand", "10 ripetizioni", "Usa una sedia stabile appoggiata al muro; siediti e rialzati spingendo il pavimento, ginocchia in linea coi piedi.", "Usa una seduta più alta.", "Sfiora la seduta senza appoggiarti."),
          exercise("Ponte glutei", "bridge", "12 ripetizioni", "Da supino, piedi a terra; solleva il bacino contraendo i glutei senza inarcare la zona lombare.", "Riduci l'altezza.", "Mantieni la contrazione per 2 secondi."),
          exercise("Sollevamenti sui polpacci", "calf", "12 ripetizioni", "Sali sulle punte e scendi lentamente; usa un appoggio stabile solo per equilibrio, non per tirarti.", "Esegui da seduto.", "Aumenta la pausa in alto.")
        ],
        intermediate: [
          exercise("Squat a corpo libero", "squat", "12 ripetizioni", "Spingi il bacino indietro, mantieni i piedi ben appoggiati e ginocchia orientate come le punte.", "Riduci la profondità.", "Aggiungi una pausa in basso."),
          exercise("Affondo indietro", "lunge", "10 per lato", "Fai un passo indietro controllato, busto alto e ginocchio anteriore stabile; usa un appoggio solo per equilibrio.", "Riduci la profondità.", "Aggiungi bottiglie leggere."),
          exercise("Ponte glutei a una gamba", "single-bridge", "10 per lato", "Bacino orizzontale, spingi dal tallone e solleva solo fin dove non inarchi la schiena.", "Esegui a due gambe.", "Mantieni 2 secondi in alto.")
        ],
        advanced: [
          exercise("Squat a una gamba verso sedia", "pistol", "8 per lato", "Scendi verso un sedile stabile mantenendo il piede d'appoggio saldo; usa un supporto leggero se necessario.", "Usa seduta più alta e supporto.", "Riduci gradualmente l'assistenza."),
          exercise("Split squat", "split-squat", "10 per lato", "Mantieni piedi distanziati e busto stabile; scendi verticalmente e usa solo un rialzo posteriore sicuro se lo aggiungi.", "Riduci l'ampiezza.", "Aggiungi manubri leggeri se disponibili."),
          exercise("Camminata dei talloni da ponte", "walkout", "8 ripetizioni", "Parti dal ponte, allontana i talloni a piccoli passi e ritorna senza far cedere il bacino.", "Riduci il numero di passi.", "Allontana gradualmente i talloni.")
        ]
      }
    }
  ];

  const root = document.querySelector("#superset");
  if (!root) return;

  const setup = root.querySelector("[data-superset-setup]");
  const preview = root.querySelector("[data-superset-preview]");
  const workout = root.querySelector("[data-superset-workout]");
  const summary = root.querySelector("[data-superset-summary]");
  const levelSelect = root.querySelector("[data-superset-level]");
  const environmentSelect = root.querySelector("[data-superset-environment]");
  const groupSelect = root.querySelector("[data-superset-group]");
  const groupNames = Object.fromEntries(groups.map(group => [group.id, group.name]));
  const levels = {
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced"
  };
  const environmentNotes = {
    home: "Controlla che sedia e appoggi non scivolino; chiudi bene bottiglie e zaino e usa carichi leggeri.",
    outdoor: "Verifica stabilità e superficie asciutta di panchine e gradini; elastici e sbarra sono facoltativi.",
    gym: "Regola la macchina prima di iniziare, controlla i fermi e scegli un carico che consenta ripetizioni pulite."
  };
  const noEquipmentAlternative = {
    home: "Se non hai l'accessorio, usa una variante a corpo libero o un oggetto leggero e sicuro.",
    outdoor: "Se manca il supporto o l'attrezzo, esegui la variante a corpo libero; non usare strutture instabili.",
    gym: "Se manca la macchina o il carico, usa una variante a corpo libero oppure bottiglie o zaino sicuri, se disponibili."
  };
  const movementIllustrations = {
    "floor-press": "superset/floor-press",
    "loaded-press": "superset/floor-press",
    "weighted-press": "superset/floor-press",
    "lateral-raise": "superset/lateral-raise",
    "bottle-raise": "superset/lateral-raise",
    "seated-press": "superset/overhead-press",
    "loaded-overhead": "superset/overhead-press",
    "towel-curl": "superset/curl",
    "bottle-curl": "superset/curl",
    "backpack-curl": "superset/curl",
    "supinated-curl": "superset/curl",
    "hammer-curl": "superset/curl",
    "concentration-curl": "superset/curl",
    "slow-curl": "superset/curl",
    "alternating-curl": "superset/curl",
    "incline-curl": "superset/curl",
    "overhead-extension": "superset/triceps-overhead",
    "loaded-extension": "superset/triceps-overhead",
    "bottle-skullcrusher": "superset/skullcrusher",
    "crunch": "superset/crunch"
  };

  let state = "setup";
  let currentIndex = 0;
  let completedCount = 0;
  let sessionStartedAt = 0;
  let intervalId = null;
  let restDeadline = 0;
  let remainingMs = 90000;
  let lastShownSecond = null;
  let audioContext = null;

  const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);

  function getSelection() {
    return {
      group: groups.find(item => item.id === groupSelect.value) || groups[0],
      level: levelSelect.value,
      environment: environmentSelect.value
    };
  }

  function getPlan() {
    const selection = getSelection();
    return selection.group.plans[selection.level];
  }

  function getVariant(item, environment) {
    return movements[item.movementId].variants[environment];
  }

  function illustration(item, variant) {
    const image = movementIllustrations[item.movementId] || movements[item.movementId].image;
    const description = escapeHtml(variant[0]);
    const isCustomIllustration = image.startsWith("superset/");
    const base = `images/exercises/${image}`;
    const startImage = isCustomIllustration ? `${base}-start.svg` : `${base}/start.webp`;
    const endImage = isCustomIllustration ? `${base}-end.svg` : `${base}/end.webp`;

    return `<div class="superset-illustration">
      <figure><img src="${startImage}" alt="${description}: posizione iniziale" loading="lazy"><figcaption>Inizio</figcaption></figure>
      <figure><img src="${endImage}" alt="${description}: posizione finale" loading="lazy"><figcaption>Fine</figcaption></figure>
    </div>`;
  }

  function renderPreview() {
    const selection = getSelection();
    const plan = selection.group.plans[selection.level];
    preview.innerHTML = plan.map((item, index) => {
      const variant = getVariant(item, selection.environment);
      return `<article class="superset-exercise-card">
        ${illustration(item, variant)}
        <h3>${index + 1}. ${escapeHtml(variant[0])}</h3>
        <p class="superset-dose">${escapeHtml(item.dose)}</p>
        <p>${escapeHtml(item.technique)}</p>
        <p><strong>Attrezzatura consigliata:</strong> ${escapeHtml(variant[1])}</p>
        <p><strong>Alternativa:</strong> ${escapeHtml(noEquipmentAlternative[selection.environment])}</p>
        <p><strong>Variante più semplice:</strong> ${escapeHtml(item.easier)}</p>
      </article>`;
    }).join("");
  }

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainder = seconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(remainder).padStart(2, "0")}`;
  }

  function renderWorkout() {
    const selection = getSelection();
    const plan = selection.group.plans[selection.level];
    const current = plan[currentIndex];
    const variant = getVariant(current, selection.environment);
    const progress = Math.round((completedCount / plan.length) * 100);
    const isRest = state === "rest" || state === "paused";
    const next = plan[currentIndex + 1];
    let timerContent;
    let actions;
    let status;

    if (state === "active") {
      timerContent = `<div><p class="superset-timer-label">Recupero tra gli esercizi</p><p class="superset-timer" data-superset-timer>--:--</p></div><p class="superset-next">Completa l'esercizio per avviare i 90 secondi di recupero.</p>`;
      actions = `<button class="superset-action" type="button" data-action="complete">Completa esercizio</button>`;
      status = `Esercizio ${currentIndex + 1} di ${plan.length}`;
    } else {
      const seconds = Math.ceil(remainingMs / 1000);
      timerContent = `<div><p class="superset-timer-label">Recupero · ${state === "paused" ? "in pausa" : "90 secondi"}</p><p class="superset-timer" data-superset-timer>${formatTime(seconds)}</p></div>
        <p class="superset-next">Prossimo: <strong>${escapeHtml(getVariant(next, selection.environment)[0])}</strong> · ${escapeHtml(next.dose)}</p>`;
      actions = state === "paused"
        ? `<button class="superset-action" type="button" data-action="resume">Riprendi</button>`
        : `<button class="superset-action" type="button" data-action="pause">Pausa</button>`;
      actions += `<button class="superset-action superset-action-secondary" type="button" data-action="skip">Salta recupero</button>`;
      status = state === "paused" ? "Recupero in pausa." : "Recupero in corso: il prossimo esercizio partirà allo scadere.";
    }

    workout.innerHTML = `<div class="superset-session-top">
        <div><span class="tag">${escapeHtml(selection.group.name)}</span><h3>Livello ${selection.level === "beginner" ? "1" : selection.level === "intermediate" ? "2" : "3"} · ${escapeHtml(levels[selection.level])}</h3></div>
        <strong>${escapeHtml(selection.environment === "home" ? "CASA" : selection.environment === "outdoor" ? "ALL'APERTO" : "PALESTRA")}</strong>
      </div>
      <div class="superset-progress-label"><span>Avanzamento circuito</span><strong>${completedCount} / ${plan.length}</strong></div>
      <progress class="superset-progress" max="${plan.length}" value="${completedCount}" aria-label="Avanzamento esercizi completati"></progress>
      <div class="superset-current">
        ${illustration(current, variant)}
        <div class="superset-current-copy">
          <span class="tag">ESERCIZIO ${currentIndex + 1} DI ${plan.length}</span>
          <h3 tabindex="-1">${escapeHtml(variant[0])}</h3>
          <p class="superset-dose">${escapeHtml(current.dose)}</p>
          <p>${escapeHtml(current.technique)}</p>
          <p><strong>Attrezzatura consigliata:</strong> ${escapeHtml(variant[1])}</p>
          <p><strong>Alternativa:</strong> ${escapeHtml(noEquipmentAlternative[selection.environment])}</p>
          <p class="superset-meta"><strong>Tecnica e sicurezza:</strong> ${escapeHtml(environmentNotes[selection.environment])}</p>
          <p class="superset-meta"><strong>Più facile:</strong> ${escapeHtml(current.easier)} <strong>Più difficile:</strong> ${escapeHtml(current.harder)}</p>
        </div>
      </div>
      <div class="superset-timer-panel">${timerContent}</div>
      <div class="superset-session-actions">${actions}</div>
      <p class="superset-status" role="status">${escapeHtml(status)}</p>`;

    lastShownSecond = null;
    if (isRest) updateTimerDisplay();
    const focusTarget = state === "active"
      ? workout.querySelector(".superset-current-copy h3")
      : workout.querySelector(`[data-action="${state === "paused" ? "resume" : "pause"}"]`);
    if (focusTarget) focusTarget.focus({ preventScroll: true });
  }

  function updateTimerDisplay() {
    if (state !== "rest") return;
    const seconds = Math.ceil(Math.max(0, restDeadline - Date.now()) / 1000);
    if (seconds === lastShownSecond) return;
    lastShownSecond = seconds;
    const display = workout.querySelector("[data-superset-timer]");
    if (display) display.textContent = formatTime(seconds);
  }

  function stopTimer() {
    if (intervalId !== null) {
      window.clearInterval(intervalId);
      intervalId = null;
    }
  }

  function playFinishTone() {
    const context = audioContext;
    if (!context || context.state !== "running") return;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = 880;
    gain.gain.setValueAtTime(0.16, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.35);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.35);
  }

  function enterNextExercise() {
    stopTimer();
    playFinishTone();
    currentIndex += 1;
    state = "active";
    renderWorkout();
  }

  function startRest() {
    state = "rest";
    remainingMs = 90000;
    restDeadline = Date.now() + remainingMs;
    renderWorkout();
    intervalId = window.setInterval(() => {
      remainingMs = Math.max(0, restDeadline - Date.now());
      updateTimerDisplay();
      if (remainingMs <= 0) enterNextExercise();
    }, 200);
  }

  function finishCircuit() {
    stopTimer();
    state = "summary";
    const selection = getSelection();
    const duration = Math.max(0, Math.floor((Date.now() - sessionStartedAt) / 1000));
    const nextGroup = groups[(groups.findIndex(group => group.id === selection.group.id) + 1) % groups.length];
    setup.hidden = true;
    workout.hidden = true;
    summary.hidden = false;
    summary.innerHTML = `<span class="tag">CIRCUITO COMPLETATO</span>
      <h3 tabindex="-1">Ottimo lavoro · ${escapeHtml(selection.group.name)}</h3>
      <div class="superset-summary-stats">
        <span>Esercizi completati: <strong>${completedCount} su 3</strong></span>
        <span>Tempo totale: <strong>${formatTime(duration)}</strong></span>
      </div>
      <p>Hai completato il livello ${escapeHtml(levels[selection.level])} in ambiente ${escapeHtml(selection.environment === "home" ? "casa" : selection.environment === "outdoor" ? "all'aperto" : "palestra")}.</p>
      <div class="superset-session-actions">
        <button class="superset-action" type="button" data-summary-action="repeat">Ripeti circuito</button>
        <button class="superset-action superset-action-secondary" type="button" data-summary-action="next" data-next-group="${nextGroup.id}">Prossimo gruppo · ${escapeHtml(nextGroup.name)}</button>
      </div>`;
    summary.querySelector("h3").focus({ preventScroll: true });
  }

  function startWorkout() {
    stopTimer();
    const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
    if (AudioContextConstructor && (!audioContext || audioContext.state === "closed")) {
      audioContext = new AudioContextConstructor();
    }
    currentIndex = 0;
    completedCount = 0;
    sessionStartedAt = Date.now();
    state = "active";
    setup.hidden = true;
    summary.hidden = true;
    workout.hidden = false;
    renderWorkout();
  }

  root.addEventListener("click", event => {
    const actionButton = event.target.closest("[data-action]");
    if (!actionButton || !workout.contains(actionButton)) return;

    const action = actionButton.dataset.action;
    if (action === "complete") {
      completedCount += 1;
      if (currentIndex === getPlan().length - 1) finishCircuit();
      else startRest();
    } else if (action === "pause" && state === "rest") {
      remainingMs = Math.max(0, restDeadline - Date.now());
      stopTimer();
      state = "paused";
      renderWorkout();
    } else if (action === "resume" && state === "paused") {
      state = "rest";
      restDeadline = Date.now() + remainingMs;
      renderWorkout();
      intervalId = window.setInterval(() => {
        remainingMs = Math.max(0, restDeadline - Date.now());
        updateTimerDisplay();
        if (remainingMs <= 0) enterNextExercise();
      }, 200);
    } else if (action === "skip" && isRestState()) {
      stopTimer();
      currentIndex += 1;
      state = "active";
      renderWorkout();
    }
  });

  summary.addEventListener("click", event => {
    const button = event.target.closest("[data-summary-action]");
    if (!button) return;
    if (button.dataset.summaryAction === "repeat") {
      startWorkout();
    } else if (button.dataset.summaryAction === "next") {
      groupSelect.value = button.dataset.nextGroup;
      summary.hidden = true;
      workout.hidden = true;
      setup.hidden = false;
      state = "setup";
      renderPreview();
      root.querySelector("[data-superset-start]").focus();
    }
  });

  function isRestState() {
    return state === "rest" || state === "paused";
  }

  [levelSelect, environmentSelect, groupSelect].forEach(select => {
    select.addEventListener("change", renderPreview);
  });
  root.querySelector("[data-superset-start]").addEventListener("click", startWorkout);
  renderPreview();
})();

(function initializeCustomPlanBmi() {
  const form = document.querySelector("[data-bmi-form]");
  if (!form) return;

  const weightInput = form.querySelector("[data-bmi-weight]");
  const heightInput = form.querySelector("[data-bmi-height]");
  const result = document.querySelector("[data-bmi-result]");
  const value = document.querySelector("[data-bmi-value]");
  const category = document.querySelector("[data-bmi-category]");

  form.addEventListener("submit", event => {
    event.preventDefault();
    const weight = Number(weightInput.value);
    const heightCm = Number(heightInput.value);

    if (!Number.isFinite(weight) || !Number.isFinite(heightCm) || weight <= 0 || heightCm <= 0) {
      result.hidden = false;
      value.textContent = "--";
      category.textContent = "Inserisci peso e altezza validi.";
      return;
    }

    const height = heightCm / 100;
    const bmi = weight / (height * height);
    let label;

    if (bmi < 18.5) label = "Sotto il range indicativo";
    else if (bmi < 25) label = "Range indicativo di normalità";
    else if (bmi < 30) label = "Sovrappeso indicativo";
    else label = "Obesità indicativa: usa una valutazione professionale";

    result.hidden = false;
    value.textContent = bmi.toFixed(1);
    category.textContent = label;
  });
})();
