
import { useState, useEffect } from "react";
import type { LiveMatch } from "@/services/dataService";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, AlertCircle } from "lucide-react";

// SVG pour le terrain de football
const FootballField = () => (
  <svg className="w-full" viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="600" height="400" fill="#1D5D3A" />
    <rect x="10" y="10" width="580" height="380" stroke="white" strokeWidth="2" fill="none" />
    <line x1="300" y1="10" x2="300" y2="390" stroke="white" strokeWidth="2" />
    <circle cx="300" cy="200" r="60" stroke="white" strokeWidth="2" fill="none" />
    <rect x="10" y="140" width="60" height="120" stroke="white" strokeWidth="2" fill="none" />
    <rect x="530" y="140" width="60" height="120" stroke="white" strokeWidth="2" fill="none" />
    <rect x="10" y="100" width="100" height="200" stroke="white" strokeWidth="2" fill="none" />
    <rect x="490" y="100" width="100" height="200" stroke="white" strokeWidth="2" fill="none" />
    <circle cx="300" cy="200" r="5" fill="white" />
  </svg>
);

interface Event {
  minute: number;
  team: "home" | "away" | "neutral";
  type: string;
  player?: string;
  description: string;
}

interface Position {
  x: number;
  y: number;
  team: "home" | "away";
}

interface MatchLiveTrackerProps {
  match: LiveMatch;
}

