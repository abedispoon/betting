
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { sportsApiService, League, Match } from "@/services/sportsApi";
import { Loader2 } from "lucide-react";

const MAJOR_LEAGUES = [
  { name: "Premier League", code: "PL", country: "Angleterre" },
  { name: "La Liga", code: "PD", country: "Espagne" },
  { name: "Bundesliga", code: "BL1", country: "Allemagne" },
  { name: "Serie A", code: "SA", country: "Italie" },
  { name: "Ligue 1", code: "FL1", country: "France" },
  { name: "Primera Division", code: "PPL", country: "Portugal" },
  { name: "Eredivisie", code: "DED", country: "Pays-Bas" },
  { name: "Championship", code: "ELC", country: "Angleterre" },
  { name: "Serie B", code: "SB", country: "Italie" },
];

export default function ApiLeagueIntegration() {
  const [apiKey, setApiKey] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedLeague, setSelectedLeague] = useState<string>("");
  const [loadedMatches, setLoadedMatches] = useState<Match[]>([]);
  const { toast } = useToast();

  const handleImport = async () => {
    if (!apiKey) {
      toast({
        title: "Erreur",
        description: "Veuillez saisir une clé API",
        variant: "destructive"
      });
      return;
    }

    if (!selectedLeague) {
      toast({
        title: "Erreur",
        description: "Veuillez sélectionner un championnat",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    
    try {
      // Configure API service with user's key
      sportsApiService.setApiKey(apiKey);
      
      // Get matches for the selected league
      const matches = await sportsApiService.getMatchesForLeague(selectedLeague);
      setLoadedMatches(matches.slice(0, 10)); // Just show first 10 for demonstration
      
      toast({
        title: "Succès",
        description: `${matches.length} matchs importés avec succès`,
      });
    } catch (error) {
      console.error("Error importing data:", error);
      toast({
        title: "Erreur d'importation",
        description: "Impossible d'importer les données. Vérifiez votre clé API.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Importation de données via API</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <label htmlFor="api-key" className="block text-sm font-medium mb-1">
              Clé API Football-data.org
            </label>
            <Input
              id="api-key"
              type="text"
              placeholder="Saisir votre clé API"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
            <p className="text-xs text-gray-500 mt-1">
              Obtenez une clé sur <a href="https://www.football-data.org/client/register" target="_blank" rel="noopener noreferrer" className="underline">football-data.org</a>
            </p>
          </div>

          <div>
            <label htmlFor="league" className="block text-sm font-medium mb-1">
              Championnat
            </label>
            <Select 
              value={selectedLeague} 
              onValueChange={setSelectedLeague}
            >
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner un championnat" />
              </SelectTrigger>
              <SelectContent>
                {MAJOR_LEAGUES.map((league) => (
                  <SelectItem key={league.code} value={league.code}>
                    {league.name} ({league.country})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button 
            onClick={handleImport} 
            disabled={loading}
            className="w-full"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> 
                Importation en cours...
              </>
            ) : "Importer les données"}
          </Button>

          {loadedMatches.length > 0 && (
            <div className="mt-6">
              <h3 className="font-medium mb-2">Derniers matchs importés:</h3>
              <div className="border rounded-md divide-y">
                {loadedMatches.map(match => (
                  <div key={match.id} className="p-3">
                    <div className="flex justify-between items-center">
                      <span>{match.homeTeam.name}</span>
                      <span className="font-medium">
                        {match.score.fullTime.home !== null ? match.score.fullTime.home : '-'}
                        {' - '}
                        {match.score.fullTime.away !== null ? match.score.fullTime.away : '-'}
                      </span>
                      <span>{match.awayTeam.name}</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {new Date(match.utcDate).toLocaleDateString()} • Statut: {match.status}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 p-4 bg-gray-100 rounded-md">
            <h3 className="font-medium mb-2">Comment utiliser cette fonctionnalité:</h3>
            <ol className="list-decimal pl-4 space-y-2 text-sm">
              <li>Obtenez une clé API gratuite sur <a href="https://www.football-data.org/client/register" target="_blank" rel="noopener noreferrer" className="underline">football-data.org</a> (jusqu'à 10 appels/minute)</li>
              <li>Entrez votre clé API dans le champ ci-dessus</li>
              <li>Sélectionnez un championnat à importer</li>
              <li>Cliquez sur "Importer les données"</li>
              <li>Les données importées peuvent être utilisées pour créer des événements, alimenter les statistiques, etc.</li>
            </ol>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

