import { USE_REAL_API, DATA_SOURCE } from "./config";
import apiClient from "./apiClient";

// Import mocks
import { sampleEvents } from "@/mocks/events";
import { sampleMatch } from "@/mocks/match";
import { samplePredictions } from "@/mocks/predictions";
import {
  mockUsers,
  mockTickets,
  mockEvents,
  mockConversation,
} from "@/mocks/admin";

// UI-facing types
export interface EventItem {
  id: string;
  league: string;
  homeTeam: { name: string };
  awayTeam: { name: string };
  time: string;
  date?: string;
  isLive?: boolean;
  isSimulation?: boolean;
  odds: { home: number; draw: number; away: number };
  aiConfidence?: {
    prediction: "home" | "draw" | "away";
    confidence: "high" | "medium" | "low";
    explanation: string;
  } | null;
}

export interface LiveMatch {
  id: string;
  league: string;
  homeTeam: { name: string; stats?: Record<string, number> };
  awayTeam: { name: string; stats?: Record<string, number> };
  homeScore: number;
  awayScore: number;
  minute: number;
  status: string;
  homeStats: Record<string, number>;
  awayStats: Record<string, number>;
  commentary: Array<{ minute: number; text: string; type?: string }>;
  lastUpdate: string | Date;
}

export interface Prediction {
  id: string;
  homeTeam: string;
  awayTeam: string;
  predicted: "home" | "away" | "draw";
  confidence: number;
  explanation?: string;
}

// Mapping helpers: map provider shapes to UI types
const mapApiMatchToLiveMatch = (m: unknown): LiveMatch => {
  // Attempt to map common football-data.org shape to LiveMatch
  try {
    if (!m) throw new Error("empty match");

    // football-data v4 returns { match: {...} } in some endpoints; normalize
    const asObj = m as Record<string, unknown>;
    const raw =
      typeof asObj.match === "object" &&
      asObj.match !== null &&
      typeof (asObj.match as Record<string, unknown>).id !== "undefined"
        ? (asObj.match as Record<string, unknown>)
        : asObj;

    const homeTeamObj = (raw.homeTeam as Record<string, unknown>) || {};
    const awayTeamObj = (raw.awayTeam as Record<string, unknown>) || {};

    const homeName =
      (homeTeamObj.name as string) ||
      (homeTeamObj.shortName as string) ||
      "Home";
    const awayName =
      (awayTeamObj.name as string) ||
      (awayTeamObj.shortName as string) ||
      "Away";

    const minuteVal =
      typeof raw.minute === "number" ? (raw.minute as number) : 0;
    const statusVal = (raw.status as string) || (raw.stage as string) || "";

    const scoreObj = raw.score as Record<string, unknown> | undefined;
    const fullTime = scoreObj?.fullTime as Record<string, unknown> | undefined;
    const homeScore = fullTime
      ? Number((fullTime.home as number | undefined) ?? 0)
      : 0;
    const awayScore = fullTime
      ? Number((fullTime.away as number | undefined) ?? 0)
      : 0;

    const commentary = Array.isArray(raw.commentary as unknown)
      ? (raw.commentary as Array<unknown>).map((c) => {
          const r = c as Record<string, unknown>;
          return {
            minute: Number((r.minute as number | undefined) ?? 0),
            text: String(r.text ?? r.message ?? ""),
            type: String(r.type ?? ""),
          };
        })
      : [];

    const homeStatsObj = (raw.homeStats as Record<string, number>) || {};
    const awayStatsObj = (raw.awayStats as Record<string, number>) || {};

    return {
      id: String(
        (raw.id as string | number | undefined) ??
          (raw.matchId as string | number | undefined) ??
          ""
      ),
      league:
        ((raw.competition as Record<string, unknown>)?.name as string) ||
        (raw.league as string) ||
        "",
      homeTeam: { name: homeName, stats: homeStatsObj },
      awayTeam: { name: awayName, stats: awayStatsObj },
      homeScore: Number(homeScore ?? 0),
      awayScore: Number(awayScore ?? 0),
      minute: Number(minuteVal ?? 0),
      status: statusVal,
      homeStats: homeStatsObj,
      awayStats: awayStatsObj,
      commentary: commentary as Array<{
        minute: number;
        text: string;
        type?: string;
      }>,
      lastUpdate:
        (raw.lastUpdate as string) ||
        (raw.utcDate as string) ||
        new Date().toISOString(),
    } as LiveMatch;
  } catch (err) {
    // Fallback to the local sampleMatch to ensure shape
    const hs = sampleMatch.homeStats || {};
    const as = sampleMatch.awayStats || {};
    return {
      id: String(sampleMatch.id),
      league: sampleMatch.league || "",
      homeTeam: { name: (sampleMatch.homeTeam as string) || "Home", stats: hs },
      awayTeam: { name: (sampleMatch.awayTeam as string) || "Away", stats: as },
      homeScore: Number(sampleMatch.homeScore ?? 0),
      awayScore: Number(sampleMatch.awayScore ?? 0),
      minute: Number(sampleMatch.minute ?? 0),
      status: sampleMatch.status ?? "",
      homeStats: hs,
      awayStats: as,
      commentary: sampleMatch.commentary || [],
      lastUpdate: sampleMatch.lastUpdate
        ? String(sampleMatch.lastUpdate)
        : new Date().toISOString(),
    } as LiveMatch;
  }
};

