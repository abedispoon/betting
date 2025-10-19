import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Filter, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useNavigate } from "react-router-dom";

interface Event {
  id: string;
  league: string;
  category: string;
  region: string;
  homeTeam: string;
  awayTeam: string;
  time: string;
  isLive?: boolean;
  odds: {
    home: number;
    draw?: number;
    away: number;
  };
}

// Données d'exemple étendues pour la recherche
const allEvents: Event[] = [
  // Football - Afrique
  {
    id: "f1",
    league: "Ligue des Champions CAF",
    category: "Football",
    region: "Afrique",
    homeTeam: "TP Mazembe",
    awayTeam: "Al Ahly",
    time: "Aujourd'hui, 18:00",
    odds: { home: 2.1, draw: 3.2, away: 3.45 },
  },
  {
    id: "f2",
    league: "Elite One (Cameroun)",
    category: "Football",
    region: "Afrique",
    homeTeam: "Coton Sport",
    awayTeam: "Canon Yaoundé",
    time: "Aujourd'hui, 16:30",
    isLive: true,
    odds: { home: 1.65, draw: 3.8, away: 4.5 },
  },
  {
    id: "f3",
    league: "Ligue 1 (Gabon)",
    category: "Football",
    region: "Afrique",
    homeTeam: "CF Mounana",
    awayTeam: "AS Mangasport",
    time: "Demain, 15:00",
    odds: { home: 2.25, draw: 3.1, away: 2.95 },
  },
  // Football - Europe
  {
    id: "f4",
    league: "Premier League",
    category: "Football",
    region: "Europe",
    homeTeam: "Manchester City",
    awayTeam: "Liverpool",
    time: "Demain, 17:30",
    odds: { home: 1.9, draw: 3.5, away: 3.8 },
  },
  {
    id: "f5",
    league: "La Liga",
    category: "Football",
    region: "Europe",
    homeTeam: "Real Madrid",
    awayTeam: "Barcelona",
    time: "Samedi, 20:00",
    odds: { home: 2.1, draw: 3.4, away: 3.2 },
  },
  {
    id: "f6",
    league: "Serie A",
    category: "Football",
    region: "Europe",
    homeTeam: "Inter Milan",
    awayTeam: "Juventus",
    time: "Dimanche, 18:00",
    odds: { home: 2.2, draw: 3.3, away: 3.0 },
  },
  // Basketball - Afrique
  {
    id: "b1",
    league: "BAL (Basketball Africa League)",
    category: "Basketball",
    region: "Afrique",
    homeTeam: "AS Douanes",
    awayTeam: "US Monastir",
    time: "Aujourd'hui, 19:30",
    odds: { home: 1.85, draw: 0, away: 1.95 },
  },
  // Basketball - International
  {
    id: "b2",
    league: "NBA",
    category: "Basketball",
    region: "Amérique",
    homeTeam: "LA Lakers",
    awayTeam: "Boston Celtics",
    time: "Demain, 02:00",
    odds: { home: 1.75, draw: 0, away: 2.05 },
  },
  {
    id: "b3",
    league: "Euroleague",
    category: "Basketball",
    region: "Europe",
    homeTeam: "Real Madrid",
    awayTeam: "CSKA Moscow",
    time: "Vendredi, 20:00",
    odds: { home: 1.65, draw: 0, away: 2.25 },
  },
  // Autres sports
  {
    id: "o1",
    league: "Coupe d'Afrique de Handball",
    category: "Handball",
    region: "Afrique",
    homeTeam: "Égypte",
    awayTeam: "Angola",
    time: "Aujourd'hui, 20:00",
    odds: { home: 1.35, draw: 0, away: 3.2 },
  },
  {
    id: "o2",
    league: "Roland Garros",
    category: "Tennis",
    region: "Europe",
    homeTeam: "Nadal",
    awayTeam: "Djokovic",
    time: "Samedi, 14:00",
    odds: { home: 2.1, draw: 0, away: 1.7 },
  },
];

