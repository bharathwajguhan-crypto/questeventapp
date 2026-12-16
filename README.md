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

## Supabase setup

The app uses a single `public.results` table for every event and sub-event. Apply [`supabase/schema.sql`](supabase/schema.sql) in the Supabase SQL Editor. It creates the table, unique placement key, Row Level Security policies, and Realtime publication entry.

The table stores one row per placement. Its unique key is `(event_id, level, subevent_id, position)`, so a judge can reopen a sub-event, edit the three placements, and submit again to update those rows instead of creating duplicates.

Create a Supabase Auth user with this email and the judge password, then disable public user sign-ups in Supabase Auth settings:

- Login username in the app: `judge`
- Supabase Auth email: `judge@quest2027.app`
- Password: `judge1234`

The app checks the username in its login form and verifies the password with Supabase Auth. The admin button opens the admin dashboard without signing in. The results table allows anonymous reads for the public admin chart, but only the authenticated judge account can insert or edit results. Because the admin dashboard is public, submitted student names, schools, and scores are publicly readable.

For local development, copy `.env.example` to `.env.local` and enter your Supabase project URL and publishable key. The provided local `.env.local` is ignored by Git. For GitHub Pages, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` as repository Actions variables and make them available to the build step; do not add a service-role key to the frontend.

The judge page loads saved placements from Supabase and resubmission upserts those placements. The admin page reads the same table, sums each school's scores, and listens for Supabase Realtime changes to refresh the chart. Enable Realtime for `public.results` in Supabase if it was not enabled by the schema script.

## Production build and deployment

Run `npm run build`; Vite writes the deployable site to `dist/`. The GitHub Actions workflow in `.github/workflows/static.yml` builds and deploys the site to GitHub Pages when changes are pushed to the `master` branch, or when the workflow is run manually.
