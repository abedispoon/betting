# Welcome to your Lovable project

## Project info

**URL**: https://lovable.dev/projects/52032b91-af51-47c5-bff5-d0d3aa88101f

## How can I edit this code?

There are several ways of editing your application.

**Use Lovable**

Simply visit the [Lovable Project](https://lovable.dev/projects/52032b91-af51-47c5-bff5-d0d3aa88101f) and start prompting.

Changes made via Lovable will be committed automatically to this repo.

**Use your preferred IDE**

If you want to work locally using your own IDE, you can clone this repo and push changes. Pushed changes will also be reflected in Lovable.

The only requirement is having Node.js & npm installed - [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

Follow these steps:

```sh
# Step 1: Clone the repository using the project's Git URL.
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory.
cd <YOUR_PROJECT_NAME>

# Step 3: Install the necessary dependencies.
npm i

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev
```

---

# Data & API integration (added by refactor)

This section documents the data architecture introduced to centralize mocks and provide a switch to use real APIs.

## Summary

- Mocks are centralized under `src/mocks/` (events, match, admin, predictions).
- `dataService` (`src/services/dataService.ts`) exposes methods used by UI components. It returns mocks when `USE_REAL_API` is false and calls `apiClient` when true.
- `apiClient` (`src/services/apiClient.ts`) is a thin wrapper around `SportsApiService` (in `src/services/sportsApi.ts`) that contains provider-specific logic.
- Toggle `USE_REAL_API` in `src/services/config.ts` or via env variables to switch behavior.

## How to place your API key

- Do NOT commit API keys.
- For Vite: create a `.env` file at the project root with:

```
VITE_FOOTBALL_DATA_API_KEY=your_api_key_here
VITE_USE_REAL_API=true
```

- For Create-React-App style envs use:

```
REACT_APP_FOOTBALL_DATA_API_KEY=your_api_key_here
REACT_APP_USE_REAL_API=true
```

- `src/services/config.ts` reads both env styles and exports `USE_REAL_API` and `DEFAULT_API_KEY`.
- Alternatively you can call `apiClient.setApiKey(yourKey)` in your bootstrap code.

## Key files and exported methods

### `src/services/config.ts`

- Exports `USE_REAL_API` (boolean) and `DEFAULT_API_KEY` (string). Reads env variables (VITE*\*/REACT_APP*\*).

### `src/services/sportsApi.ts`

- Class `SportsApiService` implementing provider-specific fetch logic.
- Methods:
  - `setApiKey(key: string)` — set API key used in request headers.
  - `setProvider(provider)` — set which provider to use ("football-data", "api-sports", "rapid-api").
  - `getLeagues()` — returns `League[]` (provider dependent).
  - `getTeamsForLeague(code)` — returns `Team[]`.
  - `getMatchesForLeague(code, dateFrom?, dateTo?)` — returns `Match[]`.
  - `getStandingsForLeague(code)` — returns `Standing[]`.
  - `getLiveMatches()` — returns `Match[]` in live status.
  - `getTeamDetails(id)` — returns `Team`.
  - `getMatchDetails(id)` — returns `Match`.

### `src/services/apiClient.ts`

- Wrapper class `ApiClient` that constructs `SportsApiService` and forwards methods.
- Exports `apiClient` as the default instance.

### `src/services/dataService.ts`

- Methods intended for UI components:
  - `getEvents(sport: 'football'|'basketball'|'other')` — returns an array of event items (mocks or API results).
  - `getMatch(matchId: string)` — returns match details (mock or API result).
  - `getPredictions()` — returns predictions list.
  - `getAdminUsers()`, `getAdminTickets()`, `getAdminConversation()`, `getAdminEvents()` — admin helpers returning mocks.
- Behavior: If `USE_REAL_API === false`, returns mocks. If true, attempts to call `apiClient` and falls back to mocks on errors.

### `src/mocks/`

- `events.ts` — `sampleEvents` grouped by sport.
- `match.ts` — `sampleMatch` object used by `MatchLive` when mocks are enabled.
- `predictions.ts` — `samplePredictions` array.
- `admin.ts` — `mockUsers`, `mockTickets`, `mockConversation`, and `mockEvents` created from `sampleEvents`.

### Components wired to `dataService`

- `src/components/FeaturedEvents.tsx` — now fetches events from `dataService.getEvents(activeTab)`.
- `src/components/PredictionHighlight.tsx` — now loads predictions via `dataService.getPredictions()`.
- `src/pages/MatchLive.tsx` — now loads match via `dataService.getMatch(id)` and simulates live updates.
- `src/pages/admin/*` — `AdminUsers`, `AdminSupport`, `AdminEvents` now call the corresponding `dataService` admin helpers.

## How to switch to real API

1. Add API key to `.env` as described above.
2. Set `VITE_USE_REAL_API=true` (or `REACT_APP_USE_REAL_API=true`) and restart the dev server.
3. Optionally call `apiClient.setApiKey(DEFAULT_API_KEY)` early in your app bootstrap.

## Local PHP backend (optional, dev only)

A lightweight PHP API is included in `backend-php/` for local development and to exercise the app against a real HTTP API instead of mocks. It contains the SQL schema, a seeder, and simple JSON endpoints. To use it:

- Import the schema and run the seeder (adjust the php/mysql path for your system). On Windows with XAMPP PHP:

```powershell
# import schema into your MySQL/MariaDB instance (example using mysql client)
mysql -u root -p < backend-php/db/init.sql

# run the PHP seeder (uses PDO; creates seeded users and sample data)
C:\xampp\php\php.exe backend-php/db/seed.php
```

- Start the PHP built-in server (serves the API from `backend-php/api`):

```powershell
C:\xampp\php\php.exe -S 127.0.0.1:8000 -t backend-php/api
```

- Enable the frontend to call the local API by creating a `.env` file at the project root with:

```
VITE_USE_REAL_API=true
```

Then restart the Vite dev server (`npm run dev`). The frontend will call `http://127.0.0.1:8000` via the data service. See `backend-php/README.md` for more details and the seeded credentials.

## Remaining issues / recommended follow-ups

- Type mapping: responses from real providers may have different shapes than mocks. `dataService` currently applies some ad-hoc normalization. For production, implement explicit mapping functions that convert API responses into the UI types (EventItem, LiveMatch, Prediction).
- Tests: add unit tests for `dataService` normalization and `sportsApi` wrappers.
- Linting: a few casts and temporary helpers were added to suppress type errors; these should be replaced by stricter mappings.
- Error handling: consider surfacing API errors to the UI (toasts or banners) instead of always falling back silently to mocks.

---

If you want, I can now run `npm run dev` to capture runtime errors and fix anything left.

**Edit a file directly in GitHub**

- Navigate to the desired file(s).
- Click the "Edit" button (pencil icon) at the top right of the file view.
- Make your changes and commit the changes.

**Use GitHub Codespaces**

- Navigate to the main page of your repository.
- Click on the "Code" button (green button) near the top right.
- Select the "Codespaces" tab.
- Click on "New codespace" to launch a new Codespace environment.
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/52032b91-af51-47c5-bff5-d0d3aa88101f) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes it is!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/tips-tricks/custom-domain#step-by-step-guide)

---

# Casino Nova Integration (Full Project)

The full `casino-nova-main` project is now integrated under `src/casino-nova/` in this repository. To launch the casino UI from Central Bet Africa:

- The "casino en ligne" button in the main navigation opens the full casino experience (not just demo games).
- All code, assets, and modules from `casino-nova-main` are preserved.
- You can develop or update the casino UI in `src/casino-nova/` as a standalone app or as part of the main project.

# Backend-Driven Predictions

Predictions are now generated using real match history, team form, and head-to-head data from the database. The backend provides endpoints that aggregate:
- Each team's recent matches
- Direct confrontations (head-to-head)
- League and match context

If you want to extend or customize the prediction logic, see `backend-php/api/predictions/list.php` and related endpoints.

# How to commit and push this project to a new GitHub repository

1. Initialize a git repository (if not already):
   ```bash
   git init
   ```
2. Add all files:
   ```bash
   git add .
   ```
3. Commit your changes:
   ```bash
   git commit -m "Initial commit: Central Bet Africa with integrated Casino Nova and backend-driven predictions"
   ```
4. Create a new repository on GitHub (via the website), then link it:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_NEW_REPO.git
   ```
5. Push to GitHub:
   ```bash
   git branch -M main
   git push -u origin main
   ```

Replace `YOUR_USERNAME` and `YOUR_NEW_REPO` with your GitHub username and the name of your new repository.

---

# Quick Start (Full Stack)

- See above for backend (PHP/MySQL) and frontend (Vite/React) run instructions.
- To run the full casino UI, ensure all dependencies are installed in both the main project and `src/casino-nova/` if you want to develop it separately.
- For backend-driven predictions, make sure the PHP backend is running and seeded.

---
