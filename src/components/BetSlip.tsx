import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { X, ChevronUp, ChevronDown, Zap } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { placeBet, getBalance } from "@/services/dataService";

type PlaceBetResponse = { ok?: boolean; bet_id?: string; potential?: number; error?: string };
type BalanceResponse = { balance?: number; account?: { balance?: number }; error?: string };

interface BetSelection {
  id: string;
  homeTeam: string;
  awayTeam: string;
  selection: string;
  odds: number;
}

interface BetSlipProps {
  selections: BetSelection[];
  onRemoveSelection: (id: string) => void;
  onClearAll: () => void;
  currency: "CDF" | "USD";
}

export const BetSlip = ({
  selections,
  onRemoveSelection,
  onClearAll,
  currency,
}: BetSlipProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [stake, setStake] = useState<string>("100");
  const [totalOdds, setTotalOdds] = useState<number>(0);
  const [potentialWin, setPotentialWin] = useState<number>(0);
  const [bonusValue, setBonusValue] = useState<number>(0);
  const { toast } = useToast();

  useEffect(() => {
    if (selections.length === 0) {
      setTotalOdds(0);
      setPotentialWin(0);
      setBonusValue(0);
      return;
    }

    // Calculate basic odds
    const calculatedOdds = selections.reduce((acc, curr) => acc * curr.odds, 1);

    // Calculate bonus based on selections count and odds value
    let bonus = 0;
    if (selections.length >= 3) {
      bonus = 0.05; // 5% bonus for 3+ selections
    } else if (selections.length >= 5) {
      bonus = 0.1; // 10% bonus for 5+ selections
    }

    // Extra bonus for high odds
    if (calculatedOdds > 10) {
      bonus += 0.05; // Additional 5% for high risk bets
    }

    // Calculate final odds with bonus
    const finalOdds = calculatedOdds * (1 + bonus);

    // Set values
    setTotalOdds(finalOdds);
    setBonusValue(bonus);

    const calculatedWin = parseFloat(stake) * finalOdds || 0;
    setPotentialWin(calculatedWin);
  }, [selections, stake]);

  const handlePlaceBet = () => {
    if (selections.length === 0) {
      toast({
        title: "Aucune sélection",
        description: "Veuillez ajouter au moins un pari à votre coupon.",
        variant: "destructive",
      });
      return;
    }

    if (!stake || parseFloat(stake) <= 0) {
      toast({
        title: "Mise invalide",
        description: "Veuillez entrer une mise valide.",
        variant: "destructive",
      });
      return;
    }

    (async () => {
      const token = localStorage.getItem("authToken");
      if (!token) {
        toast({ title: "Non authentifié", description: "Veuillez vous connecter pour placer un pari.", variant: "destructive" });
        return;
      }
      try {
        const sels = selections.map((s) => ({ match_id: s.id, market: '1X2', selection: s.selection, odds: s.odds }));
        const resp = (await placeBet(token, sels as any, Number(stake))) as PlaceBetResponse;
        if (resp.error) {
          toast({ title: "Erreur", description: String(resp.error), variant: "destructive" });
          return;
        }
        // success
        toast({ title: "Pari placé avec succès!", description: `Mise: ${stake} ${getCurrencyLabel()} - Gain potentiel: ${potentialWin.toFixed(0)} ${getCurrencyLabel()}` });
        // clear selections
        onClearAll();
        setStake("100");
        // refresh balance
        try {
          const b = (await getBalance(token)) as BalanceResponse;
          if (!b.error) {
            const bal = b.balance ?? b.account?.balance ?? null;
            if (bal !== null) localStorage.setItem('currentBalance', String(bal));
          }
        } catch (e) {
          console.debug('balance refresh failed', e);
        }
      } catch (e) {
        console.error('placeBet error', e);
        toast({ title: 'Erreur', description: 'Impossible de placer le pari', variant: 'destructive' });
      }
    })();
  };

  const handleStakeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === "" || /^\d*$/.test(value)) {
      setStake(value);
    }
  };

  const stakeButtons = [100, 500, 1000, 5000];

  const getCurrencyLabel = () => {
    return currency === "CDF" ? "CDF" : "USD";
  };

  console.log("Selections:", selections);

  return (
    <div className="bg-white border rounded-lg shadow-sm overflow-hidden">
      <div
        className="px-4 py-3 bg-primary text-white flex justify-between items-center cursor-pointer"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        <div className="font-medium flex items-center gap-2">
          Coupon de Paris
          {selections.length > 0 && (
            <span className="bg-white text-primary text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {selections.length}
            </span>
          )}
        </div>
        <button>
          {isCollapsed ? <ChevronDown size={20} /> : <ChevronUp size={20} />}
        </button>
      </div>

      {!isCollapsed && (
        <div className="p-4">
          {selections.length === 0 ? (
            <div className="text-center py-6 text-gray-500">
              <p>Aucune sélection</p>
              <p className="text-sm mt-1">
                Cliquez sur les cotes pour ajouter des paris
              </p>
            </div>
          ) : (
            <>
              <div className="mb-4">
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Sélections</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs h-auto py-1 px-2 text-gray-500 hover:text-gray-700"
                    onClick={onClearAll}
                  >
                    Effacer tout
                  </Button>
                </div>

                <div className="space-y-2 max-h-[300px] overflow-y-auto">
                  {selections.map((selection) => (
                    <div
                      key={selection.id}
                      className="flex justify-between items-center p-2 bg-gray-50 rounded-md text-sm"
                    >
                      <div>
                        <div className="font-medium">
                          {selection.homeTeam} vs {selection.awayTeam}
                        </div>
                        <div className="text-xs text-gray-500">
                          {selection.selection === "1"
                            ? "Victoire " + selection.homeTeam
                            : selection.selection === "2"
                            ? "Victoire " + selection.awayTeam
                            : "Match Nul"}
                        </div>
                      </div>
                      <div className="flex items-center">
                        <span className="font-medium mr-2">
                          {selection.odds.toFixed(2)}
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 text-gray-400 hover:text-gray-700"
                          onClick={() => onRemoveSelection(selection.id)}
                        >
                          <X size={16} />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="stake" className="text-sm font-medium">
                    Mise ({getCurrencyLabel()})
                  </label>
                  <span className="text-xs text-gray-500">
                    Solde: 10,000 {getCurrencyLabel()}
                  </span>
                </div>
                <Input
                  id="stake"
                  type="text"
                  value={stake}
                  onChange={handleStakeChange}
                  className="mb-2"
                />
                <div className="grid grid-cols-4 gap-2">
                  {stakeButtons.map((value) => (
                    <Button
                      key={value}
                      variant="outline"
                      size="sm"
                      onClick={() => setStake(value.toString())}
                      className="text-xs"
                    >
                      {value.toLocaleString()} {getCurrencyLabel()}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span>Type de pari</span>
                  <span>{selections.length > 1 ? "Combiné" : "Simple"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Cote totale</span>
                  <span className="font-medium">{totalOdds.toFixed(2)}</span>
                </div>
                {bonusValue > 0 && (
                  <div className="flex justify-between text-sm text-green-600 items-center">
                    <span className="flex items-center">
                      <Zap className="h-3 w-3 mr-1" />
                      Bonus
                    </span>
                    <span>+{(bonusValue * 100).toFixed(0)}%</span>
                  </div>
                )}
                <div className="flex justify-between font-medium">
                  <span>Gain potentiel</span>
                  <span className="text-primary">
                    {potentialWin.toFixed(0)} {getCurrencyLabel()}
                  </span>
                </div>
              </div>

              <Button className="w-full" onClick={handlePlaceBet}>
                Placer mon pari
              </Button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default BetSlip;
