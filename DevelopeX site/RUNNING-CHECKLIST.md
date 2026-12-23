# DevelopeX Running – verifica prima del rilascio

## Controlli statici eseguiti

- [x] `running.js`: controllo sintassi JavaScript con `node --check` superato.
- [x] `sw.js`: controllo sintassi JavaScript con `node --check` superato.
- [x] Gli ID DOM richiesti da `running.js` sono presenti in `running.html`.
- [x] I percorsi locali dichiarati in `running.html` corrispondono alla struttura prevista (`css/running.css`, `js/supabase-config.js`, `js/account.js`, `js/running.js`).
- [x] Il progetto originale esporta `window.DEVELOPEX_AUTH` con `client` e `getUser()`, interfaccia utilizzata dal modulo Running.
- [x] La homepage aggiornata contiene il collegamento al modulo `running.html`.
- [x] `sw.js` include `running.html`, `css/running.css` e `js/running.js` nella cache iniziale.
- [x] La migrazione `supabase/migrations/20261219_running_sessions.sql` crea la tabella e `client_session_id`, usato dal codice per evitare inserimenti duplicati.

## Verifiche non eseguibili in questa analisi

- [ ] Esecuzione delle query nel progetto Supabase reale.
- [ ] Login con un account reale e conferma della sessione.
- [ ] Inserimento e recupero di una corsa dal database remoto.
- [ ] Verifica effettiva delle policy RLS con due utenti distinti.
- [ ] Test GPS all'aperto su iPhone e Android.
- [ ] Verifica della continuità del GPS con schermo bloccato (non garantita dai browser).
- [ ] Test installazione PWA e aggiornamento della cache sul dominio pubblicato.

## Procedura di test manuale

1. Copiare i file Running nelle cartelle corrispondenti del progetto.
2. Su un progetto Supabase già esistente, eseguire `supabase/migrations/20261219_running_sessions.sql` nel SQL Editor. Un progetto nuovo riceve la stessa tabella da `supabase/schema.sql`.
3. Pubblicare il sito su HTTPS oppure usare `localhost` per i test locali.
4. Aprire DevelopeX, accedere con un account di prova e aprire Running.
5. Concedere il permesso di localizzazione e avviare una corsa di prova all'aperto.
6. Verificare che distanza, durata, passo, velocità e calorie si aggiornino.
7. Mettere in pausa, attendere alcuni secondi e riprendere: il tempo in pausa non deve essere conteggiato.
8. Terminare la corsa e verificare che compaia nello storico.
9. Controllare in Supabase che la riga sia presente nella tabella `developex_running_sessions` e che `user_id` corrisponda all'utente autenticato.
10. Ripetere il test offline/online e verificare che la corsa venga sincronizzata una sola volta.
11. Accedere con un secondo utente e verificare che non possa leggere la corsa del primo.

## Nota sulla privacy

Le coordinate GPS sono dati personali. Prima della pubblicazione, mostrare un'informativa chiara, chiedere il consenso alla registrazione del percorso e consentire all'utente di eliminare i propri allenamenti. Le coordinate non devono essere rese pubbliche.

## Esito

I controlli statici elencati sopra sono superati. Il modulo non deve ancora essere considerato collaudato in produzione: i test che richiedono GPS reale, credenziali e database Supabase devono essere completati sul progetto distribuito.
