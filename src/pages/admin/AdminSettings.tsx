
import React from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Save, RefreshCw } from "lucide-react";

const AdminSettings = () => {
  return (
    <AdminLayout>
      <div>
        <h1 className="text-3xl font-bold mb-6">Paramètres</h1>
        
        <Tabs defaultValue="general" className="mb-8">
          <TabsList className="mb-4">
            <TabsTrigger value="general">Général</TabsTrigger>
            <TabsTrigger value="payments">Paiements</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="security">Sécurité</TabsTrigger>
            <TabsTrigger value="api">API</TabsTrigger>
          </TabsList>
          
          <TabsContent value="general">
            <Card>
              <CardHeader>
                <CardTitle>Paramètres généraux</CardTitle>
                <CardDescription>Configurez les paramètres généraux de la plateforme</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="platform-name">Nom de la plateforme</Label>
                  <Input id="platform-name" defaultValue="Central Bet Africa" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="platform-description">Description</Label>
                  <Textarea 
                    id="platform-description" 
                    defaultValue="La première plateforme de paris sportifs adaptée à l'Afrique Centrale."
                    rows={3}
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="default-currency">Devise par défaut</Label>
                  <Select defaultValue="CDF">
                    <SelectTrigger id="default-currency">
                      <SelectValue placeholder="Sélectionnez une devise" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CDF">Franc Congolais (CDF)</SelectItem>
                      <SelectItem value="USD">Dollar Américain (USD)</SelectItem>
                      <SelectItem value="EUR">Euro (EUR)</SelectItem>
                      <SelectItem value="XAF">Franc CFA (XAF)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="time-zone">Fuseau horaire</Label>
                  <Select defaultValue="UTC+1">
                    <SelectTrigger id="time-zone">
                      <SelectValue placeholder="Sélectionnez un fuseau horaire" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UTC">UTC</SelectItem>
                      <SelectItem value="UTC+1">UTC+1 (Europe de l'Ouest)</SelectItem>
                      <SelectItem value="UTC+2">UTC+2 (Europe de l'Est)</SelectItem>
                      <SelectItem value="UTC+3">UTC+3 (Afrique de l'Est)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <Separator />
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="maintenance-mode">Mode maintenance</Label>
                    <p className="text-sm text-gray-500">Activer le mode maintenance sur le site</p>
                  </div>
                  <Switch id="maintenance-mode" />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="registration-enabled">Inscriptions</Label>
                    <p className="text-sm text-gray-500">Autoriser les nouvelles inscriptions</p>
                  </div>
                  <Switch id="registration-enabled" defaultChecked />
                </div>
              </CardContent>
              <CardFooter>
                <Button className="ml-auto">
                  <Save className="mr-2 h-4 w-4" />
                  Enregistrer les modifications
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
          
          <TabsContent value="payments">
            <Card>
              <CardHeader>
                <CardTitle>Paramètres de paiement</CardTitle>
                <CardDescription>Configurez les méthodes et options de paiement</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label>Méthodes de paiement actives</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-center">
                            <div className="font-medium">Mobile Money</div>
                            <Switch defaultChecked />
                          </div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-center">
                            <div className="font-medium">Carte bancaire</div>
                            <Switch defaultChecked />
                          </div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-center">
                            <div className="font-medium">Virement bancaire</div>
                            <Switch />
                          </div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-center">
                            <div className="font-medium">PayPal</div>
                            <Switch />
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-2">
                    <Label>Configuration Mobile Money</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="mm-api-key">Clé API</Label>
                        <Input id="mm-api-key" type="password" value="••••••••••••••••" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="mm-merchant-id">ID Marchand</Label>
                        <Input id="mm-merchant-id" value="MM28934567" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="mm-callback-url">URL de callback</Label>
                        <Input id="mm-callback-url" value="https://centralbet.africa/api/payments/callback" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="mm-timeout">Délai d'expiration (minutes)</Label>
                        <Input id="mm-timeout" type="number" defaultValue="15" />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="mr-2">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Tester la connexion
                </Button>
                <Button>
                  <Save className="mr-2 h-4 w-4" />
                  Enregistrer les modifications
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
          
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Paramètres de notification</CardTitle>
                <CardDescription>Configurez les notifications envoyées aux utilisateurs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label>Notifications par email</Label>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label htmlFor="email-welcome">Message de bienvenue</Label>
                          <p className="text-sm text-gray-500">Envoyer un email lors de l'inscription</p>
                        </div>
                        <Switch id="email-welcome" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label htmlFor="email-deposit">Dépôt réussi</Label>
                          <p className="text-sm text-gray-500">Envoyer un email après un dépôt</p>
                        </div>
                        <Switch id="email-deposit" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label htmlFor="email-withdrawal">Demande de retrait</Label>
                          <p className="text-sm text-gray-500">Envoyer un email lors d'une demande de retrait</p>
                        </div>
                        <Switch id="email-withdrawal" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label htmlFor="email-bet-win">Gain de pari</Label>
                          <p className="text-sm text-gray-500">Envoyer un email lors d'un gain</p>
                        </div>
                        <Switch id="email-bet-win" />
                      </div>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  <div className="space-y-2">
                    <Label>Notifications push</Label>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label htmlFor="push-match-start">Début de match</Label>
                          <p className="text-sm text-gray-500">Envoyer une notification au début d'un match sur lequel l'utilisateur a parié</p>
                        </div>
                        <Switch id="push-match-start" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label htmlFor="push-bet-result">Résultat de pari</Label>
                          <p className="text-sm text-gray-500">Envoyer une notification à la fin d'un match sur lequel l'utilisateur a parié</p>
                        </div>
                        <Switch id="push-bet-result" defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label htmlFor="push-promo">Promotions</Label>
                          <p className="text-sm text-gray-500">Envoyer une notification pour les nouvelles promotions</p>
                        </div>
                        <Switch id="push-promo" />
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="ml-auto">
                  <Save className="mr-2 h-4 w-4" />
                  Enregistrer les modifications
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
          
          <TabsContent value="security">
            <Card>
              <CardHeader>
                <CardTitle>Paramètres de sécurité</CardTitle>
                <CardDescription>Configurez les paramètres de sécurité de la plateforme</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-center py-8">Paramètres de sécurité à implémenter</p>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="api">
            <Card>
              <CardHeader>
                <CardTitle>Paramètres API</CardTitle>
                <CardDescription>Configurez les paramètres d'intégration API</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-center py-8">Paramètres API à implémenter</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;
