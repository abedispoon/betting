import { useNavigate } from "react-router-dom";
import { TrendingUp, Award, AlertTriangle, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

import dataService from "@/services/dataService";
import { useEffect, useState } from "react";
import { getName } from "@/lib/getName";

interface Prediction {
  id: string;
  homeTeam: string;
  awayTeam: string;
  league: string;
  time: string;
  predictionType: string;
  confidence: "high" | "medium" | "low";
  explanation: string;
  odds: number;
}

// Predictions loaded from dataService (mocks or real API depending on config)

const [PLACEHOLDER] = [null];

// Use Prediction directly as list item type

const PredictionList = () => {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handlePredictionClick = (predictionId: string) => {
    navigate(`/prediction/${predictionId}`);
  };

  const handleViewAllClick = () => {
    navigate("/predictions");
  };

  const handleBetClick = (prediction: Prediction) => {
    const currentBetSlip = JSON.parse(localStorage.getItem("betSlip") || "[]");

    const newBet = {
      id: `pred_${prediction.id}`,
      homeTeam: prediction.homeTeam,
      awayTeam: prediction.awayTeam,
      selection: prediction.predictionType.includes("Victoire à domicile")
        ? "1"
        : prediction.predictionType.includes("Match nul")
        ? "X"
        : "2",
      odds: prediction.odds,
    };

    const existingBetIndex = currentBetSlip.findIndex(
      (bet: { id: string }) => bet.id === newBet.id
    );

    if (existingBetIndex >= 0) {
      currentBetSlip[existingBetIndex] = newBet;
    } else {
      currentBetSlip.push(newBet);
    }

    localStorage.setItem("betSlip", JSON.stringify(currentBetSlip));

    toast({
      title: "Prédiction ajoutée au coupon",
      description: `${getName(prediction.homeTeam)} vs ${getName(
        prediction.awayTeam
      )} - ${prediction.predictionType}`,
    });
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await dataService.getPredictions();
        if (!mounted) return;
        setPredictions(Array.isArray(res) ? res : []);
      } catch (err) {
        console.error("Failed to load predictions", err);
        if (mounted) setPredictions([]);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-heading font-bold mb-4">Prédictions IA</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {predictions.map((prediction) => (
          <Card
            key={prediction.id}
            className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
          >
            <div
              className="bg-primary text-white p-3 flex justify-between items-center"
              onClick={() => handlePredictionClick(prediction.id)}
            >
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
                <p className="text-sm text-gray-600">
                  {prediction.explanation}
                </p>
              </div>

              <div className="flex flex-col space-y-2">
                <Button
                  variant="outline"
                  onClick={() => handlePredictionClick(prediction.id)}
                  className="text-primary border-primary hover:bg-primary/10"
                >
                  Voir les détails
                </Button>

                <Button
                  variant="bet"
                  onClick={() => handleBetClick(prediction)}
                >
                  Parier sur cette prédiction
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-4 text-center">
        <Button
          variant="learnmore"
          className="font-medium flex items-center"
          onClick={handleViewAllClick}
        >
          Voir toutes les prédictions IA
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
    </div>
  );
};

const getConfidenceIcon = (confidence: string) => {
  switch (confidence) {
    case "high":
      return <Award className="h-5 w-5 text-green-600" />;
    case "medium":
      return <TrendingUp className="h-5 w-5 text-yellow-600" />;
    case "low":
      return <AlertTriangle className="h-5 w-5 text-red-600" />;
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
  }
};

export const PredictionHighlight = () => {
  // Delegate to the data-driven list component which contains navigation
  // and bet handlers. This keeps the highlight component simple.
  return <PredictionList />;
};

export default PredictionHighlight;
