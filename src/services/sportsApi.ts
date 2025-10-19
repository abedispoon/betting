/**
 * Sports API Service
 *
 * This service provides methods to fetch data from various sports APIs
 * Currently supports:
 * - Football-data.org API
 * - API-Sports.io
 * - RapidAPI Sports
 *
 * Usage:
 * 1. Configure your API key in the constructor or with setApiKey method
 * 2. Call the appropriate method to fetch the data you need
 */

export interface Team {
  id: number;
  name: string;
  shortName: string;
  tla: string;
  crest: string;
  address: string;
  website: string;
  founded: number;
  clubColors: string;
  venue: string;
  lastUpdated: string;
}

export interface Match {
  id: number;
  utcDate: string;
  status: string;
  minute?: number;
  homeTeam: {
    id: number;
    name: string;
    shortName?: string;
    tla?: string;
    crest?: string;
  };
  awayTeam: {
    id: number;
    name: string;
    shortName?: string;
    tla?: string;
    crest?: string;
  };
  score: {
    winner?: string;
    fullTime: {
      home: number | null;
      away: number | null;
    };
    halfTime?: {
      home: number | null;
      away: number | null;
    };
  };
  odds?: {
    home: number;
    draw: number;
    away: number;
  };
}

export interface League {
  id: number;
  name: string;
  code: string;
  type: string;
  emblem: string;
  currentSeason?: {
    id: number;
    startDate: string;
    endDate: string;
    currentMatchday: number;
  };
  seasons?: {
    id: number;
    startDate: string;
    endDate: string;
    currentMatchday?: number;
  }[];
  country: string;
}

export interface Standing {
  position: number;
  team: {
    id: number;
    name: string;
    crest: string;
  };
  playedGames: number;
  won: number;
  draw: number;
  lost: number;
  points: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
}

export class SportsApiService {
  private apiKey: string = "";
  private apiProvider: "football-data" | "api-sports" | "rapid-api" =
    "football-data";

  constructor(
    apiKey?: string,
    provider?: "football-data" | "api-sports" | "rapid-api"
  ) {
    if (apiKey) this.apiKey = apiKey;
    if (provider) this.apiProvider = provider;
  }

  setApiKey(apiKey: string) {
    this.apiKey = apiKey;
  }

  /**
   * Notes on API keys and usage:
   * - This service expects an API key to be provided via constructor or setApiKey.
   * - For football-data.org set X-Auth-Token header (already implemented in fetchFootballDataApi).
   * - Store your key in an environment variable (do NOT commit it):
   *   - Vite: in a .env file at project root: VITE_FOOTBALL_DATA_API_KEY=your_key
   *   - CRA: use REACT_APP_FOOTBALL_DATA_API_KEY=your_key
   * - In development set USE_REAL_API=true in `src/services/config.ts` or via env (VITE_USE_REAL_API=true).
   * - If you need to rotate keys at runtime, call apiClient.setApiKey(newKey) early in app bootstrap.
   */

  setProvider(provider: "football-data" | "api-sports" | "rapid-api") {
    this.apiProvider = provider;
  }

  /**
   * Fetch leagues/competitions
   */
  async getLeagues(): Promise<League[]> {
    switch (this.apiProvider) {
      case "football-data":
        return this.fetchFootballDataApi("/competitions");
      case "api-sports":
        // Implementation for API-Sports
        return [];
      case "rapid-api":
        // Implementation for RapidAPI
        return [];
      default:
        throw new Error("Invalid API provider");
    }
  }

  /**
   * Fetch teams for a specific league
   */
  async getTeamsForLeague(leagueCode: string): Promise<Team[]> {
    switch (this.apiProvider) {
      case "football-data":
        return this.fetchFootballDataApi(
          `/competitions/${leagueCode}/teams`
        ).then((data) => data.teams);
      case "api-sports":
        // Implementation for API-Sports
        return [];
      case "rapid-api":
        // Implementation for RapidAPI
        return [];
      default:
        throw new Error("Invalid API provider");
    }
  }

  /**
   * Fetch matches for a specific league
   */
  async getMatchesForLeague(
    leagueCode: string,
    dateFrom?: string,
    dateTo?: string
  ): Promise<Match[]> {
    let url = `/competitions/${leagueCode}/matches`;

    // Add date filters if provided
    if (dateFrom || dateTo) {
      const params = new URLSearchParams();
      if (dateFrom) params.append("dateFrom", dateFrom);
      if (dateTo) params.append("dateTo", dateTo);
      url += `?${params.toString()}`;
    }

    switch (this.apiProvider) {
      case "football-data":
        return this.fetchFootballDataApi(url).then((data) => data.matches);
      case "api-sports":
        // Implementation for API-Sports
        return [];
      case "rapid-api":
        // Implementation for RapidAPI
        return [];
      default:
        throw new Error("Invalid API provider");
    }
  }

  /**
   * Fetch standings for a specific league
   */
  async getStandingsForLeague(leagueCode: string): Promise<Standing[]> {
    switch (this.apiProvider) {
      case "football-data":
        return this.fetchFootballDataApi(
          `/competitions/${leagueCode}/standings`
        ).then((data) => data.standings[0].table);
      case "api-sports":
        // Implementation for API-Sports
        return [];
      case "rapid-api":
        // Implementation for RapidAPI
        return [];
      default:
        throw new Error("Invalid API provider");
    }
  }

  /**
   * Fetch live matches
   */
  async getLiveMatches(): Promise<Match[]> {
    switch (this.apiProvider) {
      case "football-data":
        return this.fetchFootballDataApi("/matches?status=LIVE").then(
          (data) => data.matches
        );
      case "api-sports":
        // Implementation for API-Sports
        return [];
      case "rapid-api":
        // Implementation for RapidAPI
        return [];
      default:
        throw new Error("Invalid API provider");
    }
  }

  /**
   * Fetch team details
   */
  async getTeamDetails(teamId: number): Promise<Team> {
    switch (this.apiProvider) {
      case "football-data":
        return this.fetchFootballDataApi(`/teams/${teamId}`);
      case "api-sports":
        // Implementation for API-Sports
        return {} as Team;
      case "rapid-api":
        // Implementation for RapidAPI
        return {} as Team;
      default:
        throw new Error("Invalid API provider");
    }
  }

  /**
   * Fetch match details
   */
  async getMatchDetails(matchId: number): Promise<Match> {
    switch (this.apiProvider) {
      case "football-data":
        return this.fetchFootballDataApi(`/matches/${matchId}`);
      case "api-sports":
        // Implementation for API-Sports
        return {} as Match;
      case "rapid-api":
        // Implementation for RapidAPI
        return {} as Match;
      default:
        throw new Error("Invalid API provider");
    }
  }

  /**
   * Helper method for Football-data.org API
   */
  private async fetchFootballDataApi(endpoint: string): Promise<any> {
    const baseUrl = "https://api.football-data.org/v4";

    try {
      const response = await fetch(`${baseUrl}${endpoint}`, {
        headers: {
          "X-Auth-Token": this.apiKey,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.message ||
            `API request failed with status ${response.status}`
        );
      }

      return await response.json();
    } catch (error) {
      console.error("Error fetching from Football-data API:", error);
      throw error;
    }
  }
}

export const sportsApiService = new SportsApiService();
export default sportsApiService;
