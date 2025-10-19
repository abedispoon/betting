import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Clock,
  MessageSquare,
  TrendingUp,
  AlertCircle,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";

interface Commentary {
  id: string;
  time: string;
  text: string;
  type: "normal" | "goal" | "yellow" | "red" | "substitution" | "info";
}

interface TeamStats {
  possession: number;
  shots: number;
  shotsOnTarget: number;
  corners: number;
  fouls: number;
  yellowCards: number;
  redCards: number;
}

import dataService from "@/services/dataService";

interface LiveMatch {
  id: string;
  league: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  minute: number;
  status:
    | "not_started"
    | "first_half"
    | "half_time"
    | "second_half"
    | "finished";
  homePossession: number;
  awayPossession: number;
  homeStats: TeamStats;
  awayStats: TeamStats;
  commentary: Commentary[];
  lastUpdate: Date;
}

const generateCommentaries = (
  minute: number,
  homeTeam: string,
  awayTeam: string,
  homeScore: number,
  awayScore: number
): Commentary[] => {
  const normalComments = [
    `${homeTeam} contrôle le ballon et cherche une ouverture.`,
    `Bonne combinaison entre les joueurs de ${awayTeam}, mais la défense reste solide.`,
    `Le rythme du match ralentit légèrement, les deux équipes se jaugent.`,
    `Pressing haut de ${homeTeam}, ${awayTeam} peine à sortir de sa moitié de terrain.`,
    `Le ballon circule bien du côté de ${awayTeam}, mais sans danger pour l'instant.`,
    `Les supporters de ${homeTeam} donnent de la voix pour encourager leur équipe.`,
    `Tentative de contre-attaque rapide de ${awayTeam}, mais le ballon est intercepté.`,
  ];

  const goalComments = [
    `BUUUT! ${homeTeam} trouve la faille avec une frappe imparable!`,
    `BUUUT! ${awayTeam} égalise d'une tête puissante!`,
    `Quel but exceptionnel de ${homeTeam}! Une frappe en pleine lucarne!`,
    `BUUUT! ${awayTeam} profite d'une erreur défensive pour marquer.`,
    `BUUUT! ${homeTeam} marque sur un superbe coup franc!`,
    `BUUUT! ${awayTeam} conclut une magnifique action collective.`,
  ];

  const yellowCardComments = [
    `Carton jaune pour ${homeTeam} après une faute tactique pour stopper le contre.`,
    `L'arbitre avertit un joueur de ${awayTeam} pour contestation.`,
    `Carton jaune pour ${awayTeam} après un tacle en retard.`,
    `Un joueur de ${homeTeam} est sanctionné pour une obstruction évidente.`,
  ];

  const redCardComments = [
    `Carton rouge direct pour ${homeTeam}! Une faute dangereuse qui ne laisse aucun doute.`,
    `L'arbitre expulse un joueur de ${awayTeam} après un deuxième carton jaune.`,
    `Carton rouge pour ${awayTeam}! Une intervention violente qui met fin à son match.`,
  ];

  const substitutionComments = [
    `Changement pour ${homeTeam}, un attaquant entre pour apporter du sang neuf.`,
    `Double changement pour ${awayTeam}, l'entraîneur cherche à inverser la tendance.`,
    `Substitution pour ${homeTeam}, un milieu de terrain sort après un gros effort.`,
  ];

  const infoComments = [
    `L'arbitre annonce 3 minutes de temps additionnel.`,
    `C'est la mi-temps! Les deux équipes rentrent aux vestiaires.`,
    `Le match reprend, la deuxième mi-temps commence!`,
    `Le coup d'envoi est donné, le match commence!`,
  ];

  const getRandomComment = (comments: string[]) => {
    return comments[Math.floor(Math.random() * comments.length)];
  };

  const baseCommentaries: Commentary[] = [
    {
      id: "c1",
      time: "1'",
      text: getRandomComment(normalComments),
      type: "normal",
    },
    {
      id: "c2",
      time: "5'",
      text: getRandomComment(normalComments),
      type: "normal",
    },
    {
      id: "c3",
      time: "12'",
      text: getRandomComment(normalComments),
      type: "normal",
    },
    {
      id: "c4",
      time: "18'",
      text: getRandomComment(yellowCardComments),
      type: "yellow",
    },
    {
      id: "c5",
      time: "25'",
      text: getRandomComment(normalComments),
      type: "normal",
    },
    {
      id: "c6",
      time: "30'",
      text: getRandomComment(goalComments),
      type: "goal",
    },
    {
      id: "c7",
      time: "37'",
      text: getRandomComment(normalComments),
      type: "normal",
    },
    {
      id: "c8",
      time: "42'",
      text: getRandomComment(substitutionComments),
      type: "substitution",
    },
    {
      id: "c9",
      time: "45'",
      text: getRandomComment(infoComments),
      type: "info",
    },
    {
      id: "c10",
      time: "45+2'",
      text: getRandomComment(infoComments),
      type: "info",
    },
    {
      id: "c11",
      time: "46'",
      text: getRandomComment(normalComments),
      type: "normal",
    },
    {
      id: "c12",
      time: "51'",
      text: getRandomComment(normalComments),
      type: "normal",
    },
    {
      id: "c13",
      time: "60'",
      text: getRandomComment(goalComments),
      type: "goal",
    },
    {
      id: "c14",
      time: "67'",
      text: getRandomComment(substitutionComments),
      type: "substitution",
    },
    {
      id: "c15",
      time: "72'",
      text: getRandomComment(normalComments),
      type: "normal",
    },
    {
      id: "c16",
      time: "78'",
      text: getRandomComment(redCardComments),
      type: "red",
    },
    {
      id: "c17",
      time: "85'",
      text: getRandomComment(goalComments),
      type: "goal",
    },
    {
      id: "c18",
      time: "90'",
      text: getRandomComment(infoComments),
      type: "info",
    },
    {
      id: "c19",
      time: "90+3'",
      text: getRandomComment(normalComments),
      type: "normal",
    },
    {
      id: "c20",
      time: "90+4'",
      text: getRandomComment(infoComments),
      type: "info",
    },
  ];

  if (minute < 1) return [];
  if (minute <= 45) {
    return baseCommentaries.filter((c) => {
      const commentMinute = parseInt(c.time.replace(/\D/g, ""));
      return commentMinute <= minute || (c.time.includes("+") && minute >= 45);
    });
  } else if (minute <= 90) {
    return baseCommentaries.filter((c) => {
      if (c.time === "45+2'" && minute < 46) return false;
      if (c.time.startsWith("90+") && minute < 90) return false;
      return true;
    });
  } else {
    return baseCommentaries;
  }
};

