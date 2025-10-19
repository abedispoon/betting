
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, BarChart3 } from "lucide-react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';

// Données d'exemple pour les statistiques
const leagueData = {
  "Ligue 1 (France)": {
    homeAwayDraw: [
      { name: 'Victoires à domicile', value: 52 },
      { name: 'Victoires à l\'extérieur', value: 30 },
      { name: 'Matchs nuls', value: 18 },
    ],
    teamPerformance: [
      { name: 'PSG', home: 14, away: 9 },
      { name: 'Marseille', home: 11, away: 6 },
      { name: 'Lyon', home: 10, away: 7 },
      { name: 'Lille', home: 9, away: 6 },
      { name: 'Monaco', home: 8, away: 8 },
    ],
  },
  "Premier League (Angleterre)": {
    homeAwayDraw: [
      { name: 'Victoires à domicile', value: 48 },
      { name: 'Victoires à l\'extérieur', value: 35 },
      { name: 'Matchs nuls', value: 17 },
    ],
    teamPerformance: [
      { name: 'Man City', home: 15, away: 10 },
      { name: 'Liverpool', home: 13, away: 9 },
      { name: 'Man United', home: 12, away: 7 },
      { name: 'Arsenal', home: 11, away: 8 },
      { name: 'Chelsea', home: 10, away: 7 },
    ],
  },
  "LaLiga (Espagne)": {
    homeAwayDraw: [
      { name: 'Victoires à domicile', value: 50 },
      { name: 'Victoires à l\'extérieur', value: 31 },
      { name: 'Matchs nuls', value: 19 },
    ],
    teamPerformance: [
      { name: 'Real Madrid', home: 14, away: 10 },
      { name: 'Barcelona', home: 13, away: 8 },
      { name: 'Atletico', home: 12, away: 6 },
      { name: 'Sevilla', home: 10, away: 5 },
      { name: 'Villarreal', home: 9, away: 6 },
    ],
  },
  "Serie A (Italie)": {
    homeAwayDraw: [
      { name: 'Victoires à domicile', value: 49 },
      { name: 'Victoires à l\'extérieur', value: 32 },
      { name: 'Matchs nuls', value: 19 },
    ],
    teamPerformance: [
      { name: 'Inter', home: 13, away: 10 },
      { name: 'AC Milan', home: 12, away: 9 },
      { name: 'Juventus', home: 11, away: 8 },
      { name: 'Napoli', home: 10, away: 7 },
      { name: 'Roma', home: 9, away: 6 },
    ],
  },
  "Bundesliga (Allemagne)": {
    homeAwayDraw: [
      { name: 'Victoires à domicile', value: 47 },
      { name: 'Victoires à l\'extérieur', value: 36 },
      { name: 'Matchs nuls', value: 17 },
    ],
    teamPerformance: [
      { name: 'Bayern', home: 14, away: 11 },
      { name: 'Dortmund', home: 12, away: 8 },
      { name: 'Leipzig', home: 11, away: 9 },
      { name: 'Leverkusen', home: 10, away: 8 },
      { name: 'Gladbach', home: 9, away: 5 },
    ],
  },
  "Elite One (Cameroun)": {
    homeAwayDraw: [
      { name: 'Victoires à domicile', value: 54 },
      { name: 'Victoires à l\'extérieur', value: 28 },
      { name: 'Matchs nuls', value: 18 },
    ],
    teamPerformance: [
      { name: 'Canon Yaoundé', home: 12, away: 5 },
      { name: 'Coton Sport', home: 10, away: 7 },
      { name: 'Union Douala', home: 9, away: 4 },
      { name: 'Astres FC', home: 7, away: 5 },
      { name: 'New Stars', home: 6, away: 3 },
    ],
  },
  "Ligue 1 (Gabon)": {
    homeAwayDraw: [
      { name: 'Victoires à domicile', value: 55 },
      { name: 'Victoires à l\'extérieur', value: 25 },
      { name: 'Matchs nuls', value: 20 },
    ],
    teamPerformance: [
      { name: 'CF Mounana', home: 13, away: 4 },
      { name: 'AS Mangasport', home: 12, away: 5 },
      { name: 'US Bitam', home: 10, away: 3 },
      { name: 'FC 105', home: 9, away: 4 },
      { name: 'Akanda FC', home: 7, away: 2 },
    ],
  },
};

