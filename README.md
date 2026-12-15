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

A live, animated map of your home network's traffic, built only from data Home Assistant already has. Inspired by [Arteria](https://github.com/IfSugar/arteria) for Asuswrt-Merlin, but it works with any router whose data reaches Home Assistant.

- **Map view:** an isometric floor with the Internet, the router, every Wi‑Fi point and the devices, each drawn as a small 3D object (router with antennas, Wi‑Fi pucks, laptops, TVs, NAS, phones, bulbs, cameras...). Cables run on the floor, Wi‑Fi links are arcs. Each moving packet is traffic: blue for download, orange for upload, violet on the backhaul between router and nodes. Packets grow and bunch up as throughput rises.
- **Callouts** with name, ↓/↑ rate, band, Wi‑Fi point and signal (dBm) when known.
- **Flow view:** a Sankey "river" from the Internet through each node to every device, for download or upload.
- Tap a device or its label: everything else dims and the **live readout** shows rates, share of the Internet traffic, path, IP, MAC, maker, model, room, signal and a **Details** button. **Busiest right now** list, Mb/s ↔ MB/s, expanded full-screen view with wheel/pinch zoom, alerts for Internet down, a node offline or data that stopped updating.
- Single JavaScript file, no dependencies, Italian and English. `demo: true` shows sample data.

### Install

Copy `luce-network-card.js` to `/config/www/`, add the dashboard resource `/local/luce-network-card.js?v=2.0.0` of type *JavaScript module*, then reload the frontend. Bump `?v=` whenever you replace the file.

### Where the data comes from

