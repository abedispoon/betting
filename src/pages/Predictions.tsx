import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Filter, Award, TrendingUp, AlertTriangle } from "lucide-react";

// Données d'exemple étendues pour les prédictions (fallback)
const allPredictions = [
  {
    id: "p1",
    homeTeam: "TP Mazembe",
    awayTeam: "Al Ahly",
    league: "Ligue des Champions CAF",
    time: "Aujourd'hui, 18:00",
    predictionType: "Victoire à domicile",
    confidence: "high",
    explanation:
      "TP Mazembe a gagné 7 de ses 8 derniers matchs à domicile avec une moyenne de 2.5 buts par match.",
    odds: 2.1,
  },
  {
    id: "p2",
    homeTeam: "AS Douanes",
    awayTeam: "US Monastir",
    league: "BAL (Basketball Africa League)",
    time: "Aujourd'hui, 19:30",
    predictionType: "Score > 155.5 points",
    confidence: "medium",
    explanation:
      "Les deux équipes ont une moyenne de 160 points combinés lors de leurs 5 dernières rencontres.",
    odds: 1.85,
  },
  {
    id: "p3",
    homeTeam: "CF Mounana",
    awayTeam: "AS Mangasport",
    league: "Ligue 1 (Gabon)",
    time: "Demain, 15:00",
    predictionType: "Match nul",
    confidence: "low",
    explanation:
      "Historiquement équilibré avec 40% de matchs nuls dans leurs confrontations directes.",
    odds: 3.1,
  },
  {
    id: "p4",
    homeTeam: "FC Barcelona",
    awayTeam: "Real Madrid",
    league: "Liga (Espagne)",
    time: "Demain, 20:00",
    predictionType: "Les deux équipes marquent",
    confidence: "high",
    explanation: "Les deux équipes ont marqué dans 9 des 10 derniers Clasicos.",
    odds: 1.65,
  },
  {
    id: "p5",
    homeTeam: "Manchester City",
    awayTeam: "Liverpool",
    league: "Premier League (Angleterre)",
    time: "Après-demain, 16:30",
    predictionType: "Plus de 2.5 buts",
    confidence: "high",
    explanation:
      "Les 8 dernières confrontations ont vu une moyenne de 3.5 buts par match.",
    odds: 1.75,
  },
  {
    id: "p6",
    homeTeam: "PSG",
    awayTeam: "Marseille",
    league: "Ligue 1 (France)",
    time: "Après-demain, 20:45",
    predictionType: "Victoire à domicile",
    confidence: "medium",
    explanation:
      "Le PSG n'a perdu qu'une seule fois à domicile contre Marseille au cours des 10 dernières années.",
    odds: 1.45,
  },
  {
    id: "p7",
    homeTeam: "Bayern Munich",
    awayTeam: "Borussia Dortmund",
    league: "Bundesliga (Allemagne)",
    time: "Samedi, 18:30",
    predictionType: "Les deux équipes marquent",
    confidence: "high",
    explanation:
      "Les deux équipes ont marqué dans 90% des dernières confrontations.",
    odds: 1.6,
  },
  {
    id: "p8",
    homeTeam: "AC Milan",
    awayTeam: "Inter Milan",
    league: "Serie A (Italie)",
    time: "Samedi, 20:45",
    predictionType: "Plus de 2.5 buts",
    confidence: "medium",
    explanation:
      "Les derbys milanais récents ont produit une moyenne de 2.8 buts par match.",
    odds: 1.85,
  },
  {
    id: "p9",
    homeTeam: "Coton Sport",
    awayTeam: "Canon Yaoundé",
    league: "Elite One (Cameroun)",
    time: "Dimanche, 15:00",
    predictionType: "Moins de 2.5 buts",
    confidence: "medium",
    explanation:
      "Les matchs entre ces équipes sont souvent serrés avec une moyenne de 1.8 but par match.",
    odds: 1.95,
  },
];

const categories = ["Tous", "Football", "Basketball", "Autres"];
const confidenceLevels = ["Tous", "Élevée", "Moyenne", "Faible"];
const regions = ["Tous", "Afrique", "Europe", "Autres"];

const mapSportFromLeague = (league: string) => {
  if (
    league.includes("Football") ||
    league.includes("Ligue des Champions") ||
    league.includes("Ligue 1") ||
    league.includes("Liga") ||
    league.includes("Premier League") ||
    league.includes("Serie A") ||
    league.includes("Bundesliga") ||
    league.includes("Elite One")
  ) {
    return "Football";
  } else if (league.includes("BAL") || league.includes("Basketball")) {
    return "Basketball";
  }
  return "Autres";
};

const mapRegionFromLeague = (league: string) => {
  if (
    league.includes("CAF") ||
    league.includes("Cameroun") ||
    league.includes("Gabon") ||
    league.includes("BAL")
  ) {
    return "Afrique";
  } else if (
    league.includes("Liga") ||
    league.includes("Premier League") ||
    league.includes("Ligue 1 (France)") ||
    league.includes("Serie A") ||
    league.includes("Bundesliga")
  ) {
    return "Europe";
  }
  return "Autres";
};

