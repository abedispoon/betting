import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Lock } from "lucide-react";

interface SportEventProps {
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
  };
  difficulty?: "easy" | "medium" | "hard";
  onAddToBetSlip: (selection: {
    id: string;
    homeTeam: string;
    awayTeam: string;
    selection: string;
    odds: number;
  }) => void;
  currency: "CDF" | "USD";
}

// Taux de conversion (exemple : 1 USD = 2500 CDF)
const CONVERSION_RATE = 100; // 1 USD = 100 CDF

const SportEvent = ({
  id,
  league,
  homeTeam,
  awayTeam,
  time,
  date = "Aujourd'hui",
  isLive,
  isSimulation = false,
  odds,
  aiConfidence,
  difficulty = "medium",
  onAddToBetSlip,
  currency,
}: SportEventProps) => {
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const navigate = useNavigate();

  // erreur de code, calcul et conversion
  // const formatOdds = (value: number): string => {
  //   if (currency === "CDF") {
  //     return (value * CONVERSION_RATE).toLocaleString();
  //   }
  //   return value.toFixed(2);
  // };

  const formatOdds = (value: number): string => {
    // Ensure value is a number and format as decimal odds
    const v = Number(value ?? 0) || 0;
    return v.toFixed(2);
  };

  const handleSelectBet = (type: string, odds: number) => {
    // Si déjà sélectionné, on désélectionne
    if (selectedOpt === type) {
      setSelectedOpt(null);
      return;
    }

    setSelectedOpt(type);
    onAddToBetSlip({
      id: `${id}-${type}`,
      homeTeam: homeTeam?.name ?? "",
      awayTeam: awayTeam?.name ?? "",
      selection:
        type === "home"
          ? `1 (Victoire ${homeTeam?.name ?? "domicile"})`
          : type === "draw"
          ? "X (Match nul)"
          : `2 (Victoire ${awayTeam?.name ?? "extérieur"})`,
      odds: Number(odds ?? 0),
    });
  };

  const handleCardClick = (event: React.MouseEvent) => {
    // Prevent navigation if clicking on a bet button
    if ((event.target as HTMLElement).closest("button")) {
      return;
    }

    navigate(`/match/${id}`);
  };

  const getConfidenceColorClass = () => {
    if (!aiConfidence) return "";

    switch (aiConfidence.confidence) {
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
    <Card
      className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
      onClick={handleCardClick}
    >
      <CardContent className="p-0">
        <div className="p-4 border-b">
          <div className="flex justify-between items-center mb-1">
            <div className="text-sm text-gray-500">
              {league}
              {isSimulation && (
                <span className="text-green-500 ml-2 font-semibold">SRL</span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {isLive && (
                <Badge
                  variant="secondary"
                  className="bg-red-500 text-white animate-pulse"
                >
                  En direct
                </Badge>
              )}
              <div className="text-sm font-medium">
                {date}, {time}
              </div>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <div className="text-base font-semibold">{homeTeam.name}</div>
            <div className="text-gray-400">vs</div>
            <div className="text-base font-semibold">{awayTeam.name}</div>
          </div>

          {aiConfidence && (
            <div className="mt-2 flex items-center gap-2">
              <Badge variant="outline" className={getConfidenceColorClass()}>
                {aiConfidence.prediction === "home"
                  ? `1 (${homeTeam.name})`
                  : aiConfidence.prediction === "draw"
                  ? "X (Nul)"
                  : `2 (${awayTeam.name})`}
              </Badge>
              <span className="text-xs truncate">
                {aiConfidence.explanation}
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-3 gap-2 p-4 bg-gray-50">
          <Button
            variant={selectedOpt === "home" ? "default" : "outline"}
            size="sm"
            className="flex justify-between"
            onClick={(e) => {
              e.stopPropagation();
              handleSelectBet("home", odds.home);
            }}
          >
            <span>1</span>
            <Badge
              className={selectedOpt === "home" ? "bg-white text-primary" : ""}
            >
              {formatOdds(odds.home)}
            </Badge>
          </Button>

          {odds.draw > 0 ? (
            <Button
              variant={selectedOpt === "draw" ? "default" : "outline"}
              size="sm"
              className="flex justify-between"
              onClick={(e) => {
                e.stopPropagation();
                handleSelectBet("draw", odds.draw);
              }}
            >
              <span>X</span>
              <Badge
                className={
                  selectedOpt === "draw" ? "bg-white text-primary" : ""
                }
              >
                {formatOdds(odds.draw)}
              </Badge>
            </Button>
          ) : (
            <div className="flex items-center justify-center">
              <Lock size={16} className="text-gray-400" />
            </div>
          )}

          <Button
            variant={selectedOpt === "away" ? "default" : "outline"}
            size="sm"
            className="flex justify-between"
            onClick={(e) => {
              e.stopPropagation();
              handleSelectBet("away", odds.away);
            }}
          >
            <span>2</span>
            <Badge
              className={selectedOpt === "away" ? "bg-white text-primary" : ""}
            >
              {formatOdds(odds.away)}
            </Badge>
          </Button>

          {difficulty === "easy" && (
            <div className="col-span-3 text-center mt-2 text-xs text-gray-500 flex justify-center items-center">
              <Lock size={12} className="mr-1" />
              Options de paris avancées non disponibles pour ce match
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default SportEvent;
