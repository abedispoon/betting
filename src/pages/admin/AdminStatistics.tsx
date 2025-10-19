import React from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { BarChart, LineChart, ResponsiveContainer, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, TooltipProps } from "recharts";
import { CalendarDays, Download, TrendingUp } from "lucide-react";

const userGrowthData = [
  { name: "Jan", utilisateurs: 400 },
  { name: "Fév", utilisateurs: 500 },
  { name: "Mar", utilisateurs: 600 },
  { name: "Avr", utilisateurs: 800 },
  { name: "Mai", utilisateurs: 1000 },
  { name: "Juin", utilisateurs: 1200 },
  { name: "Juil", utilisateurs: 1500 },
];

const revenueData = [
  { name: "Lun", revenus: 1200000 },
  { name: "Mar", revenus: 1500000 },
  { name: "Mer", revenus: 1000000 },
  { name: "Jeu", revenus: 1800000 },
  { name: "Ven", revenus: 2200000 },
  { name: "Sam", revenus: 2500000 },
  { name: "Dim", revenus: 3000000 },
];

const sportPopularityData = [
  { name: "Football", popularité: 65 },
  { name: "Basketball", popularité: 25 },
  { name: "Tennis", popularité: 15 },
  { name: "Handball", popularité: 8 },
  { name: "Volleyball", popularité: 5 },
  { name: "Rugby", popularité: 3 },
  { name: "Hockey", popularité: 2 },
];

const AdminStatistics = () => {
  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold mb-6">Statistiques et Analyses</h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total utilisateurs</CardDescription>
              <CardTitle className="text-2xl">1,546</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xs text-muted-foreground flex items-center">
                <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
                <span className="text-green-500 font-medium">+12%</span>
                <span className="ml-1">depuis le mois dernier</span>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Paris placés</CardDescription>
              <CardTitle className="text-2xl">32,840</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xs text-muted-foreground flex items-center">
                <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
                <span className="text-green-500 font-medium">+18%</span>
                <span className="ml-1">depuis le mois dernier</span>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Total événements</CardDescription>
              <CardTitle className="text-2xl">247</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xs text-muted-foreground flex items-center">
                <CalendarDays className="h-3 w-3 mr-1" />
                <span>45 événements aujourd'hui</span>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <Tabs defaultValue="user" className="mb-8">
          <TabsList className="mb-4">
            <TabsTrigger value="user">Utilisateurs</TabsTrigger>
            <TabsTrigger value="revenue">Revenus</TabsTrigger>
            <TabsTrigger value="sports">Sports</TabsTrigger>
            <TabsTrigger value="predictions">Prédictions IA</TabsTrigger>
            <TabsTrigger value="api-data">Données API</TabsTrigger>
          </TabsList>
          
          <TabsContent value="user">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Croissance des utilisateurs</CardTitle>
                  <CardDescription>Nombre de nouveaux utilisateurs par mois</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="flex items-center">
                  <Download className="h-4 w-4 mr-2" />
                  Exporter
                </Button>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={userGrowthData}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="utilisateurs" 
                        stroke="#1D5D3A" 
                        activeDot={{ r: 8 }} 
                        name="Nouveaux utilisateurs"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="revenue">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Revenus de la semaine</CardTitle>
                  <CardDescription>Revenus journaliers (XAF)</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="flex items-center">
                  <Download className="h-4 w-4 mr-2" />
                  Exporter
                </Button>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={revenueData}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip 
                        formatter={(value: number) => new Intl.NumberFormat('fr-FR').format(value) + " XAF"} 
                      />
                      <Legend />
                      <Bar dataKey="revenus" name="Revenus (XAF)" fill="#FFD700" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="sports">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Popularité des sports</CardTitle>
                  <CardDescription>Pourcentage de paris par sport</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="flex items-center">
                  <Download className="h-4 w-4 mr-2" />
                  Exporter
                </Button>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={sportPopularityData}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                      layout="vertical"
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="name" type="category" />
                      <Tooltip formatter={(value: number) => `${value}%`} />
                      <Legend />
                      <Bar dataKey="popularité" name="Popularité (%)" fill="#E63946" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="predictions">
            <Card>
              <CardHeader>
                <CardTitle>Performance des prédictions IA</CardTitle>
                <CardDescription>Précision des prédictions générées par l'IA</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-center py-8">Graphiques des prédictions IA à implémenter</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="api-data">
            <ApiDataIntegration />
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
};

