# Rocket Starship Reservations

A small front-end demo for fictional starship reservations with a retro-futuristic cartoon UI.

## Start

```bash
just start
```

Then open the local Vite URL shown in the terminal.

## Use

- Enter a passenger name
- Pick a destination from the predefined planets and moons
- Choose passenger count and departure date
- Review the estimated ticket price and travel duration
- Confirm the reservation and see it saved locally in the browser

## Other Commands

```bash
just install
just lint
just clean
```

## Packaging Later

The app is front-end only and stores reservations in `localStorage`, so it can later be wrapped by an Electron shell with minimal changes. A future desktop pass can add an `electron/` folder that loads the built SPA.
