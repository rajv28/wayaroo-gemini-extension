---
name: wayaroo
description: >-
  Query Wayaroo's 20 free read-only MCP tools for live train, tram, bus, and ferry
  departures, transit fares, Park & Ride, cheapest AU & NZ fuel and price cycles,
  open public toilets, EV chargers, parking, 15 community amenity layers (including
  58 CC BY Australian & New Zealand council kerbside bin-night schedules via `kind: "bins"`), low-bridge
  limits, road disruptions, weather and US AQI, earthquakes, bushfire warnings,
  Australian waterbodies/coastlines, and sky events. Use whenever the user asks
  about local places, getting around, transit, fuel, bin nights, amenities, hazards, or trip plans.
license: MIT
---

# Wayaroo Live Map & Local Intelligence Skill

Use the connected `wayaroo` MCP server (`https://app.wayaroo.com/mcp`) to answer real-world travel, transit, fuel, amenity, weather, hazard, and astronomy questions with grounded open data.

## Workflow

1. **Resolve Named Locations**:
   - If the user names a station, suburb, landmark, or street address and the target tool takes `lat` and `lon`, call `search_places(query="...")` first.
   - `plan_trip` and `park_and_ride` accept place names or `"lat,lon"` strings directly in `from` and `to`.
2. **Call the Matching Tool(s)**:
   - Combine complementary calls in parallel when helpful (for example, `cheapest_fuel` + `fuel_price_cycle`, or `live_departures` + `weather_now`).
   - See `references/tools-reference.md` for all 20 tools, parameters, enums, and regional coverage.
3. **Present Grounded Results with Live Map Links**:
   - Reply in the user's language.
   - Always include the returned `open_in_wayaroo` or `directions` link so the user can launch the live map or navigation view immediately.
   - Preserve source attributions and advisory safety notes returned by the tool:
     - **Victoria official fuel**: note that official Victorian prices are delayed by at least 24 hours.
     - **Road, speed & clearance tools** (`low_bridges_and_limits`, `speed_limit_check`, `transit_and_road_disruptions`): state that results are advisory and drivers must obey posted signs.
     - **Emergencies & quakes** (`emergency_warnings_and_fires`, `earthquakes_nearby`): advisory only; direct urgent emergencies to `000` (Australia), `111` (New Zealand), or local emergency services.
     - **Solar eclipses** (`sky_events_and_aurora`): remind viewers to use certified ISO 12312-2 solar viewing glasses.
