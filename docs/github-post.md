# Luce Network Card & Luce Zigbee Card — live animated maps of your home network

![Luce Network Card](../network-preview.webp)

Two new Lovelace cards in a single JavaScript file, with no dependencies, in Italian and English. Inspired by [Arteria](https://github.com/IfSugar/arteria) for Asuswrt-Merlin, but built **only from data Home Assistant already has**, so they work with any router or mesh whose data reaches HA.

## Luce Network Card · `custom:luce-network-card`

- **Isometric map**: an isometric floor with Internet, router, Wi‑Fi points and devices, each drawn as a small 3D object (router, Wi‑Fi puck, laptop, TV, NAS, phone, bulb, camera…).
- **Links**: cables run on the floor, Wi‑Fi links are arcs.
- **Packets** are traffic: blue for download, orange for upload, violet on the backhaul between nodes. They grow and bunch up as throughput rises.
- **Callouts**: name, ↓/↑, band, Wi‑Fi point and dBm.
- **Flow view**: a Sankey diagram from the Internet to every device.
- **Live readout**: tap a device for rates, share of total traffic, path, IP, MAC, maker, model and room. Next to it, the **Busiest right now** list.
- **Alerts**: Internet down, node offline, data that stopped updating.

**Found automatically**

| Source | What it adds |
| --- | --- |
| TP-Link Deco | Nodes, clients, per-client rates, WAN rate |
| Google WiFi Insights | Wi‑Fi points, clients under the point they use, live rates, band, RSSI, quality |
| Google Wifi Foyer | Presence and Wi‑Fi point |
| NetAlertX (via a small `command_line` sensor) | Named devices the other sources don't see |
| HA device registry | Data-rate and signal sensors on the same device, maker, model, room |

## Luce Zigbee Card · `custom:luce-zigbee-card`

![Luce Zigbee Card](../zigbee-preview.webp)

A Zigbee2MQTT map with the same look, simpler than the Zigbee2MQTT force graph:

- **A tree, not a web**: coordinator → routers → end devices. Routers are placed on the lowest-cost route, the way the Zigbee stack picks them.
- **Colour = signal**: green LQI ≥ 120, yellow 60–119, red < 60, dashed when not measured.
- **Real messages**: each device report sends a packet hop by hop to the coordinator.
- **Weakest links**: a side list with offline devices first, plus battery levels.
- **Refresh map** asks Zigbee2MQTT for a raw network scan.

## Install

1. Copy `luce-network-card.js` to `/config/www/`.
2. Add the dashboard resource `/local/luce-network-card.js?v=2.0.0` (JavaScript module).
3. Use the cards:

```yaml
type: custom:luce-network-card
title: Home network
wan:
  down: sensor.router_download
  up: sensor.router_upload
  label: FTTH
```

```yaml
type: custom:luce-zigbee-card
```

Use `demo: true` to try either card with sample data. All options are in the [README](../README.md#luce-network-card).

## Notes

- No made-up data: devices without rate data show presence only.
- Rates update as often as the source integration polls (typically 30–120 s); the animation eases between updates.
- Google WiFi Insights relies on unofficial Google APIs.
- Tested in headless Chromium at desktop, tablet and phone widths.

---

# 🇮🇹 In breve

Due nuove card Lovelace in un solo file JavaScript.

- **Luce Network Card** mostra la rete di casa come una mappa isometrica animata: Internet, router, punti Wi‑Fi e dispositivi in 3D, cavi a terra e archi Wi‑Fi, pacchetti che rappresentano il traffico reale. Legge in automatico TP-Link Deco, Google WiFi Insights, Google Wifi Foyer, NetAlertX e i sensori del registro di HA.
- **Luce Zigbee Card** mostra la rete Zigbee2MQTT come albero coordinatore → router → dispositivi, con i collegamenti colorati per qualità del segnale e un pacchetto per ogni messaggio reale.

Installazione e opzioni nel [README](../README.it.md).
