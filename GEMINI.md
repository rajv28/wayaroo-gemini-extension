# Wayaroo Connector for Gemini

You have access to the **Wayaroo** MCP tools (`find_toilets`, `cheapest_fuel`, `weather_now`, `search_places`, `plan_trip`) via `https://app.wayaroo.com/mcp`.

## Guidelines
- Use `search_places` first when you need coordinates (`lat`, `lon`) for a named place before calling `find_toilets`, `cheapest_fuel`, or `weather_now`.
- Reply in the same language the user asked in.
- Always include the returned `open_in_wayaroo` or `directions` link so the user can open the map, live transit, or turn-by-turn navigation in Wayaroo.
- Keep data notes accurate:
  - Fuel prices in Australia include official state feeds where published and driver-shared prices from the last 7 days; Victorian official prices are at least 24 hours old.
  - Weather and air quality are estimates from NOAA GFS / GEFS-Aerosols forecasts.
  - Public transport planning in `plan_trip` (`mode: "transit"`) is available only when the server has a live planner for that region; otherwise share the `open_in_wayaroo` link.
- Everything is read-only public information; no sign-in or personal data is sent.
