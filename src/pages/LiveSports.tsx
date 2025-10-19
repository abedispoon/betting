import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TabsContent, TabsList, TabsTrigger, Tabs } from "@/components/ui/tabs";
import { Trophy, RefreshCcw, Clock } from "lucide-react";
import dataService from "@/services/dataService";

interface FootballStats {
  possession: { home: number; away: number };
  shots: { home: number; away: number };
  shotsOnTarget: { home: number; away: number };
  corners: { home: number; away: number };
  cards: {
    home: { yellow: number; red: number };
    away: { yellow: number; red: number };
  };
}

interface BasketballStats {
  rebounds: { home: number; away: number };
  assists: { home: number; away: number };
  steals: { home: number; away: number };
  blocks: { home: number; away: number };
  fouls: { home: number; away: number };
}

type EventStats = FootballStats | BasketballStats;

interface BaseEvent {
  id: string;
  sport: string;
  league: string;
  country: string;
  homeTeam: string;
  awayTeam: string;
  score: { home: number; away: number };
  minute: number;
  odds: { home: number; draw: number; away: number };
}

interface FootballEvent extends BaseEvent {
  sport: "football";
  stats: FootballStats;
  events?: Array<{
    minute: number;
    team: string;
    type: string;
    player: string;
    description: string;
  }>;
}

interface BasketballEvent extends BaseEvent {
  sport: "basketball";
  stats: BasketballStats;
  events?: Array<{
    minute: number;
    team: string;
    type: string;
    player: string;
    description: string;
  }>;
}

type LiveEvent = FootballEvent | BasketballEvent;

const LIVE_EVENTS: LiveEvent[] = [
  {
    id: "live1",
    sport: "football",
    league: "Premier League",
    country: "Angleterre",
    homeTeam: "Manchester City",
    awayTeam: "Arsenal",
    score: { home: 1, away: 1 },
    minute: 67,
    odds: { home: 2.05, draw: 3.1, away: 4.8 },
    stats: {
      possession: { home: 62, away: 38 },
      shots: { home: 12, away: 7 },
      shotsOnTarget: { home: 4, away: 3 },
      corners: { home: 5, away: 3 },
      cards: { home: { yellow: 1, red: 0 }, away: { yellow: 2, red: 0 } },
    },
    events: [
      {
        minute: 14,
        team: "home",
        type: "goal",
        player: "Haaland",
        description: "But!",
      },
      {
        minute: 37,
        team: "away",
        type: "yellowCard",
        player: "Partey",
        description: "Carton jaune",
      },
      {
        minute: 52,
        team: "away",
        type: "goal",
        player: "Saka",
        description: "But sur penalty!",
      },
    ],
  },
  {
    id: "live2",
    sport: "football",
    league: "La Liga",
    country: "Espagne",
    homeTeam: "Real Madrid",
    awayTeam: "Barcelona",
    score: { home: 2, away: 1 },
    minute: 75,
    odds: { home: 1.7, draw: 3.5, away: 5.2 },
    stats: {
      possession: { home: 48, away: 52 },
      shots: { home: 9, away: 11 },
      shotsOnTarget: { home: 5, away: 4 },
      corners: { home: 3, away: 6 },
      cards: { home: { yellow: 3, red: 0 }, away: { yellow: 2, red: 0 } },
    },
    events: [
      {
        minute: 23,
        team: "home",
        type: "goal",
        player: "Vinicius",
        description: "But!",
      },
      {
        minute: 41,
        team: "away",
        type: "goal",
        player: "Lewandowski",
        description: "But!",
      },
      {
        minute: 68,
        team: "home",
        type: "goal",
        player: "Bellingham",
        description: "But!",
      },
    ],
  },
  {
    id: "f2",
    sport: "football",
    league: "Elite One",
    country: "Cameroun",
    homeTeam: "Coton Sport",
    awayTeam: "Canon Yaoundé",
    score: { home: 1, away: 1 },
    minute: 55,
    odds: { home: 1.95, draw: 3.3, away: 4.1 },
    stats: {
      possession: { home: 54, away: 46 },
      shots: { home: 10, away: 8 },
      shotsOnTarget: { home: 3, away: 3 },
      corners: { home: 4, away: 3 },
      cards: { home: { yellow: 1, red: 0 }, away: { yellow: 2, red: 0 } },
    },
    events: [
      {
        minute: 24,
        team: "home",
        type: "goal",
        player: "J. Ngoula",
        description: "But!",
      },
      {
        minute: 40,
        team: "away",
        type: "yellowCard",
        player: "M. Essomba",
        description: "Carton jaune",
      },
      {
        minute: 51,
        team: "away",
        type: "goal",
        player: "P. Ateba",
        description: "But!",
      },
    ],
  },
  {
    id: "live4",
    sport: "basketball",
    league: "NBA",
    country: "États-Unis",
    homeTeam: "LA Lakers",
    awayTeam: "Golden State",
    score: { home: 87, away: 92 },
    minute: 38,
    odds: { home: 2.2, draw: 0, away: 1.7 },
    stats: {
      rebounds: { home: 32, away: 29 },
      assists: { home: 24, away: 28 },
      steals: { home: 7, away: 5 },
      blocks: { home: 3, away: 2 },
      fouls: { home: 14, away: 17 },
    },
  },
  {
    id: "live5",
    sport: "basketball",
    league: "Basketball Africa League",
    country: "Afrique",
    homeTeam: "AS Douanes",
    awayTeam: "US Monastir",
    score: { home: 64, away: 59 },
    minute: 32,
    odds: { home: 1.55, draw: 0, away: 2.45 },
    stats: {
      rebounds: { home: 28, away: 24 },
      assists: { home: 17, away: 15 },
      steals: { home: 6, away: 4 },
      blocks: { home: 2, away: 3 },
      fouls: { home: 15, away: 18 },
    },
  },
];