export default function SearchPage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("Tous");
  const [selectedRegion, setSelectedRegion] = useState<string>("Tous");
  const [selectedTimeframe, setSelectedTimeframe] = useState<string>("Tous");
  const [filteredEvents, setFilteredEvents] = useState<Event[]>(allEvents);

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

  // Liste des catégories et régions uniques pour les filtres
  const categories = [
    "Tous",
    ...new Set(allEvents.map((event) => event.category)),
  ];
  const regions = ["Tous", ...new Set(allEvents.map((event) => event.region))];
  const timeframes = ["Tous", "Aujourd'hui", "Demain", "Cette semaine"];

  // Appliquer les filtres lorsque les critères changent
  useEffect(() => {
    let results = allEvents;

    // Filtrer par terme de recherche
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      results = results.filter(
        (event) =>
          getName(event.homeTeam).toLowerCase().includes(term) ||
          getName(event.awayTeam).toLowerCase().includes(term) ||
          event.league.toLowerCase().includes(term)
      );
    }

    // Filtrer par catégorie
    if (selectedCategory !== "Tous") {
      results = results.filter((event) => event.category === selectedCategory);
    }

    // Filtrer par région
    if (selectedRegion !== "Tous") {
      results = results.filter((event) => event.region === selectedRegion);
    }

    // Filtrer par période
    if (selectedTimeframe !== "Tous") {
      if (selectedTimeframe === "Aujourd'hui") {
        results = results.filter((event) => event.time.includes("Aujourd'hui"));
      } else if (selectedTimeframe === "Demain") {
        results = results.filter((event) => event.time.includes("Demain"));
      } else if (selectedTimeframe === "Cette semaine") {
        results = results.filter(
          (event) =>
            !event.time.includes("Aujourd'hui") &&
            !event.time.includes("Demain") &&
            (event.time.includes("Lundi") ||
              event.time.includes("Mardi") ||
              event.time.includes("Mercredi") ||
              event.time.includes("Jeudi") ||
              event.time.includes("Vendredi") ||
              event.time.includes("Samedi") ||
              event.time.includes("Dimanche"))
        );
      }
    }

    setFilteredEvents(results);
  }, [searchTerm, selectedCategory, selectedRegion, selectedTimeframe]);

  const resetFilters = () => {
    setSelectedCategory("Tous");
    setSelectedRegion("Tous");
    setSelectedTimeframe("Tous");
    setSearchTerm("");
  };

  const handleMatchClick = (id: string) => {
    navigate(`/match/${id}`);
  };

  return (
    <>
      <Navbar />
      <div className="container mx-auto py-6 px-4">
        <h1 className="text-3xl font-heading font-bold mb-6">
          Recherche d'événements
        </h1>

        <div className="mb-6">
          <div className="flex gap-2 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <Input
                type="search"
                placeholder="Rechercher une équipe, une ligue..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button
              variant={showFilters ? "default" : "outline"}
              size="icon"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="h-4 w-4" />
            </Button>
          </div>

          {showFilters && (
            <Card className="mb-4 animate-fade-in">
              <CardContent className="pt-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Catégorie
                    </label>
                    <Select
                      value={selectedCategory}
                      onValueChange={setSelectedCategory}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Tous" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Région
                    </label>
                    <Select
                      value={selectedRegion}
                      onValueChange={setSelectedRegion}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Tous" />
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

                  <div>
                    <label className="block text-sm font-medium mb-1">
                      Période
                    </label>
                    <Select
                      value={selectedTimeframe}
                      onValueChange={setSelectedTimeframe}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Tous" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeframes.map((time) => (
                          <SelectItem key={time} value={time}>
                            {time}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button variant="outline" size="sm" onClick={resetFilters}>
                    <X className="h-4 w-4 mr-2" />
                    Réinitialiser les filtres
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="flex flex-wrap gap-2 mb-2">
            {selectedCategory !== "Tous" && (
              <Badge variant="outline" className="bg-primary/10">
                {selectedCategory}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 ml-1"
                  onClick={() => setSelectedCategory("Tous")}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            )}
            {selectedRegion !== "Tous" && (
              <Badge variant="outline" className="bg-primary/10">
                {selectedRegion}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 ml-1"
                  onClick={() => setSelectedRegion("Tous")}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            )}
            {selectedTimeframe !== "Tous" && (
              <Badge variant="outline" className="bg-primary/10">
                {selectedTimeframe}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-4 w-4 ml-1"
                  onClick={() => setSelectedTimeframe("Tous")}
                >
                  <X className="h-3 w-3" />
                </Button>
              </Badge>
            )}
          </div>

          <div className="text-sm text-gray-500">
            {filteredEvents.length} événements trouvés
          </div>
        </div>

        <div className="space-y-4">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((event) => (
              <Card
                key={event.id}
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => handleMatchClick(event.id)}
              >
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="bg-muted">
                          {event.category}
                        </Badge>
                        <span className="text-xs text-gray-500">
                          {event.region}
                        </span>
                      </div>
                      <h3 className="font-medium mt-1">{event.league}</h3>
                    </div>
                    <div className="text-right">
                      <div className="text-sm">
                        {event.isLive ? (
                          <Badge className="bg-red-500">EN DIRECT</Badge>
                        ) : (
                          <span className="text-gray-500">{event.time}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-3">
                    <div className="font-medium">{getName(event.homeTeam)}</div>
                    <div className="text-sm text-gray-500">vs</div>
                    <div className="font-medium text-right">
                      {getName(event.awayTeam)}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mt-3">
                    <div className="text-center p-2 bg-gray-50 rounded">
                      <div className="text-xs text-gray-500">1</div>
                      <div className="font-bold">
                        {event.odds.home.toFixed(2)}
                      </div>
                    </div>
                    {event.odds.draw !== undefined && event.odds.draw > 0 && (
                      <div className="text-center p-2 bg-gray-50 rounded">
                        <div className="text-xs text-gray-500">X</div>
                        <div className="font-bold">
                          {event.odds.draw.toFixed(2)}
                        </div>
                      </div>
                    )}
                    <div
                      className={`text-center p-2 bg-gray-50 rounded ${
                        event.odds.draw === undefined || event.odds.draw === 0
                          ? "col-span-2"
                          : ""
                      }`}
                    >
                      <div className="text-xs text-gray-500">2</div>
                      <div className="font-bold">
                        {event.odds.away.toFixed(2)}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center py-10 bg-gray-50 rounded-lg">
              <p className="text-gray-500">
                Aucun événement ne correspond à votre recherche.
              </p>
              <Button variant="outline" className="mt-4" onClick={resetFilters}>
                Réinitialiser les filtres
              </Button>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
