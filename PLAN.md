# Starship Reservations SPA With Linting and Browser Validation

## Summary

- Build a small frontend-only React + TypeScript SPA with `Vite` + `TanStack Router`, `shadcn/ui`, Tailwind, and `localStorage`.
- Keep the app intentionally lightweight: one main route, one reservation workflow, no backend, no SQLite, and code organized so an Electron shell can wrap it later without restructuring.
- During implementation, explicitly use the `frontend-design` skill to drive the retro-futuristic Jetsons-style visual direction, and use the `playwright` skill for final browser smoke validation and screenshots.

## Key Changes

- Project structure:
  - `src/routes/index.tsx` for the single-screen app shell
  - `src/components/` for `reservation-form`, `trip-estimate`, `confirmation-message`, and `reservation-history`
  - `src/lib/` for `destinations.ts`, `calculations.ts`, `storage.ts`, and `types.ts`
  - root files for `package.json`, `vite.config.ts`, `components.json`, Tailwind config, ESLint config, `Justfile`, `PLAN.md`, and `README.md`
- Stack and UI:
  - Use `TanStack Router` with a single `/` route now, but keep the route-tree shape ready for future expansion
  - Use shadcn `Card`, `Button`, `Input`, `Label`, `Select`, and textarea-free simple form controls
  - Use a retro-futuristic cartoon direction with rounded capsules, playful labels, bright aqua/orange accents, soft gradients, and one decorative background layer
  - Keep the layout simple: reservation form on one side, live estimate and latest reservations on the other, collapsing cleanly to one column on mobile
- Domain model and behavior:
  - `Destination = { id, name, kind, distanceKm }`
  - `ReservationDraft = { passengerName, destinationId, passengerCount, departureDate }`
  - `ConfirmedReservation = ReservationDraft & { id, confirmedAt, priceUsd, travelSeconds }`
  - Hardcode a small destination dataset mixing planets and moons with fictional distances from Earth
  - Calculate `priceUsd = distanceKm * 0.10`
  - Calculate `travelSeconds = distanceKm / 299_792`
  - Format arrival as a friendly travel-duration estimate, not a calendar arrival timestamp
  - Show estimate details before confirmation, then persist confirmed reservations in `localStorage`, reset the form, and show a friendly congratulations message
  - Passenger count is collected and displayed in saved reservations but does not affect price in v1 because pricing is distance-only
- Electron readiness:
  - Keep persistence isolated in `storage.ts`
  - Avoid SSR, server loaders, Node-only renderer logic, and backend dependencies
  - Keep the app as a static SPA that can later be wrapped by an `electron/` entrypoint

## Tooling

- ESLint:
  - Add a minimal ESLint setup for React + TypeScript using the current flat-config style
  - Include rules focused on basic correctness and readability, not heavy stylistic enforcement
  - Add `pnpm lint` as a standard script and expose `just lint`
- Justfile:
  - Follow the wiki contract with private `default: help`, documented public recipes, and grouped common commands
  - Include `install`, `start`, `lint`, `stop`, `logs`, and `clean`
  - `start` is the single-command demo entrypoint and should install dependencies if needed before starting Vite
  - `stop` and `logs` remain documented lightweight placeholders for now, since the local dev flow is a direct Vite process
- Documentation:
  - Store the approved implementation plan in `PLAN.md` before scaffolding
  - Keep `README.md` brief: install, start, interact with the form, and note the future Electron packaging path

## Validation

- Do not add unit tests in this pass
- Use the `playwright` skill for browser-level validation after implementation:
  - launch the local app
  - verify the reservation flow from form entry to confirmation
  - verify confirmed reservations persist after refresh
  - capture at least one desktop screenshot and one mobile-sized screenshot
  - store artifacts under `output/playwright/`
- Acceptance criteria:
  - `just start` launches the app for local browser use
  - the form shows price and travel-duration estimates before confirmation
  - confirmation persists locally and survives refresh
  - `pnpm lint` and `just lint` run cleanly
  - the UI reads as playful and polished rather than generic

## Assumptions

- Chosen framework shape remains `TanStack Router + Vite`, not `TanStack Start`
- Browser persistence stores confirmed reservation history, not draft autosave
- Playwright is used as CLI-driven smoke validation and screenshot capture, not as committed `@playwright/test` specs
- Future Electron work is out of scope for this pass beyond keeping the SPA packaging-friendly
