import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Filter, Trophy, Calendar, Clock } from "lucide-react";

const SPORTS = [
  { id: "football", name: "Football", count: 120 },
  { id: "basketball", name: "Basketball", count: 42 },
  { id: "tennis", name: "Tennis", count: 35 },
  { id: "handball", name: "Handball", count: 18 },
  { id: "volleyball", name: "Volleyball", count: 14 },
  { id: "rugby", name: "Rugby", count: 12 },
  { id: "hockey", name: "Hockey", count: 8 },
];

const FOOTBALL_LEAGUES = [
  { id: "premier", name: "Premier League", country: "Angleterre", tier: 1 },
  { id: "laliga", name: "La Liga", country: "Espagne", tier: 1 },
  { id: "seriea", name: "Serie A", country: "Italie", tier: 1 },
  { id: "bundesliga", name: "Bundesliga", country: "Allemagne", tier: 1 },
  { id: "ligue1", name: "Ligue 1", country: "France", tier: 1 },
  { id: "ucl", name: "Ligue des Champions", country: "Europe", tier: 1 },
  { id: "cafcl", name: "Ligue des Champions CAF", country: "Afrique", tier: 2 },
  { id: "eliteone", name: "Elite One", country: "Cameroun", tier: 2 },
  { id: "ligue1gab", name: "Ligue 1", country: "Gabon", tier: 2 },
  { id: "liguerdc", name: "Ligue 1", country: "RD Congo", tier: 2 },
];

const FOOTBALL_EVENTS = [
  {
    id: "epl1",
    league: "Premier League",
    country: "Angleterre",
    homeTeam: "Manchester City",
    awayTeam: "Arsenal",
    time: "14:30",
    date: "Aujourd'hui",
    odds: { home: 1.85, draw: 3.5, away: 4.2 },
  },
  {
    id: "epl2",
    league: "Premier League",
    country: "Angleterre",
    homeTeam: "Liverpool",
    awayTeam: "Chelsea",
    time: "17:00",
    date: "Aujourd'hui",
    odds: { home: 2.1, draw: 3.4, away: 3.2 },
  },
  {
    id: "liga1",
    league: "La Liga",
    country: "Espagne",
    homeTeam: "Real Madrid",
    awayTeam: "Barcelona",
    time: "20:00",
    date: "Aujourd'hui",
    odds: { home: 2.25, draw: 3.3, away: 3.0 },
  },
  {
    id: "liga2",
    league: "La Liga",
    country: "Espagne",
    homeTeam: "Atletico Madrid",
    awayTeam: "Sevilla",
    time: "18:30",
    date: "Aujourd'hui",
    odds: { home: 1.7, draw: 3.6, away: 4.8 },
  },
  {
    id: "seriea1",
    league: "Serie A",
    country: "Italie",
    homeTeam: "Inter Milan",
    awayTeam: "Juventus",
    time: "20:45",
    date: "Aujourd'hui",
    odds: { home: 2.05, draw: 3.2, away: 3.6 },
  },
  {
    id: "seriea2",
    league: "Serie A",
    country: "Italie",
    homeTeam: "AC Milan",
    awayTeam: "Napoli",
    time: "15:00",
    date: "Demain",
    odds: { home: 2.2, draw: 3.25, away: 3.1 },
  },
  {
    id: "bund1",
    league: "Bundesliga",
    country: "Allemagne",
    homeTeam: "Bayern Munich",
    awayTeam: "Borussia Dortmund",
    time: "18:30",
    date: "Aujourd'hui",
    odds: { home: 1.65, draw: 4.0, away: 4.5 },
  },
  {
    id: "f1",
    league: "Ligue des Champions CAF",
    country: "Afrique",
    homeTeam: "TP Mazembe",
    awayTeam: "Al Ahly",
    time: "18:00",
    date: "Aujourd'hui",
    odds: { home: 2.1, draw: 3.2, away: 3.45 },
  },
  {
    id: "f2",
    league: "Elite One",
    country: "Cameroun",
    homeTeam: "Coton Sport",
    awayTeam: "Canon Yaoundé",
    time: "16:30",
    date: "Aujourd'hui",
    odds: { home: 1.65, draw: 3.8, away: 4.5 },
  },
];

