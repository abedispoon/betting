
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FeaturedEvents from "@/components/FeaturedEvents";
import BetSlip from "@/components/BetSlip";
import PredictionHighlight from "@/components/PredictionHighlight";
import PaymentMethods from "@/components/PaymentMethods";
import LeagueStatistics from "@/components/LeagueStatistics";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp } from "lucide-react";

interface BetSelection {
  id: string;
  homeTeam: string;
  awayTeam: string;
  selection: string;
  odds: number;
}

const Index = () => {
  const [betSelections, setBetSelections] = useState<BetSelection[]>([]);
  const [showBetSlip, setShowBetSlip] = useState(false);
  const [currency, setCurrency] = useState<"CDF" | "USD">("CDF");
  const navigate = useNavigate();
  
  useEffect(() => {
    // Récupérer les sélections de paris du localStorage
    const storedSelections = localStorage.getItem("betSlip");
    if (storedSelections) {
      setBetSelections(JSON.parse(storedSelections));
    }
    
    // Récupérer la devise préférée si elle existe
    const storedCurrency = localStorage.getItem("preferredCurrency");
    if (storedCurrency && (storedCurrency === "CDF" || storedCurrency === "USD")) {
      setCurrency(storedCurrency as "CDF" | "USD");
    }
  }, []);
  
  const handleAddToBetSlip = (selection: BetSelection) => {
    // Check if selection already exists
    const exists = betSelections.find(item => item.id === selection.id);
    
    let newSelections;
    if (exists) {
      // Replace the existing selection
      newSelections = betSelections.map(item => 
        item.id === selection.id ? selection : item
      );
    } else {
      // Add new selection
      newSelections = [...betSelections, selection];
    }
    
    // Update state and localStorage
    setBetSelections(newSelections);
    localStorage.setItem("betSlip", JSON.stringify(newSelections));
    
    // Show bet slip when adding selections
    if (!showBetSlip) {
      setShowBetSlip(true);
    }
  };
  
  const handleRemoveSelection = (id: string) => {
    const newSelections = betSelections.filter(item => item.id !== id);
    setBetSelections(newSelections);
    localStorage.setItem("betSlip", JSON.stringify(newSelections));
  };
  
  const handleClearAll = () => {
    setBetSelections([]);
    localStorage.setItem("betSlip", JSON.stringify([]));
  };

  return (
    <>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        
        <main className="container mx-auto px-4 py-6 flex-grow">
          {/* Hero Banner */}
          <div className="relative rounded-lg overflow-hidden mb-8">
            <div className="bg-gradient-to-r from-primary to-primary/70 text-white p-8 md:p-12">
              <div className="max-w-md">
                <h1 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                  Bienvenue sur Central Bet Africa
                </h1>
                <p className="text-lg mb-6">
                  La première plateforme de paris sportifs adaptée à l'Afrique Centrale.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    size="lg" 
                    className="bg-secondary text-black hover:bg-secondary/90"
                    onClick={() => navigate("/signup")}
                  >
                    S'inscrire
                  </Button>
                  <Button 
                    size="lg" 
                    variant="secondary" 
                    className="bg-gray-700 text-white hover:bg-gray-800"
                    onClick={() => navigate("/about")}
                  >
                    En savoir plus
                  </Button>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Main content - 2/3 width on desktop */}
            <div className="lg:w-2/3">
              <FeaturedEvents onAddToBetSlip={handleAddToBetSlip} currency={currency} />
              <PredictionHighlight />
              <LeagueStatistics />
              <PaymentMethods />
            </div>
            
            {/* Sidebar - 1/3 width on desktop */}
            <div className="lg:w-1/3">
              {/* Desktop bet slip */}
              <div className="hidden lg:block sticky top-20">
                <BetSlip 
                  selections={betSelections}
                  onRemoveSelection={handleRemoveSelection}
                  onClearAll={handleClearAll}
                  currency={currency}
                />
                <Button 
                  variant="outline" 
                  className="mt-4 w-full"
                  onClick={() => navigate("/betslip")}
                >
                  Voir tous mes coupons
                </Button>
              </div>
              
              {/* Mobile bet slip toggle */}
              <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40">
                {showBetSlip && (
                  <div className="p-4 bg-white border-t shadow-lg">
                    <BetSlip 
                      selections={betSelections}
                      onRemoveSelection={handleRemoveSelection}
                      onClearAll={handleClearAll}
                      currency={currency}
                    />
                    <Button 
                      variant="outline" 
                      className="mt-2 w-full"
                      onClick={() => navigate("/betslip")}
                    >
                      Voir tous mes coupons
                    </Button>
                  </div>
                )}
                
                <Button 
                  onClick={() => setShowBetSlip(!showBetSlip)}
                  className="w-full rounded-none flex items-center justify-center gap-2"
                >
                  Coupon de Paris ({betSelections.length})
                  {showBetSlip ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default Index;
