
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart3 } from "lucide-react";

// Augmentation des données pour inclure les 5 grands championnats européens
const leaguesData = {
  "Premier League (Angleterre)": {
    homeAwayDrawData: [
      { name: 'Victoires à domicile', value: 48 },
      { name: 'Victoires à l\'extérieur', value: 35 },
      { name: 'Matchs nuls', value: 17 },
    ],
    teamPerformanceData: [
      { name: 'Man City', home: 14, away: 10 },
      { name: 'Liverpool', home: 12, away: 8 },
      { name: 'Arsenal', home: 12, away: 7 },
      { name: 'Man United', home: 10, away: 6 },
      { name: 'Tottenham', home: 9, away: 7 },
    ]
  },
  "La Liga (Espagne)": {
    homeAwayDrawData: [
      { name: 'Victoires à domicile', value: 51 },
      { name: 'Victoires à l\'extérieur', value: 29 },
      { name: 'Matchs nuls', value: 20 },
    ],
    teamPerformanceData: [
      { name: 'Real Madrid', home: 15, away: 9 },
      { name: 'Barcelona', home: 13, away: 7 },
      { name: 'Atlético Madrid', home: 12, away: 6 },
      { name: 'Séville', home: 9, away: 5 },
      { name: 'Villarreal', home: 8, away: 4 },
    ]
  },
  "Serie A (Italie)": {
    homeAwayDrawData: [
      { name: 'Victoires à domicile', value: 49 },
      { name: 'Victoires à l\'extérieur', value: 31 },
      { name: 'Matchs nuls', value: 20 },
    ],
    teamPerformanceData: [
      { name: 'Inter', home: 14, away: 8 },
      { name: 'AC Milan', home: 12, away: 7 },
      { name: 'Juventus', home: 11, away: 8 },
      { name: 'Napoli', home: 10, away: 6 },
      { name: 'Roma', home: 8, away: 5 },
    ]
  },
  "Bundesliga (Allemagne)": {
    homeAwayDrawData: [
      { name: 'Victoires à domicile', value: 47 },
      { name: 'Victoires à l\'extérieur', value: 33 },
      { name: 'Matchs nuls', value: 20 },
    ],
    teamPerformanceData: [
      { name: 'Bayern Munich', home: 13, away: 9 },
      { name: 'Dortmund', home: 12, away: 7 },
      { name: 'Leipzig', home: 11, away: 7 },
      { name: 'Leverkusen', home: 10, away: 8 },
      { name: 'Frankfurt', home: 9, away: 5 },
    ]
  },
  "Ligue 1 (France)": {
    homeAwayDrawData: [
      { name: 'Victoires à domicile', value: 52 },
      { name: 'Victoires à l\'extérieur', value: 27 },
      { name: 'Matchs nuls', value: 21 },
    ],
    teamPerformanceData: [
      { name: 'PSG', home: 15, away: 8 },
      { name: 'Marseille', home: 11, away: 6 },
      { name: 'Monaco', home: 10, away: 7 },
      { name: 'Lyon', home: 9, away: 5 },
      { name: 'Lille', home: 8, away: 6 },
    ]
  },
  "Elite One (Cameroun)": {
    homeAwayDrawData: [
      { name: 'Victoires à domicile', value: 54 },
      { name: 'Victoires à l\'extérieur', value: 28 },
      { name: 'Matchs nuls', value: 18 },
    ],
    teamPerformanceData: [
      { name: 'Canon Yaoundé', home: 12, away: 5 },
      { name: 'Coton Sport', home: 10, away: 7 },
      { name: 'Union Douala', home: 9, away: 4 },
      { name: 'Astres FC', home: 7, away: 5 },
      { name: 'New Stars', home: 6, away: 3 },
    ]
  }
};

const COLORS = ['#1D5D3A', '#E63946', '#FFD700'];

export const LeagueStatistics = () => {
  const navigate = useNavigate();
  const [selectedLeague, setSelectedLeague] = useState<string>("Premier League (Angleterre)");
  
  const handleViewAllStats = () => {
    navigate('/statistics');
  };

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-heading font-bold mb-4">Statistiques des Ligues</h2>
      
      <Tabs defaultValue={selectedLeague} onValueChange={setSelectedLeague} className="mb-4">
        <TabsList className="w-full overflow-x-auto">
          {Object.keys(leaguesData).map(league => (
            <TabsTrigger key={league} value={league} className="flex-1 truncate">
              {league}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">{selectedLeague} - Résultats</CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center">
            <div className="w-full h-[230px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={leaguesData[selectedLeague as keyof typeof leaguesData].homeAwayDrawData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {leaguesData[selectedLeague as keyof typeof leaguesData].homeAwayDrawData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Performances des Équipes (Victoires)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="w-full h-[230px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={leaguesData[selectedLeague as keyof typeof leaguesData].teamPerformanceData}
                  layout="vertical"
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={100} />
                  <Bar dataKey="home" name="À domicile" fill="#1D5D3A" barSize={20} />
                  <Bar dataKey="away" name="À l'extérieur" fill="#FFD700" barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="mt-4 text-center">
        <Button 
          variant="default" 
          className="font-medium flex items-center gap-2"
          onClick={handleViewAllStats}
        >
          <BarChart3 className="h-4 w-4" />
          Voir toutes les statistiques
        </Button>
      </div>
    </div>
  );
};

export default LeagueStatistics;
