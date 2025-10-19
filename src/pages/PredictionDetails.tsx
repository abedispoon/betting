
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Award, TrendingUp, AlertTriangle, Calendar, Clock, ArrowRight, BarChart3, Check } from "lucide-react";

// Prédictions d'exemple plus détaillées
const detailedPredictions = [
  {
    id: "p1",
    homeTeam: "TP Mazembe",
    awayTeam: "Al Ahly",
    league: "Ligue des Champions CAF",
    date: "2023-04-05",
    time: "18:00",
    predictionType: "Victoire à domicile",
    confidence: "high",
    odds: 2.10,
    explanation: "TP Mazembe a gagné 7 de ses 8 derniers matchs à domicile avec une moyenne de 2.5 buts par match.",
    factors: [
      { name: "Forme récente", homeValue: 8, awayValue: 6, max: 10 },
      { name: "Attaque", homeValue: 7, awayValue: 8, max: 10 },
      { name: "Défense", homeValue: 9, awayValue: 7, max: 10 },
      { name: "Avantage du terrain", homeValue: 9, awayValue: 4, max: 10 },
      { name: "Confrontations directes", homeValue: 7, awayValue: 6, max: 10 }
    ],
    recentMatches: {
      home: [
        { opponent: "Raja Casablanca", result: "W", score: "2-0", venue: "H" },
        { opponent: "Espérance Tunis", result: "W", score: "3-1", venue: "H" },
        { opponent: "Zamalek", result: "L", score: "0-1", venue: "A" },
        { opponent: "Simba SC", result: "W", score: "2-1", venue: "H" },
        { opponent: "Petro Atlético", result: "D", score: "1-1", venue: "A" }
      ],
      away: [
        { opponent: "Espérance Tunis", result: "W", score: "2-1", venue: "H" },
        { opponent: "Zamalek", result: "W", score: "3-0", venue: "H" },
        { opponent: "Raja Casablanca", result: "D", score: "2-2", venue: "A" },
        { opponent: "Petro Atlético", result: "W", score: "1-0", venue: "H" },
        { opponent: "Simba SC", result: "L", score: "0-1", venue: "A" }
      ]
    }
  },
  {
    id: "p2",
    homeTeam: "AS Douanes",
    awayTeam: "US Monastir",
    league: "BAL (Basketball Africa League)",
    date: "2023-04-05",
    time: "19:30",
    predictionType: "Score > 155.5 points",
    confidence: "medium",
    odds: 1.85,
    explanation: "Les deux équipes ont une moyenne de 160 points combinés lors de leurs 5 dernières rencontres.",
    factors: [
      { name: "Points/match", homeValue: 82, awayValue: 78, max: 100 },
      { name: "Défense", homeValue: 70, awayValue: 75, max: 100 },
      { name: "Rythme de jeu", homeValue: 8, awayValue: 7, max: 10 },
      { name: "Tirs à 3 points", homeValue: 7, awayValue: 8, max: 10 },
      { name: "Joueurs clés disponibles", homeValue: 8, awayValue: 7, max: 10 }
    ],
    recentMatches: {
      home: [
        { opponent: "Rivers Hoopers", result: "W", score: "85-76", venue: "H" },
        { opponent: "Petro Atlético", result: "W", score: "90-82", venue: "H" },
        { opponent: "Patriots BBC", result: "L", score: "75-80", venue: "A" },
        { opponent: "FAP", result: "W", score: "82-78", venue: "H" },
        { opponent: "US Monastir", result: "L", score: "78-83", venue: "A" }
      ],
      away: [
        { opponent: "FAP", result: "W", score: "84-76", venue: "H" },
        { opponent: "Patriots BBC", result: "W", score: "88-75", venue: "H" },
        { opponent: "Petro Atlético", result: "L", score: "72-85", venue: "A" },
        { opponent: "Rivers Hoopers", result: "W", score: "79-70", venue: "H" },
        { opponent: "AS Douanes", result: "W", score: "83-78", venue: "H" }
      ]
    }
  },
  {
    id: "p3",
    homeTeam: "CF Mounana",
    awayTeam: "AS Mangasport",
    league: "Ligue 1 (Gabon)",
    date: "2023-04-06",
    time: "15:00",
    predictionType: "Match nul",
    confidence: "low",
    odds: 3.10,
    explanation: "Historiquement équilibré avec 40% de matchs nuls dans leurs confrontations directes.",
    factors: [
      { name: "Forme récente", homeValue: 5, awayValue: 6, max: 10 },
      { name: "Attaque", homeValue: 6, awayValue: 6, max: 10 },
      { name: "Défense", homeValue: 7, awayValue: 7, max: 10 },
      { name: "Avantage du terrain", homeValue: 6, awayValue: 5, max: 10 },
      { name: "Confrontations directes", homeValue: 5, awayValue: 5, max: 10 }
    ],
    recentMatches: {
      home: [
        { opponent: "Akanda FC", result: "D", score: "1-1", venue: "A" },
        { opponent: "US Bitam", result: "L", score: "0-2", venue: "A" },
        { opponent: "Missile FC", result: "W", score: "1-0", venue: "H" },
        { opponent: "FC 105", result: "D", score: "0-0", venue: "H" },
        { opponent: "AS Mangasport", result: "D", score: "1-1", venue: "A" }
      ],
      away: [
        { opponent: "Missile FC", result: "D", score: "1-1", venue: "A" },
        { opponent: "FC 105", result: "W", score: "2-0", venue: "H" },
        { opponent: "Akanda FC", result: "L", score: "0-1", venue: "A" },
        { opponent: "US Bitam", result: "W", score: "1-0", venue: "H" },
        { opponent: "CF Mounana", result: "D", score: "1-1", venue: "H" }
      ]
    }
  }
];

