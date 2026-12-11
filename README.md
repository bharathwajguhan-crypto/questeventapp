# QUEST 2027 Frontend

QUEST 2027 is a responsive React website for an interschool competition judging portal. Judges can select events, levels, and sub-events, enter the top three students, and submit scores. An admin page summarizes the top five schools and displays submitted records.

## Requirements

- Node.js and npm

## Run locally

From the project directory, install dependencies and start Vite:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser. To stop the development server, press `Ctrl+C` in the terminal.

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Build the production website into `dist/`. |
| `npm run preview` | Serve the production build locally for review. Run the build first. |

## Pages

- `index.html` — QUEST landing page
- `login.html` — judge login and the admin entry button
- `dashboard.html` — event selection and search
- `levels.html` — event level selection
- `subevents.html` — competition sub-event selection
- `judging.html` — top-three score entry and submitted results
- `admin.html` — school rankings and submitted judge records

The HTML files are Vite entry pages. React page components and route handling are in `src/main.jsx`; event and school information is in `src/data.js`. Each page imports its existing stylesheet from the project root. Event artwork used by the app is in `public/images/`.

## Demo behavior and data

This frontend currently uses browser storage as a temporary stand-in for a backend:

- Judge demo credentials are `judge` / `judge1234`.
- Selecting Admin opens the admin dashboard directly.
- Login session details are stored in `sessionStorage`.
- Submitted scoring records are stored in `localStorage` under `questMarks` and remain in that browser until cleared.
- Each first, second, and third place entry receives 30, 20, and 10 points respectively. The admin school totals are calculated from the records stored in that browser.

There is no Supabase or other backend connection configured yet. Browser storage is not shared between devices or browsers and is not suitable for production authentication or authoritative scoring. The storage helpers are grouped in `src/services/browserStore.js` as a starting point for a future backend integration.

## Production build and deployment

Run `npm run build`; Vite writes the deployable site to `dist/`. The GitHub Actions workflow in `.github/workflows/static.yml` builds and deploys the site to GitHub Pages when changes are pushed to the `master` branch, or when the workflow is run manually.
