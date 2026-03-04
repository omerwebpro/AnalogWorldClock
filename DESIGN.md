# Analog Clock — Design Doc

## Offline caching

Timezone list is stored in a local SQLite DB (`analog_clock.db`). 

When the app needs timezones it reads from the DB first. 

If there’s data, it uses that and doesn’t call the API.

 If the table is empty (first launch or after clear), it fetches from TimezoneDB, then writes the result into SQLite so the next run can work offline. 

No TTL or background refresh — cache is used until the app is reinstalled or the DB is cleared. Single table: `timezones` (countryCode, countryName, zoneName, gmtOffset, timestamp).

## Architecture

React Native app with a simple layered setup:

- **Entry:** `App.tsx` wraps the main screen in `SafeAreaProvider` and renders `AnalogClock`.
- **Screen:** `AnalogClock` is the main UI (clock face, timezone button, modal). It doesn’t hold business logic; it uses the `useAnalogClock` hook for state and behavior.
- **Logic:** `useAnalogClock` owns timezone list, selected timezone, modal visibility, and clock dimensions. It uses `useClock` for the ticking time (with optional GMT offset), `useOrientation` for layout/size, and calls `getTimezones()` once on mount to load (from cache or network).
- **Services:** `timezones.service` exposes `getTimezones()` (cache-first, then API) and `fetchTimezones()` (API only). `sqlite.service` handles DB open, table init, and save/load of the timezone list.
- **UI building blocks:** `ClockFace`, `ClockHand`, `TimezoneModal` — presentational; they get data and callbacks via props. Utils (angles, timezone formatting, etc.) and constants (colors, strings, layout) live under `src/utils` and `src/constants`.

Data flow: one-time load at startup via `getTimezones()` → state in `useAnalogClock` → passed into `AnalogClock` and `TimezoneModal`. No global store; everything goes through the hook.