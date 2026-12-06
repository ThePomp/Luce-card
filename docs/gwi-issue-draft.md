# Issue draft for spkon/ha_google_wifi

**Title:** Cloud mode blocks the Home Assistant event loop for several seconds on every refresh

**Body:**

Hi, and thanks for the integration. In cloud mode (v0.16.3, HA 2026.12.0, Nabu Casa remote access) I see the Home Assistant event loop blocked for 3–4 seconds on about every scan cycle (default 120 s).

**Symptoms**
- Other integrations time out at the same moment (Nabu Casa cloud, Google Home, MQTT and others). The remote UI and the API return `502 Bad Gateway` for as long as the integration is loaded.
- It starts as soon as the entry is enabled and stops as soon as it is disabled. I repeated this twice, on two different days, to be sure that the router and the network were not the cause.
- Setup: two Google/Nest Wifi routers (one behind another router, so double NAT), roughly 30–40 connected clients.

**Evidence from the HA log** (these are the only two slow writes HA reported, it warns once per entity)
```
WARNING [homeassistant.helpers.entity] Updating state for sensor.google_wifi_download_traffic (custom_components.google_wifi_insights.sensor.WifiSensor) took 4.006 seconds
WARNING [homeassistant.helpers.entity] Updating state for sensor.google_home_mini_wifi_associated_area_2 (...WifiSensor) took 4.043 seconds
```
Two unrelated entities, both about 4.0 s: the time is spent on the event loop while entity states are written, not in one specific attribute.

**What I looked at in the code**
- `google_auth()` already runs in an executor, so that is not the cause.
- The remaining work that runs on the event loop in `_async_update_data` looks like the suspects: `json.loads` of large responses (up to 4 MiB allowed), the enrichment functions (`enrich_snapshot`, `apply_roaming`, `apply_point_information`, `apply_network_information`, …), and the repeated `deepcopy(self.data)` calls. I have not profiled them.

- Every coordinator update calls `_handle_coordinator_update` on every entity (about 20 sensors per client, plus network and point sensors). Each one rebuilds `extra_state_attributes` / `capability_attributes` (device registry lookup per client entity, large dicts such as `usage_windows`, `usage_hourly`, `google_telemetry`) and writes its state, all in one synchronous burst on the loop.

**Suggestions**
0. Override `_handle_coordinator_update` in `WifiEntity` and only call `async_write_ha_state()` when this entity's own item/metric changed since the last update.
1. Move the heavy parsing/enrichment to the executor (or split it with `await asyncio.sleep(0)` between steps).
2. Add options to choose which data groups are read (clients, history/usage, hardware info, LAN diagnostics), so users can keep a light set.
3. Avoid `deepcopy` of the whole snapshot on every publish; use a shallow copy or immutable structures.

Happy to test a build and to provide logs (`homeassistant.components.google_wifi_insights: debug`, or `profiler` / `asyncio` debug) if useful.
