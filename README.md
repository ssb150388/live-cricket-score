# Live Cricket Score (Angular)

A simple Angular app to view match summaries and live commentary from a backend API.

## Features

- Enter a match ID and view details plus ball-by-ball commentary on one page
- Displays summary info (description, type, ground, status, result)
- Renders centre batting and bowling cards from the summary API
- Uses `/api/match/:id/summary` for match info and `/api/match/:id/commentary` for balls

## Requirements

- Node.js 18+
- npm
- Backend API running at `http://localhost:5000` with the above endpoints

## Install

```bash
npm install
```

## Run (dev)

```bash
npm start
```

Then open http://localhost:4200/

## Test

```bash
npm test
```

## Configuration

- API base is in `src/app/services/match.ts` (`apiUrl`). Update if your backend URL changes.

## Key Files

- `src/app/components/home/` – search input, renders summary + commentary
- `src/app/services/match.ts` – API calls and interfaces
- `src/app/app.routes.ts` – routes (home is main entry)

## Notes

- Commentary endpoint is `/commentary` (already wired)
- Summary supports centre batting/bowling per latest payload
- Templates use async pipes; no manual subscriptions needed