const mapApiMatchesToEventItems = (matches: unknown): EventItem[] => {
  if (!Array.isArray(matches)) return [];
  return (matches as Array<unknown>).map((m) => {
    // support different shapes (football-data's match and a flattened one)
    const asObj = m as Record<string, unknown>;
    const raw =
      typeof asObj.match === "object" &&
      asObj.match !== null &&
      typeof (asObj.match as Record<string, unknown>).id !== "undefined"
        ? (asObj.match as Record<string, unknown>)
        : asObj;

    const homeTeamObj = (raw.homeTeam as Record<string, unknown>) || {};
    const awayTeamObj = (raw.awayTeam as Record<string, unknown>) || {};

    const home =
      (homeTeamObj.name as string) ||
      (homeTeamObj.shortName as string) ||
      "Home";
    const away =
      (awayTeamObj.name as string) ||
      (awayTeamObj.shortName as string) ||
      "Away";

    const oddsRaw = raw.odds as
      | Record<string, unknown>
      | Array<unknown>
      | undefined;
    let odds: Record<string, unknown> | undefined = undefined;
    if (Array.isArray(oddsRaw)) {
      // if array, try first element
      odds = oddsRaw.length
        ? (oddsRaw[0] as Record<string, unknown>)
        : undefined;
    } else if (oddsRaw && typeof oddsRaw === "object") {
      odds = oddsRaw as Record<string, unknown>;
    }

    const utc = raw.utcDate as string | undefined;

    return {
      id: String(
        (raw.id as string | number | undefined) ??
          `${home}-${away}-${utc ?? Date.now()}`
      ),
      league:
        ((raw.competition as Record<string, unknown>)?.name as string) ||
        (raw.league as string) ||
        "",
      homeTeam: { name: home },
      awayTeam: { name: away },
      time: utc
        ? new Date(utc).toLocaleTimeString()
        : (raw.time as string) ?? "",
      date: utc
        ? new Date(utc).toLocaleDateString()
        : (raw.date as string) ?? undefined,
      isLive:
        (raw.status as string) === "IN_PLAY" ||
        (raw.status as string) === "LIVE" ||
        Boolean(raw.isLive),
      isSimulation: Boolean(raw.isSimulation),
      odds: {
        home: Number(
          ((odds as Record<string, unknown>)?.home as number | undefined) ??
            (Array.isArray(oddsRaw)
              ? Number(((oddsRaw as unknown[])[0] as number | undefined) ?? 1)
              : 1)
        ),
        draw: Number(
          ((odds as Record<string, unknown>)?.draw as number | undefined) ??
            (Array.isArray(oddsRaw)
              ? Number(((oddsRaw as unknown[])[1] as number | undefined) ?? 1)
              : 1)
        ),
        away: Number(
          ((odds as Record<string, unknown>)?.away as number | undefined) ??
            (Array.isArray(oddsRaw)
              ? Number(((oddsRaw as unknown[])[2] as number | undefined) ?? 1)
              : 1)
        ),
      },
      aiConfidence: null,
    } as EventItem;
  });
};

/**
 * dataService provides a unified interface to get data for the app.
 * It will either return mocks (fast dev mode) or call real APIs via apiClient.
 */

const backendBase = ((): string => {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const viteEnv = (import.meta as unknown as { env?: any })?.env;
    const v = viteEnv?.VITE_BACKEND_URL as string | undefined;
    return v && typeof v === "string" && v.length ? v : "http://127.0.0.1:8000";
  } catch {
    return "http://127.0.0.1:8000";
  }
})();

export const getEvents = async (sport: "football" | "basketball" | "other") => {
  // mock mode
  if (DATA_SOURCE === "mock") return Promise.resolve(sampleEvents[sport]);

  // api provider mode -> use apiClient
  if (DATA_SOURCE === "api") {
    try {
      const live = await apiClient.getLiveMatches();
      return mapApiMatchesToEventItems(live || []);
    } catch (err) {
      console.error(
        "Error fetching events from external API, falling back to mocks",
        err
      );
      return sampleEvents[sport];
    }
  }

  // database mode -> local PHP API
  try {
    const url = `${backendBase}/matches/list.php?limit=50`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const matches = await res.json();
    return mapApiMatchesToEventItems(matches);
  } catch (err) {
    console.error(
      "Error fetching events from PHP API, falling back to mocks",
      err
    );
    return sampleEvents[sport];
  }
};

