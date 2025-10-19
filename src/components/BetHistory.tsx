import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Star } from "lucide-react";

// Données d'exemple pour l'historique des paris (fallback)
const betHistory = [
  {
    id: "bet1",
    date: "2023-04-02",
    time: "16:30",
    type: "Simple",
    matches: [
      {
        teams: "TP Mazembe vs Al Ahly",
        prediction: "1",
        odds: 2.1,
        result: "win",
      },
    ],
    stake: 1000,
    potentialWin: 2100,
    status: "win",
  },
  {
    id: "bet2",
    date: "2023-04-01",
    time: "19:00",
    type: "Combiné",
    matches: [
      {
        teams: "AS Douanes vs US Monastir",
        prediction: "Over 155.5",
        odds: 1.85,
        result: "win",
      },
      {
        teams: "FC Barcelona vs Real Madrid",
        prediction: "2",
        odds: 2.5,
        result: "loss",
      },
    ],
    stake: 500,
    potentialWin: 2312.5,
    status: "loss",
  },
  {
    id: "bet3",
    date: "2023-03-30",
    time: "20:15",
    type: "Combiné",
    matches: [
      {
        teams: "Bayern Munich vs Dortmund",
        prediction: "1",
        odds: 1.55,
        result: "win",
      },
      {
        teams: "PSG vs Marseille",
        prediction: "Over 2.5",
        odds: 1.7,
        result: "win",
      },
      {
        teams: "Manchester United vs Liverpool",
        prediction: "X",
        odds: 3.4,
        result: "win",
      },
    ],
    stake: 300,
    potentialWin: 2686.5,
    status: "win",
  },
];

interface MatchBrief {
  teams?: string;
  prediction?: string;
  odds?: number;
  result?: string;
}

interface BetRecord {
  id?: string;
  date?: string;
  time?: string;
  type?: string;
  matches?: MatchBrief[];
  stake?: number;
  potentialWin?: number;
  status?: string;
}

export default function BetHistory({ history }: { history?: BetRecord[] }) {
  const betsToRender = history && history.length ? history : betHistory;
  const getStatusColor = (status: string) => {
    switch (status) {
      case "win":
        return "bg-green-100 text-green-800 hover:bg-green-100";
      case "loss":
        return "bg-red-100 text-red-800 hover:bg-red-100";
      case "pending":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100";
      default:
        return "";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "win":
        return "Gagné";
      case "loss":
        return "Perdu";
      case "pending":
        return "En attente";
      default:
        return "";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Historique des paris</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {betsToRender.map((bet) => (
            <div
              key={bet.id}
              className="p-4 border rounded-lg transition-shadow hover:shadow-md"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4">
                <div className="flex items-center mb-2 md:mb-0">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span className="text-sm text-gray-500 mr-4">{bet.date}</span>
                  <Clock className="h-4 w-4 mr-1" />
                  <span className="text-sm text-gray-500">{bet.time}</span>
                </div>
                <div className="flex items-center">
                  <Badge variant="outline" className="mr-2">
                    {bet.type}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={getStatusColor(bet.status)}
                  >
                    {getStatusText(bet.status)}
                  </Badge>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                {bet.matches.map((match, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col md:flex-row md:justify-between border-b border-gray-100 pb-2"
                  >
                    <div className="font-medium mb-1 md:mb-0">
                      {match.teams}
                    </div>
                    <div className="flex items-center">
                      <span className="text-sm bg-gray-100 rounded px-2 py-1 mr-2">
                        {match.prediction}
                      </span>
                      <span className="text-sm">
                        Cote:{" "}
                        <span className="font-medium">
                          {match.odds.toFixed(2)}
                        </span>
                      </span>
                      {match.result === "win" && (
                        <Star
                          className="w-4 h-4 text-yellow-500 ml-2"
                          fill="currentColor"
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col md:flex-row md:justify-between pt-2 text-sm">
                <div>
                  <span className="font-medium">Mise: </span>
                  <span>{bet.stake.toLocaleString()} XAF</span>
                </div>
                <div>
                  <span className="font-medium">
                    {bet.status === "win" ? "Gain: " : "Gain potentiel: "}
                  </span>
                  <span
                    className={
                      bet.status === "win" ? "text-green-600 font-bold" : ""
                    }
                  >
                    {bet.potentialWin.toLocaleString()} XAF
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
