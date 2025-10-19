
import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  DollarSign, 
  BarChart3,
  MessageSquare,
  Settings,
  LogOut
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

export const AdminSidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const navItems = [
    {
      icon: <LayoutDashboard className="h-5 w-5" />,
      label: "Tableau de bord",
      href: "/admin"
    },
    {
      icon: <Users className="h-5 w-5" />,
      label: "Utilisateurs",
      href: "/admin/users"
    },
    {
      icon: <Calendar className="h-5 w-5" />,
      label: "Événements",
      href: "/admin/events"
    },
    {
      icon: <DollarSign className="h-5 w-5" />,
      label: "Finances",
      href: "/admin/finances"
    },
    {
      icon: <BarChart3 className="h-5 w-5" />,
      label: "Statistiques",
      href: "/admin/statistics"
    },
    {
      icon: <MessageSquare className="h-5 w-5" />,
      label: "Support",
      href: "/admin/support"
    },
    {
      icon: <Settings className="h-5 w-5" />,
      label: "Paramètres",
      href: "/admin/settings"
    }
  ];

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    toast({
      title: "Déconnexion réussie",
      description: "Vous avez été déconnecté avec succès"
    });
    navigate("/");
  };

  return (
    <div className="bg-primary text-white w-full md:w-64 flex-shrink-0 min-h-screen">
      <div className="p-4 flex items-center justify-center md:justify-start">
        <Link to="/admin" className="font-heading font-bold text-xl">
          ADMIN<span className="text-secondary">PANEL</span>
        </Link>
      </div>
      
      <Separator className="bg-white/10" />
      
      <nav className="p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link to={item.href}>
                <Button
                  variant="ghost"
                  className={`w-full justify-start ${
                    location.pathname === item.href
                      ? "bg-white/10 hover:bg-white/20"
                      : "hover:bg-white/10"
                  }`}
                >
                  {item.icon}
                  <span className="ml-2">{item.label}</span>
                </Button>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 mt-auto">
        <Separator className="bg-white/10 mb-4" />
        <Button variant="ghost" className="w-full justify-start hover:bg-white/10" onClick={handleLogout}>
          <LogOut className="h-5 w-5" />
          <span className="ml-2">Déconnexion</span>
        </Button>
      </div>
    </div>
  );
};

export default AdminSidebar;
