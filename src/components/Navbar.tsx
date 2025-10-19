import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Menu,
  User,
  X,
  LogIn,
  BarChart3,
  Home,
  PlusCircle,
  Settings,
  Search,
} from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useToast } from "@/hooks/use-toast";
import { getBalance } from "@/services/dataService";

type User = {
  id?: string;
  name?: string;
  email?: string;
  role?: string;
};

export const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  // Vérifier si l'utilisateur est connecté au chargement
  useEffect(() => {
    const currentUser = localStorage.getItem("currentUser");
    const token = localStorage.getItem("authToken");
    if (currentUser) {
      setIsLoggedIn(true);
      setUser(JSON.parse(currentUser) as User);
      if (token) {
        // fetch balance
        (async () => {
          try {
            const b = await getBalance(token);
            if (!(b as any).error) {
              // some APIs return { balance: number } or full object
              const bal = (b as any).balance ?? (b as any).account?.balance ?? null;
              if (bal !== null) localStorage.setItem('currentBalance', String(bal));
            }
          } catch (e) {
            console.debug('balance fetch failed', e);
          }
        })();
      }
    }
  }, []);

  const handleLogin = () => {
    navigate("/login");
  };

  const handleSignup = () => {
    navigate("/signup");
  };

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("authToken");
    localStorage.removeItem("currentBalance");
    setIsLoggedIn(false);
    setUser(null);

    toast({
      title: "Déconnecté",
      description: "À bientôt sur Central Bet Africa!",
    });

    navigate("/");
  };

  const handleLearnMore = () => {
    navigate("/about");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="flex h-16 items-center px-4 sm:px-6">
        <div className="mr-4 flex">
          <Link to="/" className="flex items-center space-x-2">
            <span className="font-heading font-bold text-xl text-primary">
              CENTRAL<span className="text-secondary">BET</span>
            </span>
          </Link>
        </div>

        <div className="hidden md:flex items-center space-x-4 lg:space-x-6 mx-6">
          <Link
            to="/"
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Accueil
          </Link>
          <Link
            to="/casino"
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Casino en ligne
          </Link>
          <Link
            to="/sports"
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Sports
          </Link>
          <Link
            to="/live"
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            En Direct
          </Link>
          <Link
            to="/predictions"
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Prédictions IA
          </Link>
          <Link
            to="/statistics"
            className="text-sm font-medium transition-colors hover:text-primary"
          >
            Statistiques
          </Link>
        </div>

        <div className="ml-auto flex items-center space-x-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/search")}
            className="hidden md:flex"
          >
            <Search className="h-5 w-5" />
          </Button>

          {!isLoggedIn ? (
            <>
              <Button
                variant="outline"
                onClick={handleLogin}
                className="hidden md:flex"
              >
                <LogIn className="mr-2 h-4 w-4" />
                Connexion
              </Button>
              <Button onClick={handleSignup} className="hidden md:flex">
                <PlusCircle className="mr-2 h-4 w-4" />
                Inscription
              </Button>
            </>
          ) : (
            <>
              <Link to="/account">
                <Button variant="ghost" size="icon" className="rounded-full">
                  <User className="h-5 w-5" />
                </Button>
              </Link>
              <Button
                variant="outline"
                onClick={handleLogout}
                className="hidden md:flex"
              >
                Déconnexion
              </Button>
              {user?.role === "admin" && (
                <Button
                  variant="secondary"
                  onClick={() => navigate("/admin")}
                  className="hidden md:flex"
                >
                  <Settings className="mr-2 h-4 w-4" />
                  Admin
                </Button>
              )}
            </>
          )}

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col h-full">
                <div className="flex flex-col gap-4 py-4">
                  <Link
                    to="/"
                    className="flex items-center gap-2 px-2 py-1 hover:bg-muted rounded-md"
                  >
                    <Home className="h-5 w-5" />
                    <span>Accueil</span>
                  </Link>
                  <Link
                    to="/sports"
                    className="flex items-center gap-2 px-2 py-1 hover:bg-muted rounded-md"
                  >
                    <BarChart3 className="h-5 w-5" />
                    <span>Sports</span>
                  </Link>
                  <Link
                    to="/live"
                    className="flex items-center gap-2 px-2 py-1 hover:bg-muted rounded-md"
                  >
                    <span className="h-5 w-5 flex items-center justify-center text-accent">
                      •
                    </span>
                    <span>En Direct</span>
                  </Link>
                  <Link
                    to="/predictions"
                    className="flex items-center gap-2 px-2 py-1 hover:bg-muted rounded-md"
                  >
                    <Settings className="h-5 w-5" />
                    <span>Prédictions IA</span>
                  </Link>
                  <Link
                    to="/casino"
                    className="flex items-center gap-2 px-2 py-1 hover:bg-muted rounded-md"
                  >
                    <Home className="h-5 w-5" />
                    <span>Casino en ligne</span>
                  </Link>
                  <Link
                    to="/statistics"
                    className="flex items-center gap-2 px-2 py-1 hover:bg-muted rounded-md"
                  >
                    <BarChart3 className="h-5 w-5" />
                    <span>Statistiques</span>
                  </Link>
                  <Link
                    to="/search"
                    className="flex items-center gap-2 px-2 py-1 hover:bg-muted rounded-md"
                  >
                    <Search className="h-5 w-5" />
                    <span>Recherche</span>
                  </Link>
                </div>
                <div className="mt-auto">
                  {!isLoggedIn ? (
                    <div className="flex flex-col gap-2">
                      <Button onClick={handleLogin} className="w-full">
                        <LogIn className="mr-2 h-4 w-4" />
                        Connexion
                      </Button>
                      <Button
                        variant="outline"
                        onClick={handleSignup}
                        className="w-full"
                      >
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Inscription
                      </Button>
                      <Button
                        variant="link"
                        onClick={handleLearnMore}
                        className="w-full"
                      >
                        En savoir plus
                      </Button>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2">
                      <Button
                        variant="outline"
                        onClick={() => navigate("/account")}
                        className="w-full"
                      >
                        <User className="mr-2 h-4 w-4" />
                        Mon Compte
                      </Button>
                      {user?.role === "admin" && (
                        <Button
                          variant="secondary"
                          onClick={() => navigate("/admin")}
                          className="w-full"
                        >
                          <Settings className="mr-2 h-4 w-4" />
                          Admin
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        onClick={handleLogout}
                        className="w-full"
                      >
                        Déconnexion
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