export const getMatch = async (matchId: string) => {
  if (DATA_SOURCE === "mock") return Promise.resolve(sampleMatch);

  if (DATA_SOURCE === "api") {
    try {
      const maybeId = Number(matchId);
      if (Number.isNaN(maybeId)) {
        console.warn(
          "getMatch: non-numeric id for external API, falling back to sample"
        );
        return sampleMatch;
      }
      const m = await apiClient.getMatchDetails(maybeId);
      return mapApiMatchToLiveMatch(m);
    } catch (err) {
      console.error(
        "Error fetching match from external API, falling back to mock",
        err
      );
      return sampleMatch;
    }
  }

  // database mode
  try {
    const url = `${backendBase}/matches/detail.php?id=${encodeURIComponent(matchId)}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const match = await res.json();
    return mapApiMatchToLiveMatch(match);
  } catch (err) {
    console.error(
      "Error fetching match from PHP API, falling back to mock",
      err
    );
    return sampleMatch;
  }
};

export const getPredictions = async () => {
  if (DATA_SOURCE === "mock") return Promise.resolve(samplePredictions);

  // If using an external API provider we might fetch predictions there;
  // for database mode we'll derive simple prediction-like items from upcoming matches.
  try {
    if (DATA_SOURCE === "api") {
      // placeholder for future provider integration
      return samplePredictions;
    }

    // database mode -> reuse matches/list.php and map basic predictions
    const url = `${backendBase}/matches/list.php?limit=50`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const matches = await res.json();
    // Map matches to prediction-like objects
    return (Array.isArray(matches) ? matches : []).map((m: any) => {
      const home = m.home_team ?? m.homeTeam?.name ?? "Home";
      const away = m.away_team ?? m.awayTeam?.name ?? "Away";
      const league = m.championship_name ?? m.league ?? "";
      const utc = m.start_time ?? m.utcDate ?? null;
      const oddsObj =
        typeof m.odds === "string" ? tryParseJson(m.odds) : m.odds;
      const homeOdd = (oddsObj && (oddsObj.home ?? oddsObj[0])) || 1.0;
      const predictionType =
        Number(homeOdd) <= 1.8 ? "Victoire à domicile" : "Plus de 2.5 buts";
      const confidence =
        Number(homeOdd) <= 1.8
          ? "high"
          : Number(homeOdd) <= 2.5
          ? "medium"
          : "low";
      return {
        id: String(m.id ?? `${home}-${away}-${utc ?? Date.now()}`),
        homeTeam: home,
        awayTeam: away,
        league: league,
        time: utc ? new Date(utc).toString() : m.time ?? "",
        predictionType,
        confidence,
        explanation: `Prédiction générée automatiquement à partir des cotes.`,
        odds: Number(homeOdd || 1.0),
      } as unknown as (typeof samplePredictions)[0];
    });
  } catch (err) {
    console.error(
      "Error fetching predictions from PHP API, fallback to mocks",
      err
    );
    return samplePredictions;
  }
};

// small helper to safely parse odds stored as JSON strings
function tryParseJson(s: unknown) {
  try {
    if (typeof s === "string") return JSON.parse(s);
    return s;
  } catch {
    return null;
  }
}

export const getLiveEvents = async () => {
  if (DATA_SOURCE === "mock") return Promise.resolve([]);
  if (DATA_SOURCE === "api") {
    try {
      const live = await apiClient.getLiveMatches();
      return mapApiMatchesToEventItems(live || []);
    } catch (err) {
      console.error("Error fetching live matches from external API", err);
      return [];
    }
  }

  // database mode -> call local PHP endpoint with status=live
  try {
    const url = `${backendBase}/matches/list.php?status=live&limit=200`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const matches = await res.json();
    return mapApiMatchesToEventItems(matches);
  } catch (err) {
    console.error("Error fetching live matches from PHP API", err);
    return [];
  }
};

// Local helper types to avoid stray `any` in mocks
type LocalMockUser = {
  id?: number;
  username?: string;
  name?: string;
  email?: string;
  balance?: number;
  role?: string;
  registeredDate?: string;
};
type LocalSelection = {
  match_id: number | string;
  market: string;
  selection: string;
  odds: number;
};

// --- Auth / Account / Bets bindings to local PHP API ---
export const login = async (username: string, password: string) => {
  if (!USE_REAL_API) {
    // fallback: check mockUsers
    const u = (mockUsers as Array<LocalMockUser>).find(
      (x) => x.username === username || x.email === username
    );
    if (!u) return { error: "invalid credentials" };
    if (password !== "pass123") return { error: "invalid credentials" };
    return { token: "mock-token-" + u.username, user: u };
  }

  try {
    const res = await fetch(`${backendBase}/auth/login.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const json = await res.json();
    if (!res.ok) return { error: json.error || "login failed" };
    return json;
  } catch (err) {
    console.error("login error", err);
    return { error: "network" };
  }
};

