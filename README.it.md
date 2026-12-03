# Luce Garage Card

![Anteprima di Luce Garage Card](preview.png)

Card Lovelace compatta in stile strumentazione per auto elettriche: quadranti analogici per batteria, autonomia e 12 V, tasti fisici, stato di porte e finestrini e programmazione settimanale. Le auto restano affiancate anche col telefono in verticale.

Pensata per l'integrazione [Kia Uvo / Hyundai Bluelink](https://github.com/Hyundai-Kia-Connect/kia_uvo). Un solo file JavaScript, nessuna dipendenza, italiano e inglese. Tutte le opzioni sono nel [README inglese](README.md).

> Progetto non ufficiale, senza legami con Ferrari, Hyundai, Kia o altri costruttori. Le integrazioni delle auto usano API non ufficiali che possono smettere di funzionare. I comandi remoti agiscono su un'auto vera: usali con attenzione.

## Installazione

**HACS:** aggiungi questo repository come repository personalizzato, categoria **Dashboard**, scarica **Luce Garage Card**, poi chiudi del tutto l'app Home Assistant e riaprila.

Se subito dopo compare "Errore di configurazione", l'interfaccia non ha ancora caricato il file: chiudi completamente l'app e riaprila.

## Configurazione

Se le entità hanno i nomi italiani di `kia_uvo`, ad esempio `sensor.mia_auto_livello_batteria_ev`:

```yaml
type: custom:luce-garage-card
cars:
  - name: La mia auto
    prefix: mia_auto
    schedule_id: mia_auto
    image: /local/mia_auto.webp   # facoltativa, meglio con sfondo trasparente
    max_range: 500
    entities:
      heat: script.mia_auto_heat
```

Un tasto o una sezione spariscono se la relativa entità non esiste. Per occupare tutta la pagina usa una vista di tipo *panel*.

## Riscaldamento e programmazione

[`luce_garage.yaml`](luce_garage.yaml) crea helper, script e automazione per un'auto. Sostituisci `my_ev` con il tuo identificativo (anche nello `schedule_id`) e `REPLACE_WITH_DEVICE_ID`, che trovi nell'indirizzo della pagina del dispositivo. Le opzioni di riscaldamento cambiano da modello a modello: provale con l'auto vicina. La programmazione parte spenta.

Scalda, Sblocca, Aggiorna, Apri e Socchiudi richiedono due tocchi: il primo arma il tasto per 3 secondi, il secondo invia il comando.

---

# Luce Network Card

![Anteprima di Luce Network Card](network-preview.webp)

Mappa animata e in tempo reale del traffico della tua rete, costruita solo con i dati che Home Assistant ha già. Ispirata ad [Arteria](https://github.com/IfSugar/arteria) per Asuswrt-Merlin. Vista **Mappa** su un pavimento isometrico con oggetti 3D per ogni dispositivo, cavi a terra e archi Wi‑Fi: pacchetti blu in download, arancioni in upload, viola sul backhaul fra router e nodi. Etichette con velocità, banda, punto Wi‑Fi e segnale. Vista **Flusso** (Sankey), lettura live del dispositivo selezionato, elenco dei più attivi, vista espansa con zoom, avvisi.

**Installazione:** copia `luce-network-card.js` in `/config/www/` e aggiungi la risorsa `/local/luce-network-card.js?v=2.0.0` di tipo *Modulo JavaScript*.

Trova da sola: Deco TP-Link, client di Google Wifi / Nest Wifi delle integrazioni [Google Wifi Foyer](https://github.com/bkflatekvaal/ha-google-wifi-foyer) e [Google WiFi Insights](https://github.com/spkon/ha_google_wifi) (con Insights ogni punto Wi‑Fi diventa un nodo e ogni dispositivo ha traffico, banda, segnale e qualità della connessione; gli "Unnamed device" prendono il nome da NetAlertX), e i sensori di velocità e segnale presenti sullo stesso dispositivo HA. Legge anche l'elenco dei dispositivi di **NetAlertX** tramite un sensore `command_line` (pronto da copiare nel [README inglese](README.md#netalertx-sensor)): ogni dispositivo compare col suo nome sotto il Google Wifi e i punti Wifi diventano nodi. Con `count` un nodo mostra i dispositivi che HA conosce solo come numero (ad esempio da NetAlertX). Con `demo: true` vedi dati di esempio.

```yaml
type: custom:luce-network-card
title: Rete di casa
wan:
  down: sensor.study_deco_total_down
  up: sensor.study_deco_total_up
  online: binary_sensor.study_deco_internet_online
  label: 5G
nodes:
  - entity: device_tracker.study_deco_google_studio
    id: googlewifi
    name: Google Wifi
    google: true
    count: sensor.netalertx_online
```

Tutte le opzioni sono nel [README inglese](README.md#luce-network-card).

### Mappa Zigbee (`custom:luce-zigbee-card`)

![Anteprima di Luce Zigbee Card](zigbee-preview.webp)

Stesso file, stessa grafica, per Zigbee2MQTT, ma più semplice della mappa di Zigbee2MQTT: un albero coordinatore → router → dispositivi, solo i collegamenti usati, colore in base alla qualità del segnale (verde LQI ≥ 120, giallo 60–119, rosso sotto 60) e un pacchetto che viaggia fino al coordinatore ogni volta che un dispositivo manda un messaggio. Tocca un dispositivo per ruolo, LQI, batteria, ultimo messaggio e percorso; a lato i collegamenti più deboli. Il pulsante **Aggiorna mappa** chiede a Zigbee2MQTT una nuova scansione (1–2 minuti).

```yaml
type: custom:luce-zigbee-card
```

## Licenza

MIT
