// Central configuration for data source
// How to use:
// - In development you can keep USE_REAL_API=false to use the bundled mocks.
// - To call a real provider, set USE_REAL_API to true and provide an API key.
// Environment variables:
// - For Create-React-App style envs use: REACT_APP_FOOTBALL_DATA_API_KEY and REACT_APP_USE_REAL_API
// - For Vite projects, create a .env file with: VITE_FOOTBALL_DATA_API_KEY and VITE_USE_REAL_API
//   then access them via import.meta.env (Vite exposes env under import.meta.env)
// Example .env (project root):
// VITE_FOOTBALL_DATA_API_KEY=your_api_key_here
// VITE_USE_REAL_API=true

// Resolve USE_REAL_API / DATA_SOURCE from environment (process.env for Node/CRA or import.meta.env for Vite).
// Supported values for the env var (REACT_APP_USE_REAL_API or VITE_USE_REAL_API):
//  - not set or 'false' => 'mock' (use bundled mocks)
//  - 'true' or 'database' => 'database' (use local DB / backend-php)
//  - 'api' => 'api' (use external sports API via apiClient)
const envUseReal1 =
  typeof process !== "undefined"
    ? process.env.REACT_APP_USE_REAL_API
    : undefined;
let envUseReal2: string | undefined = undefined;
let envKey2: string | undefined = undefined;
try {
  // import.meta may not be available in some environments; guard access
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const viteEnv = (import.meta as unknown as { env?: any })?.env;
  if (viteEnv) {
    envUseReal2 = viteEnv.VITE_USE_REAL_API;
    envKey2 = viteEnv.VITE_FOOTBALL_DATA_API_KEY;
  }
} catch {
  // ignore
}
// Determine the desired data source: 'mock' | 'database' | 'api'
const raw = (envUseReal1 || envUseReal2 || "").toString().toLowerCase();
export const DATA_SOURCE: "mock" | "database" | "api" =
  raw === "api"
    ? "api"
    : raw === "database" || raw === "true"
    ? "database"
    : "mock";

// Backwards-compatible boolean
export const USE_REAL_API = DATA_SOURCE !== "mock";

// API provider settings (example)
export const API_PROVIDER: "football-data" | "api-sports" | "rapid-api" =
  "football-data";

// DEFAULT_API_KEY: try multiple env locations (CRA or Vite). You can also set it programmatically
const envKey1 =
  typeof process !== "undefined"
    ? process.env.REACT_APP_FOOTBALL_DATA_API_KEY
    : undefined;
export const DEFAULT_API_KEY = envKey1 || envKey2 || "";

// Note: to set the key locally, create a file named `.env` at the project root (do not commit it):
// VITE_FOOTBALL_DATA_API_KEY=your_key_here
// VITE_USE_REAL_API=true
// Then restart the dev server.
