
import React from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  DollarSign, 
  TrendingUp, 
  TrendingDown,
  Download
} from "lucide-react";

const AdminFinances = () => {
  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold mb-6">Gestion Financière</h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Revenus du mois</CardDescription>
              <CardTitle className="text-2xl flex items-center">
                15,240,500 XAF
                <span className="text-green-500 text-sm ml-2 flex items-center">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  +12%
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                +2,540,320 XAF depuis le mois dernier
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Paiements aux utilisateurs</CardDescription>
              <CardTitle className="text-2xl flex items-center">
                9,876,200 XAF
                <span className="text-red-500 text-sm ml-2 flex items-center">
                  <TrendingDown className="h-4 w-4 mr-1" />
                  -5%
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                -525,300 XAF depuis le mois dernier
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Marge brute</CardDescription>
              <CardTitle className="text-2xl flex items-center">
                5,364,300 XAF
                <span className="text-green-500 text-sm ml-2 flex items-center">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  +28%
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                +1,152,500 XAF depuis le mois dernier
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Nouveaux dépôts</CardDescription>
              <CardTitle className="text-2xl">232</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                +18 depuis le mois dernier
              </p>
            </CardContent>
          </Card>
        </div>
        
        <Tabs defaultValue="transactions" className="mb-8">
          <TabsList className="mb-4">
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="deposits">Dépôts</TabsTrigger>
            <TabsTrigger value="withdrawals">Retraits</TabsTrigger>
            <TabsTrigger value="reports">Rapports</TabsTrigger>
          </TabsList>
          
          <TabsContent value="transactions">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>Dernières transactions</CardTitle>
                  <CardDescription>Historique des transactions récentes</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="flex items-center">
                  <Download className="h-4 w-4 mr-2" />
                  Exporter
                </Button>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Utilisateur</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead className="text-right">Montant</TableHead>
                        <TableHead>Statut</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell className="font-medium">#TR-7845</TableCell>
                        <TableCell>Jean Dupont</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <ArrowDownLeft className="mr-2 h-4 w-4 text-green-500" />
                            Dépôt
                          </div>
                        </TableCell>
                        <TableCell>04/04/2025 10:23</TableCell>
                        <TableCell className="text-right font-medium text-green-600">+25,000 XAF</TableCell>
                        <TableCell><Badge className="bg-green-100 text-green-800">Succès</Badge></TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">#TR-7844</TableCell>
                        <TableCell>Marie Koné</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <ArrowUpRight className="mr-2 h-4 w-4 text-red-500" />
                            Retrait
                          </div>
                        </TableCell>
                        <TableCell>04/04/2025 09:45</TableCell>
                        <TableCell className="text-right font-medium text-red-600">-10,000 XAF</TableCell>
                        <TableCell><Badge className="bg-blue-100 text-blue-800">En cours</Badge></TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">#TR-7843</TableCell>
                        <TableCell>Ibrahim Sanogo</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <DollarSign className="mr-2 h-4 w-4 text-blue-500" />
                            Gain de pari
                          </div>
                        </TableCell>
                        <TableCell>04/04/2025 08:12</TableCell>
                        <TableCell className="text-right font-medium text-green-600">+15,750 XAF</TableCell>
                        <TableCell><Badge className="bg-green-100 text-green-800">Succès</Badge></TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell className="font-medium">#TR-7842</TableCell>
                        <TableCell>Sophie Mbala</TableCell>
                        <TableCell>
                          <div className="flex items-center">
                            <ArrowDownLeft className="mr-2 h-4 w-4 text-green-500" />
                            Dépôt
                          </div>
                        </TableCell>
                        <TableCell>03/04/2025 22:34</TableCell>
                        <TableCell className="text-right font-medium text-green-600">+5,000 XAF</TableCell>
                        <TableCell><Badge className="bg-red-100 text-red-800">Échoué</Badge></TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="deposits">
            <Card>
              <CardHeader>
                <CardTitle>Historique des dépôts</CardTitle>
                <CardDescription>Tous les dépôts effectués sur la plateforme</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-center py-8">Contenu des dépôts à implémenter</p>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="withdrawals">
            <Card>
              <CardHeader>
                <CardTitle>Historique des retraits</CardTitle>
                <CardDescription>Tous les retraits effectués sur la plateforme</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-center py-8">Contenu des retraits à implémenter</p>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle>Rapports financiers</CardTitle>
                <CardDescription>Synthèse des performances financières</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-center py-8">Rapports financiers à implémenter</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
};

export default AdminFinances;
