# Riepilogo sessione 8 dicembre 2026

## Stato attuale

**Fork `ThePomp/ha_google_wifi`** (integrazione Google WiFi Insights), `main` = `e62a8f0`
- Modalità lite attiva di default: nessuna entità per singolo dispositivo; i client sono nell'attributo `client_details` del sensore `sensor.<punto>_observed_clients` di ogni punto.
- Creazione entità a gruppi (`BATCH_SIZE`), log di timing (`GWI timing`, logger `…coordinator.timing`).
- Pannello e voce di menù "Google WiFi" rimossi (grafica del fork eliminata).
- All'avvio, in lite, cancella da sola entità e dispositivi `:client:` rimasti dalle versioni precedenti; consente la rimozione manuale dei dispositivi.
- 439 test passano. Installata in HACS (id `1487560346`), HA riavviato, 221 entità attive, 0 non disponibili, 0 orfane.
- Punti Google: Studio (root), Salotto (backhaul WAN0 = cablato), Bagno, Capanno (qualità "weak"), Giardino. I nomi arrivano dal cloud Google.

**Repo `ThePomp/Luce-card`** (scheda di rete + Zigbee), `main` = `db0b283`
- `_insights` legge `client_details`; nome da `name`; i dispositivi già noti da Deco/NetAlertX vengono spostati sotto il punto Google che li serve (con banda, cablato/Wi‑Fi, Mbit).
- Backhaul: `WAN`/`LAN`/`ethernet` = cablato; `MESH`/`wireless`/`MHz` = Wi‑Fi.
- Archi Wi‑Fi rosa e più spessi per qualità "weak".
- Nuova opzione `kinds` (chiave = parte di nome, MAC o entità → tipo disegno); vince sul tipo indovinato. Documentata nel README.
- Zigbee: tabelle di routing memorizzate (localStorage `luce-network-card:zroutes`), genitore dal neighbour table.
- La scheda è caricata da una risorsa jsDelivr **pinnata a un commit** (risorsa `fc497898c0ed4f6d9e79720e2e54f3bf`). Dopo ogni push va aggiornato l'URL con il nuovo hash completo. La scheda Garage passa invece da HACS (id `1451674417`).

**Dashboard `rete-casa`, vista Rete, prima scheda**
- `show_offline: true`.
- `kinds`: smart ir → button; shelly pannello → button; usb 2 a-c → plug; wlan0 → plug; pool → plug; grohe → device; `d4:a6:51:f7:13:4e` (pozzo, si accende solo con Orbit) → plug.

## Cose non verificate
- La scheda non è stata guardata con i dati reali dopo gli ultimi cambi (rosa, Salotto cablato, `kinds`, `show_offline`).
- Log errori di `google_wifi_insights` dopo il riavvio non letti.
- Che la voce "Google WiFi" sia sparita dal menù.

## Da fare / opzionale
- Controllare la stabilità di HA con GWI in lite (scan_interval 3600 s) nei prossimi giorni.
- Issue per lo sviluppatore originale (spkon): bozza in `docs/gwi-issue-draft.md`, da pubblicare a mano.
- Eliminare l'automazione una tantum `automation.riavvio_deco_una_tantum_pranzo_5_12`.
- Ripetere la scansione Zigbee per aggiornare le tabelle memorizzate (4 router non rispondono: Termostato, Ciabatta Salotto, Piscina ZB1, Volante ZB2).
- Dispositivi senza tipo specifico: robot tagliaerba Amanda e robot aspirapolvere Gustavo (nessun tipo "robot" nella scheda).

## Regole concordate
- Parlare in italiano. Mai chiavi, token o segreti in chat.
- Nessuna PR se non richiesta. Azioni che toccano HA (riavvii, cancellazioni) solo dopo un sì esplicito.
