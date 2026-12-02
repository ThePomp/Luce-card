# Luce Garage Card

![Luce Garage Card preview](preview.png)

A compact, instrument-style Lovelace card for electric cars: analog-looking dials for battery, range and 12 V, hardware-style keys, door and window status, and a weekly schedule. Cars stay side by side even on a phone in portrait.

Built for the [Kia Uvo / Hyundai Bluelink](https://github.com/Hyundai-Kia-Connect/kia_uvo) integration, but every entity is configurable, so it can work with other car integrations. Single JavaScript file, no dependencies. Italian and English.

> Unofficial project, not affiliated with or endorsed by Ferrari, Hyundai, Kia or any other manufacturer. Car integrations rely on unofficial APIs that can stop working. Remote commands act on a real vehicle: use them responsibly.

## Install

**HACS:** add this repository as a custom repository, category **Dashboard**, download **Luce Garage Card**, then fully close and reopen the Home Assistant app (or hard-refresh the browser).

**Manual:** copy `luce-garage-card.js` to `/config/www/`, add the dashboard resource `/local/luce-garage-card.js` of type *JavaScript module*, then fully reload the frontend.

If the card shows "Configuration error" right after installing, the frontend has not loaded the new file yet: close the app completely and reopen it.

## Minimal configuration

```yaml
type: custom:luce-garage-card
language: en   # it or en; defaults to your Home Assistant language
cars:
  - name: My EV
    image: /local/my_ev.webp   # optional, a transparent image looks best
    max_range: 500             # full scale of the range dial
    heat_icon: mdi:steering    # optional
    schedule_id: my_ev         # optional, see the example package
    entities:
      battery: sensor.my_ev_ev_battery_level
      range: sensor.my_ev_ev_range
      aux_battery: sensor.my_ev_car_battery_level
      updated: sensor.my_ev_last_updated_at
      charging: binary_sensor.my_ev_ev_battery_charge
      climate: binary_sensor.my_ev_air_conditioner
      lock: lock.my_ev_door_lock
      heat: script.my_ev_heat
      refresh: button.my_ev_force_update
      doors:
        - { entity: binary_sensor.my_ev_front_left_door, name: Front L }
        - { entity: binary_sensor.my_ev_front_right_door, name: Front R }
```

The entity ids above are examples: `kia_uvo` names them according to your language and car, so copy yours from **Settings > Devices & services**. A key or section is hidden when its entity does not exist.

### Italian shortcut

If your entities use the Italian names created by `kia_uvo`, set `prefix` and the card fills in almost everything. With entities such as `sensor.my_ev_livello_batteria_ev`:

```yaml
cars:
  - name: La mia auto
    prefix: my_ev
    schedule_id: my_ev
    entities:
      heat: script.my_ev_heat
```

## Options

| Car option | Description |
| --- | --- |
| `name` | Required. Label on the card |
| `image` | Optional image URL; a neutral icon is used otherwise |
| `prefix` | Italian entity-name shortcut |
| `max_range` | Full scale of the range dial, default 600 |
| `heat_icon` | Icon of the heat key |
| `schedule_id` | Uses the helpers created by the example package |
| `schedule` | Alternative to `schedule_id`: `enabled`, `time`, and `days` (7 entities, Monday first) |
| `entities` | `battery`, `range`, `aux_battery`, `updated`, `charging`, `climate`, `lock`, `heat`, `refresh`, `windows_open`, `windows_vent`, `windows_close`, `doors`, `windows` |

Card options: `language` and `columns` (default 2). For a full-page layout use a *panel* view, as in [`dashboard.yaml`](dashboard.yaml).

## Heating script and weekly schedule

[`luce_garage.yaml`](luce_garage.yaml) creates the helpers, a heating script and the automation for one car. Replace `my_ev` and `REPLACE_WITH_DEVICE_ID`; you find the device id in the URL of the car's device page. Heating options vary by model, so test them with the car nearby. The schedule starts switched off.

Heat, Unlock, Refresh, Open and Vent need two taps: the first arms the key for 3 seconds, the second sends the command. Refreshing wakes the car and uses some 12 V battery.

---

# Luce Network Card

![Luce Network Card preview](network-preview.webp)

A live, animated map of your home network's traffic, built only from data Home Assistant already has. Inspired by [Arteria](https://github.com/IfSugar/arteria) for Asuswrt-Merlin, but it works with any router whose rates reach Home Assistant.

- **Map view:** isometric map of Internet → router → mesh nodes → devices. Cables are drawn as pipes, Wi‑Fi links as dashed arcs. Each moving packet is traffic: blue for download, orange for upload, violet on the backhaul between router and nodes. Packets grow and bunch up as throughput rises.
- **Flow view:** a Sankey "river" from the Internet through each node to every device, for download or upload.
- Tap a device: everything else dims, the path is highlighted and the side panel shows rates, share of the Internet traffic, link, IP, MAC and a **Details** button (Home Assistant more-info).
- "Busiest" list, Mb/s ↔ MB/s switch, expanded full-screen view with wheel/pinch zoom and pan, alerts for Internet down, a node offline or data that stopped updating. View and unit are remembered in the browser.
- Single JavaScript file, no dependencies, Italian and English.

Sample data: `type: custom:luce-network-card` with `demo: true`.

### Install

Copy `luce-network-card.js` to `/config/www/`, add the dashboard resource `/local/luce-network-card.js?v=1.0.0` of type *JavaScript module*, then reload the frontend. Bump `?v=` whenever you replace the file.

### Where the data comes from

| Source | What the card reads |
| --- | --- |
| [TP-Link Deco](https://github.com/amosyuen/ha-tplink-deco) (automatic) | Every Deco becomes a node (`device_type: deco`, the `master` is the router). Every client tracker becomes a device, with `down_kilobytes_per_s` / `up_kilobytes_per_s`, `connection_type` (wired, 2.4/5/6 GHz) and the Deco it is attached to. `sensor.<deco>_total_down/up` is used for the Internet. |
| `wan` | Any data-rate sensors for the Internet line (UPnP/IGD, router integrations, SNMP, speed sensors...) |
| `nodes` | Promote a device to a node (for example a second router behind the gateway), or add a node by hand |
| `devices` | Add any entity as a device: presence from its state, optional rate sensors |
| `count` on a node | A sensor with the number of devices behind it (for example `sensor.netalertx_online`). Devices without per-device data are drawn as a cloud of dots, and the node's traffic that no listed device explains flows into it |

Rates can be a sensor id (the unit is read from `unit_of_measurement`: bit/s, kbit/s, Mbit/s, B/s, kB/s, MB/s, KiB/s...) or an object `{entity, attribute, unit}`.

Nothing is invented: a device without rate data shows presence only, with no packets.

### Example: 5G Deco gateway with a Google Wifi router behind it

```yaml
type: custom:luce-network-card
title: Home network
wan:
  down: sensor.study_deco_total_down
  up: sensor.study_deco_total_up
  online: binary_sensor.study_deco_internet_online
  label: 5G
nodes:
  - entity: device_tracker.study_deco_google_studio   # a Deco client that is really a router
    id: googlewifi
    name: Google Wifi
    count: sensor.netalertx_online                    # devices behind it
devices:
  - entity: media_player.lg_tv
    parent: googlewifi
    link: wifi
    band: 5
  - entity: device_tracker.my_phone
    parent: googlewifi
    down: { entity: sensor.my_phone_rx, unit: kB/s }
    up: sensor.my_phone_tx
```

### Options

| Option | Description |
| --- | --- |
| `title` | Card title |
| `language` | `it` or `en`; defaults to the Home Assistant language |
| `height` | Card height in px, default 440 |
| `view` | Initial view: `map` (default) or `flow` |
| `unit` | Initial unit: `bits` (Mb/s, default) or `bytes` (MB/s) |
| `auto` | `false` disables Deco auto-discovery |
| `show_offline` | Also draw Deco clients that are not home |
| `max_devices` | Devices per zone before the rest go into "+N others", default 22 (40 expanded) |
| `stale_after` | Minutes without updates before the "data stuck" alert, default 5 |
| `demo` | Sample data, no entities needed |
| `wan` | `down`, `up`, `online` (entity, on = up), `name`, `label` (e.g. 5G, FTTH) |
| `nodes[]` | `entity`, `id`, `name`, `parent`, `kind`, `model`, `link` (`wired`/`wifi`), `band`, `down`, `up`, `online`, `count` |
| `devices[]` | `entity`, `id`, `name`, `parent` (node `id`, entity or name; default the router), `kind`, `link`, `band`, `down`, `up`, `online`, `ip`, `mac` |

`kind` picks the icon and is guessed from the name when omitted: `phone`, `tablet`, `laptop`, `desktop`, `watch`, `tv`, `speaker`, `cast`, `console`, `camera`, `doorbell`, `bulb`, `plug`, `thermo`, `lock`, `alarm`, `fan`, `sprinkler`, `chip`, `hub`, `nas`, `printer`, `car`, `router`, `mesh`, `device`.

Home Assistant integrations usually poll every 30–60 s: the card eases the animation between updates, so it is livelier than the data but never shows traffic that isn't there.

On a dashboard the wheel scrolls the page; use the expand button (or Ctrl + wheel) to zoom and pan.

## License

MIT
