import React, { useState } from "react";
import { Link } from "react-router-dom";
import { SlotMachineDemo } from "../Casino";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { casinoSpin } from "@/services/dataService";

export default function SlotsPage() {
  const { toast } = useToast();
  const [bet, setBet] = useState<number>(100);
  const [symbols, setSymbols] = useState<string[]>(["-","-","-"]);
  const [payout, setPayout] = useState<number>(0);
  const [balance, setBalance] = useState<string | null>(
    typeof window !== "undefined" ? localStorage.getItem("currentBalance") : null
  );

  const onSpin = async () => {
    const token = localStorage.getItem("authToken");
    if (!token) {
      toast({ title: "Non authentifié", description: "Connectez-vous d'abord", variant: "destructive" });
      return;
    }
    const resp = await casinoSpin(token, "simple-3-reel", bet);
    if (resp.error) {
      toast({ title: "Erreur de spin", description: resp.error, variant: "destructive" });
      return;
    }
    const s = resp.result?.symbols || ["?","?","?"];
    setSymbols(s);
    setPayout(resp.result?.payout || 0);
    if (typeof resp.balance === "number") {
      const b = String(resp.balance);
      setBalance(b);
      localStorage.setItem("currentBalance", b);
    }
  };

  return (
    <main className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Machines à sous</h1>
        <Link to="/casino" className="text-primary">
          Retour
        </Link>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <h2 className="font-semibold mb-2">Démo locale</h2>
          <SlotMachineDemo />
        </div>
        <div>
          <h2 className="font-semibold mb-2">Spin réel (backend)</h2>
          <div className="flex items-center gap-2 mb-3">
            <label>Mise</label>
            <Input
              type="number"
              value={bet}
              onChange={(e) => setBet(Number(e.target.value || 0))}
              className="w-32"
            />
            <Button onClick={onSpin}>Spin</Button>
          </div>
          <div className="flex items-center gap-4 mb-3 text-2xl">
            {symbols.map((s, i) => (
              <div key={i} className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded">
                {s}
              </div>
            ))}
          </div>
          <div className="mb-1">Gain: <strong>{payout}</strong></div>
          <div>Solde: <strong>{balance ?? '-'}</strong></div>
        </div>
      </div>
    </main>
  );
}
