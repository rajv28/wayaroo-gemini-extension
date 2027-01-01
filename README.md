# Wayaroo — Live Maps, Transit, Fuel, Amenities & Open Data for Google Antigravity and Gemini

Connect **Google Antigravity** (`agy`, Antigravity App, Antigravity IDE) and **Google Gemini** (Gemini CLI & MCP-enabled Gemini workflows) to **Wayaroo** (`https://app.wayaroo.com/mcp`) for grounded, real-time getting-around answers across **20 read-only tools**.

- **Free & zero setup**: Public Streamable HTTP MCP endpoint (`https://app.wayaroo.com/mcp`) — no API key, OAuth login, or local server process required.
- **Works everywhere**: Compatible with macOS, Linux, Windows, and headless Antigravity Remote Agents.
- **Interactive Antigravity MCP App UI**: Visual tools (`cheapest_fuel`, `live_departures`, `find_toilets`, `plan_trip`, `weather_now`, `community_amenities_nearby` including `kind: "bins"`) render an interactive Light/Dark mini-map radar card (`ui://wayaroo/card.html`) inline in Google Antigravity chat.
- **Grounded open data**: Returns source attributions and 1-tap `open_in_wayaroo` links that launch the live map, vehicle tracker, or turn-by-turn route on [app.wayaroo.com](https://app.wayaroo.com).

---

## Install

### Google Antigravity (App, IDE & `agy` CLI)

Install directly from GitHub:

```bash
agy plugin install https://github.com/rajv28/wayaroo-gemini-extension
```

Once published in the Antigravity Marketplace, you can also open the plugin card directly in the Antigravity App (`antigravity://plugin/wayaroo?marketplace=antigravity-plugins-partners`) or install via:

```bash
agy plugin install wayaroo@antigravity-plugins-partners
```

Invoke the bundled skill anytime in chat with `/wayaroo` or ask naturally.

### Google Gemini CLI

Install from the [Gemini CLI Extension Gallery](https://geminicli.com/extensions/browse/) or directly via GitHub:

```bash
gemini extensions install https://github.com/rajv28/wayaroo-gemini-extension
```

Bundled Gemini CLI slash commands:
- `/wayaroo:toilets <place>` — Open public toilets nearby with hours, accessibility, and baby change
- `/wayaroo:fuel <place>` — Cheapest nearby fuel stations (`U91`, `E10`, `U95`, `U98`, `DSL`, `LPG`) + price cycle advice
- `/wayaroo:departures <station or suburb>` — Next live train, tram, bus, and ferry departures
- `/wayaroo:trip <from> to <to>` — Car, transit, cycling, walking, or Park & Ride trip plan
- `/wayaroo:weather <place>` — Current temperature, feels-like, wind, rain, and US AQI
- `/wayaroo:bins <AU or NZ address or suburb>` — Upcoming kerbside council bin-night dates across 58 CC BY councils (`VIC`, `NSW`, `QLD`, `SA`, `WA`, `TAS`, `ACT` & `NZ`)

### Direct Streamable HTTP MCP Endpoint

Any MCP client supporting **Streamable HTTP** (`2025-03-26` / `2025-06-18` / `2025-11-25`) can connect directly without authentication:

```json
{
  "mcpServers": {
    "wayaroo": {
      "url": "https://app.wayaroo.com/mcp"
    }
  }
}
```

---

## Bundled Read-Only MCP Tools (20)

| Tool | What It Returns |
| :--- | :--- |
| `search_places` | Multilingual search for places, stations, landmarks, and street addresses (`lat`, `lon`). |
| `plan_trip` | Car, bike, walking, or public transport (VIC & NSW) travel time, distance, fuel cost estimate, door-side hints, and live Wayaroo trip link. |
| `park_and_ride` | Best nearby train station to drive to, drive time + parking buffer, next connecting live train, and backup service. |
| `live_departures` | Next live and scheduled trains, trams, buses, and ferries nearby (VIC, NSW, QLD, SA, NZ, and open global feeds) with platform, delay, and door side. |
| `live_vehicles_nearby` | Live counts and closest moving trains, trams, buses, and ferries around a coordinate. |
| `transit_fares` | AU & NZ public transport fare caps, concessions, and regional updates (Myki, Opal, QLD 50c, TAS, SA, WA, ACT, AT HOP, Snapper, Metrocard, SuperGold). |
| `transit_and_road_disruptions` | Active road closures, roadworks, and incidents from official road authority feeds (zero police data; advisory only). |
| `cheapest_fuel` | Cheapest nearby fuel (`U91`, `E10`, `U95`, `U98`, `DSL`, `LPG`) from official Australian state feeds, NZ MBIE weekly benchmarks (CC BY 4.0), and 7-day driver-shared prices. |
| `fuel_price_cycle` | Whether local fuel prices are near a recent low, falling, mid-cycle, or rising (official Australian state feeds). |
| `ev_chargers_nearby` | Public EV charging stations with operator, plug types, fast DC power (kW), and distance (Open Charge Map + OpenStreetMap). |
| `parking_nearby` | Off-street car parks (OpenStreetMap) plus live kerbside parking bay sensor status where council open data exists. |
| `find_toilets` | Public toilets nearby (Australian National Public Toilet Map + OpenStreetMap worldwide) with live open-now status, hours, accessibility, and baby change. |
| `community_amenities_nearby` | 15 open-data layers: `water`, `showers`, `rest`, `camping`, `aed`, `library`, `pharmacy`, `playgrounds`, `dogparks`, `picnic`, `lookouts`, `charge` (phone/powerbank kiosks), `bikes` (bike/scooter share), `services` (hospitals/EDs), and `bins` (58 CC BY Australian & New Zealand council kerbside bin-night schedules). |
| `low_bridges_and_limits` | Mapped height clearance, weight, and length restrictions for trucks, vans, and caravans (OpenStreetMap ODbL; advisory only). |
| `speed_limit_check` | Mapped speed limit, temporary roadworks speed reductions, and typical measured road speed (advisory only). |
| `weather_now` | Temperature, feels-like, wind, rain, cloud cover, and US AQI (PM2.5) anywhere on Earth from NOAA GFS / GEFS-Aerosols forecasts. |
| `emergency_warnings_and_fires` | VicEmergency, NSW RFS, ACT ESA warnings and NASA FIRMS satellite heat spots (advisory only; call `000` in Australia or local emergency services). |
| `earthquakes_nearby` | Recent earthquakes over the past 7 days from Geoscience Australia (`Earthquakes@GA`, CC BY 4.0) and USGS worldwide (advisory only). |
| `australia_water_and_coastline` | Digital Earth Australia satellite lake/dam wet-surface levels (`DEA Waterbodies v3`) and 37-year shoreline erosion/growth rates (`DEA Coastlines`, CC BY 4.0). |
| `sky_events_and_aurora` | Upcoming supermoons, solar/lunar eclipses, and meteor showers with local moonrise time and compass direction, plus NOAA aurora outlook. |

---

## Starter Prompts

- *"Find a public toilet open right now near Flinders Street Station, Melbourne"*
- *"Where is the cheapest U91 fuel near Parramatta and where is the price cycle?"*
- *"Show live train and tram departures and current weather near Circular Quay, Sydney"*
- *"Plan a Park & Ride trip from Werribee to Melbourne Central arriving by 08:45"*
- *"Are there any fast EV chargers (150 kW+) and drinking water taps near Auckland CBD?"*

---

## Privacy, Safety & Data Credits

- **Read-only & privacy-first**: Wayaroo's MCP connector requires no account and stores no personal queries. See [Privacy Policy](https://wayaroo.com/privacy.html) and [Terms of Use](https://wayaroo.com/terms.html).
- **Advisory notice**: Open-data feeds can be delayed or incomplete (Victorian official fuel prices are delayed by at least 24 hours; clearance, speed, roadworks, earthquake, and emergency feeds are advisory only). Always obey posted road signs and call `000` (Australia), `111` (New Zealand), or local emergency services in an emergency.
- **Data credits & open licences**: Full source attributions are published at [wayaroo.com/credits.html](https://wayaroo.com/credits.html).

## Links & Support

- **Web App**: [https://app.wayaroo.com](https://app.wayaroo.com)
- **AI Connector Guide**: [https://wayaroo.com/ai.html](https://wayaroo.com/ai.html)
- **Discovery Schema**: [https://app.wayaroo.com/.well-known/mcp.json](https://app.wayaroo.com/.well-known/mcp.json)
- **Publisher**: Ozrsym Pty Ltd ([https://wayaroo.com](https://wayaroo.com))
- **Support**: [support@wayaroo.com](mailto:support@wayaroo.com)
- **License**: [MIT](./LICENSE)
