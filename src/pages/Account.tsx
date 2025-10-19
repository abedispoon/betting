import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import {
  User,
  History,
  CreditCard,
  Settings,
  LogOut,
  Calendar,
  ChevronRight,
} from "lucide-react";
import BetHistory from "@/components/BetHistory";
import {
  me as apiMe,
  getBalance as apiGetBalance,
  getBetHistory as apiGetBetHistory,
  getTransactions as apiGetTransactions,
} from "@/services/dataService";
import MobileMoneyTransfer from "@/components/MobileMoneyTransfer";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface UserData {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  role: string;
  balance: {
    CDF: number;
    USD: number;
  };
}

// Matchs à venir (simulés)
type TeamOrString = { name: string } | string;
type MatchItem = {
  id: string;
  homeTeam: TeamOrString;
  awayTeam: TeamOrString;
  league: string;
  date: string;
  time: string;
};

const upcomingMatches: MatchItem[] = [
  {
    id: "match1",
    homeTeam: "Manchester City",
    awayTeam: "Arsenal",
    league: "Premier League",
    date: "2023-04-10",
    time: "15:00",
  },
  {
    id: "match2",
    homeTeam: "Real Madrid",
    awayTeam: "Barcelona",
    league: "La Liga",
    date: "2023-04-12",
    time: "20:45",
  },
  {
    id: "match3",
    homeTeam: "Bayern Munich",
    awayTeam: "Borussia Dortmund",
    league: "Bundesliga",
    date: "2023-04-15",
    time: "18:30",
  },
];

const getTeamName = (t: TeamOrString) =>
  typeof t === "string" ? t : (t as { name: string }).name;