export default function LiveSports() {
  const navigate = useNavigate();
  const [events, setEvents] = useState<LiveEvent[]>(LIVE_EVENTS);
  const [activeSport, setActiveSport] = useState<string>("all");
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [currency, setCurrency] = useState<"CDF" | "USD">("CDF");
  const [loadedLive, setLoadedLive] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setEvents((prevEvents) => {
        return prevEvents.map((event) => {
          const newMinute = event.minute + 1;

          if (
            event.sport === "football" &&
            Math.random() < 0.05 &&
            newMinute < 90
          ) {
            const isHomeTeam = Math.random() < 0.5;
            const updatedScore = { ...event.score };

            if (isHomeTeam) {
              updatedScore.home += 1;
            } else {
              updatedScore.away += 1;
            }

            const scorer = isHomeTeam
              ? `Joueur de ${event.homeTeam}`
              : `Joueur de ${event.awayTeam}`;

            const newEvent = {
              minute: newMinute,
              team: isHomeTeam ? "home" : "away",
              type: "goal",
              player: scorer,
              description: "But!",
            };

            const footballEvent = event as FootballEvent;
            const updatedEvents = [...(footballEvent.events || []), newEvent];

            return {
              ...event,
              minute:
                newMinute > 90 ? 90 + Math.floor(Math.random() * 5) : newMinute,
              score: updatedScore,
              events: updatedEvents,
            } as LiveEvent;
          }

          if (event.sport === "basketball" && Math.random() < 0.25) {
            const isHomeTeam = Math.random() < 0.5;
            const points = Math.random() < 0.7 ? 2 : 3;
            const updatedScore = { ...event.score };

            if (isHomeTeam) {
              updatedScore.home += points;
            } else {
              updatedScore.away += points;
            }

            return {
              ...event,
              minute: newMinute,
              score: updatedScore,
            } as LiveEvent;
          }

          return {
            ...event,
            minute:
              event.sport === "football"
                ? newMinute > 90
                  ? 90 + Math.floor(Math.random() * 5)
                  : newMinute
                : newMinute > 48
                ? 48
                : newMinute,
          } as LiveEvent;
        });
      });

      setLastUpdated(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const live = await (
          await import("@/services/dataService")
        ).getLiveEvents();
        if (!mounted) return;
        if (Array.isArray(live) && live.length) setEvents(live as LiveEvent[]);
      } catch (err) {
        console.error(
          "Failed to load live events from API, using local simulation",
          err
        );
      } finally {
        if (mounted) setLoadedLive(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const storedCurrency = localStorage.getItem("preferredCurrency");
    if (
      storedCurrency &&
      (storedCurrency === "CDF" || storedCurrency === "USD")
    ) {
      setCurrency(storedCurrency as "CDF" | "USD");
    }
  }, []);

  const filteredEvents =
    activeSport === "all"
      ? events
      : events.filter((event) => event.sport === activeSport);

  const handleRefresh = () => {
    setLastUpdated(new Date());
  };

  const handleEventClick = (id: string) => {
    navigate(`/live/${id}`);
  };

  const toggleCurrency = () => {
    const newCurrency = currency === "CDF" ? "USD" : "CDF";
    setCurrency(newCurrency);
    localStorage.setItem("preferredCurrency", newCurrency);
  };

  const formatOdds = (odds: number) => {
    // Show odds as decimal values (e.g. 1.85). Don't convert to currency amounts.
    return odds.toFixed(2);
  };

  const getName = (t: any) => (typeof t === "string" ? t : t?.name ?? "");

  const formatLastUpdated = () => {
    return lastUpdated.toLocaleTimeString();
  };

  return (
    <>
      <Navbar />
      <div className="container mx-auto py-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Sports en direct</h1>
            <p className="text-gray-500 flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Dernière mise à jour: {formatLastUpdated()}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={toggleCurrency}>
              {currency === "CDF" ? "Voir en USD" : "Voir en CDF"}
            </Button>
            <Button onClick={handleRefresh} className="flex items-center gap-2">
              <RefreshCcw className="h-4 w-4" />
              Actualiser
            </Button>
          </div>
        </div>

        <Tabs
          defaultValue="all"
          value={activeSport}
          onValueChange={setActiveSport}
        >
          <TabsList className="mb-6">
            <TabsTrigger value="all" className="flex items-center gap-2">
              <Trophy className="h-4 w-4" />
              Tous
            </TabsTrigger>
            <TabsTrigger value="football" className="flex items-center gap-2">
              Football
            </TabsTrigger>
            <TabsTrigger value="basketball" className="flex items-center gap-2">
              Basketball
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            <LiveEventsList
              events={filteredEvents}
              onEventClick={handleEventClick}
              currency={currency}
              formatOdds={formatOdds}
            />
          </TabsContent>

          <TabsContent value="football" className="space-y-6">
            <LiveEventsList
              events={filteredEvents}
              onEventClick={handleEventClick}
              currency={currency}
              formatOdds={formatOdds}
            />
          </TabsContent>

          <TabsContent value="basketball" className="space-y-6">
            <LiveEventsList
              events={filteredEvents}
              onEventClick={handleEventClick}
              currency={currency}
              formatOdds={formatOdds}
            />
          </TabsContent>
        </Tabs>
      </div>
      <Footer />
    </>
  );
}