const BASKETBALL_LEAGUES = [
  { id: "nba", name: "NBA", country: "États-Unis", tier: 1 },
  { id: "euroleague", name: "EuroLeague", country: "Europe", tier: 1 },
  { id: "bal", name: "Basketball Africa League", country: "Afrique", tier: 2 },
  {
    id: "congoleague",
    name: "Championnat du Congo",
    country: "RD Congo",
    tier: 2,
  },
];

const BASKETBALL_EVENTS = [
  {
    id: "nba1",
    league: "NBA",
    country: "États-Unis",
    homeTeam: "LA Lakers",
    awayTeam: "Boston Celtics",
    time: "01:00",
    date: "Demain",
    odds: { home: 1.9, draw: 0, away: 1.9 },
  },
  {
    id: "nba2",
    league: "NBA",
    country: "États-Unis",
    homeTeam: "Golden State Warriors",
    awayTeam: "Brooklyn Nets",
    time: "03:30",
    date: "Demain",
    odds: { home: 1.7, draw: 0, away: 2.1 },
  },
  {
    id: "bal1",
    league: "Basketball Africa League",
    country: "Afrique",
    homeTeam: "AS Douanes",
    awayTeam: "US Monastir",
    time: "19:30",
    date: "Aujourd'hui",
    odds: { home: 1.85, draw: 0, away: 1.95 },
  },
];

