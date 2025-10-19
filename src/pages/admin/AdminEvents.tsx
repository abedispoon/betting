import React, { useState, useCallback } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, PlusCircle, Edit, Trash2, Eye, Calendar } from "lucide-react";

import dataService from "@/services/dataService";
import { getName } from "@/lib/getName";
import { useEffect } from "react";

const AdminEvents = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLeague, setSelectedLeague] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  interface AdminEvent {
    id: string;
    homeTeam: string;
    awayTeam: string;
    league: string;
    date: string;
    time: string;
    isLive: boolean;
    isSimulation: boolean;
    status: string;
  }

  const [events, setEvents] = useState<AdminEvent[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<AdminEvent[]>([]);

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
    let mounted = true;
    (async () => {
      try {
        const e = await dataService.getAdminEvents();
        if (!mounted) return;
        setEvents(e);
        setFilteredEvents(e);
      } catch (err) {
        console.error("Failed to load admin events", err);
        if (mounted) {
          setEvents([]);
          setFilteredEvents([]);
        }
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const applyFilters = useCallback(() => {
    let filtered = events;

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (event) =>
          getName(event.homeTeam).toLowerCase().includes(term) ||
          getName(event.awayTeam).toLowerCase().includes(term) ||
          event.league.toLowerCase().includes(term)
      );
    }

    if (selectedLeague !== "all") {
      filtered = filtered.filter((event) => event.league === selectedLeague);
    }

    if (selectedStatus !== "all") {
      if (selectedStatus === "live") {
        filtered = filtered.filter((event) => event.isLive);
      } else if (selectedStatus === "simulation") {
        filtered = filtered.filter((event) => event.isSimulation);
      } else {
        filtered = filtered.filter((event) => event.status === selectedStatus);
      }
    }

    setFilteredEvents(filtered);
  }, [events, searchTerm, selectedLeague, selectedStatus]);

  React.useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const getStatusColor = (
    status: string,
    isLive: boolean,
    isSimulation: boolean
  ) => {
    if (isLive) return "bg-red-100 text-red-800";
    if (isSimulation) return "bg-green-100 text-green-800";

    switch (status) {
      case "scheduled":
        return "bg-blue-100 text-blue-800";
      case "completed":
        return "bg-gray-100 text-gray-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusLabel = (
    status: string,
    isLive: boolean,
    isSimulation: boolean
  ) => {
    if (isLive) return "En direct";
    if (isSimulation) return "Simulation";

    switch (status) {
      case "scheduled":
        return "Programmé";
      case "completed":
        return "Terminé";
      case "cancelled":
        return "Annulé";
      default:
        return status;
    }
  };

  const leagues = [
    "Premier League",
    "La Liga",
    "Ligue 1",
    "Elite One",
    "SRL La Liga",
  ];

  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold mb-6">
          Gestion des Événements Sportifs
        </h1>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Recherche et filtres</CardTitle>
            <CardDescription>
              Trouvez et filtrez les événements par équipe, ligue ou statut
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="relative sm:col-span-2">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
                <Input
                  placeholder="Rechercher un événement..."
                  className="pl-9"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <Select value={selectedLeague} onValueChange={setSelectedLeague}>
                <SelectTrigger>
                  <SelectValue placeholder="Toutes les ligues" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les ligues</SelectItem>
                  {leagues.map((league) => (
                    <SelectItem key={league} value={league}>
                      {league}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Tous les statuts" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Tous les statuts</SelectItem>
                  <SelectItem value="scheduled">Programmés</SelectItem>
                  <SelectItem value="live">En direct</SelectItem>
                  <SelectItem value="completed">Terminés</SelectItem>
                  <SelectItem value="simulation">Simulations</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="mt-4 flex justify-end">
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Ajouter un événement
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Liste des événements</CardTitle>
            <CardDescription>
              {filteredEvents.length} événement
              {filteredEvents.length !== 1 ? "s" : ""}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Match</TableHead>
                    <TableHead>Ligue</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Heure</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead className="text-center">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEvents.map((event) => (
                    <TableRow key={event.id}>
                      <TableCell className="font-medium">
                        {getName(event.homeTeam)} vs {getName(event.awayTeam)}
                        {event.isSimulation && (
                          <span className="text-green-600 ml-2">(SRL)</span>
                        )}
                      </TableCell>
                      <TableCell>{event.league}</TableCell>
                      <TableCell>{event.date}</TableCell>
                      <TableCell>{event.time}</TableCell>
                      <TableCell>
                        <Badge
                          className={getStatusColor(
                            event.status,
                            event.isLive,
                            event.isSimulation
                          )}
                        >
                          {getStatusLabel(
                            event.status,
                            event.isLive,
                            event.isSimulation
                          )}
                        </Badge>
                      </TableCell>
                      <TableCell className="flex justify-center gap-2">
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                          <span className="sr-only">Voir</span>
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Edit className="h-4 w-4" />
                          <span className="sr-only">Modifier</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-red-500 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                          <span className="sr-only">Supprimer</span>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
};

export default AdminEvents;