export const me = async (token: string) => {
  if (!USE_REAL_API)
    return Promise.resolve((mockUsers as Array<LocalMockUser>)[0]);
  try {
    const res = await fetch(`${backendBase}/auth/me.php`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const json = await res.json();
    if (!res.ok) return { error: json.error || "me failed" };
    return json;
  } catch (err) {
    console.error("me error", err);
    return { error: "network" };
  }
};

export const getBalance = async (token: string) => {
  if (!USE_REAL_API)
    return Promise.resolve({
      balance: (mockUsers as Array<LocalMockUser>)[0]?.balance ?? 0,
    });
  try {
    const res = await fetch(`${backendBase}/account/balance.php`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return { error: `HTTP ${res.status}` };
    return await res.json();
  } catch (err) {
    console.error("getBalance error", err);
    return { error: "network" };
  }
};

export const getTransactions = async (token: string) => {
  if (!USE_REAL_API) return Promise.resolve([]);
  try {
    const res = await fetch(`${backendBase}/account/transactions.php`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return { error: `HTTP ${res.status}` };
    return await res.json();
  } catch (err) {
    console.error("getTransactions error", err);
    return { error: "network" };
  }
};

export const placeBet = async (
  token: string,
  selections: LocalSelection[],
  stake: number
) => {
  if (!USE_REAL_API) {
    // naive mock: accept and return a fake bet id
    return {
      ok: true,
      bet_id: String(Date.now()),
      potential: selections.reduce((acc, s) => acc * s.odds, 1) * stake,
    };
  }
  try {
    const res = await fetch(`${backendBase}/bets/place.php`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ selections, stake }),
    });
    const json = await res.json();
    if (!res.ok) return { error: json.error || `HTTP ${res.status}` };
    return json;
  } catch (err) {
    console.error("placeBet error", err);
    return { error: "network" };
  }
};

export const getBetHistory = async (token: string) => {
  if (!USE_REAL_API) return Promise.resolve([]);
  try {
    const res = await fetch(`${backendBase}/bets/history.php`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return { error: `HTTP ${res.status}` };
    return await res.json();
  } catch (err) {
    console.error("getBetHistory error", err);
    return { error: "network" };
  }
};

export const getAdminUsers = async () => {
  // For now return mocks; could be replaced by API call
  if (!USE_REAL_API) return Promise.resolve(mockUsers);
  try {
    // placeholder for future admin API
    return mockUsers;
  } catch (err) {
    console.error("Error fetching admin users, fallback to mocks", err);
    return mockUsers;
  }
};

export const getAdminTickets = async () => {
  if (!USE_REAL_API) return Promise.resolve(mockTickets);
  try {
    return mockTickets;
  } catch (err) {
    console.error("Error fetching admin tickets, fallback to mocks", err);
    return mockTickets;
  }
};

export const getAdminConversation = async () => {
  if (!USE_REAL_API) return Promise.resolve(mockConversation);
  try {
    return mockConversation;
  } catch (err) {
    console.error("Error fetching admin conversation, fallback to mocks", err);
    return mockConversation;
  }
};

export const getAdminEvents = async () => {
  if (!USE_REAL_API) return Promise.resolve(mockEvents);
  try {
    return mockEvents;
  } catch (err) {
    console.error("Error fetching admin events, fallback to mocks", err);
    return mockEvents;
  }
};

// --- Casino services ---
export type SlotSpinResponse = {
  ok?: boolean;
  error?: string;
  result?: {
    symbols: string[];
    combo: string;
    multiplier: number;
    bet: number;
    payout: number;
  };
  balance?: number;
};

export const casinoSpin = async (
  token: string,
  gameSlug: string,
  bet: number
): Promise<SlotSpinResponse> => {
  try {
    const res = await fetch(`${backendBase}/casino/slot_spin.php`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ game_slug: gameSlug, bet }),
    });
    const json = (await res.json()) as SlotSpinResponse;
    if (!res.ok) return { error: (json as any)?.error || `HTTP ${res.status}` };
    return json;
  } catch (err) {
    console.error("casinoSpin error", err);
    return { error: "network" };
  }
};

export default {
  getEvents,
  getMatch,
  getPredictions,
  getAdminUsers,
  getAdminTickets,
  getAdminConversation,
  getAdminEvents,
};
