
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Phone, CreditCard, Smartphone, ShieldCheck } from "lucide-react";

export const PaymentMethods = () => {
  const paymentOptions = [
    {
      icon: <Phone className="h-8 w-8 text-orange-500" />,
      title: "Orange Money",
      description: "Dépôt et retrait rapide via votre compte Orange Money"
    },
    {
      icon: <Smartphone className="h-8 w-8 text-yellow-500" />,
      title: "MTN Mobile Money",
      description: "Transferts sécurisés via MTN Mobile Money"
    },
    {
      icon: <CreditCard className="h-8 w-8 text-blue-500" />,
      title: "Cartes Prépayées",
      description: "Utilisez nos cartes prépayées disponibles chez nos revendeurs"
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-green-500" />,
      title: "Paiements Sécurisés",
      description: "Toutes les transactions sont chiffrées et protégées"
    }
  ];

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-heading font-bold mb-4">Moyens de Paiement</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {paymentOptions.map((option, index) => (
          <Card key={index} className="border border-gray-100">
            <CardHeader className="pb-2 pt-4">
              <div className="mb-2">{option.icon}</div>
              <CardTitle className="text-base">{option.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">{option.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PaymentMethods;