const ApiDataIntegration = () => {
  const [apiStatus, setApiStatus] = React.useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [selectedApi, setSelectedApi] = React.useState<string>("football-data");
  
  const handleImportData = () => {
    setApiStatus('loading');
    
    // Simulate API call
    setTimeout(() => {
      setApiStatus('success');
    }, 2000);
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Intégration de données externes</CardTitle>
        <CardDescription>
          Importer des données depuis des APIs de statistiques sportives
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-lg font-medium mb-2">APIs disponibles</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <input 
                    type="radio" 
                    id="football-data" 
                    name="api" 
                    value="football-data" 
                    checked={selectedApi === "football-data"}
                    onChange={(e) => setSelectedApi(e.target.value)}
                    className="h-4 w-4"
                  />
                  <label htmlFor="football-data" className="text-sm font-medium">
                    Football-data.org API
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="radio" 
                    id="api-sports" 
                    name="api" 
                    value="api-sports"
                    checked={selectedApi === "api-sports"} 
                    onChange={(e) => setSelectedApi(e.target.value)}
                    className="h-4 w-4"
                  />
                  <label htmlFor="api-sports" className="text-sm font-medium">
                    API-Sports.io
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <input 
                    type="radio" 
                    id="rapid-api" 
                    name="api" 
                    value="rapid-api"
                    checked={selectedApi === "rapid-api"} 
                    onChange={(e) => setSelectedApi(e.target.value)}
                    className="h-4 w-4"
                  />
                  <label htmlFor="rapid-api" className="text-sm font-medium">
                    RapidAPI Sports
                  </label>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-medium mb-2">Configuration</h3>
              <div className="space-y-2">
                <div>
                  <label htmlFor="api-key" className="block text-sm font-medium">
                    Clé API
                  </label>
                  <input
                    id="api-key"
                    type="text"
                    placeholder="Entrer votre clé API"
                    className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md text-sm shadow-sm placeholder-gray-400
                      focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div>
                  <label htmlFor="data-type" className="block text-sm font-medium">
                    Type de données
                  </label>
                  <select
                    id="data-type"
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                  >
                    <option value="leagues">Championnats</option>
                    <option value="teams">Équipes</option>
                    <option value="matches">Matchs</option>
                    <option value="standings">Classements</option>
                    <option value="players">Joueurs</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-4 border-t">
            <h3 className="text-lg font-medium mb-4">Instructions d'intégration</h3>
            <div className="bg-gray-100 p-4 rounded-md">
              <code className="text-sm text-gray-800 block whitespace-pre-wrap">
                {`
// Comment intégrer l'API Football-data.org
// 1. Inscrivez-vous sur https://www.football-data.org/ pour obtenir une clé API
// 2. Utilisez cette clé dans l'en-tête Authentication de vos requêtes
// 3. Exemple de requête pour obtenir les matchs d'une compétition:

fetch('https://api.football-data.org/v4/competitions/PL/matches', {
  headers: {
    'X-Auth-Token': 'VOTRE_CLE_API'
  }
})
.then(response => response.json())
.then(data => {
  // Traiter les données des matchs
  console.log(data);
})
.catch(error => console.error('Erreur:', error));

// Pour les équipes:
// fetch('https://api.football-data.org/v4/competitions/PL/teams')

// Pour les classements:
// fetch('https://api.football-data.org/v4/competitions/PL/standings')
                `}
              </code>
            </div>
          </div>
          
          <div className="flex justify-between pt-4">
            <Button variant="outline">
              Tester la connexion
            </Button>
            <Button 
              onClick={handleImportData} 
              disabled={apiStatus === 'loading'}
              className="flex items-center gap-2"
            >
              {apiStatus === 'loading' ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Importation en cours...
                </>
              ) : "Importer les données"}
            </Button>
          </div>
          
          {apiStatus === 'success' && (
            <div className="mt-4 p-4 bg-green-100 text-green-800 rounded-md">
              Données importées avec succès! Les données ont été ajoutées à la base de données.
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default AdminStatistics;
