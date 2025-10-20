# Backend PHP API for Central Bet Africa (Local)

This folder contains a minimal PHP backend to use as a local JSON API for the Central Bet Africa frontend.

Structure

- `db/init.sql` - MySQL schema and seed data
- `api/config.php` - PDO config helper and JSON helpers
- `api/auth` - `login.php`, `register.php`
- `api/account` - `balance.php`, `deposit.php`, `withdraw.php`
- `api/sports` - `list.php`, `championships.php`
- `api/teams` - `list.php`
- `api/matches` - `list.php`
- `api/bets` - `place.php`
- `api/auth/me.php` - get authenticated user info
- `api/account/transactions.php` - list user transactions
- `api/bets/history.php` - list user bets
- `api/matches/detail.php` - match detail with events
- `api/matches/events.php` - match events
- `api/teams/history.php` - team historical records

Quick start

1. Create the database and tables:

```bash
mysql -u root -p < db/init.sql
```

2. Optionally edit `api/config.php` or copy to `api/config.local.php` to set DB credentials.

3. Run PHP built-in server from this folder:

```bash
php -S 127.0.0.1:8000 -t api
```

4. Example requests:

Register:

```bash
curl -X POST http://127.0.0.1:8000/auth/register.php -H "Content-Type: application/json" -d '{"username":"alice","email":"a@x.com","password":"pass123"}'
```

Login:

```bash
curl -X POST http://127.0.0.1:8000/auth/login.php -H "Content-Type: application/json" -d '{"username":"alice","password":"pass123"}'
```

Get sports:

```bash
curl http://127.0.0.1:8000/sports/list.php
```

Place a bet (example):

```bash
curl -X POST http://127.0.0.1:8000/bets/place.php -H "Content-Type: application/json" -H "Authorization: Bearer <TOKEN>" -d '{"stake":10,"selections":[{"match_id":1,"market":"1X2","selection":"1","odds":2.1}]}'
```

Get current user (me):

```bash
curl -H "Authorization: Bearer <TOKEN>" http://127.0.0.1:8000/auth/me.php
```

List transactions:

```bash
curl -H "Authorization: Bearer <TOKEN>" http://127.0.0.1:8000/account/transactions.php
```

Bet history:

```bash
curl -H "Authorization: Bearer <TOKEN>" http://127.0.0.1:8000/bets/history.php
```

Match detail (with events):

```bash
curl http://127.0.0.1:8000/matches/detail.php?id=1
```

Match events:

```bash
curl http://127.0.0.1:8000/matches/events.php?match_id=1
```

Team history:

```bash
curl http://127.0.0.1:8000/teams/history.php?team_id=1
```

Notes

- This is intentionally minimal: no input rate limiting, no advanced auth, and suitable only for local development and testing.
- You can expand endpoints to include CRUD for matches/teams and settle bets using server-side workers.

## Seeder

A simple PDO-based seeder is included to populate the database with mock data based on the frontend mocks.

Run the seeder after importing the schema:

```bash
php backend-php/db/seed.php
```

This will truncate and insert mock users, accounts, sports, championships, teams, matches, match events, and a sample bet.
## Casino (new)

We added a simple slot game backed by the database with proper balance debits/credits and a spins ledger.

### Database migration

Apply the casino migration:

```
mysql -u root -p central_bet_africa < backend-php/db/migrations/003_casino.sql
```

It creates:
- `casino_games`: games catalog (pre-seeded with `simple-3-reel`)
- `casino_spins`: immutable ledger of spins and results

### Endpoint

Spin endpoint (Bearer token required):

```
POST /casino/slot_spin.php
Authorization: Bearer <TOKEN>
Content-Type: application/json

{
  "game_slug": "simple-3-reel",
  "bet": 100
}
```

Response:

```
{
  "ok": true,
  "result": {
    "symbols": ["CHERRY","BELL","LEMON"],
    "combo": "CHERRY-BELL-LEMON",
    "multiplier": 0,
    "bet": 100,
    "payout": 0
  },
  "balance": 24900
}
```

### Frontend wiring

Set in project root `.env`:

```
VITE_USE_REAL_API=database
VITE_BACKEND_URL=http://127.0.0.1:8000
```

Use the Slots page at `/casino/slots` to perform real spins when logged in; it calls the backend endpoint and updates balance.


## Seeded users (credentials)

The seeder adds a few users with password `pass123`. You'll find a `seeded_users.json` file with the exact usernames.

Example seeded user (first user):

- username: `jean`
- email: `jean@example.com`
- password: `pass123`

## Using the API from the frontend

The frontend uses `src/services/config.ts` and the `USE_REAL_API` flag to decide whether to use the bundled mocks or call real APIs.

To point the frontend at this PHP backend for local development:

1. Create a `.env` file at the project root with the following lines:

```
VITE_USE_REAL_API=true
# (not required for this PHP server but keep for parity)
VITE_FOOTBALL_DATA_API_KEY=
```

2. Ensure the PHP server is running:

```
php -S 127.0.0.1:8000 -t backend-php/api
```

3. Restart the frontend dev server (`npm run dev`). `src/services/dataService.ts` is already wired to call `http://127.0.0.1:8000/...` for matches and match detail when `USE_REAL_API` is true. No structural changes to the site were made — the dataService maps API shapes to the UI types the app expects.

## Notes

- I intentionally did not change the website structure. The existing UI will continue to work because `dataService` maps backend shapes to the UI shapes. If you want me to wire additional endpoints (predictions, admin lists, etc.) to the PHP API, I can add those mappings the same way.
- The seeded users file is `backend-php/seeded_users.json` for your convenience.

## Integration tests

A simple PowerShell integration script is included to exercise the main API flows (login, list matches, place a bet, check balance, transactions, and bet history).

- Script path: `backend-php/tests/integration.ps1`
- To run (PowerShell, while the PHP server is running):

```powershell
# from project root
powershell -NoProfile -ExecutionPolicy Bypass -File backend-php/tests/integration.ps1
```

The script will try to read `backend-php/seeded_users.json` for credentials and fall back to the default seeded user (`jean` / `pass123`) if the file is missing or malformed.

Use this to validate the local API quickly after seeding and starting the PHP built-in server.