interface LiveEventsListProps {
  events: LiveEvent[];
  onEventClick: (id: string) => void;
  currency: "CDF" | "USD";
  formatOdds: (odds: number) => string;
}

function LiveEventsList({
  events,
  onEventClick,
  currency,
  formatOdds,
}: LiveEventsListProps) {
  if (events.length === 0) {
    return (
      <Card>
        <CardContent className="py-10 text-center">
          <p className="text-gray-500">
            Aucun événement en direct pour le moment
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      {events.map((event) => (
        <Card
          key={event.id}
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => onEventClick(event.id)}
        >
          <CardHeader className="pb-2">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="bg-primary/10">
                  {event.league}
                </Badge>
                <span className="text-sm text-gray-500">{event.country}</span>
              </div>
              <Badge className="bg-red-600 text-white animate-pulse">
                EN DIRECT
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
              <div className="text-center md:text-left">
                <div className="font-semibold">{getName(event.homeTeam)}</div>
              </div>

              <div className="flex flex-col items-center">
                <div className="text-2xl font-bold">
                  {event.score.home} - {event.score.away}
                </div>
                <div className="text-sm text-gray-500">
                  {event.sport === "football"
                    ? `${event.minute}min`
                    : `Q${Math.floor(event.minute / 12) + 1} - ${
                        event.minute % 12
                      }min`}
                </div>
              </div>

              <div className="text-center md:text-right">
                <div className="font-semibold">{getName(event.awayTeam)}</div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex justify-between px-3"
              >
                <span>1</span>
                <Badge className="bg-primary/10 text-primary">
                  {formatOdds(event.odds.home)}
                </Badge>
              </Button>

              {event.odds.draw > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  className="flex justify-between px-3"
                >
                  <span>X</span>
                  <Badge className="bg-primary/10 text-primary">
                    {formatOdds(event.odds.draw)}
                  </Badge>
                </Button>
              )}

              <Button
                variant="outline"
                size="sm"
                className="flex justify-between px-3"
              >
                <span>2</span>
                <Badge className="bg-primary/10 text-primary">
                  {formatOdds(event.odds.away)}
                </Badge>
              </Button>
            </div>

            {event.sport === "football" && event.events && (
              <div className="mt-4 pt-4 border-t">
                <div className="text-sm font-medium mb-2">
                  Derniers événements
                </div>
                <div className="space-y-1">
                  {event.events
                    .slice(-3)
                    .reverse()
                    .map(
                      (
                        e: {
                          minute: number;
                          team: string;
                          type: string;
                          player?: string;
                          description?: string;
                        },
                        i: number
                      ) => (
                        <div key={i} className="flex items-center text-sm">
                          <span className="w-6 font-medium">{e.minute}'</span>
                          <Badge
                            variant="outline"
                            className={`mr-2 ${
                              e.type === "goal"
                                ? "bg-green-100 text-green-800"
                                : "bg-yellow-100 text-yellow-800"
                            }`}
                          >
                            {e.type === "goal" ? "But" : "Carton"}
                          </Badge>
                          <span>{e.player}</span>
                        </div>
                      )
                    )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </>
  );
}