export default function MatchLiveTracker({ match }: MatchLiveTrackerProps) {
  const [positions, setPositions] = useState<Position[]>([]);
  const [ballPosition, setBallPosition] = useState({ x: 300, y: 200 });
  const [commentary, setCommentary] = useState<string>("");
  const [minute, setMinute] = useState<number>(match.minute || 0);
  
  const homeTeamPlayers = [
    { name: "Gardien", position: "G" },
    { name: "Défenseur D", position: "DD" },
    { name: "Défenseur C1", position: "DC" },
    { name: "Défenseur C2", position: "DC" },
    { name: "Défenseur G", position: "DG" },
    { name: "Milieu D", position: "MD" },
    { name: "Milieu C", position: "MC" },
    { name: "Milieu G", position: "MG" },
    { name: "Attaquant D", position: "AD" },
    { name: "Attaquant C", position: "AC" },
    { name: "Attaquant G", position: "AG" },
  ];
  
  const awayTeamPlayers = [
    { name: "Gardien", position: "G" },
    { name: "Défenseur D", position: "DD" },
    { name: "Défenseur C1", position: "DC" },
    { name: "Défenseur C2", position: "DC" },
    { name: "Défenseur G", position: "DG" },
    { name: "Milieu D", position: "MD" },
    { name: "Milieu C", position: "MC" },
    { name: "Milieu G", position: "MG" },
    { name: "Attaquant D", position: "AD" },
    { name: "Attaquant C", position: "AC" },
    { name: "Attaquant G", position: "AG" },
  ];
  
  // commentaries list moved into effect below to satisfy hook lint rules
  
  // Générer des positions aléatoires pour les joueurs
  useEffect(() => {
    const commentaries = [
      "Belle possession de balle des locaux qui cherchent à construire.",
      "L'équipe visiteuse défend bien et attend en contre.",
      "Superbe mouvement collectif qui se termine par un centre!",
      "Le gardien sort et intercepte le ballon!",
      "Grosse occasion de but avec une frappe qui passe juste au-dessus!",
      "Corner pour l'équipe locale.",
      "Les défenseurs dégagent le ballon loin devant.",
      "Coup franc intéressant dans une position favorable.",
      "La tension monte, les deux équipes veulent absolument marquer!",
      "Belle percée sur l'aile, mais le défenseur revient bien.",
      "Le match est très disputé dans l'entrejeu.",
      "Carton jaune pour un tacle un peu trop engagé.",
      "L'arbitre siffle une faute au milieu de terrain.",
      "Beau une-deux entre les attaquants!",
      "Le gardien réalise un arrêt spectaculaire!",
    ];

    // Créer des positions initiales pour les joueurs
    const initialPositions: Position[] = [];
    
    // Positions équipe à domicile (gauche)
    initialPositions.push({ x: 50, y: 200, team: "home" }); // Gardien
    for (let i = 0; i < 10; i++) {
      const x = 100 + (Math.random() * 150);
      const y = 50 + (Math.random() * 300);
      initialPositions.push({ x, y, team: "home" });
    }
    
    // Positions équipe à l'extérieur (droite)
    initialPositions.push({ x: 550, y: 200, team: "away" }); // Gardien
    for (let i = 0; i < 10; i++) {
      const x = 350 + (Math.random() * 150);
      const y = 50 + (Math.random() * 300);
      initialPositions.push({ x, y, team: "away" });
    }
    
    setPositions(initialPositions);
    
    // Simulation de mouvement
    const interval = setInterval(() => {
      // Déplacer légèrement les joueurs
      setPositions(prev => prev.map(pos => ({
        ...pos,
        x: Math.max(10, Math.min(590, pos.x + (Math.random() * 20 - 10))),
        y: Math.max(10, Math.min(390, pos.y + (Math.random() * 20 - 10))),
      })));
      
      // Déplacer le ballon
      setBallPosition(prev => {
        const newX = Math.max(20, Math.min(580, prev.x + (Math.random() * 50 - 25)));
        const newY = Math.max(20, Math.min(380, prev.y + (Math.random() * 50 - 25)));
        return { x: newX, y: newY };
      });
      
      // Mettre à jour le commentaire
      if (Math.random() > 0.7) {
        setCommentary(commentaries[Math.floor(Math.random() * commentaries.length)]);
      }
      
      // Incrémenter la minute occasionnellement
      if (Math.random() > 0.9) {
        setMinute(prev => Math.min(90, prev + 1));
      }
    }, 2000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <div className="mb-4">
        <Badge className="bg-red-600 text-white border-none mb-2">
          <Clock className="mr-1 h-4 w-4" />
          En direct - {minute}'
        </Badge>
        <div className="bg-gray-100 p-3 rounded-md">
          <p className="font-medium">{commentary || "Le match est en cours..."}</p>
        </div>
      </div>

      <Card className="overflow-hidden mb-4">
        <div className="relative">
          <FootballField />
          
          {/* Joueurs */}
          {positions.map((pos, idx) => (
            <div
              key={idx}
              className={`absolute w-4 h-4 rounded-full ${pos.team === "home" ? "bg-primary" : "bg-secondary"}`}
              style={{
                left: `${pos.x}px`,
                top: `${pos.y}px`,
                transform: "translate(-50%, -50%)",
              }}
            ></div>
          ))}
          
          {/* Ballon */}
          <div
            className="absolute w-3 h-3 bg-white rounded-full"
            style={{
              left: `${ballPosition.x}px`,
              top: `${ballPosition.y}px`,
              transform: "translate(-50%, -50%)",
            }}
          ></div>
        </div>
      </Card>
      
      <div className="mb-4">
        <h3 className="font-medium mb-2">Événements du match</h3>
        <div className="space-y-2">
          {match.events
            .sort((a: Event, b: Event) => b.minute - a.minute)
            .map((event: Event, idx: number) => (
              <div key={idx} className="flex items-start p-2 bg-gray-50 rounded">
                <div className="min-w-[30px] font-bold text-center">{event.minute}'</div>
                <div className={`w-2 h-2 rounded-full mx-2 mt-1.5 ${
                  event.team === "home" ? "bg-primary" : 
                  event.team === "away" ? "bg-secondary" : "bg-gray-400"
                }`}></div>
                <div>
                  <div className="font-medium">
                    {event.type === "goal" && "⚽ BUT!"}
                    {event.type === "yellowCard" && "🟨 Carton jaune"}
                    {event.type === "redCard" && "🟥 Carton rouge"}
                    {event.type === "halfTime" && "Mi-temps"}
                    {event.player && ` - ${event.player}`}
                  </div>
                  <div className="text-sm text-gray-600">{event.description}</div>
                </div>
              </div>
            ))}
        </div>
      </div>
      
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md flex items-start">
        <AlertCircle className="h-5 w-5 text-yellow-500 mr-2 flex-shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-medium">Simulation de match en direct</p>
          <p className="text-gray-600">Ceci est une simulation pour démonstration. Dans une application réelle, les données seraient mises à jour en temps réel à partir d'un flux de données sportives.</p>
        </div>
      </div>
    </div>
  );
}
