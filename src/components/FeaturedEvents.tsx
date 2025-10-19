import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import SportEvent from "./SportEvent";
import { useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import dataService from "@/services/dataService";
import { getName } from "@/lib/getName";

// Minimal event item type based on the mock shape
interface EventItem {
  id: string;
  league: string;
  tier?: number;
  homeTeam: { name: string };
  awayTeam: { name: string };
  time: string;
  date: string;
  odds: { home: number; draw: number; away: number };
  isLive?: boolean;
  aiConfidence?: {
    prediction?: string;
    confidence?: "low" | "medium" | "high";
    explanation?: string;
  };
}

interface BetSelection {
  id: string;
  homeTeam: string;
  awayTeam: string;
  selection: string;
  odds: number;
}

interface FeaturedEventsProps {
  onAddToBetSlip: (selection: BetSelection) => void;
  currency: "CDF" | "USD";
}

export const FeaturedEvents = ({
  onAddToBetSlip,
  currency,
}: FeaturedEventsProps) => {
  const [activeTab, setActiveTab] = useState("football");
  const [showAllEvents, setShowAllEvents] = useState(false);
  const [sortBy, setSortBy] = useState<"tier" | "time">("tier");
  const [events, setEvents] = useState<EventItem[]>([]);
  const navigate = useNavigate();

  // Fonction pour trier les événements
  const sortEvents = (events: EventItem[]) => {
    if (sortBy === "tier") {
      // Trier par importance (tier) puis par heure
      return [...events].sort((a, b) => {
        if (a.tier !== b.tier) return a.tier - b.tier;
        if (a.date === "Aujourd'hui" && b.date !== "Aujourd'hui") return -1;
        if (a.date !== "Aujourd'hui" && b.date === "Aujourd'hui") return 1;
        return a.time.localeCompare(b.time);
      });
    } else {
      // Trier par date puis par heure
      return [...events].sort((a, b) => {
        if (a.date === "Aujourd'hui" && b.date !== "Aujourd'hui") return -1;
        if (a.date !== "Aujourd'hui" && b.date === "Aujourd'hui") return 1;
        return a.time.localeCompare(b.time);
      });
    }
  };

  const getVisibleEvents = () => {
    const sortedEvents = sortEvents(events);
    return showAllEvents ? sortedEvents : sortedEvents.slice(0, 3);
  };

  // Fetch events for the active tab
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await dataService.getEvents(
          activeTab as "football" | "basketball" | "other"
        );
        if (!mounted) return;
        // Some API clients may return objects; ensure an array
        setEvents(Array.isArray(res) ? (res as EventItem[]) : []);
      } catch (err) {
        console.error("Failed to load events for tab", activeTab, err);
        if (mounted) setEvents([]);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [activeTab]);

  const handleEventClick = (eventId: string) => {
    navigate(`/match/${eventId}`);
  };

  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-heading font-bold">Événements à la Une</h2>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className={sortBy === "tier" ? "bg-primary/20" : ""}
            onClick={() => setSortBy("tier")}
          >
            Importants
          </Button>
          <Button
            variant="outline"
            size="sm"
            className={sortBy === "time" ? "bg-primary/20" : ""}
            onClick={() => setSortBy("time")}
          >
            Horaire
          </Button>
          <Badge className="bg-primary hover:bg-primary/90">
            {events.length} événements
          </Badge>
        </div>
      </div>

      <Tabs defaultValue="football" onValueChange={setActiveTab}>
        <TabsList className="w-full mb-4">
          <TabsTrigger value="football" className="flex-1">
            Football
          </TabsTrigger>
          <TabsTrigger value="basketball" className="flex-1">
            Basketball
          </TabsTrigger>
          <TabsTrigger value="other" className="flex-1">
            Autres Sports
          </TabsTrigger>
        </TabsList>

        <TabsContent value="football" className="space-y-4">
          {getVisibleEvents().map((event) => (
            <div
              key={event.id}
              className="cursor-pointer"
              onClick={() => handleEventClick(event.id)}
            >
              <SportEvent
                {...event}
                homeTeam={{ name: getName((event as any).homeTeam) }}
                awayTeam={{ name: getName((event as any).awayTeam) }}
                onAddToBetSlip={onAddToBetSlip}
                currency={currency}
              />
            </div>
          ))}
          <div className="text-center mt-6">
            <Button
              variant="outline"
              onClick={() => setShowAllEvents(!showAllEvents)}
              className="flex items-center gap-2"
            >
              {showAllEvents ? "Voir moins" : "Voir plus"}
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="basketball" className="space-y-4">
          {getVisibleEvents().map((event) => (
            <div
              key={event.id}
              className="cursor-pointer"
              onClick={() => handleEventClick(event.id)}
            >
              <SportEvent
                {...event}
                homeTeam={{ name: getName((event as any).homeTeam) }}
                awayTeam={{ name: getName((event as any).awayTeam) }}
                onAddToBetSlip={onAddToBetSlip}
                currency={currency}
              />
            </div>
          ))}
          <div className="text-center mt-6">
            <Button
              variant="outline"
              onClick={() => setShowAllEvents(!showAllEvents)}
              className="flex items-center gap-2"
            >
              {showAllEvents ? "Voir moins" : "Voir plus"}
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </TabsContent>

        <TabsContent value="other" className="space-y-4">
          {getVisibleEvents().map((event) => (
            <div
              key={event.id}
              className="cursor-pointer"
              onClick={() => handleEventClick(event.id)}
            >
              <SportEvent
                {...event}
                homeTeam={{ name: getName((event as any).homeTeam) }}
                awayTeam={{ name: getName((event as any).awayTeam) }}
                onAddToBetSlip={onAddToBetSlip}
                currency={currency}
              />
            </div>
          ))}
          <div className="text-center mt-6">
            <Button
              variant="outline"
              onClick={() => setShowAllEvents(!showAllEvents)}
              className="flex items-center gap-2"
            >
              {showAllEvents ? "Voir moins" : "Voir plus"}
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FeaturedEvents;