// sampleMatch is imported from mocks/match

export default function MatchLive() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [match, setMatch] = useState<LiveMatch | null>(null);
  const [isSimulationRunning, setIsSimulationRunning] = useState(false);

  // Load match data (mock or API)
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await dataService.getMatch(id || "");
        if (!mounted) return;
        const normalizeMatch = (input: unknown): LiveMatch => {
          const v = input as Record<string, unknown> | undefined;
          return {
            id: id || (v && (v.id as string)) || "match_123",
            league: (v && (v.league as string)) || "",
            homeTeam: (v && (v.homeTeam as string)) || "",
            awayTeam: (v && (v.awayTeam as string)) || "",
            homeScore: (v && (v.homeScore as number)) || 0,
            awayScore: (v && (v.awayScore as number)) || 0,
            minute: (v && (v.minute as number)) || 0,
            status:
              ((v && (v.status as string)) as LiveMatch["status"]) ||
              "not_started",
            homePossession: (v && (v.homePossession as number)) || 50,
            awayPossession: (v && (v.awayPossession as number)) || 50,
            homeStats: (v && (v.homeStats as TeamStats)) || {
              possession: 50,
              shots: 0,
              shotsOnTarget: 0,
              corners: 0,
              fouls: 0,
              yellowCards: 0,
              redCards: 0,
            },
            awayStats: (v && (v.awayStats as TeamStats)) || {
              possession: 50,
              shots: 0,
              shotsOnTarget: 0,
              corners: 0,
              fouls: 0,
              yellowCards: 0,
              redCards: 0,
            },
            commentary: (v && (v.commentary as Commentary[])) || [],
            lastUpdate:
              v && v.lastUpdate ? new Date(v.lastUpdate as string) : new Date(),
          } as LiveMatch;
        };

        setMatch(normalizeMatch(res));
      } catch (err) {
        console.error("Failed to load match", err);
        if (mounted)
          setMatch({
            id: id || "match_123",
            league: "",
            homeTeam: "",
            awayTeam: "",
            homeScore: 0,
            awayScore: 0,
            minute: 0,
            status: "not_started",
            homePossession: 50,
            awayPossession: 50,
            homeStats: {
              possession: 50,
              shots: 0,
              shotsOnTarget: 0,
              corners: 0,
              fouls: 0,
              yellowCards: 0,
              redCards: 0,
            },
            awayStats: {
              possession: 50,
              shots: 0,
              shotsOnTarget: 0,
              corners: 0,
              fouls: 0,
              yellowCards: 0,
              redCards: 0,
            },
            commentary: [],
            lastUpdate: new Date(),
          } as LiveMatch);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [id]);

  useEffect(() => {
    if (!isSimulationRunning) return;

    const interval = setInterval(() => {
      setMatch((current) => {
        // Simulation terminée
        if (current.status === "finished" || current.minute >= 90) {
          clearInterval(interval);
          return {
            ...current,
            status: "finished",
            minute: 90,
          };
        }

        // Mise à jour des minutes
        const newMinute = current.minute + 1;
        let newStatus = current.status;

        // Gestion des mi-temps
        if (newMinute === 45) {
          newStatus = "half_time";
        } else if (newMinute === 46 && current.status === "half_time") {
          newStatus = "second_half";
        }

        // Générer un commentaire uniquement si aucun n'existe pour cette minute
        const existingComment = current.commentary.find(
          (comment) => parseInt(comment.time.replace(/\D/g, "")) === newMinute
        );

        let newCommentary = [...current.commentary];
        if (!existingComment) {
          const newComments = generateCommentaries(
            newMinute,
            current.homeTeam,
            current.awayTeam,
            current.homeScore,
            current.awayScore
          );
          newCommentary = [...newCommentary, ...newComments];
        }

        // Mise à jour des scores et statistiques
        let newHomeScore = current.homeScore;
        let newAwayScore = current.awayScore;

        // 5% de chance de marquer à chaque minute
        if (Math.random() < 0.05 && newMinute !== 45) {
          if (Math.random() > 0.5) {
            newHomeScore += 1;
          } else {
            newAwayScore += 1;
          }
        }

        const newHomeStats = { ...current.homeStats };
        const newAwayStats = { ...current.awayStats };

        // Mise à jour des statistiques
        if (Math.random() < 0.2) newHomeStats.shots += 1;
        if (Math.random() < 0.2) newAwayStats.shots += 1;
        if (Math.random() < 0.1) newHomeStats.shotsOnTarget += 1;
        if (Math.random() < 0.1) newAwayStats.shotsOnTarget += 1;
        if (Math.random() < 0.05) newHomeStats.corners += 1;
        if (Math.random() < 0.05) newAwayStats.corners += 1;
        if (Math.random() < 0.1) newHomeStats.fouls += 1;
        if (Math.random() < 0.1) newAwayStats.fouls += 1;

        // Cartons plus rares
        if (Math.random() < 0.02) newHomeStats.yellowCards += 1;
        if (Math.random() < 0.02) newAwayStats.yellowCards += 1;
        if (Math.random() < 0.005) newHomeStats.redCards += 1;
        if (Math.random() < 0.005) newAwayStats.redCards += 1;

        // Possession qui fluctue légèrement
        const possessionChange = Math.random() * 2 - 1; // -1 à 1
        const newHomePossession = Math.min(
          Math.max(current.homePossession + possessionChange, 30),
          70
        );
        const newAwayPossession = 100 - newHomePossession;

        return {
          ...current,
          minute: newMinute,
          status: newStatus,
          homeScore: newHomeScore,
          awayScore: newAwayScore,
          homePossession: newHomePossession,
          awayPossession: newAwayPossession,
          homeStats: {
            ...newHomeStats,
            possession: newHomePossession,
          },
          awayStats: {
            ...newAwayStats,
            possession: newAwayPossession,
          },
          commentary: newCommentary,
          lastUpdate: new Date(),
        };
      });
    }, 1000); // Mise à jour toutes les secondes pour accélérer la simulation

    return () => clearInterval(interval);
  }, [isSimulationRunning]);

  const startMatch = () => {
    setIsSimulationRunning(true);
    setMatch((current) => ({
      ...current,
      status: "first_half",
      minute: 1,
      commentary: [
        { id: "c1", time: "1'", text: "Le match commence!", type: "normal" },
      ],
    }));
  };

  const pauseMatch = () => {
    setIsSimulationRunning(false);
  };

  const resetMatch = () => {
    setIsSimulationRunning(false);
    setMatch({
      ...sampleMatch,
      id: id || "match_123",
    });
  };

  const getMatchStatusText = (status: string, minute: number) => {
    switch (status) {
      case "not_started":
        return "Pas encore commencé";
      case "first_half":
        return `1ère mi-temps - ${minute}'`;
      case "half_time":
        return "Mi-temps";
      case "second_half":
        return `2ème mi-temps - ${minute}'`;
      case "finished":
        return "Match terminé";
      default:
        return status;
    }
  };

  const CommentaryIcon = ({ type }: { type: string }) => {
    switch (type) {
      case "goal":
        return <ThumbsUp className="h-4 w-4 text-green-500" />;
      case "yellow":
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      case "red":
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      case "substitution":
        return <TrendingUp className="h-4 w-4 text-blue-500" />;
      case "info":
        return <MessageSquare className="h-4 w-4 text-gray-500" />;
      default:
        return <MessageSquare className="h-4 w-4 text-gray-500" />;
    }
  };

  // Guard: show loading / placeholder until match is loaded
  if (!match) {
    return (
      <>
        <Navbar />
        <div className="container mx-auto py-6 px-4">
          <div className="text-center py-10 text-gray-600">
            Chargement du match...
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const getName = (t: any) => (typeof t === "string" ? t : t?.name ?? "");

  return (
    <>
      <Navbar />
      <div className="container mx-auto py-6 px-4">
        <div className="mb-6">
          <Button
            variant="outline"
            onClick={() => navigate(-1)}
            className="mb-4"
          >
            Retour
          </Button>
          <h1 className="text-3xl font-heading font-bold">
            {getName(match.homeTeam) || "Equipe A"} vs{" "}
            {getName(match.awayTeam) || "Equipe B"}
          </h1>
          <div className="text-sm text-gray-500">{match.league}</div>
        </div>

        {/* Contrôles de Simulation (uniquement pour la démo) */}
        <div className="mb-4 p-4 bg-muted/50 rounded-lg border border-dashed">
          <h2 className="text-lg font-medium mb-2">Contrôles de Simulation</h2>
          <div className="flex gap-2">
            {match.status === "not_started" && (
              <Button onClick={startMatch}>Commencer le match</Button>
            )}
            {(match.status === "first_half" ||
              match.status === "second_half") && (
              <>
                {isSimulationRunning ? (
                  <Button variant="outline" onClick={pauseMatch}>
                    Pause
                  </Button>
                ) : (
                  <Button onClick={() => setIsSimulationRunning(true)}>
                    Reprendre
                  </Button>
                )}
              </>
            )}
            <Button variant="outline" onClick={resetMatch}>
              Réinitialiser
            </Button>
          </div>
        </div>

        {/* En-tête du match */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="text-center mb-4">
              <Badge variant="outline" className="mb-2">
                {getMatchStatusText(match.status, match.minute)}
              </Badge>
              <div className="flex justify-center items-center gap-4">
                <div className="text-center">
                  <img
                    src={`https://placehold.co/60x60/1D5D3A/FFF?text=${(
                      getName(match.homeTeam) || ""
                    ).charAt(0)}`}
                    alt={getName(match.homeTeam) || "Equipe A"}
                    className="mx-auto mb-2 rounded"
                  />
                  <div className="font-medium">
                    {getName(match.homeTeam) || "Equipe A"}
                  </div>
                </div>
                <div className="text-4xl font-bold">
                  {match.homeScore} - {match.awayScore}
                </div>
                <div className="text-center">
                  <img
                    src={`https://placehold.co/60x60/E63946/FFF?text=${(
                      getName(match.awayTeam) || ""
                    ).charAt(0)}`}
                    alt={getName(match.awayTeam) || "Equipe B"}
                    className="mx-auto mb-2 rounded"
                  />
                  <div className="font-medium">
                    {getName(match.awayTeam) || "Equipe B"}
                  </div>
                </div>
              </div>
            </div>

            {/* Barre de possession */}
            <div className="mb-6">
              <div className="text-xs text-gray-500 mb-1 flex justify-between">
                <span>Possession</span>
                <span>
                  {Math.round(match.homePossession)}% -{" "}
                  {Math.round(match.awayPossession)}%
                </span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary"
                  style={{ width: `${match.homePossession}%` }}
                ></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="live">
          <TabsList className="w-full mb-6">
            <TabsTrigger value="live" className="flex-1">
              <Clock className="mr-2 h-4 w-4" />
              Live
            </TabsTrigger>
            <TabsTrigger value="stats" className="flex-1">
              <TrendingUp className="mr-2 h-4 w-4" />
              Statistiques
            </TabsTrigger>
          </TabsList>

          <TabsContent value="live" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Commentaires en direct
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-[400px] overflow-y-auto p-4">
                  {match.commentary.length > 0 ? (
                    <div className="space-y-3">
                      {match.commentary.map((comment, idx) => (
                        <div
                          key={comment.id}
                          className="flex items-start gap-2 animate-fade-in"
                        >
                          <div className="w-10 text-right font-medium text-sm text-primary">
                            {comment.time}
                          </div>
                          <div className="mt-0.5">
                            <CommentaryIcon type={comment.type} />
                          </div>
                          <div
                            className={`flex-1 ${
                              comment.type === "goal" ? "font-medium" : ""
                            }`}
                          >
                            {comment.text}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-10 text-gray-500">
                      Le match n'a pas encore commencé
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="stats">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">
                  Statistiques du match
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="text-center w-1/4">
                      {match.homeStats.possession.toFixed(0)}%
                    </div>
                    <div className="text-center w-1/2">Possession</div>
                    <div className="text-center w-1/4">
                      {match.awayStats.possession.toFixed(0)}%
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="text-center w-1/4">
                      {match.homeStats.shots}
                    </div>
                    <div className="text-center w-1/2">Tirs</div>
                    <div className="text-center w-1/4">
                      {match.awayStats.shots}
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="text-center w-1/4">
                      {match.homeStats.shotsOnTarget}
                    </div>
                    <div className="text-center w-1/2">Tirs cadrés</div>
                    <div className="text-center w-1/4">
                      {match.awayStats.shotsOnTarget}
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="text-center w-1/4">
                      {match.homeStats.corners}
                    </div>
                    <div className="text-center w-1/2">Corners</div>
                    <div className="text-center w-1/4">
                      {match.awayStats.corners}
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="text-center w-1/4">
                      {match.homeStats.fouls}
                    </div>
                    <div className="text-center w-1/2">Fautes</div>
                    <div className="text-center w-1/4">
                      {match.awayStats.fouls}
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="text-center w-1/4">
                      <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">
                        {match.homeStats.yellowCards}
                      </span>
                    </div>
                    <div className="text-center w-1/2">Cartons jaunes</div>
                    <div className="text-center w-1/4">
                      <span className="px-2 py-1 text-xs rounded-full bg-yellow-100 text-yellow-800">
                        {match.awayStats.yellowCards}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="text-center w-1/4">
                      <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">
                        {match.homeStats.redCards}
                      </span>
                    </div>
                    <div className="text-center w-1/2">Cartons rouges</div>
                    <div className="text-center w-1/4">
                      <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-800">
                        {match.awayStats.redCards}
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
      <Footer />
    </>
  );
}
