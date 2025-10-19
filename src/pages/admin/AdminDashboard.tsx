
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import AdminLayout from "@/components/admin/AdminLayout";
import { 
  Users, 
  Calendar, 
  DollarSign, 
  BarChart3,
  TrendingUp,
  TrendingDown,
  AlertTriangle
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';

// Sample data for charts
const userActivityData = [
  { name: 'Lun', inscriptions: 25, actifs: 120 },
  { name: 'Mar', inscriptions: 30, actifs: 132 },
  { name: 'Mer', inscriptions: 20, actifs: 145 },
  { name: 'Jeu', inscriptions: 27, actifs: 132 },
  { name: 'Ven', inscriptions: 35, actifs: 158 },
  { name: 'Sam', inscriptions: 42, actifs: 189 },
  { name: 'Dim', inscriptions: 38, actifs: 176 },
];

const betsByRegionData = [
  { name: 'Cameroun', paris: 2400 },
  { name: 'Gabon', paris: 1398 },
  { name: 'Congo', paris: 1800 },
  { name: 'Tchad', paris: 1200 },
  { name: 'RCA', paris: 900 },
];

const AdminDashboard = () => {
  // Summary stats for cards
  const summaryStats = [
    {
      title: "Utilisateurs",
      value: "4,281",
      change: "+12%",
      trend: "up",
      icon: <Users className="h-8 w-8" />
    },
    {
      title: "Événements Actifs",
      value: "349",
      change: "+24",
      trend: "up",
      icon: <Calendar className="h-8 w-8" />
    },
    {
      title: "Revenus (24h)",
      value: "12M XAF",
      change: "-5%",
      trend: "down",
      icon: <DollarSign className="h-8 w-8" />
    },
    {
      title: "Précision IA",
      value: "78%",
      change: "+2%",
      trend: "up",
      icon: <BarChart3 className="h-8 w-8" />
    },
  ];

  // Alerts for admin attention
  const alerts = [
    {
      id: 1,
      title: "Match reporté",
      description: "AS Vita Club vs TP Mazembe reporté en raison des conditions météorologiques",
      severity: "medium"
    },
    {
      id: 2,
      title: "Pics de transactions",
      description: "Volume anormal de paris sur Canon Yaoundé vs Coton Sport",
      severity: "high"
    },
    {
      id: 3,
      title: "Expiration de licence",
      description: "La licence au Tchad expire dans 14 jours",
      severity: "low"
    }
  ];

  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case 'high':
        return "border-l-4 border-red-500 bg-red-50";
      case 'medium':
        return "border-l-4 border-yellow-500 bg-yellow-50";
      case 'low':
        return "border-l-4 border-blue-500 bg-blue-50";
      default:
        return "";
    }
  };

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-3xl font-heading font-bold mb-2">Tableau de Bord</h1>
        <p className="text-gray-500">Bienvenue dans le panneau d'administration.</p>
      </div>
      
      {/* Summary Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {summaryStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
                <div className={`flex items-center mt-1 ${
                  stat.trend === "up" ? "text-green-600" : "text-red-600"
                }`}>
                  {stat.trend === "up" ? (
                    <TrendingUp className="h-4 w-4 mr-1" />
                  ) : (
                    <TrendingDown className="h-4 w-4 mr-1" />
                  )}
                  <span className="text-xs font-medium">{stat.change}</span>
                </div>
              </div>
              <div className="p-3 bg-gray-100 rounded-full">
                {stat.icon}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <CardHeader>
            <CardTitle>Activité des Utilisateurs (7 derniers jours)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={userActivityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="inscriptions" stroke="#1D5D3A" name="Nouvelles Inscriptions" />
                  <Line type="monotone" dataKey="actifs" stroke="#FFD700" name="Utilisateurs Actifs" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Paris par Région</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={betsByRegionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="paris" fill="#1D5D3A" name="Nombre de Paris" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Alerts Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <AlertTriangle className="h-5 w-5 mr-2 text-yellow-500" />
            Alertes à Traiter
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div 
                key={alert.id} 
                className={`p-3 rounded ${getSeverityStyles(alert.severity)}`}
              >
                <div className="font-medium">{alert.title}</div>
                <p className="text-sm text-gray-600">{alert.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </AdminLayout>
  );
};

export default AdminDashboard;
