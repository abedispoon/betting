import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MatchLiveTracker from "@/components/MatchLiveTracker";
import dataService from "@/services/dataService";
import {
  BarChart3,
  Info,
  FileText,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

// Constante pour la conversion USD/CDF
const CONVERSION_RATE = 2500;

// Données d'exemple pour les matchs
const matchesData = [
  {
    id: "m1",
    homeTeam: {
      name: "TP Mazembe",
      logo: "",
      stats: {
        possession: 58,
        shots: 14,
        shotsOnTarget: 6,
        corners: 7,
        fouls: 10,
      },
    },
    awayTeam: {
      name: "Al Ahly",
      logo: "",
      stats: {
        possession: 42,
        shots: 9,
        shotsOnTarget: 4,
        corners: 4,
        fouls: 12,
      },
    },
    league: "Ligue des Champions CAF",
    venue: "Stade TP Mazembe, Lubumbashi",
    date: "2023-04-05",
    time: "18:00",
    isLive: true,
    minute: 65,
    score: {
      home: 2,
      away: 1,
    },
    bets: [
      {
        type: "1X2",
        options: [
          { name: "1", description: "Victoire domicile", odds: 2.1 },
          { name: "X", description: "Match nul", odds: 3.2 },
          { name: "2", description: "Victoire extérieur", odds: 3.45 },
        ],
      },
      {
        type: "Buts",
        options: [
          { name: "Plus de 2.5", description: "", odds: 1.75 },
          { name: "Moins de 2.5", description: "", odds: 2.05 },
          { name: "Les deux équipes marquent", description: "", odds: 1.9 },
        ],
      },
      {
        type: "Score exact",
        options: [
          { name: "2-1", description: "", odds: 8.5 },
          { name: "1-1", description: "", odds: 6.0 },
          { name: "2-2", description: "", odds: 10.0 },
          { name: "3-1", description: "", odds: 12.0 },
          { name: "1-2", description: "", odds: 11.0 },
          { name: "0-0", description: "", odds: 13.0 },
        ],
      },
    ],
    events: [
      {
        minute: 12,
        team: "home",
        type: "goal",
        player: "M. Kalaba",
        description: "But! Frappe puissante depuis l'extérieur de la surface",
      },
      {
        minute: 34,
        team: "away",
        type: "goal",
        player: "H. Sherif",
        description: "Égalisation sur corner!",
      },
      {
        minute: 45,
        team: "neutral",
        type: "halfTime",
        description: "Mi-temps: 1-1",
      },
      {
        minute: 53,
        team: "home",
        type: "goal",
        player: "T. Eteke",
        description: "But sur penalty!",
      },
      {
        minute: 60,
        team: "away",
        type: "yellowCard",
        player: "A. Dieng",
        description: "Carton jaune pour tacle dangereux",
      },
    ],
    // Statistiques détaillées
    detailedStats: {
      home: {
        recentMatches: [
          { opponent: "Al Ahly", result: "W", score: "2-0", venue: "H" },
          {
            opponent: "Espérance Tunis",
            result: "D",
            score: "1-1",
            venue: "A",
          },
          { opponent: "Zamalek", result: "W", score: "3-1", venue: "H" },
          {
            opponent: "Raja Casablanca",
            result: "L",
            score: "0-2",
            venue: "A",
          },
          { opponent: "ASEC Mimosas", result: "W", score: "2-1", venue: "H" },
        ],
        rankings: {
          attack: 82,
          defense: 78,
          form: 86,
        },
      },
      away: {
        recentMatches: [
          { opponent: "TP Mazembe", result: "L", score: "0-2", venue: "A" },
          { opponent: "Zamalek", result: "W", score: "3-0", venue: "H" },
          {
            opponent: "Raja Casablanca",
            result: "W",
            score: "2-1",
            venue: "H",
          },
          {
            opponent: "Espérance Tunis",
            result: "D",
            score: "1-1",
            venue: "A",
          },
          {
            opponent: "Wydad Casablanca",
            result: "W",
            score: "2-0",
            venue: "A",
          },
        ],
        rankings: {
          attack: 79,
          defense: 85,
          form: 80,
        },
      },
      h2h: [
        {
          date: "2023-01-15",
          homeTeam: "Al Ahly",
          awayTeam: "TP Mazembe",
          homeScore: 1,
          awayScore: 1,
        },
        {
          date: "2022-09-02",
          homeTeam: "TP Mazembe",
          awayTeam: "Al Ahly",
          homeScore: 2,
          awayScore: 0,
        },
        {
          date: "2022-04-18",
          homeTeam: "Al Ahly",
          awayTeam: "TP Mazembe",
          homeScore: 3,
          awayScore: 1,
        },
        {
          date: "2021-11-23",
          homeTeam: "TP Mazembe",
          awayTeam: "Al Ahly",
          homeScore: 1,
          awayScore: 2,
        },
        {
          date: "2021-05-07",
          homeTeam: "Al Ahly",
          awayTeam: "TP Mazembe",
          homeScore: 0,
          awayScore: 0,
        },
      ],
    },
  },
  {
    id: "f2",
    homeTeam: {
      name: "Coton Sport",
      logo: "",
      stats: {
        possession: 54,
        shots: 12,
        shotsOnTarget: 5,
        corners: 6,
        fouls: 8,
      },
    },
    awayTeam: {
      name: "Canon Yaoundé",
      logo: "",
      stats: {
        possession: 46,
        shots: 8,
        shotsOnTarget: 3,
        corners: 5,
        fouls: 9,
      },
    },
    league: "Elite One (Cameroun)",
    venue: "Stade Roumdé Adjia, Garoua",
    date: "2023-04-05",
    time: "16:30",
    isLive: true,
    minute: 75,
    score: {
      home: 1,
      away: 1,
    },
    bets: [
      {
        type: "1X2",
        options: [
          { name: "1", description: "Victoire domicile", odds: 1.65 },
          { name: "X", description: "Match nul", odds: 3.8 },
          { name: "2", description: "Victoire extérieur", odds: 4.5 },
        ],
      },
      {
        type: "Buts",
        options: [
          { name: "Plus de 2.5", description: "", odds: 2.0 },
          { name: "Moins de 2.5", description: "", odds: 1.8 },
          { name: "Les deux équipes marquent", odds: 2.1 },
        ],
      },
      {
        type: "Score exact",
        options: [
          { name: "1-1", description: "", odds: 5.5 },
          { name: "2-1", description: "", odds: 7.0 },
          { name: "1-0", description: "", odds: 6.5 },
          { name: "0-0", description: "", odds: 9.0 },
          { name: "2-2", description: "", odds: 15.0 },
          { name: "0-1", description: "", odds: 12.0 },
        ],
      },
    ],
    events: [
      {
        minute: 24,
        team: "home",
        type: "goal",
        player: "J. Ngoula",
        description: "But sur une belle action collective",
      },
      {
        minute: 40,
        team: "away",
        type: "yellowCard",
        player: "M. Essomba",
        description: "Carton jaune pour simulation",
      },
      {
        minute: 45,
        team: "neutral",
        type: "halfTime",
        description: "Mi-temps: 1-0",
      },
      {
        minute: 62,
        team: "away",
        type: "goal",
        player: "P. Ateba",
        description: "Égalisation sur une erreur défensive!",
      },
    ],
    // Statistiques détaillées
    detailedStats: {
      home: {
        recentMatches: [
          { opponent: "AS FAP", result: "W", score: "3-1", venue: "H" },
          { opponent: "PWD Bamenda", result: "D", score: "0-0", venue: "A" },
          { opponent: "Union Douala", result: "W", score: "2-0", venue: "H" },
          { opponent: "Canon Yaoundé", result: "L", score: "1-2", venue: "A" },
          { opponent: "Avion FC", result: "W", score: "1-0", venue: "H" },
        ],
        rankings: {
          attack: 75,
          defense: 72,
          form: 77,
        },
      },
      away: {
        recentMatches: [
          { opponent: "UMS Loum", result: "W", score: "1-0", venue: "A" },
          { opponent: "Astres FC", result: "D", score: "1-1", venue: "H" },
          { opponent: "AS FAP", result: "L", score: "0-1", venue: "A" },
          { opponent: "Coton Sport", result: "W", score: "2-1", venue: "H" },
          { opponent: "PWD Bamenda", result: "W", score: "2-0", venue: "H" },
        ],
        rankings: {
          attack: 70,
          defense: 68,
          form: 75,
        },
      },
      h2h: [
        {
          date: "2023-01-08",
          homeTeam: "Canon Yaoundé",
          awayTeam: "Coton Sport",
          homeScore: 2,
          awayScore: 1,
        },
        {
          date: "2022-08-24",
          homeTeam: "Coton Sport",
          awayTeam: "Canon Yaoundé",
          homeScore: 1,
          awayScore: 0,
        },
        {
          date: "2022-04-02",
          homeTeam: "Canon Yaoundé",
          awayTeam: "Coton Sport",
          homeScore: 0,
          awayScore: 0,
        },
        {
          date: "2021-11-15",
          homeTeam: "Coton Sport",
          awayTeam: "Canon Yaoundé",
          homeScore: 2,
          awayScore: 0,
        },
        {
          date: "2021-05-22",
          homeTeam: "Canon Yaoundé",
          awayTeam: "Coton Sport",
          homeScore: 1,
          awayScore: 1,
        },
      ],
    },
  },
  // Ajoutez d'autres matchs ici
];

export default function MatchDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [match, setMatch] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedBets, setSelectedBets] = useState<Record<string, any>>({});
  const [showAllStats, setShowAllStats] = useState(false);
  const [currency, setCurrency] = useState<"CDF" | "USD">("CDF");
  const { toast } = useToast();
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

  useEffect(() => {
    // Récupérer la devise préférée
    const storedCurrency = localStorage.getItem("preferredCurrency");
    if (
      storedCurrency &&
      (storedCurrency === "CDF" || storedCurrency === "USD")
    ) {
      setCurrency(storedCurrency as "CDF" | "USD");
    }
    let mounted = true;
    (async () => {
      try {
        if (id) {
          const m = await dataService.getMatch(id);
          if (mounted && m) {
            setMatch(m as any);
          }
        }
      } catch (err) {
        console.error(
          "Failed to fetch match from API, falling back to sample",
          err
        );
        const foundMatch = matchesData.find((m) => m.id === id);
        if (mounted && foundMatch) setMatch(foundMatch);
      } finally {
        if (mounted) setIsLoading(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [id]);

  // Format des cotes selon la devise
  const formatOdds = (odds: number) => {
    if (currency === "CDF") {
      return (odds * CONVERSION_RATE).toLocaleString();
    }
    return odds.toFixed(2);
  };

  const handleBetSelection = (type: string, option: any) => {
    // Si déjà sélectionné, on désélectionne
    if (selectedBets[type]?.name === option.name) {
      const newBets = { ...selectedBets };
      delete newBets[type];
      setSelectedBets(newBets);

      // Supprimer de localStorage si présent
      {
        const betSlip = JSON.parse(localStorage.getItem("betSlip") || "[]");
        const newBetSlip = betSlip.filter((item: any) => {
          return !(
            item.homeTeam === getName(match.homeTeam) &&
            item.awayTeam === getName(match.awayTeam) &&
            item.selection.includes(`(${type})`)
          );
        });
        localStorage.setItem("betSlip", JSON.stringify(newBetSlip));

        // Notification
        toast({
          title: "Pari retiré",
          description: `${getName(match.homeTeam)} vs ${getName(
            match.awayTeam
          )} - ${option.name} (${type})`,
        });
      }

      return;
    }

    // Ajouter la sélection
    setSelectedBets({
      ...selectedBets,
      [type]: { ...option, betType: type },
    });

    // Ajouter au coupon
    const selection = {
      id: Date.now().toString(),
      homeTeam: getName(match.homeTeam),
      awayTeam: getName(match.awayTeam),
      selection: `${option.name} (${type})`,
      odds: option.odds,
    };

    const betSlip = JSON.parse(localStorage.getItem("betSlip") || "[]");

    // Vérifier si une sélection existe déjà pour ce match et ce type de pari
    const existingSelectionIndex = betSlip.findIndex(
      (item: any) =>
        item.homeTeam === selection.homeTeam &&
        item.awayTeam === selection.awayTeam &&
        item.selection.includes(`(${type})`)
    );

    if (existingSelectionIndex !== -1) {
      // Remplacer l'existant
      const newSlip = [...betSlip];
      newSlip[existingSelectionIndex] = selection;
      localStorage.setItem("betSlip", JSON.stringify(newSlip));
    } else {
      // Ajouter nouveau
      localStorage.setItem("betSlip", JSON.stringify([...betSlip, selection]));
    }

    toast({
      title: "Pari ajouté",
      description: `${getName(match.homeTeam)} vs ${getName(
        match.awayTeam
      )} - ${option.name} (${type})`,
    });
  };

  const toggleCurrency = () => {
    const newCurrency = currency === "CDF" ? "USD" : "CDF";
    setCurrency(newCurrency);
    localStorage.setItem("preferredCurrency", newCurrency);
  };

  const getResultBadgeColor = (result: string) => {
    switch (result) {
      case "W":
        return "bg-green-100 text-green-800 hover:bg-green-100";
      case "L":
        return "bg-red-100 text-red-800 hover:bg-red-100";
      case "D":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100";
      default:
        return "";
    }
  };

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="container mx-auto py-10">
          <div className="flex justify-center items-center h-40">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (!match) {
    return (
      <>
        <Navbar />
        <div className="container mx-auto py-10">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Match non trouvé</h1>
            <Button onClick={() => navigate("/")}>Retour à l'accueil</Button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto py-6">
        <Card className="mb-6">
          <CardHeader className="bg-primary text-white text-center">
            <div className="flex justify-between items-center">
              <div>
                <Badge
                  variant="outline"
                  className="bg-white/20 text-white border-none"
                >
                  {match.league}
                </Badge>
              </div>
              {match.isLive && (
                <Badge className="bg-red-600 text-white border-none animate-pulse">
                  EN DIRECT - {match.minute}'
                </Badge>
              )}
              <div>
                <Badge
                  variant="outline"
                  className="bg-white/20 text-white border-none"
                >
                  {match.date} - {match.time}
                </Badge>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4">
              <div className="flex-1 text-right pr-4">
                <h2 className="text-2xl font-semibold">
                  {match.homeTeam.name}
                </h2>
              </div>
              <div className="px-6">
                <div className="text-4xl font-bold">
                  {match.score.home} - {match.score.away}
                </div>
              </div>
              <div className="flex-1 text-left pl-4">
                <h2 className="text-2xl font-semibold">
                  {match.awayTeam.name}
                </h2>
              </div>
            </div>

            <div className="mt-2 text-sm opacity-80">{match.venue}</div>
          </CardHeader>

          {match.isLive && (
            <CardContent className="pt-6">
              <MatchLiveTracker match={match} />
            </CardContent>
          )}
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Statistiques</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowAllStats(!showAllStats)}
                  className="flex items-center gap-2"
                >
                  {showAllStats ? "Masquer" : "Voir toutes les statistiques"}
                  {showAllStats ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Statistiques du match */}
                  <div className="space-y-6">
                    {/* Possession */}
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="font-medium">
                          {match.homeTeam.stats.possession}%
                        </span>
                        <span className="text-center">Possession</span>
                        <span className="font-medium">
                          {match.awayTeam.stats.possession}%
                        </span>
                      </div>
                      <div className="flex h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="bg-primary"
                          style={{
                            width: `${match.homeTeam.stats.possession}%`,
                          }}
                        ></div>
                        <div
                          className="bg-secondary"
                          style={{
                            width: `${match.awayTeam.stats.possession}%`,
                          }}
                        ></div>
                      </div>
                    </div>

                    {/* Tirs */}
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="font-medium">
                          {match.homeTeam.stats.shots}
                        </span>
                        <span className="text-center">Tirs</span>
                        <span className="font-medium">
                          {match.awayTeam.stats.shots}
                        </span>
                      </div>
                      <div className="flex h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="bg-primary"
                          style={{
                            width: `${
                              (match.homeTeam.stats.shots /
                                (match.homeTeam.stats.shots +
                                  match.awayTeam.stats.shots)) *
                              100
                            }%`,
                          }}
                        ></div>
                        <div
                          className="bg-secondary"
                          style={{
                            width: `${
                              (match.awayTeam.stats.shots /
                                (match.homeTeam.stats.shots +
                                  match.awayTeam.stats.shots)) *
                              100
                            }%`,
                          }}
                        ></div>
                      </div>
                    </div>

                    {/* Tirs cadrés */}
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="font-medium">
                          {match.homeTeam.stats.shotsOnTarget}
                        </span>
                        <span className="text-center">Tirs cadrés</span>
                        <span className="font-medium">
                          {match.awayTeam.stats.shotsOnTarget}
                        </span>
                      </div>
                      <div className="flex h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="bg-primary"
                          style={{
                            width: `${
                              (match.homeTeam.stats.shotsOnTarget /
                                (match.homeTeam.stats.shotsOnTarget +
                                  match.awayTeam.stats.shotsOnTarget)) *
                              100
                            }%`,
                          }}
                        ></div>
                        <div
                          className="bg-secondary"
                          style={{
                            width: `${
                              (match.awayTeam.stats.shotsOnTarget /
                                (match.homeTeam.stats.shotsOnTarget +
                                  match.awayTeam.stats.shotsOnTarget)) *
                              100
                            }%`,
                          }}
                        ></div>
                      </div>
                    </div>

                    {/* Corners */}
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="font-medium">
                          {match.homeTeam.stats.corners}
                        </span>
                        <span className="text-center">Corners</span>
                        <span className="font-medium">
                          {match.awayTeam.stats.corners}
                        </span>
                      </div>
                      <div className="flex h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="bg-primary"
                          style={{
                            width: `${
                              (match.homeTeam.stats.corners /
                                (match.homeTeam.stats.corners +
                                  match.awayTeam.stats.corners)) *
                              100
                            }%`,
                          }}
                        ></div>
                        <div
                          className="bg-secondary"
                          style={{
                            width: `${
                              (match.awayTeam.stats.corners /
                                (match.homeTeam.stats.corners +
                                  match.awayTeam.stats.corners)) *
                              100
                            }%`,
                          }}
                        ></div>
                      </div>
                    </div>

                    {/* Fautes */}
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="font-medium">
                          {match.homeTeam.stats.fouls}
                        </span>
                        <span className="text-center">Fautes</span>
                        <span className="font-medium">
                          {match.awayTeam.stats.fouls}
                        </span>
                      </div>
                      <div className="flex h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="bg-primary"
                          style={{
                            width: `${
                              (match.homeTeam.stats.fouls /
                                (match.homeTeam.stats.fouls +
                                  match.awayTeam.stats.fouls)) *
                              100
                            }%`,
                          }}
                        ></div>
                        <div
                          className="bg-secondary"
                          style={{
                            width: `${
                              (match.awayTeam.stats.fouls /
                                (match.homeTeam.stats.fouls +
                                  match.awayTeam.stats.fouls)) *
                              100
                            }%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Statistiques détaillées */}
                  {showAllStats && match.detailedStats && (
                    <div className="mt-8 border-t pt-6">
                      <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                        <BarChart3 className="h-5 w-5" />
                        Statistiques détaillées
                      </h3>

                      <Tabs defaultValue="form">
                        <TabsList className="w-full">
                          <TabsTrigger value="form">Forme récente</TabsTrigger>
                          <TabsTrigger value="rankings">
                            Classements
                          </TabsTrigger>
                          <TabsTrigger value="h2h">Confrontations</TabsTrigger>
                        </TabsList>

                        <TabsContent value="form" className="pt-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="font-medium mb-3">
                                {match.homeTeam.name}
                              </h4>
                              <div className="space-y-2">
                                {match.detailedStats.home.recentMatches.map(
                                  (m: any, i: number) => (
                                    <div
                                      key={i}
                                      className="flex justify-between items-center p-2 bg-gray-50 rounded"
                                    >
                                      <div className="flex items-center">
                                        <Badge
                                          variant="outline"
                                          className={getResultBadgeColor(
                                            m.result
                                          )}
                                        >
                                          {m.result}
                                        </Badge>
                                        <span className="ml-2">
                                          {m.venue === "H" ? "vs" : "@"}{" "}
                                          {m.opponent}
                                        </span>
                                      </div>
                                      <span>{m.score}</span>
                                    </div>
                                  )
                                )}
                              </div>
                            </div>

                            <div>
                              <h4 className="font-medium mb-3">
                                {match.awayTeam.name}
                              </h4>
                              <div className="space-y-2">
                                {match.detailedStats.away.recentMatches.map(
                                  (m: any, i: number) => (
                                    <div
                                      key={i}
                                      className="flex justify-between items-center p-2 bg-gray-50 rounded"
                                    >
                                      <div className="flex items-center">
                                        <Badge
                                          variant="outline"
                                          className={getResultBadgeColor(
                                            m.result
                                          )}
                                        >
                                          {m.result}
                                        </Badge>
                                        <span className="ml-2">
                                          {m.venue === "H" ? "vs" : "@"}{" "}
                                          {m.opponent}
                                        </span>
                                      </div>
                                      <span>{m.score}</span>
                                    </div>
                                  )
                                )}
                              </div>
                            </div>
                          </div>
                        </TabsContent>

                        <TabsContent value="rankings" className="pt-4">
                          <div className="space-y-6">
                            {/* Attaque */}
                            <div>
                              <div className="flex justify-between mb-1">
                                <span className="font-medium">
                                  {match.detailedStats.home.rankings.attack}
                                </span>
                                <span className="text-center">Attaque</span>
                                <span className="font-medium">
                                  {match.detailedStats.away.rankings.attack}
                                </span>
                              </div>
                              <div className="flex h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className="bg-primary"
                                  style={{
                                    width: `${match.detailedStats.home.rankings.attack}%`,
                                  }}
                                ></div>
                                <div
                                  className="bg-secondary"
                                  style={{
                                    width: `${match.detailedStats.away.rankings.attack}%`,
                                  }}
                                ></div>
                              </div>
                              <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>{match.homeTeam.name}</span>
                                <span>{match.awayTeam.name}</span>
                              </div>
                            </div>

                            {/* Défense */}
                            <div>
                              <div className="flex justify-between mb-1">
                                <span className="font-medium">
                                  {match.detailedStats.home.rankings.defense}
                                </span>
                                <span className="text-center">Défense</span>
                                <span className="font-medium">
                                  {match.detailedStats.away.rankings.defense}
                                </span>
                              </div>
                              <div className="flex h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className="bg-primary"
                                  style={{
                                    width: `${match.detailedStats.home.rankings.defense}%`,
                                  }}
                                ></div>
                                <div
                                  className="bg-secondary"
                                  style={{
                                    width: `${match.detailedStats.away.rankings.defense}%`,
                                  }}
                                ></div>
                              </div>
                              <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>{match.homeTeam.name}</span>
                                <span>{match.awayTeam.name}</span>
                              </div>
                            </div>

                            {/* Forme */}
                            <div>
                              <div className="flex justify-between mb-1">
                                <span className="font-medium">
                                  {match.detailedStats.home.rankings.form}
                                </span>
                                <span className="text-center">
                                  Forme actuelle
                                </span>
                                <span className="font-medium">
                                  {match.detailedStats.away.rankings.form}
                                </span>
                              </div>
                              <div className="flex h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className="bg-primary"
                                  style={{
                                    width: `${match.detailedStats.home.rankings.form}%`,
                                  }}
                                ></div>
                                <div
                                  className="bg-secondary"
                                  style={{
                                    width: `${match.detailedStats.away.rankings.form}%`,
                                  }}
                                ></div>
                              </div>
                              <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>{match.homeTeam.name}</span>
                                <span>{match.awayTeam.name}</span>
                              </div>
                            </div>
                          </div>
                        </TabsContent>

                        <TabsContent value="h2h" className="pt-4">
                          <div className="space-y-3">
                            <h4 className="font-medium">
                              Confrontations directes
                            </h4>
                            {match.detailedStats.h2h.map(
                              (h2h: any, i: number) => (
                                <div
                                  key={i}
                                  className="flex justify-between items-center p-3 bg-gray-50 rounded"
                                >
                                  <div>
                                    <div className="font-medium">
                                      {h2h.date}
                                    </div>
                                    <div className="text-sm text-gray-600">
                                      {h2h.homeTeam} vs {h2h.awayTeam}
                                    </div>
                                  </div>
                                  <div className="text-lg font-bold">
                                    {h2h.homeScore} - {h2h.awayScore}
                                  </div>
                                </div>
                              )
                            )}
                          </div>
                        </TabsContent>
                      </Tabs>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          <div>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Options de paris</CardTitle>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={toggleCurrency}
                  className="flex items-center gap-2"
                >
                  {currency === "CDF" ? "Voir en USD" : "Voir en CDF"}
                </Button>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue={match.bets[0].type}>
                  <TabsList className="w-full mb-4">
                    {match.bets.map((bet: any, index: number) => (
                      <TabsTrigger
                        key={bet.type}
                        value={bet.type}
                        className="flex-1"
                      >
                        {bet.type}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  {match.bets.map((bet: any) => (
                    <TabsContent key={bet.type} value={bet.type}>
                      <div className="grid gap-2">
                        {bet.options.map((option: any, optionIndex: number) => (
                          <Button
                            key={optionIndex}
                            variant={
                              selectedBets[bet.type]?.name === option.name
                                ? "default"
                                : "outline"
                            }
                            className="w-full justify-between"
                            onClick={() => handleBetSelection(bet.type, option)}
                          >
                            <span>
                              {option.name}{" "}
                              {option.description && `(${option.description})`}
                            </span>
                            <Badge
                              className={
                                selectedBets[bet.type]?.name === option.name
                                  ? "bg-white text-primary"
                                  : "bg-gray-100 text-primary"
                              }
                            >
                              {formatOdds(option.odds)} {currency}
                            </Badge>
                          </Button>
                        ))}
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>

                <div className="mt-6">
                  <div className="text-sm text-gray-500 mb-2 flex items-center gap-1">
                    <Info className="h-4 w-4" />
                    Astuce: Cliquez à nouveau sur un pari pour le désélectionner
                  </div>
                  <Button
                    variant="outline"
                    className="w-full flex items-center gap-2"
                    onClick={() => navigate("/betslip")}
                  >
                    <FileText className="h-4 w-4" />
                    Voir mon coupon de paris
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
