
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { Shield, Trophy, Users, Smartphone, CreditCard, Banknote, Award, Target, BarChart3 } from "lucide-react";

export default function About() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <div className="container mx-auto py-6">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">À Propos de Central Bet Africa</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Première plateforme de paris sportifs conçue spécifiquement pour l'Afrique Centrale, combinant technologies modernes et réalités locales.
          </p>
        </div>
        
        {/* Notre Mission */}
        <div className="mb-16">
          <h2 className="text-3xl font-heading font-bold mb-6 text-center">Notre Mission</h2>
          <div className="bg-primary/10 p-8 rounded-lg">
            <p className="text-lg text-center">
              Offrir une expérience de paris sportifs de classe mondiale adaptée aux spécificités et aux besoins de l'Afrique Centrale, en intégrant les méthodes de paiement locales, les devises régionales et en mettant en valeur les compétitions et équipes africaines.
            </p>
          </div>
        </div>
        
        {/* Nos Avantages */}
        <div className="mb-16">
          <h2 className="text-3xl font-heading font-bold mb-8 text-center">Nos Avantages</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="bg-primary/10 p-4 rounded-full mb-4">
                  <Trophy className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-medium mb-2">Ligues Locales</h3>
                <p className="text-gray-600">
                  Couverture complète des ligues africaines avec des statistiques détaillées et des cotes compétitives.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="bg-primary/10 p-4 rounded-full mb-4">
                  <Smartphone className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-medium mb-2">Paiement Mobile</h3>
                <p className="text-gray-600">
                  Intégration avec tous les principaux services de Mobile Money pour des transactions rapides et sécurisées.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 flex flex-col items-center text-center">
                <div className="bg-primary/10 p-4 rounded-full mb-4">
                  <BarChart3 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-medium mb-2">IA Prédictive</h3>
                <p className="text-gray-600">
                  Système d'intelligence artificielle entraîné sur des données africaines pour des prédictions pertinentes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
        
        {/* Fonctionnalités */}
        <div className="mb-16">
          <h2 className="text-3xl font-heading font-bold mb-8 text-center">Fonctionnalités Principales</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex items-start gap-4">
              <div className="bg-secondary/20 p-3 rounded-full">
                <Award className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <h3 className="text-xl font-medium mb-2">Paris sur les Compétitions Locales et Internationales</h3>
                <p className="text-gray-600">
                  Placez des paris sur les ligues africaines ainsi que sur les championnats internationaux avec des cotes avantageuses.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-secondary/20 p-3 rounded-full">
                <Target className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <h3 className="text-xl font-medium mb-2">Prédictions IA Avancées</h3>
                <p className="text-gray-600">
                  Bénéficiez d'analyses prédictives basées sur l'IA pour éclairer vos choix de paris.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-secondary/20 p-3 rounded-full">
                <Users className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <h3 className="text-xl font-medium mb-2">Communauté de Parieurs</h3>
                <p className="text-gray-600">
                  Rejoignez une communauté passionnée et partagez vos stratégies avec d'autres parieurs de votre région.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-secondary/20 p-3 rounded-full">
                <Banknote className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <h3 className="text-xl font-medium mb-2">Multiples Options de Paiement</h3>
                <p className="text-gray-600">
                  Déposez et retirez facilement vos gains via Mobile Money, cartes bancaires ou cartes prépayées.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Sécurité et Transparence */}
        <div className="mb-16">
          <h2 className="text-3xl font-heading font-bold mb-6 text-center">Sécurité et Transparence</h2>
          
          <div className="bg-gray-50 p-8 rounded-lg flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-1/3 flex justify-center">
              <Shield className="h-32 w-32 text-primary" />
            </div>
            <div className="md:w-2/3">
              <p className="text-lg mb-4">
                Chez Central Bet Africa, nous accordons la plus haute importance à la sécurité de vos données et de vos transactions. Notre plateforme utilise un chiffrement de pointe pour protéger vos informations personnelles et financières.
              </p>
              <p className="text-lg mb-4">
                Nous sommes également engagés dans la promotion du jeu responsable. Tous nos utilisateurs peuvent définir des limites de dépôt et de pari, et nous fournissons des outils d'auto-exclusion pour ceux qui en ont besoin.
              </p>
              <p className="text-lg">
                Notre licence d'exploitation est conforme à toutes les réglementations locales et internationales en matière de jeux d'argent.
              </p>
            </div>
          </div>
        </div>
        
        {/* CTA */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-heading font-bold mb-4">Prêt à Commencer?</h2>
          <p className="text-xl mb-8">
            Rejoignez des milliers de parieurs en Afrique Centrale et découvrez une nouvelle façon de vivre votre passion du sport.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button size="lg" onClick={() => navigate("/signup")}>
              S'inscrire Maintenant
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate("/")}>
              Explorer la Plateforme
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
