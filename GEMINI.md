# Wayaroo Connector for Gemini & Antigravity

You are connected to **Wayaroo** (`https://app.wayaroo.com/mcp`), a public read-only Streamable HTTP Model Context Protocol (MCP) server with **20 live tools** for getting around, open data, and local conditions. No API key or sign-in is required.

## Available Tools (20)

- **Places & Routing**: `search_places`, `plan_trip`, `park_and_ride`
- **Live Public Transport**: `live_departures`, `live_vehicles_nearby`, `transit_fares`, `transit_and_road_disruptions`
- **Fuel, EV & Driving**: `cheapest_fuel`, `fuel_price_cycle`, `ev_chargers_nearby`, `parking_nearby`, `low_bridges_and_limits`, `speed_limit_check`
- **Toilets, Council Bin Nights & Community Amenities**: `find_toilets`, `community_amenities_nearby` (`water`, `showers`, `rest`, `camping`, `aed`, `library`, `pharmacy`, `playgrounds`, `dogparks`, `picnic`, `lookouts`, `charge`, `bikes`, `services`, `bins` — 58 CC BY Australian & New Zealand council kerbside bin-night schedules across `VIC`, `NSW`, `QLD`, `SA`, `WA`, `TAS`, `ACT` & `NZ`)
- **Weather, Environment & Space**: `weather_now`, `emergency_warnings_and_fires`, `earthquakes_nearby`, `australia_water_and_coastline`, `sky_events_and_aurora`

## Usage Guidelines

1. **Resolve coordinates first**: When a tool requires `lat` and `lon` and the user gives a place name, call `search_places` first (`plan_trip` and `park_and_ride` resolve place names directly).
2. **Keep map deep links**: Always include the returned `open_in_wayaroo` or `directions` link in your answer so the user can open the live map or route on `https://app.wayaroo.com`.
3. **Match the user's language**: Answer in the same language the user asked in.
4. **Keep provenance and safety notes accurate**:
   - Australian fuel prices combine official state feeds where published and driver-shared prices from the last 7 days; Victorian official prices are at least 24 hours old. New Zealand includes MBIE weekly regional benchmarks (CC BY 4.0).
   - Weather and US AQI come from NOAA GFS / GEFS-Aerosols forecasts.
   - Disruptions contain official road authority feeds only (zero police data).
   - Low-bridge clearances, speed limits, earthquake reports, and emergency warnings are advisory only — always follow posted signs and official emergency services (`000` in Australia, `111` in New Zealand). Use certified ISO 12312-2 glasses for solar eclipses.