export default function Account() {
  const [user, setUser] = useState<UserData | null>(null);
  type BetRecord = {
    id?: string;
    date?: string;
    time?: string;
    status?: string;
    stake?: number;
    potentialWin?: number;
    matches?: {
      teams?: string;
      prediction?: string;
      odds?: number;
      result?: string;
    }[];
  };
  type TransactionRecord = {
    id?: string;
    date?: string;
    amount?: number;
    type?: string;
    status?: string;
    description?: string;
  };
  const [bets, setBets] = useState<BetRecord[]>([]);
  const [transactions, setTransactions] = useState<TransactionRecord[]>([]);
  const [preferredCurrency, setPreferredCurrency] = useState<"CDF" | "USD">(
    "CDF"
  );
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    // Vérifier si l'utilisateur est connecté
    const currentUser = localStorage.getItem("currentUser");
    const token = localStorage.getItem("authToken");
    if (currentUser) {
      setUser(JSON.parse(currentUser));
    } else if (!token) {
      navigate("/login");
      return;
    }

    // Récupérer la devise préférée
    const storedCurrency = localStorage.getItem("preferredCurrency");
    if (
      storedCurrency &&
      (storedCurrency === "CDF" || storedCurrency === "USD")
    ) {
      setPreferredCurrency(storedCurrency as "CDF" | "USD");
    }

    // Fetch fresh data from API (me, balance, bet history, transactions)
    (async () => {
      if (!token) return;
      try {
        const meResp = (await apiMe(token)) as Record<string, unknown> | null;
        if (meResp && !("error" in meResp)) {
          // Try to normalise user shape into UserData
          const normalized: Partial<UserData> = {};
          const mr = meResp as Record<string, unknown>;
          normalized.id = String(
            mr["id"] ?? mr["user_id"] ?? mr["_id"] ?? mr["uid"] ?? ""
          );
          normalized.fullName = String(
            mr["fullName"] ??
              mr["full_name"] ??
              mr["name"] ??
              mr["username"] ??
              ""
          );
          normalized.email = String(mr["email"] ?? mr["mail"] ?? "");
          normalized.phone = mr["phone"]
            ? String(mr["phone"])
            : mr["phone_number"]
            ? String(mr["phone_number"])
            : undefined;
          normalized.role = String(mr["role"] ?? mr["user_role"] ?? "user");
          // balance may be a number or an object
          const balResp =
            meResp["balance"] ??
            (meResp["account"] as Record<string, unknown> | undefined)?.[
              "balance"
            ] ??
            null;
          if (typeof balResp === "number") {
            normalized.balance = { CDF: balResp, USD: 0 };
          } else if (balResp && typeof balResp === "object") {
            const br = balResp as Record<string, unknown>;
            normalized.balance = {
              CDF: Number((br.CDF ?? br.cdf ?? br.local ?? 0) as number),
              USD: Number((br.USD ?? br.usd ?? 0) as number),
            };
          } else {
            // fallback to previous local user balance if any
            const prev = currentUser ? JSON.parse(currentUser) : null;
            normalized.balance = prev?.balance ?? { CDF: 0, USD: 0 };
          }

          setUser(
            (u) => ({ ...(u ?? {}), ...(normalized as UserData) } as UserData)
          );
        }

        // balance endpoint (some backends return dedicated balance)
        try {
          const b = (await apiGetBalance(token)) as unknown;
          if (
            b &&
            typeof b === "object" &&
            (b as Record<string, unknown>)["error"] === "invalid token"
          ) {
            // token invalid -> force logout and redirect
            localStorage.removeItem("authToken");
            localStorage.removeItem("currentUser");
            navigate("/login");
            return;
          }
          const bb = b as Record<string, unknown> | null;
          const fb =
            bb?.["balance"] ??
            (bb?.["account"] as Record<string, unknown> | undefined)?.[
              "balance"
            ] ??
            null;
          if (fb !== null && fb !== undefined) {
            setUser(
              (u) =>
                ({
                  ...(u ?? {}),
                  balance: {
                    CDF: Number(fb ?? 0),
                    USD: Number((bb?.["USD"] ?? bb?.["usd"] ?? 0) as number),
                  },
                } as UserData)
            );
          }
        } catch (e) {
          console.debug("getBalance failed", e);
        }

        // bets
        try {
          const bh = (await apiGetBetHistory(token)) as unknown;
          if (
            bh &&
            typeof bh === "object" &&
            (bh as Record<string, unknown>)["error"] === "invalid token"
          ) {
            localStorage.removeItem("authToken");
            localStorage.removeItem("currentUser");
            navigate("/login");
            return;
          }
          if (Array.isArray(bh)) setBets(bh as BetRecord[]);
          else if (bh && typeof bh === "object") {
            const obj = bh as Record<string, unknown>;
            if (Array.isArray(obj["data"])) setBets(obj["data"] as BetRecord[]);
          }
        } catch (e) {
          console.debug("getBetHistory failed", e);
        }

        // transactions
        try {
          const tx = (await apiGetTransactions(token)) as unknown;
          if (
            tx &&
            typeof tx === "object" &&
            (tx as Record<string, unknown>)["error"] === "invalid token"
          ) {
            localStorage.removeItem("authToken");
            localStorage.removeItem("currentUser");
            navigate("/login");
            return;
          }
          if (Array.isArray(tx)) setTransactions(tx as TransactionRecord[]);
          else if (tx && typeof tx === "object") {
            const obj = tx as Record<string, unknown>;
            if (Array.isArray(obj["data"]))
              setTransactions(obj["data"] as TransactionRecord[]);
          }
        } catch (e) {
          console.debug("getTransactions failed", e);
        }
      } catch (err) {
        console.error("account fetch error", err);
      }
    })();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    toast({
      title: "Déconnexion réussie",
      description: "À bientôt sur Central Bet Africa!",
    });
    navigate("/");
  };

  const handleCurrencyChange = (currency: "CDF" | "USD") => {
    setPreferredCurrency(currency);
    localStorage.setItem("preferredCurrency", currency);
    toast({
      title: "Devise par défaut modifiée",
      description: `Vous utilisez maintenant le ${currency}`,
    });
  };

  const handleMatchClick = (matchId: string) => {
    navigate(`/match/${matchId}`);
  };

  if (!user) {
    return (
      <>
        <Navbar />
        <div className="container mx-auto py-10">
          <div className="flex justify-center items-center h-40">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container mx-auto py-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <div className="md:w-1/4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  Profil utilisateur
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-medium">{user.fullName}</h3>
                    <p className="text-sm text-gray-500">{user.email}</p>
                    {user.phone && (
                      <p className="text-sm text-gray-500">{user.phone}</p>
                    )}
                  </div>
                  <div className="pt-2 border-t">
                    <p className="text-sm font-medium">Solde</p>
                    <div className="space-y-1">
                      <p className="text-2xl font-bold text-primary">
                        {Number(user.balance?.CDF ?? 0).toLocaleString()} CDF
                      </p>
                      <p className="text-lg font-medium text-primary/70">
                        {Number(user.balance?.USD ?? 0).toLocaleString()} USD
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleLogout}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Déconnexion
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main content */}
          <div className="flex-1">
            <Tabs defaultValue="history">
              <TabsList className="w-full mb-6">
                <TabsTrigger value="history" className="flex-1">
                  <History className="mr-2 h-4 w-4" />
                  Historique des paris
                </TabsTrigger>
                <TabsTrigger value="matches" className="flex-1">
                  <Calendar className="mr-2 h-4 w-4" />
                  Mes matchs
                </TabsTrigger>
                <TabsTrigger value="transactions" className="flex-1">
                  <CreditCard className="mr-2 h-4 w-4" />
                  Transactions
                </TabsTrigger>
                <TabsTrigger value="wallet" className="flex-1">
                  <CreditCard className="mr-2 h-4 w-4" />
                  Portefeuille
                </TabsTrigger>
                <TabsTrigger value="settings" className="flex-1">
                  <Settings className="mr-2 h-4 w-4" />
                  Paramètres
                </TabsTrigger>
              </TabsList>

              <TabsContent value="history">
                <BetHistory history={bets} />
              </TabsContent>

              <TabsContent value="transactions">
                <Card>
                  <CardHeader>
                    <CardTitle>Transactions récentes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {transactions.length > 0 ? (
                      <div className="space-y-3">
                        {transactions.map((t) => (
                          <div
                            key={t.id}
                            className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                          >
                            <div>
                              <div className="font-medium">
                                {t.type ?? "Transaction"}
                              </div>
                              <div className="text-sm text-gray-500">
                                {t.date ?? "-"} — {t.description ?? ""}
                              </div>
                            </div>
                            <div className="text-right">
                              <div
                                className={`font-medium ${
                                  t.amount && t.amount > 0
                                    ? "text-green-600"
                                    : "text-red-600"
                                }`}
                              >
                                {Number(t.amount ?? 0).toLocaleString()}{" "}
                                {preferredCurrency}
                              </div>
                              <div className="text-xs text-gray-500">
                                {t.status ?? "-"}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-6 text-gray-500">
                        Aucune transaction trouvée.
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="matches">
                <Card>
                  <CardHeader>
                    <CardTitle>Matchs à suivre</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {upcomingMatches.length > 0 ? (
                      <div className="space-y-3">
                        {upcomingMatches.map((match) => (
                          <div
                            key={match.id}
                            className="flex justify-between items-center p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
                            onClick={() => handleMatchClick(match.id)}
                          >
                            <div>
                              <div className="font-medium">
                                {getTeamName(match.homeTeam)} vs{" "}
                                {getTeamName(match.awayTeam)}
                              </div>
                              <div className="text-sm text-gray-500">
                                {match.league} • {match.date}, {match.time}
                              </div>
                            </div>
                            <ChevronRight className="h-5 w-5 text-gray-400" />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-6 text-gray-500">
                        Aucun match à suivre pour le moment.
                      </div>
                    )}
                    <div className="mt-4">
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => navigate("/sports")}
                      >
                        Découvrir tous les matchs
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="wallet">
                <MobileMoneyTransfer
                  currentBalance={
                    preferredCurrency === "CDF"
                      ? Number(user.balance?.CDF ?? 0)
                      : Number(user.balance?.USD ?? 0)
                  }
                  currency={preferredCurrency}
                />
              </TabsContent>

              <TabsContent value="settings">
                <Card>
                  <CardHeader>
                    <CardTitle>Paramètres du compte</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div>
                        <h3 className="font-medium mb-4">Devise préférée</h3>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <Label htmlFor="currency-select">
                              Sélectionner votre devise par défaut
                            </Label>
                            <Select
                              value={preferredCurrency}
                              onValueChange={(value) =>
                                handleCurrencyChange(value as "CDF" | "USD")
                              }
                            >
                              <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Sélectionner une devise" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="CDF">
                                  Franc Congolais (CDF)
                                </SelectItem>
                                <SelectItem value="USD">
                                  Dollar Américain (USD)
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t">
                        <h3 className="font-medium mb-2">Limites de paris</h3>
                        <div className="flex justify-between items-center">
                          <span>Limite quotidienne</span>
                          <span className="font-medium">
                            {preferredCurrency === "CDF"
                              ? "50,000 CDF"
                              : "20 USD"}
                          </span>
                        </div>
                      </div>

                      <div className="pt-4 border-t">
                        <h3 className="font-medium mb-2">Notifications</h3>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Label htmlFor="email-notif">
                              Notifications par email
                            </Label>
                            <Switch id="email-notif" defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <Label htmlFor="sms-notif">
                              Notifications par SMS
                            </Label>
                            <Switch id="sms-notif" />
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t">
                        <Button
                          variant="outline"
                          className="w-full text-destructive hover:text-destructive"
                        >
                          Désactiver mon compte
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
