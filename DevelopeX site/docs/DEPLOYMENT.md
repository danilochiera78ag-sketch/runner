# Pubblicazione DevelopeX

## 1. Pre-requisiti

- Hosting con HTTPS.
- Progetto Supabase attivo.
- SQL Editor del progetto Supabase.
- Accesso FTP o al sistema di deploy del dominio `developex.it`.

## 2. Supabase

1. Nel progetto Supabase eseguire `supabase/schema.sql`.
2. Applicare anche `supabase/migrations/20261206_delete_current_account.sql` se non applicato tramite lo schema completo.
3. Su un database già in uso, eseguire `supabase/migrations/20261219_running_sessions.sql` per attivare lo storico di Running.
4. Confermare che le policy RLS delle tabelle sono attive.
5. Verificare che la funzione `developex_delete_current_account` sia eseguibile dal ruolo `authenticated`.
6. Verificare URL di reindirizzamento di password e conferma email per `https://www.developex.it/`.

La chiave presente in `supabase-config.js` è la chiave pubblicabile destinata al client. Non aggiungere mai una `service_role` key nei file del sito.

## 3. Upload

Pubblicare l'intera cartella tramite HTTPS, mantenendo le relative cartelle:

- Tutti i file HTML.
- `send-contact.php` nella cartella principale del sito.
- Tutti i file CSS e JavaScript.
- La cartella `images/`.
- `manifest.json`.
- `sw.js`.
- `robots.txt`.
- `sitemap.xml`.
- `privacy.html`.

La pagina principale deve essere raggiunta come `/index.html` o `/`.

## 4. Modulo contatti PHP

- L'hosting deve eseguire PHP 7.4 o superiore e consentire la funzione `mail()`.
- In `send-contact.php`, verificare l'indirizzo destinatario e impostare come mittente un indirizzo del dominio autorizzato dall'hosting.
- Configurare SPF e DKIM per il dominio del mittente, se disponibili, e inviare una richiesta di prova dopo il deploy.
- Se `mail()` non è disponibile o la consegna non è affidabile, configurare un servizio SMTP lato server prima di pubblicare il modulo.

## 5. Verifiche post-deploy

1. Aprire il sito da `https://www.developex.it/`.
2. Verificare registrazione, login, recupero password e logout.
3. Registrare una sessione e una misura con un account di prova.
4. Verificare che un secondo account non possa leggere tali dati.
5. Verificare esportazione dei dati dal calendario.
6. Verificare cancellazione account solo dopo avere eseguito la migration dedicata.
7. Controllare il menu su smartphone, tablet e desktop.
8. Verificare timer, calendario, misure, record e Superset.
9. Verificare manifest e service worker tramite DevTools > Application.
10. Verificare sitemap, robots e canonical.
11. Eseguire Lighthouse/PageSpeed su homepage e pagina SviluppoX.
12. Inviare una richiesta di prova dal modulo contatti e verificare la ricezione.
13. Pubblicare solo dopo che i controlli sopra riportati passano.