const mapConfidenceLevel = (confidence: string) => {
  switch (confidence) {
    case "high":
      return "Élevée";
    case "medium":
      return "Moyenne";
    case "low":
      return "Faible";
    default:
      return "";
  }
};

import dataService from "@/services/dataService";

export default function Predictions() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [selectedConfidence, setSelectedConfidence] = useState("Tous");
  const [selectedRegion, setSelectedRegion] = useState("Tous");
  const [showFilters, setShowFilters] = useState(false);
  const [predictions, setPredictions] = useState(allPredictions);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await dataService.getPredictions();
        if (!mounted) return;
        if (Array.isArray(res) && res.length) setPredictions(res as any);
      } catch (err) {
        console.error("Failed to load predictions, using local samples", err);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const filteredPredictions = predictions.filter((prediction) => {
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

    const term = searchTerm.toLowerCase();
    const matchesSearch =
      getName(prediction.homeTeam).toLowerCase().includes(term) ||
      getName(prediction.awayTeam).toLowerCase().includes(term) ||
      prediction.league.toLowerCase().includes(term);

    const matchesCategory =
      selectedCategory === "Tous" ||
      mapSportFromLeague(prediction.league) === selectedCategory;

    const matchesConfidence =
      selectedConfidence === "Tous" ||
      mapConfidenceLevel(prediction.confidence) === selectedConfidence;

    const matchesRegion =
      selectedRegion === "Tous" ||
      mapRegionFromLeague(prediction.league) === selectedRegion;

    return (
      matchesSearch && matchesCategory && matchesConfidence && matchesRegion
    );
  });

  const getConfidenceIcon = (confidence: string) => {
    switch (confidence) {
      case "high":
        return <Award className="h-5 w-5 text-green-600" />;
      case "medium":
        return <TrendingUp className="h-5 w-5 text-yellow-600" />;
      case "low":
        return <AlertTriangle className="h-5 w-5 text-red-600" />;
      default:
        return null;
    }
  };

  const getConfidenceText = (confidence: string) => {
    switch (confidence) {
      case "high":
        return "Confiance élevée";
      case "medium":
        return "Confiance moyenne";
      case "low":
        return "Confiance faible";
      default:
        return "";
    }
  };

  const getConfidenceBadgeColor = (confidence: string) => {
    switch (confidence) {
      case "high":
        return "bg-green-100 text-green-800 hover:bg-green-100";
      case "medium":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100";
      case "low":
        return "bg-red-100 text-red-800 hover:bg-red-100";
      default:
        return "";
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mx-auto py-6">
        <h1 className="text-3xl font-heading font-bold mb-6">Prédictions IA</h1>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 flex items-center space-x-2">
            <div className="relative w-full">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <Input
                placeholder="Rechercher une équipe ou une ligue..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button
              variant="outline"
              size="icon"
              className="flex-shrink-0"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {showFilters && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Select
              value={selectedCategory}
              onValueChange={setSelectedCategory}
            >
              <SelectTrigger>
                <SelectValue placeholder="Sport" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={selectedConfidence}
              onValueChange={setSelectedConfidence}
            >
              <SelectTrigger>
                <SelectValue placeholder="Niveau de confiance" />
              </SelectTrigger>
              <SelectContent>
                {confidenceLevels.map((level) => (
                  <SelectItem key={level} value={level}>
                    {level}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedRegion} onValueChange={setSelectedRegion}>
              <SelectTrigger>
                <SelectValue placeholder="Région" />
              </SelectTrigger>
              <SelectContent>
                {regions.map((region) => (
                  <SelectItem key={region} value={region}>
                    {region}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPredictions.map((prediction) => (
            <Card
              key={prediction.id}
              className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => navigate(`/prediction/${prediction.id}`)}
            >
              <div className="bg-primary text-white p-3 flex justify-between items-center">
                <div>
                  <div className="text-xs opacity-80">{prediction.league}</div>
                  <div className="font-medium">
                    {prediction.homeTeam} vs {prediction.awayTeam}
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className="bg-white/20 text-white border-none"
                >
                  {prediction.time}
                </Badge>
              </div>

              <CardContent className="pt-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1">
                    {getConfidenceIcon(prediction.confidence)}
                    <Badge
                      variant="outline"
                      className={getConfidenceBadgeColor(prediction.confidence)}
                    >
                      {getConfidenceText(prediction.confidence)}
                    </Badge>
                  </div>
                  <div className="text-sm font-bold">
                    Cote:{" "}
                    <span className="text-primary">
                      {prediction.odds.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="font-medium mb-1">
                    Prédiction: {prediction.predictionType}
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {prediction.explanation}
                  </p>
                </div>

                <Button variant="outline" className="w-full">
                  Voir les détails
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredPredictions.length === 0 && (
          <div className="text-center py-10">
            <p className="text-gray-500 mb-4">
              Aucune prédiction ne correspond à votre recherche
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("Tous");
                setSelectedConfidence("Tous");
                setSelectedRegion("Tous");
              }}
            >
              Réinitialiser les filtres
            </Button>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}
