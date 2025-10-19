
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { X, AlertTriangle } from "lucide-react";

interface BetSelection {
  id: string;
  homeTeam: string;
  awayTeam: string;
  selection: string;
  odds: number;
}

interface StoredCoupon {
  id: string;
  date: string;
  selections: BetSelection[];
  stake: number;
  totalOdds: number;
  status: "open" | "won" | "lost" | "partial";
}

export default function BetSlipPage() {
  const [currentSelections, setCurrentSelections] = useState<BetSelection[]>([]);
  const [stake, setStake] = useState<string>("100");
  const [totalOdds, setTotalOdds] = useState<number>(0);
  const [potentialWin, setPotentialWin] = useState<number>(0);
  const [savedCoupons, setSavedCoupons] = useState<StoredCoupon[]>([]);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    // Charger les sélections actuelles
    const storedSelections = localStorage.getItem("betSlip");
    if (storedSelections) {
      const parsedSelections = JSON.parse(storedSelections);
      setCurrentSelections(parsedSelections);
    }

    // Charger les coupons sauvegardés
    const storedCoupons = localStorage.getItem("savedCoupons");
    if (storedCoupons) {
      setSavedCoupons(JSON.parse(storedCoupons));
    }
  }, []);

  useEffect(() => {
    if (currentSelections.length === 0) {
      setTotalOdds(0);
      setPotentialWin(0);
      return;
    }

    const calculatedOdds = currentSelections.reduce((acc, curr) => acc * curr.odds, 1);
    setTotalOdds(calculatedOdds);
    
    const calculatedWin = parseFloat(stake) * calculatedOdds || 0;
    setPotentialWin(calculatedWin);
  }, [currentSelections, stake]);

  const handleStakeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value === '' || /^\d*$/.test(value)) {
      setStake(value);
    }
  };

  const handleRemoveSelection = (id: string) => {
    const newSelections = currentSelections.filter(item => item.id !== id);
    setCurrentSelections(newSelections);
    localStorage.setItem("betSlip", JSON.stringify(newSelections));
  };

  const handleClearAll = () => {
    setCurrentSelections([]);
    localStorage.setItem("betSlip", JSON.stringify([]));
  };

  const handlePlaceBet = () => {
    if (currentSelections.length === 0) {
      toast({
        title: "Aucune sélection",
        description: "Veuillez ajouter au moins un pari à votre coupon.",
        variant: "destructive"
      });
      return;
    }

    if (!stake || parseFloat(stake) <= 0) {
      toast({
        title: "Mise invalide",
        description: "Veuillez entrer une mise valide.",
        variant: "destructive"
      });
      return;
    }

    const newCoupon: StoredCoupon = {
      id: `coupon_${Date.now()}`,
      date: new Date().toLocaleString(),
      selections: [...currentSelections],
      stake: parseFloat(stake),
      totalOdds: totalOdds,
      status: "open"
    };

    const updatedCoupons = [...savedCoupons, newCoupon];
    setSavedCoupons(updatedCoupons);
    localStorage.setItem("savedCoupons", JSON.stringify(updatedCoupons));

    toast({
      title: "Pari placé avec succès!",
      description: `Coupon #${newCoupon.id.split('_')[1]} - Mise: ${stake} XAF - Gain potentiel: ${potentialWin.toFixed(0)} XAF`,
    });
    
    // Clear current bet slip after successful placement
    handleClearAll();
    setStake('100');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "won":
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800">Gagné</span>;
      case "lost":
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-red-100 text-red-800">Perdu</span>;
      case "partial":
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">Partiellement gagné</span>;
      default:
        return <span className="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800">En cours</span>;
    }
  };

  return (
    <>
      <Navbar />
      <div className="container mx-auto py-6 px-4">
        <h1 className="text-3xl font-heading font-bold mb-6">Mes Coupons de Paris</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Coupon actuel */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Mon Coupon Actuel</CardTitle>
              </CardHeader>
              <CardContent>
                {currentSelections.length === 0 ? (
                  <div className="text-center py-6 text-gray-500">
                    <p>Aucune sélection</p>
                    <Button 
                      variant="outline" 
                      className="mt-4"
                      onClick={() => navigate("/")}
                    >
                      Ajouter des paris
                    </Button>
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
                          onClick={handleClearAll}
                        >
                          Effacer tout
                        </Button>
                      </div>
                      
                      <div className="space-y-2 max-h-[300px] overflow-y-auto">
                        {currentSelections.map((selection) => (
                          <div 
                            key={selection.id} 
                            className="flex justify-between items-center p-2 bg-gray-50 rounded-md text-sm"
                          >
                            <div>
                              <div className="font-medium">{selection.homeTeam} vs {selection.awayTeam}</div>
                              <div className="text-xs text-gray-500">
                                {selection.selection === "1" ? "Victoire " + selection.homeTeam :
                                selection.selection === "2" ? "Victoire " + selection.awayTeam :
                                "Match Nul"}
                              </div>
                            </div>
                            <div className="flex items-center">
                              <span className="font-medium mr-2">{selection.odds.toFixed(2)}</span>
                              <Button 
                                variant="ghost" 
                                size="icon"
                                className="h-6 w-6 text-gray-400 hover:text-gray-700"
                                onClick={() => handleRemoveSelection(selection.id)}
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
                        <label htmlFor="stake" className="text-sm font-medium">Mise (XAF)</label>
                        <span className="text-xs text-gray-500">Solde: 10,000 XAF</span>
                      </div>
                      <Input 
                        id="stake"
                        type="text"
                        value={stake}
                        onChange={handleStakeChange}
                        className="mb-2"
                      />
                      <div className="grid grid-cols-4 gap-2">
                        {[100, 500, 1000, 5000].map((value) => (
                          <Button 
                            key={value}
                            variant="outline" 
                            size="sm" 
                            onClick={() => setStake(value.toString())}
                            className="text-xs"
                          >
                            {value.toLocaleString()} XAF
                          </Button>
                        ))}
                      </div>
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span>Type de pari</span>
                        <span>{currentSelections.length > 1 ? "Combiné" : "Simple"}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Cote totale</span>
                        <span className="font-medium">{totalOdds.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between font-medium">
                        <span>Gain potentiel</span>
                        <span className="text-primary">{potentialWin.toFixed(0)} XAF</span>
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full"
                      onClick={handlePlaceBet}
                    >
                      Placer mon pari
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Historique des coupons */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Historique des Coupons</CardTitle>
              </CardHeader>
              <CardContent>
                {savedCoupons.length === 0 ? (
                  <div className="text-center py-6 text-gray-500">
                    <p>Aucun coupon sauvegardé</p>
                    <p className="text-sm mt-2">Vos paris placés apparaîtront ici</p>
                  </div>
                ) : (
                  <div className="space-y-4 max-h-[600px] overflow-y-auto">
                    {savedCoupons.map((coupon) => (
                      <Card key={coupon.id} className="border-gray-200">
                        <CardContent className="pt-4">
                          <div className="flex justify-between items-center mb-2">
                            <div>
                              <span className="font-medium">Coupon #{coupon.id.split('_')[1]}</span>
                              <div className="text-xs text-gray-500">{coupon.date}</div>
                            </div>
                            <div>
                              {getStatusBadge(coupon.status)}
                            </div>
                          </div>
                          
                          <div className="space-y-2 mb-3">
                            {coupon.selections.map((selection, idx) => (
                              <div key={idx} className="text-sm p-2 bg-gray-50 rounded">
                                <div className="font-medium">{selection.homeTeam} vs {selection.awayTeam}</div>
                                <div className="flex justify-between text-xs text-gray-500">
                                  <span>
                                    {selection.selection === "1" ? "Victoire " + selection.homeTeam :
                                    selection.selection === "2" ? "Victoire " + selection.awayTeam :
                                    "Match Nul"}
                                  </span>
                                  <span>Cote: {selection.odds.toFixed(2)}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                          
                          <div className="flex flex-wrap justify-between text-sm pt-2 border-t">
                            <div>
                              <span className="text-gray-500">Mise:</span> {coupon.stake.toLocaleString()} XAF
                            </div>
                            <div>
                              <span className="text-gray-500">Cote totale:</span> {coupon.totalOdds.toFixed(2)}
                            </div>
                            <div className="font-medium">
                              <span className="text-gray-500">Gain potentiel:</span> {(coupon.stake * coupon.totalOdds).toFixed(0)} XAF
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