// Couleurs pour les graphiques
const COLORS = ['#1D5D3A', '#E63946', '#FFD700'];

export default function Statistics() {
  const [selectedLeague, setSelectedLeague] = useState("Elite One (Cameroun)");
  const [searchTerm, setSearchTerm] = useState("");
  const [leagueList, setLeagueList] = useState(Object.keys(leagueData));
  
  // Filtrer les ligues en fonction du terme de recherche
  const filteredLeagues = leagueList.filter(league => 
    league.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  return (
    <>
      <Navbar />
      <div className="container mx-auto py-6">
        <h1 className="text-3xl font-heading font-bold mb-6">Statistiques des Ligues</h1>
        
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 flex items-center space-x-2">
            <div className="relative w-full">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-500" />
              <Input
                placeholder="Rechercher une ligue..."
                className="pl-8"
                value={searchTerm}
                onChange={handleSearch}
              />
            </div>
            <Button variant="outline" size="icon" className="flex-shrink-0">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="md:w-1/3">
            <Select value={selectedLeague} onValueChange={setSelectedLeague}>
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner une ligue" />
              </SelectTrigger>
              <SelectContent>
                {filteredLeagues.map(league => (
                  <SelectItem key={league} value={league}>
                    {league}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Statistiques de {selectedLeague}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="results">
                <TabsList className="w-full mb-6">
                  <TabsTrigger value="results" className="flex-1">
                    Résultats
                  </TabsTrigger>
                  <TabsTrigger value="teams" className="flex-1">
                    Équipes
                  </TabsTrigger>
                </TabsList>
                
                <TabsContent value="results">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Distribution des résultats</CardTitle>
                      </CardHeader>
                      <CardContent className="flex justify-center">
                        <div className="w-full h-[300px]">
                          <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                              <Pie
                                data={leagueData[selectedLeague as keyof typeof leagueData].homeAwayDraw}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                outerRadius={100}
                                fill="#8884d8"
                                dataKey="value"
                                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                              >
                                {leagueData[selectedLeague as keyof typeof leagueData].homeAwayDraw.map((entry, index) => (
                                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                              </Pie>
                              <Tooltip />
                            </PieChart>
                          </ResponsiveContainer>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Tendances sur les 10 dernières journées</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="w-full h-[300px]">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart
                              data={[
                                { journée: "J1", domicile: 6, extérieur: 3, nul: 1 },
                                { journée: "J2", domicile: 5, extérieur: 4, nul: 1 },
                                { journée: "J3", domicile: 7, extérieur: 2, nul: 1 },
                                { journée: "J4", domicile: 4, extérieur: 3, nul: 3 },
                                { journée: "J5", domicile: 5, extérieur: 3, nul: 2 },
                                { journée: "J6", domicile: 6, extérieur: 2, nul: 2 },
                                { journée: "J7", domicile: 5, extérieur: 3, nul: 2 },
                                { journée: "J8", domicile: 4, extérieur: 4, nul: 2 },
                                { journée: "J9", domicile: 6, extérieur: 2, nul: 2 },
                                { journée: "J10", domicile: 5, extérieur: 3, nul: 2 },
                              ]}
                              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                            >
                              <CartesianGrid strokeDasharray="3 3" />
                              <XAxis dataKey="journée" />
                              <YAxis />
                              <Tooltip />
                              <Bar dataKey="domicile" stackId="a" name="Victoires à domicile" fill="#1D5D3A" />
                              <Bar dataKey="extérieur" stackId="a" name="Victoires à l'extérieur" fill="#E63946" />
                              <Bar dataKey="nul" stackId="a" name="Matchs nuls" fill="#FFD700" />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
                
                <TabsContent value="teams">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Performances des équipes (Victoires)</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="w-full h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={leagueData[selectedLeague as keyof typeof leagueData].teamPerformance}
                            layout="vertical"
                            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                          >
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" />
                            <YAxis dataKey="name" type="category" width={100} />
                            <Tooltip />
                            <Bar dataKey="home" name="À domicile" fill="#1D5D3A" barSize={20} />
                            <Bar dataKey="away" name="À l'extérieur" fill="#FFD700" barSize={20} />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </>
  );
}