type Factor = { name: string; homeValue: number; awayValue: number; max: number };
type RecentMatch = { opponent: string; result: string; score: string; venue: string };
type PredictionShape = {
  id: string;
  homeTeam: string;
  awayTeam: string;
  league: string;
  date: string;
  time: string;
  predictionType: string;
  confidence: 'high' | 'medium' | 'low' | string;
  odds: number;
  explanation: string;
  factors: Factor[];
  recentMatches: { home: RecentMatch[]; away: RecentMatch[] };
};

export default function PredictionDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [prediction, setPrediction] = useState<PredictionShape | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [betAmount, setBetAmount] = useState("1000");
  const { toast } = useToast();
  
  useEffect(() => {
    // Simuler le chargement des détails de la prédiction
    setTimeout(() => {
      const foundPrediction = detailedPredictions.find(p => p.id === id);
      if (foundPrediction) {
        setPrediction(foundPrediction);
      }
      setIsLoading(false);
    }, 500);
  }, [id]);

  const handleBet = () => {
    if (!localStorage.getItem("currentUser")) {
      toast({
        title: "Connexion requise",
        description: "Veuillez vous connecter pour placer un pari",
        variant: "destructive",
      });
      navigate("/login");
      return;
    }
    
    // Ajouter le pari au coupon
    const selection = prediction ? {
      id: Date.now().toString(),
      homeTeam: prediction.homeTeam,
      awayTeam: prediction.awayTeam,
      selection: prediction.predictionType,
      odds: prediction.odds,
    } : null;
    
    // Stocker la sélection dans localStorage
    const betSlip: Array<Record<string, unknown>> = JSON.parse(localStorage.getItem("betSlip") || "[]");
    const exists = selection && betSlip.find((item) => 
      item.homeTeam === selection.homeTeam && 
      item.awayTeam === selection.awayTeam
    );

    const newBetSlip = exists && selection
      ? betSlip.map((item) => (item.homeTeam === selection.homeTeam ? selection : item))
      : selection ? [...betSlip, selection] : betSlip;
    
    localStorage.setItem("betSlip", JSON.stringify(newBetSlip));
    
    toast({
      title: "Pari ajouté",
      description: `${prediction.homeTeam} vs ${prediction.awayTeam} - ${prediction.predictionType}`,
    });
  };

  const getConfidenceIcon = (confidence: string) => {
    switch (confidence) {
      case 'high':
        return <Award className="h-5 w-5 text-green-600" />;
      case 'medium':
        return <TrendingUp className="h-5 w-5 text-yellow-600" />;
      case 'low':
        return <AlertTriangle className="h-5 w-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getConfidenceText = (confidence: string) => {
    switch (confidence) {
      case 'high':
        return 'Confiance élevée';
      case 'medium':
        return 'Confiance moyenne';
      case 'low':
        return 'Confiance faible';
      default:
        return '';
    }
  };

  const getConfidenceBadgeColor = (confidence: string) => {
    switch (confidence) {
      case 'high':
        return 'bg-green-100 text-green-800 hover:bg-green-100';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100';
      case 'low':
        return 'bg-red-100 text-red-800 hover:bg-red-100';
      default:
        return '';
    }
  };

  const getResultBadgeColor = (result: string) => {
    switch (result) {
      case 'W':
        return 'bg-green-100 text-green-800 hover:bg-green-100';
      case 'L':
        return 'bg-red-100 text-red-800 hover:bg-red-100';
      case 'D':
        return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100';
      default:
        return '';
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

  if (!prediction) {
    return (
      <>
        <Navbar />
        <div className="container mx-auto py-10">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Prédiction non trouvée</h1>
            <Button onClick={() => navigate("/predictions")}>
              Retour aux prédictions
            </Button>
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
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="lg:w-2/3">
            <Card>
              <CardHeader className="bg-primary text-white">
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="text-2xl">{prediction.homeTeam} vs {prediction.awayTeam}</CardTitle>
                    <CardDescription className="text-white/80">{prediction.league}</CardDescription>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">{prediction.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm">{prediction.time}</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    {getConfidenceIcon(prediction.confidence)}
                    <Badge variant="outline" className={getConfidenceBadgeColor(prediction.confidence)}>
                      {getConfidenceText(prediction.confidence)}
                    </Badge>
                  </div>
                  <div className="text-xl font-bold">
                    Cote: <span className="text-primary">{prediction.odds.toFixed(2)}</span>
                  </div>
                </div>
                
                <div className="mb-6 pb-6 border-b">
                  <h3 className="text-lg font-medium mb-2">Prédiction: {prediction.predictionType}</h3>
                  <p className="text-gray-600">{prediction.explanation}</p>
                </div>
                
                <Tabs defaultValue="factors">
                  <TabsList className="w-full mb-4">
                    <TabsTrigger value="factors" className="flex-1">
                      <BarChart3 className="mr-2 h-4 w-4" />
                      Facteurs d'analyse
                    </TabsTrigger>
                    <TabsTrigger value="recentMatches" className="flex-1">
                      <Calendar className="mr-2 h-4 w-4" />
                      Matchs récents
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="factors">
                    <div className="space-y-4">
                      {prediction.factors.map((factor: Factor, index: number) => (
                        <div key={index}>
                          <div className="flex justify-between mb-1">
                            <span className="font-medium">{factor.name}</span>
                            <div className="flex space-x-4">
                              <span>{factor.homeValue}</span>
                              <span>vs</span>
                              <span>{factor.awayValue}</span>
                            </div>
                          </div>
                          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div className="flex h-full">
                              <div
                                className="bg-primary"
                                style={{ width: `${(factor.homeValue / factor.max) * 50}%` }}
                              ></div>
                              <div
                                className="bg-secondary"
                                style={{ width: `${(factor.awayValue / factor.max) * 50}%` }}
                              ></div>
                            </div>
                          </div>
                          <div className="flex justify-between text-xs text-gray-500 mt-1">
                            <span>{prediction.homeTeam}</span>
                            <span>{prediction.awayTeam}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="recentMatches">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h3 className="font-medium mb-3">{prediction.homeTeam}</h3>
                        <div className="space-y-2">
                          {prediction.recentMatches.home.map((match: RecentMatch, index: number) => (
                            <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                              <div className="flex items-center">
                                <Badge variant="outline" className={getResultBadgeColor(match.result)}>
                                  {match.result}
                                </Badge>
                                <span className="ml-2">{match.venue === "H" ? "vs" : "@"} {match.opponent}</span>
                              </div>
                              <span>{match.score}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="font-medium mb-3">{prediction.awayTeam}</h3>
                        <div className="space-y-2">
                          {prediction.recentMatches.away.map((match: RecentMatch, index: number) => (
                            <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                              <div className="flex items-center">
                                <Badge variant="outline" className={getResultBadgeColor(match.result)}>
                                  {match.result}
                                </Badge>
                                <span className="ml-2">{match.venue === "H" ? "vs" : "@"} {match.opponent}</span>
                              </div>
                              <span>{match.score}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>
          
          <div className="lg:w-1/3 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Placer un pari</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="text-sm text-gray-500 mb-1">Votre sélection</div>
                    <div className="font-medium">{prediction.predictionType}</div>
                    <div className="text-sm mt-2">
                      {prediction.homeTeam} vs {prediction.awayTeam}
                    </div>
                    <div className="text-lg font-bold text-primary mt-2">
                      Cote: {prediction.odds.toFixed(2)}
                    </div>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium">Montant du pari (XAF)</label>
                    <div className="relative mt-1">
                      <input
                        type="number"
                        value={betAmount}
                        onChange={(e) => setBetAmount(e.target.value)}
                        className="w-full p-2 pr-16 border rounded-md"
                        min="100"
                      />
                      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                        <span className="text-gray-500">XAF</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between">
                      <span>Mise totale:</span>
                      <span className="font-medium">{parseInt(betAmount).toLocaleString()} XAF</span>
                    </div>
                    <div className="flex justify-between mt-2">
                      <span>Gain potentiel:</span>
                      <span className="font-bold text-primary">
                        {(parseInt(betAmount || "0") * prediction.odds).toLocaleString()} XAF
                      </span>
                    </div>
                  </div>
                  
                  <Button className="w-full" onClick={handleBet}>
                    <Check className="mr-2 h-4 w-4" />
                    Parier sur cette prédiction
                  </Button>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Autres prédictions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {detailedPredictions
                    .filter(p => p.id !== id)
                    .map(p => (
                      <div key={p.id} className="flex justify-between items-center p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                        <div>
                          <div className="font-medium">{p.homeTeam} vs {p.awayTeam}</div>
                          <div className="text-sm text-gray-500">{p.predictionType}</div>
                        </div>
                        <Button variant="ghost" size="sm" onClick={() => navigate(`/prediction/${p.id}`)}>
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                </div>
                
                <Button variant="link" className="w-full mt-2" onClick={() => navigate("/predictions")}>
                  Voir toutes les prédictions
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
