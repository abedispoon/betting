import { DEFAULT_API_KEY, API_PROVIDER } from "./config";
import { SportsApiService } from "./sportsApi";

// Simple wrapper that exposes methods from SportsApiService and can be extended
class ApiClient {
  private service: SportsApiService;

  constructor(apiKey?: string, provider?: typeof API_PROVIDER) {
    // initialize underlying service
    this.service = new SportsApiService(
      apiKey || DEFAULT_API_KEY,
      provider || API_PROVIDER
    );
  }

  setApiKey(key: string) {
    this.service.setApiKey(key);
  }

  setProvider(provider: "football-data" | "api-sports" | "rapid-api") {
    this.service.setProvider(provider);
  }

  // Expose methods - keep them generic and forward to service
  async getLeagues() {
    return this.service.getLeagues();
  }
  async getTeamsForLeague(code: string) {
    return this.service.getTeamsForLeague(code);
  }
  async getMatchesForLeague(code: string, from?: string, to?: string) {
    return this.service.getMatchesForLeague(code, from, to);
  }
  async getStandingsForLeague(code: string) {
    return this.service.getStandingsForLeague(code);
  }
  async getLiveMatches() {
    return this.service.getLiveMatches();
  }
  async getTeamDetails(id: number) {
    return this.service.getTeamDetails(id);
  }
  async getMatchDetails(id: number) {
    return this.service.getMatchDetails(id);
  }
}

export const apiClient = new ApiClient();
export default apiClient;
