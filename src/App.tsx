import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Public pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Account from "./pages/Account";
import Statistics from "./pages/Statistics";
import Predictions from "./pages/Predictions";
import PredictionDetails from "./pages/PredictionDetails";
import MatchDetail from "./pages/MatchDetail";
import MatchLive from "./pages/MatchLive";
import SearchPage from "./pages/SearchPage";
import About from "./pages/About";
import BetSlipPage from "./pages/BetSlipPage";
import LiveSports from "./pages/LiveSports";
import Sports from "./pages/Sports";
import Casino from "./pages/Casino";
import { CasinoModule } from "./modules/CasinoModule";
import CoinPage from "./pages/casino/Coin";
import DicePage from "./pages/casino/Dice";
import SlotsPage from "./pages/casino/Slots";
import RoulettePage from "./pages/casino/Roulette";
import CrapsPage from "./pages/casino/Craps";
import SicBoPage from "./pages/casino/SicBo";
import BlackjackPage from "./pages/casino/Blackjack";
import Poker5Page from "./pages/casino/Poker5";

// Admin pages
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminEvents from "./pages/admin/AdminEvents";
import AdminFinances from "./pages/admin/AdminFinances";
import AdminStatistics from "./pages/admin/AdminStatistics";
import AdminSupport from "./pages/admin/AdminSupport";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminNotFound from "./pages/admin/AdminNotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/account" element={<Account />} />
          <Route path="/statistics" element={<Statistics />} />
          <Route path="/predictions" element={<Predictions />} />
          <Route path="/prediction/:id" element={<PredictionDetails />} />
          <Route path="/match/:id" element={<MatchDetail />} />
          <Route path="/live/:id" element={<MatchLive />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/betslip" element={<BetSlipPage />} />
          <Route path="/live" element={<LiveSports />} />
          <Route path="/sports" element={<Sports />} />
          <Route
            path="/casino"
            element={
              <CasinoModule>
                <Casino />
              </CasinoModule>
            }
          />
          <Route
            path="/casino/coin"
            element={
              <CasinoModule>
                <CoinPage />
              </CasinoModule>
            }
          />
          <Route
            path="/casino/dice"
            element={
              <CasinoModule>
                <DicePage />
              </CasinoModule>
            }
          />
          <Route
            path="/casino/slots"
            element={
              <CasinoModule>
                <SlotsPage />
              </CasinoModule>
            }
          />
          <Route
            path="/casino/roulette"
            element={
              <CasinoModule>
                <RoulettePage />
              </CasinoModule>
            }
          />
          <Route
            path="/casino/craps"
            element={
              <CasinoModule>
                <CrapsPage />
              </CasinoModule>
            }
          />
          <Route
            path="/casino/sicbo"
            element={
              <CasinoModule>
                <SicBoPage />
              </CasinoModule>
            }
          />
          <Route
            path="/casino/blackjack"
            element={
              <CasinoModule>
                <BlackjackPage />
              </CasinoModule>
            }
          />
          <Route
            path="/casino/poker5"
            element={
              <CasinoModule>
                <Poker5Page />
              </CasinoModule>
            }
          />

          {/* Admin routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<AdminUsers />} />
          <Route path="/admin/events" element={<AdminEvents />} />
          <Route path="/admin/finances" element={<AdminFinances />} />
          <Route path="/admin/statistics" element={<AdminStatistics />} />
          <Route path="/admin/support" element={<AdminSupport />} />
          <Route path="/admin/settings" element={<AdminSettings />} />
          <Route path="/admin/*" element={<AdminNotFound />} />

          {/* Catch all route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
