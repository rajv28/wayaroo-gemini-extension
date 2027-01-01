# Wayaroo MCP Tools Reference (20 Read-Only Tools)

Endpoint: `https://app.wayaroo.com/mcp` (Streamable HTTP JSON-RPC 2.0, no authentication required).

| Tool | Required Inputs | Optional Inputs | Coverage & Output |
| :--- | :--- | :--- | :--- |
| `search_places` | `query` | `near_lat`, `near_lon` | Multilingual place, station, and address search returning names, details, and coordinates (`lat`, `lon`). |
| `plan_trip` | `from`, `to` | `mode` (`car`, `bike`, `foot`, `transit`), `less_walk` | Travel time, distance, estimated car fuel cost, transit door-opening side hints (VIC & NSW), and `open_in_wayaroo` trip link. |
| `park_and_ride` | `from`, `to` | `buffer_min` (`1..20`), `arrive_by` (`HH:MM`) | Best nearby train station to drive to, drive time + parking buffer, next live train, and backup departure. |
| `live_departures` | `lat`, `lon` | `radius_m` (`100..2500`), `limit` (`1..12`) | Next live and scheduled trains, trams, buses, and ferries nearby (VIC, NSW, QLD, SA, NZ, and open global feeds) with platform, delay, and door side. |
| `live_vehicles_nearby` | `lat`, `lon` | `radius_km` (`0.5..25`), `modes` (`r`, `t`, `b`, `f`) | Live counts and closest moving trains (`r`), trams (`t`), buses (`b`), and ferries (`f`). |
| `transit_fares` | `lat`, `lon` | `day` (`YYYY-MM-DD`) | AU & NZ public transport fare caps, concessions, and regional rules (Myki, Opal, QLD 50c, TAS, SA, WA, ACT, AT HOP, Snapper, Metrocard, SuperGold). |
| `transit_and_road_disruptions` | `lat`, `lon` | `radius_km` (`1..50`) | Active road closures, roadworks, and incidents from official road authority feeds (no police data; advisory only). |
| `cheapest_fuel` | `lat`, `lon` | `fuel` (`U91`, `E10`, `U95`, `U98`, `DSL`, `LPG`), `radius_km` (`1..50`) | Cheapest nearby fuel stations (official AU state feeds, NZ MBIE CC BY 4.0 weekly benchmark, and 7-day driver-shared prices). |
| `fuel_price_cycle` | `lat`, `lon` | `fuel` (`U91`, `E10`, `U95`, `U98`, `DSL`, `LPG`) | Fuel price cycle stage (near low, falling, mid-cycle, or rising) from official Australian state feeds. |
| `ev_chargers_nearby` | `lat`, `lon` | `radius_km` (`1..40`), `min_kw` (`0..500`), `limit` (`1..20`) | Public EV charging stations with operator, connector types, power (kW), and distance (Open Charge Map + OpenStreetMap). |
| `parking_nearby` | `lat`, `lon` | `radius_km` (`0.2..10`), `limit` (`1..20`) | Off-street car parks (OpenStreetMap) plus live kerbside bay availability where council open-data sensors exist. |
| `find_toilets` | `lat`, `lon` | `open_now` (`boolean`), `limit` (`1..20`) | Public toilets nearby (Australian National Public Toilet Map + OpenStreetMap worldwide) with live open/closed hours, accessibility, and baby change. |
| `community_amenities_nearby` | `lat`, `lon`, `kind` | `radius_km` (`0.3..25`), `limit` (`1..20`) | `kind` enum (15 layers): `water`, `showers`, `rest`, `camping`, `aed`, `library`, `pharmacy`, `playgrounds`, `dogparks`, `picnic`, `lookouts`, `charge` (phone/powerbank charging), `bikes` (bike/scooter share), `services` (hospitals/public EDs), `bins` (58 CC BY Australian & New Zealand council kerbside bin-night schedules across VIC, NSW, QLD, SA, WA, TAS, ACT & NZ with zero stored addresses). |
| `low_bridges_and_limits` | `lat`, `lon` | `radius_km` (`0.5..20`), `vehicle_height_m` (`1.5..6`) | Mapped height clearance, weight, and length limits for trucks, vans, and caravans (OpenStreetMap ODbL; advisory only). |
| `speed_limit_check` | `lat`, `lon` | `heading_deg` (`0..360`) | Mapped speed limit, active roadworks speed reductions, and typical road speed (advisory only). |
| `weather_now` | `lat`, `lon` | — | Temperature, feels-like, wind, rain, cloud cover, and US AQI (PM2.5) anywhere on Earth from NOAA GFS / GEFS-Aerosols forecasts. |
| `emergency_warnings_and_fires` | `lat`, `lon` | `radius_km` (`5..200`) | VicEmergency, NSW RFS, ACT ESA warnings and NASA FIRMS satellite heat spots (advisory only; call `000` in emergencies). |
| `earthquakes_nearby` | `lat`, `lon` | `radius_km` (`10..1500`), `min_magnitude` (`0..9`) | Past 7 days of earthquakes from Geoscience Australia (CC BY 4.0) and USGS worldwide (advisory only). |
| `australia_water_and_coastline` | `lat`, `lon` | `radius_km` (`1..60`) | Digital Earth Australia satellite wet-surface percentage for lakes/dams (`DEA Waterbodies v3`) and 37-year shoreline change rates (`DEA Coastlines`, CC BY 4.0). |
| `sky_events_and_aurora` | `lat`, `lon` | `window_days` (`1..120`) | Upcoming supermoons, eclipses, and meteor showers with local moonrise time/azimuth plus NOAA aurora outlook. |