| Source | What the card reads |
| --- | --- |
| [TP-Link Deco](https://github.com/amosyuen/ha-tplink-deco) (automatic) | Every Deco becomes a node (the `master` is the router). Every client tracker becomes a device with `down_kilobytes_per_s` / `up_kilobytes_per_s`, `connection_type` and its Deco. `sensor.<deco>_total_down/up` is used for the Internet. |
| [Google Wifi Foyer](https://github.com/bkflatekvaal/ha-google-wifi-foyer) (automatic) | One tracker per Google Wifi / Nest Wifi client with `access_point_name`, `access_point_room`, `connection_type`, `wireless_band`, `manufacturer`. Each Wifi point becomes a node; clients sit under the point they use. No rates (Foyer has none). |
| [Google WiFi Insights](https://github.com/spkon/ha_google_wifi) (automatic, recommended for Google/Nest Wifi) | Read from the `gwi_*` attributes of its entities: every Wifi point becomes a node (the `is_root` point is the Google node, so give that node `google: true`), every connected client sits under the point it uses with live ↓/↑ (Mbit/s), band, wired/wireless, RSSI and connection quality. Devices Google calls "Unnamed device" take their NetAlertX name. |
| Any integration | For every device the card also looks at sensors on the same HA device: data-rate sensors become ↓/↑ (by name: down/rx/received vs up/tx/sent), a `signal_strength` sensor becomes the signal. Maker, model and room come from the device registry. |
| `plan` | Draw the map on top of an image (e.g. a render of your house) instead of the isometric floor: `{ image, width, height, positions }`. `image` is a URL, or `var:NAME` to read a data URI from `window.NAME` (e.g. defined by a small dashboard resource); `width`/`height` are its pixel size; `positions` is `{ "@Studio": [x, y], "@switch": [x, y], "sky": [x, y] }` in image pixels. Keys starting with `@` place nodes (name, room or id; `@switch` = the LAN switch, `@internet`); other keys place devices (substring of name, MAC or entity, first match wins). Anything not listed fans out around its parent |
| `wan` | Data-rate sensors for the Internet line |
| `nodes`, `devices` | Promote an entity to a node (for example a second router behind the gateway) or add any entity as a device |
| [NetAlertX](https://github.com/netalertx/NetAlertX) (automatic) | A sensor whose `devices` attribute lists `{name, mac, ip, vendor, type, online, parent}` (see below). Every device NetAlertX knows appears by name under the Google/primary node; Wifi points (OnHub, Nest/Google Wifi points) become nodes. NetAlertX does not know the link type, so the label shows the maker instead. |
| `count` on a node | A sensor with the number of devices behind it (for example `sensor.netalertx_online`). Devices Home Assistant does not list are drawn as a stack of boxes ("+N more") |

#### NetAlertX sensor

Add to `configuration.yaml` (NetAlertX app on the same host, password off; otherwise change the URL), then reload *Command line entities*:

```yaml
command_line:
  - sensor:
      name: NetAlertX dispositivi
      unique_id: luce_netalertx_devices
      icon: mdi:lan
      scan_interval: 60
      command_timeout: 25
      command: >-
        python3 -c 'import json,urllib.request as u;
        d=json.load(u.urlopen("http://127.0.0.1:20211/php/server/query_json.php?file=table_devices.json",timeout=15)).get("data",[]);
        k=dict(name="devName",mac="devMac",ip="devLastIP",vendor="devVendor",type="devType",parent="devParentMAC",port="devParentPort",ssid="devSSID",location="devLocation",group="devGroup");
        o=[dict({a:(x.get(b) or "") for a,b in k.items()},online=str(x.get("devPresentLastScan"))=="1") for x in d if str(x.get("devIsArchived"))!="1" and x.get("devSourcePlugin")!="INTRNT"];
        print(json.dumps(dict(online=sum(1 for x in o if x["online"]),total=len(o),devices=o)))'
      value_template: "{{ value_json.online }}"
      json_attributes:
        - total
        - devices
```

The card finds it on its own; set `netalertx: sensor.xyz` (or `{entity, parent, points}`) to choose it, or `netalertx: false` to ignore it.

Google clients attach to the node marked `google: true` (or the node whose name says Google / Nest / OnHub). The Wifi point whose IP ends in `.1` is treated as that node; set `google_primary: <point or room name>` if yours differs.

Nothing is invented: a device without rate data shows presence only, with no packets.

### Example: 5G Deco gateway with a Google Wifi mesh behind it

```yaml
type: custom:luce-network-card
title: Home network
height: 600
wan:
  down: sensor.study_deco_total_down
  up: sensor.study_deco_total_up
  online: binary_sensor.study_deco_internet_online
  label: 5G
nodes:
  - entity: device_tracker.study_deco_google_studio   # a Deco client that is really a router
    id: googlewifi
    name: Google Wifi
    google: true                                      # Google Wifi clients go under this node
    count: sensor.netalertx_online                    # devices behind it
devices:
  - entity: media_player.lg_tv
    parent: googlewifi
    link: wifi
    band: 5
```

### Options

| Option | Description |
| --- | --- |
| `title` | Map title |
| `language` | `it` or `en`; defaults to the Home Assistant language |
| `height` | Map height in px, default 560 |
| `view` | Initial view: `map` (default) or `flow` |
| `unit` | Initial unit: `bits` (Mb/s, default) or `bytes` (MB/s) |
| `auto` | `false` disables Deco auto-discovery |
| `google` | `false` disables Google Wifi auto-discovery |
| `google_primary` | Name or room of the Google Wifi point that is the router |
| `netalertx` | NetAlertX device-list sensor, or `{entity, parent, points}` (`points`: regex for Wifi-point names); `false` to ignore |
| `google_platforms` | Extra registry platforms read as clients (device-registry heuristics), default none |
| `lan_switch` | `false` disables the switch node. When Google reports two or more clients of a point as *wired*, they are grouped under a "Switch · LAN <point>" node; those whose chip maker (from NetAlertX) is a Wi‑Fi-only vendor (Espressif, Tuya, Shelly…) are shown as "Wi‑Fi through another access point", because Google sees them on the cable but they reach it through some other access point |
| `lan_switch_name` | Name of that node, `{point}` is replaced by the point name |
| `show_offline` | Also draw clients that are not home |
| `max_devices` | Devices per zone before the rest go into "+N more", default 32 (60 expanded) |
| `stale_after` | Minutes without updates before the "data stuck" alert, default 5 |
| `demo` | Sample data, no entities needed |
| `kinds` | Override the drawing of auto-discovered devices: `{ "caldaia": thermo, "aa:bb:cc": camera }`. Each key is matched (case-insensitive, substring) against the name, MAC or entity id |
| `parents` | Move auto-discovered devices under a node when the router reports the wrong one: `{ "sky": Salotto, "webos": Salotto }`. Keys match name, MAC or entity like `kinds`; the value is the node name, room or id |
| `wan` | `down`, `up`, `online` (entity, on = up), `name`, `label` (e.g. 5G, FTTH) |
| `nodes[]` | `entity`, `id`, `name`, `parent`, `kind`, `model`, `room`, `link` (`wired`/`wifi`), `band`, `down`, `up`, `signal`, `online`, `count`, `google`, `lan_ip` |
| `devices[]` | `entity`, `id`, `name`, `parent` (node `id`, entity or name; default the router), `kind`, `link`, `band`, `down`, `up`, `signal`, `online`, `ip`, `mac`, `room` |

Rates can be a sensor id (unit read from `unit_of_measurement`: bit/s, kbit/s, Mbit/s, B/s, kB/s, MB/s, KiB/s...) or `{entity, attribute, unit}`.

`kind` picks the drawing and icon and is guessed from name, maker and model when omitted: `phone`, `tablet`, `laptop`, `desktop`, `watch`, `tv`, `speaker`, `cast`, `console`, `camera`, `doorbell`, `bulb`, `plug`, `thermo`, `lock`, `alarm`, `fan`, `sprinkler`, `chip`, `hub`, `nas`, `printer`, `car`, `router`, `mesh`, `device`.

Integrations usually poll every 30–120 s: the card eases the animation between updates, so it moves smoothly but never shows traffic that isn't there. On a dashboard the wheel scrolls the page; use the expand button (or Ctrl + wheel) to zoom and pan.

### Zigbee map (`custom:luce-zigbee-card`)

![Luce Zigbee Card preview](zigbee-preview.webp)

The same file also defines a Zigbee2MQTT map with the same look, built to be simpler than the Zigbee2MQTT force graph:

- **A tree, not a web:** coordinator, then the routers (mains-powered devices that repeat the signal), then the end devices under the router they actually use. Router paths come from the Zigbee routing tables (the map is requested with `routes: true`), end devices from the routers' neighbour tables. Only when a table is missing is a link estimated (lowest-cost path by LQI) and drawn dashed. Each link shows the LQI of its weaker direction.
- **Colour = signal:** green LQI ≥ 120, yellow 60–119, red below 60, with the value in the label.
- **Real messages:** every time a device reports to Home Assistant, a packet travels hop by hop to the coordinator.
- Tap a device for role, LQI, battery, last message, path, model, IEEE and network address. The side list shows the weakest links and offline devices first.

```yaml
type: custom:luce-zigbee-card
```

Press **Refresh map** on the card to ask Zigbee2MQTT for a fresh network scan (it publishes `zigbee2mqtt/bridge/request/networkmap` with `type: raw` and `routes: true`; the result arrives in the bridge *Network map* sensor after 1–2 minutes). Until the first scan the card shows every device under the coordinator with dashed links.

| Option | Description |
| --- | --- |
| `base_topic` | Zigbee2MQTT base topic, default `zigbee2mqtt` |
| `map_entity` | Network map sensor, default `sensor.<base_topic>_bridge_network_map` |
| `bridge_entity` | Bridge connection sensor, default `binary_sensor.<base_topic>_bridge_connection_state` |
| `coordinator_name` | Label of the coordinator |
| `height`, `title`, `language`, `demo` | As for the network card |

## License

MIT