export default function Sports() {
  const navigate = useNavigate();
  const [activeSport, setActiveSport] = useState("football");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLeague, setSelectedLeague] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>("all");
  const [selectedOddsRange, setSelectedOddsRange] = useState<string>("all");
  const [currency, setCurrency] = useState<"CDF" | "USD">("CDF");

  const getLeaguesForSport = () => {
    switch (activeSport) {
      case "football":
        return FOOTBALL_LEAGUES;
      case "basketball":
        return BASKETBALL_LEAGUES;
      default:
        return [];
    }
  };

  const getEventsForSport = () => {
    switch (activeSport) {
      case "football":
        return FOOTBALL_EVENTS;
      case "basketball":
        return BASKETBALL_EVENTS;
      default:
        return [];
    }
  };

  const filterEvents = () => {
    let filteredEvents = getEventsForSport();

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filteredEvents = filteredEvents.filter(
        (event) =>
          event.homeTeam.toLowerCase().includes(query) ||
          event.awayTeam.toLowerCase().includes(query) ||
          event.league.toLowerCase().includes(query) ||
          event.country.toLowerCase().includes(query)
      );
    }

    if (selectedLeague) {
      filteredEvents = filteredEvents.filter(
        (event) =>
          event.league ===
          getLeaguesForSport().find((l) => l.id === selectedLeague)?.name
      );
    }

    if (selectedDate !== "all") {
      filteredEvents = filteredEvents.filter(
        (event) => event.date === selectedDate
      );
    }

    if (selectedOddsRange !== "all") {
      switch (selectedOddsRange) {
        case "low":
          // odds < 2.00
          filteredEvents = filteredEvents.filter(
            (event) => Number(event.odds.home) < 2.0
          );
          break;
        case "medium":
          // 2.00 <= odds < 3.00
          filteredEvents = filteredEvents.filter((event) => {
            const o = Number(event.odds.home);
            return o >= 2.0 && o < 3.0;
          });
          break;
        case "high":
          // odds >= 3.00
          filteredEvents = filteredEvents.filter(
            (event) => Number(event.odds.home) >= 3.0
          );
          break;
      }
    }

    return filteredEvents;
  };

  const handleEventClick = (eventId: string) => {
    navigate(`/match/${eventId}`);
  };

  const toggleCurrency = () => {
    const newCurrency = currency === "CDF" ? "USD" : "CDF";
    setCurrency(newCurrency);
    localStorage.setItem("preferredCurrency", newCurrency);
  };

  const formatOdds = (odds: number) => {
    // Always display odds as decimal with 2 decimals; do not convert to currency amounts
    return odds.toFixed(2);
  };

  const getName = (t: unknown) => {
    if (typeof t === "string") return t;
    if (
      typeof t === "object" &&
      t !== null &&
      "name" in (t as Record<string, unknown>)
    ) {
      return String((t as Record<string, unknown>).name ?? "");
    }
    return "";
  };

  return (
    <>
      <Navbar />
      <div className="container mx-auto py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Sports</h1>
          <p className="text-gray-500">
            Explorez tous les sports et événements disponibles pour parier
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="lg:w-1/4">
            <Card className="sticky top-20">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Trophy className="h-5 w-5" />
                  Sports
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-1">
                  {SPORTS.map((sport) => (
                    <Button
                      key={sport.id}
                      variant={activeSport === sport.id ? "default" : "ghost"}
                      className="w-full justify-between"
                      onClick={() => setActiveSport(sport.id)}
                    >
                      <span>{sport.name}</span>
                      <Badge
                        variant="outline"
                        className={
                          activeSport === sport.id ? "bg-primary/20" : ""
                        }
                      >
                        {sport.count}
                      </Badge>
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:w-3/4">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="text-lg flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Filter className="h-5 w-5" />
                    Filtres
                  </span>
                  <Button variant="outline" size="sm" onClick={toggleCurrency}>
                    {currency === "CDF" ? "Voir en USD" : "Voir en CDF"}
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label className="text-sm font-medium">Recherche</label>
                    <div className="relative mt-1">
                      <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
                      <Input
                        type="search"
                        placeholder="Équipe, championnat..."
                        className="pl-8"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium">Championnat</label>
                    <Select
                      value={selectedLeague}
                      onValueChange={setSelectedLeague}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Tous les championnats" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">
                          Tous les championnats
                        </SelectItem>
                        {getLeaguesForSport().map((league) => (
                          <SelectItem key={league.id} value={league.id}>
                            {league.name} ({league.country})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium">Date</label>
                    <Select
                      value={selectedDate}
                      onValueChange={setSelectedDate}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Toutes les dates" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Toutes les dates</SelectItem>
                        <SelectItem value="Aujourd'hui">Aujourd'hui</SelectItem>
                        <SelectItem value="Demain">Demain</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium">Cotes</label>
                    <Select
                      value={selectedOddsRange}
                      onValueChange={setSelectedOddsRange}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Toutes les cotes" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Toutes les cotes</SelectItem>
                        <SelectItem value="low">Faibles &lt; 2.00</SelectItem>
                        <SelectItem value="medium">
                          Moyennes 2.00 - 3.00
                        </SelectItem>
                        <SelectItem value="high">Élevées &gt; 3.00</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-6">
              {activeSport === "football" && (
                <Tabs defaultValue="all">
                  <TabsList>
                    <TabsTrigger value="all">Tous</TabsTrigger>
                    <TabsTrigger value="europe">Europe</TabsTrigger>
                    <TabsTrigger value="africa">Afrique</TabsTrigger>
                  </TabsList>
                </Tabs>
              )}

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-semibold">
                    Événements disponibles ({filterEvents().length})
                  </h2>
                </div>

                {filterEvents().length > 0 ? (
                  <div className="space-y-4">
                    {filterEvents().map((event) => (
                      <Card
                        key={event.id}
                        className="cursor-pointer hover:shadow-md transition-shadow"
                        onClick={() => handleEventClick(event.id)}
                      >
                        <CardContent className="p-4">
                          <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                            <div className="mb-2 md:mb-0">
                              <div className="flex items-center gap-2">
                                <Badge variant="outline">{event.league}</Badge>
                                <span className="text-sm text-gray-500">
                                  {event.country}
                                </span>
                              </div>
                              <div className="font-medium mt-1">
                                {getName(event.homeTeam)} vs{" "}
                                {getName(event.awayTeam)}
                              </div>
                            </div>

                            <div className="flex flex-col md:flex-row items-start md:items-center gap-2 md:gap-4">
                              <div className="flex items-center gap-1 text-sm text-gray-500">
                                <Calendar className="h-4 w-4" />
                                <span>{event.date}</span>
                                <Clock className="h-4 w-4 ml-2" />
                                <span>{event.time}</span>
                              </div>

                              <div className="flex gap-2">
                                <Badge className="bg-primary/10 text-primary hover:bg-primary/20 cursor-pointer">
                                  1: {formatOdds(event.odds.home)}
                                </Badge>
                                {event.odds.draw > 0 && (
                                  <Badge className="bg-primary/10 text-primary hover:bg-primary/20 cursor-pointer">
                                    X: {formatOdds(event.odds.draw)}
                                  </Badge>
                                )}
                                <Badge className="bg-primary/10 text-primary hover:bg-primary/20 cursor-pointer">
                                  2: {formatOdds(event.odds.away)}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-500">
                      Aucun événement ne correspond à vos critères
                    </p>
                    <Button
                      variant="outline"
                      className="mt-2"
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedLeague("");
                        setSelectedDate("all");
                        setSelectedOddsRange("all");
                      }}
                    >
                      Réinitialiser les filtres
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
