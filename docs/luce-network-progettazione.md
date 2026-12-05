# Luce Network Card e Luce Zigbee Card — riepilogo di progettazione

*Stato al 3 dicembre 2026 · versione 2.0.0 · branch `ccr-7f2c1ffb-8lfwk9`*

## 1. Obiettivo

Portare in Home Assistant una mappa animata e dal vivo della rete di casa, ispirata ad [Arteria](https://github.com/IfSugar/arteria) per Asuswrt-Merlin, ma costruita **solo con i dati che HA già possiede**, e quindi funzionante con qualunque router o mesh i cui dati arrivino in HA. Seconda richiesta: la stessa grafica per la rete **Zigbee**, più semplice e leggibile della mappa di Zigbee2MQTT.

Principi guida:

- **Niente dati inventati.** Un dispositivo senza velocità misurate mostra solo la presenza, senza pacchetti; un collegamento di qualità ignota è tratteggiato.
- **Un solo file JavaScript, nessuna dipendenza**, come la Luce Garage Card già presente nel repository.
- **Configurazione minima.** Le sorgenti note vengono trovate da sole; la configurazione YAML serve solo a promuovere un dispositivo a nodo o ad aggiungerne di nuovi.
- **Italiano e inglese**, seguendo la lingua di HA.

## 2. Cosa c'è nel file `luce-network-card.js`

| Elemento | Tipo Lovelace | Contenuto |
| --- | --- | --- |
| Luce Network Card | `custom:luce-network-card` | Mappa della rete IP: Internet → router → punti Wi‑Fi → dispositivi, con traffico ↓/↑ |
| Luce Zigbee Card | `custom:luce-zigbee-card` | Mappa della rete Zigbee2MQTT: coordinatore → router → dispositivi finali, con qualità del segnale (LQI) |

Le due card condividono motore di disegno, layout, etichette, pannelli e interazioni. La Zigbee è una sottoclasse che imposta `network: zigbee`.

## 3. Architettura

```
hass (stati, registro entità/dispositivi/aree)
        │
        ▼
costruzione del grafo  ──►  _liveGraph() / _zigbeeGraph() / demo
  nodi: internet · gateway · node · device · cluster
        │  _finish(): somme dal basso, "+N altri", limiti per zona
        ▼
layout  ──►  _layout(): anelli attorno a ogni nodo, angoli dei sotto-nodi
             calcolati per non sovrapporre le zone, rilassamento delle
             collisioni, scelta dell'orientamento che riempie meglio lo spazio
        ▼
rendering canvas (rAF)  ──►  pavimento isometrico, cavi a terra, archi Wi‑Fi/radio,
                             oggetti 3D per tipo, pacchetti, etichette senza sovrapposizioni
        ▼
pannelli HTML  ──►  Lettura live · I più attivi / Collegamenti più deboli · intestazione · avvisi
```

- **Proiezione isometrica** `x' = (x − y)·cos30°`, `y' = (x + y)·0,5 − z`: tutti gli oggetti sono prismi, cilindri e facce disegnati nello spazio del mondo.
- **Animazione**: le velocità mostrate inseguono quelle reali con un filtro esponenziale. Gli aggiornamenti di HA (ogni 30–120 s) diventano quindi movimento continuo, senza inventare traffico.
- **Pacchetti**: nella rete IP la frequenza e la grandezza dipendono dal traffico su scala logaritmica (200 B/s → 50 MB/s). Nella rete Zigbee ogni pacchetto è un messaggio reale, generato quando un dispositivo aggiorna una sua entità e instradato salto per salto verso il coordinatore.
- **Prestazioni**: un solo canvas, `requestAnimationFrame` sospeso quando la card non è visibile, limite di circa 1600 pacchetti disegnati, layout ricalcolato solo quando cambia la topologia o la dimensione della card.

## 4. Sorgenti di dati — rete IP

| Sorgente | Come viene letta | Cosa fornisce |
| --- | --- | --- |
| **TP-Link Deco** (`tplink_deco`) | `device_tracker` con `device_type: deco` e client con `deco_mac` | Nodi mesh, client, ↓/↑ per client, tipo di collegamento, `sensor.<deco>_total_down/up` per Internet |
| **Google WiFi Insights** (`google_wifi_insights`) | Attributi `gwi_*` delle sue entità: `gwi_kind: point` e `client` | Punti Wi‑Fi (quello `is_root` è il router), client sotto il punto che usano, ↓/↑ in Mbit/s, banda, cavo/Wi‑Fi, RSSI, qualità |
| **Google Wifi Foyer** | `device_tracker` con `access_point_*` | Presenza e punto Wi‑Fi (nessuna velocità) |
| **NetAlertX** | Sensore `command_line` `sensor.netalertx_dispositivi` con attributo `devices` | Nomi, IP, MAC, produttore, tipo e online dei dispositivi che le altre sorgenti non vedono; nomi per gli "Unnamed device" di Google |
| **Registro dispositivi di HA** | Sensori sullo stesso dispositivo | Velocità (`data_rate`), segnale (`signal_strength`), produttore, modello, stanza |
| **YAML** | `wan`, `nodes`, `devices`, `count` | Linea Internet, promozione di un client a nodo, dispositivi aggiunti a mano |

**Dispositivi "cablati" che non hanno la porta di rete**: Google segna *WIRED* i client che vede sulla porta LAN di un punto, anche quando sono dispositivi Wi‑Fi collegati a un altro access point che sta su quel cavo. Se un punto ha almeno due client "cablati", la card li raggruppa sotto un nodo **Switch · LAN <punto>**. Quelli con chip di un produttore solo Wi‑Fi (Espressif, Tuya, Shelly…, letto da NetAlertX tramite il MAC) appaiono come **Wi‑Fi tramite un altro access point**, con un arco tratteggiato grigio. A casa questo riguarda Ambient, Testa, Letto, Consolle, Luminarie, Luce Piscina, Ingresso e Pannello 1, tutti dietro lo switch di Studio.

**Precedenza e doppioni**: Deco → Google (Insights, poi Foyer) → dispositivi da YAML → NetAlertX. Un dispositivo già visto per MAC o IP non viene aggiunto di nuovo.

### Topologia dell'installazione di casa

```
Internet 5G ─ Deco X3000-5G (gateway, "Study Deco")
                └─ cavo ─ Google Wifi "Studio" (punto principale, 192.168.86.1)
                             ├─ Salotto · Lavanderia · Capanno · Giardino (punti mesh)
                             └─ ~40 client (Google WiFi Insights + NetAlertX)
```

## 5. Sorgenti di dati — rete Zigbee

| Sorgente | Uso |
| --- | --- |
| Dispositivi MQTT con identificativo `zigbee2mqtt_0x<ieee>` | Elenco dei dispositivi, nome, modello, produttore, stanza, entità |
| Entità del dispositivo | Batteria (`device_class: battery`), ultimo messaggio (`last_reported` o `*_last_seen`), online se almeno un'entità non è `unavailable` |
| `sensor.zigbee2mqtt_bridge_network_map` | Mappa grezza (`nodes`, `links`) ottenuta col pulsante **Aggiorna mappa**, che pubblica `zigbee2mqtt/bridge/request/networkmap` con `type: raw` |
| `binary_sensor.zigbee2mqtt_bridge_connection_state` | Avviso se Zigbee2MQTT non è collegato |

**Costruzione dell'albero**, per essere più leggibile del grafo a forze di Zigbee2MQTT. Il pulsante **Aggiorna mappa** chiede la mappa con le tabelle di instradamento (`routes: true`). La card usa, in quest'ordine:

1. **Router, percorso verso il coordinatore**: la voce della tabella di instradamento del router con destinazione 0 (il coordinatore). È il percorso che usano davvero i suoi messaggi.
2. **Router, percorso dal coordinatore**: la catena delle tabelle di instradamento a partire dal coordinatore, salto per salto.
3. **Dispositivi finali**: il router che li dichiara figli nella tabella dei vicini (`relationship: 1`).
4. **Solo se mancano i dati precedenti**, una stima: il percorso di costo minimo dal coordinatore (Dijkstra, costo da 1 a 7 in base all'LQI, come lo stack Zigbee). Il collegamento è disegnato tratteggiato e la lettura dice "stimato".

Per ogni collegamento l'LQI è quello della **direzione peggiore**, perché Zigbee valuta un collegamento in base al suo lato più debole. Esempio reale: il coordinatore sente Ciabatta Salotto a 152, ma Ciabatta sente il coordinatore a 57, quindi la card mostra 57. I colori sono verde ≥ 120, giallo 60–119, rosso < 60. Un LQI 0 nelle tabelle dei vicini significa "non misurato" (dispositivi che dormono). Senza mappa, tutti i dispositivi stanno sotto il coordinatore con collegamenti tratteggiati.

**Verifica del 5/12** sulla mappa reale: la prima versione stimava Termostato e Piscina ZB1 come collegati direttamente al coordinatore, mentre le tabelle di instradamento dicono che passano da USB 5 e da USB 4. Con le tabelle tutti i 16 collegamenti risultano verificati.

## 6. Interfaccia

- **Intestazione**: Mappa/Flusso, totali ↓/↑ o online/offline, numero di dispositivi, Mb/s ↔ MB/s, spia "Live · aggiornato N s fa" o età della mappa, pulsante espandi. Nella card Zigbee c'è anche **Aggiorna mappa**.
- **Mappa**: titolo e legenda, avvisi in basso (Internet giù, nodo offline, dati fermi, mappa vecchia), zoom −/100%/+, rotellina e pizzico nella vista espansa.
- **Etichette**: nome; ↓/↑ oppure LQI e batteria; banda, punto o stanza, dBm oppure ruolo e ultimo messaggio. Sono piazzate in modo da non sovrapporsi e, quando la mappa è piccola, solo le più importanti.
- **Selezione**: un tocco su oggetto o etichetta oscura il resto, evidenzia il percorso e apre la **Lettura live**: velocità e quota sul totale, segnale e qualità, percorso, IP, MAC, produttore, modello, stanza, pulsante **Dettagli** (more-info di HA).
- **Vista Flusso** (solo rete IP): diagramma Sankey Internet → nodi → dispositivi, per download o upload.
- **Layout responsive**: pannelli a destra oltre 980 px, sotto la mappa su tablet, impilati sul telefono.
- **Preferenze** (vista, unità, direzione) salvate nel browser.

## 7. Modifiche fatte all'istanza di Home Assistant

| Cosa | Dove | Note |
| --- | --- | --- |
| Risorsa della dashboard | `https://cdn.jsdelivr.net/gh/ThePomp/Luce-card@<commit>/luce-network-card.js` | Indirizzo fissato a un commit; va aggiornato a ogni nuova versione |
| Dashboard **Rete** (`rete-casa`) | Viste *Rete* (`custom:luce-network-card`) e *Zigbee* (`custom:luce-zigbee-card`) | Nuova, le altre dashboard non sono state toccate |
| Sensore `sensor.netalertx_dispositivi` | `configuration.yaml` → `command_line` | Script Python che legge NetAlertX in locale ogni 60 s e tiene solo i campi utili |
| `packages/luce_network.yaml` | File vuoto | Avanzo: la configurazione non carica `packages`; si può cancellare |
| Integrazione Google WiFi Insights v0.15.0 | Marketplace, repository `spkon/ha_google_wifi` | Login Google fatto dall'utente da tablet (Firefox + Cookie-Editor) |
| SkyConnect | Riconfigurato come adattatore Zigbee per Zigbee2MQTT | Ha sbloccato la chiavetta ferma dalle 06:46 del 3/12 |

## 8. Prove

- **Browser headless** (Playwright/Chromium) a 1400, 760 e 400 px di larghezza, senza errori in console.
- **Dati di prova**: modalità demo; copia degli stati reali di Deco e NetAlertX; stati costruiti come quelli di Google WiFi Insights; i 17 dispositivi Zigbee reali con una mappa simulata.
- **Verificato sui dati veri di HA**: formato degli attributi Insights e formato della mappa Zigbee2MQTT. La card non è stata vista girare dentro l'istanza (lo screenshot delle dashboard è disattivato): l'utente l'ha verificata dal tablet per la parte di rete.

## 9. Limiti noti

- Le velocità per dispositivo dipendono dalla sorgente: Deco ogni 30 s, Insights ogni 60–120 s; NetAlertX dà solo la presenza.
- NetAlertX non sa se un dispositivo è via cavo o Wi‑Fi: l'etichetta mostra il produttore.
- Google WiFi Insights usa API Google non ufficiali (beta) e un token salvato nella configurazione di HA.
- La mappa Zigbee è una fotografia: va aggiornata a mano o con un'automazione; l'LQI dei singoli dispositivi è disattivato di default in Zigbee2MQTT.
- Con circa 40 dispositivi la vista normale etichetta solo una parte: per vederli tutti c'è la vista espansa.
- Il sorgente è un unico file da circa 150 KB, montato a partire da tre parti (icone, motore, Zigbee).

## 10. Prossimi passi possibili

- Automazione notturna che aggiorni la mappa Zigbee.
- Pacchetto HACS/Marketplace (oggi `hacs.json` installa solo la Garage Card).
- Editor visuale della configurazione.
- Ricerca/filtri e raggruppamento per stanza.
- Storico del traffico per dispositivo (i dati orari di Insights ci sono già).
