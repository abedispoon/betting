
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const formSchema = z.object({
  fullName: z.string().min(2, { message: "Le nom doit contenir au moins 2 caractères" }),
  email: z.string().email({ message: "Veuillez entrer un email valide" }),
  phone: z.string().min(8, { message: "Numéro de téléphone invalide" }),
  password: z.string().min(6, { message: "Le mot de passe doit contenir au moins 6 caractères" }),
});

export default function SignUp() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      password: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    // Simuler une requête API
    setTimeout(() => {
      // Stocker les données utilisateur dans le localStorage (pour la démo)
      localStorage.setItem("user", JSON.stringify({
        id: "user_" + Date.now(),
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        role: "user",
        balance: 5000,
      }));
      
      // Aussi définir l'utilisateur comme connecté
      localStorage.setItem("currentUser", JSON.stringify({
        id: "user_" + Date.now(),
        fullName: values.fullName,
        email: values.email,
        phone: values.phone,
        role: "user",
        balance: 5000,
      }));
      
      toast({
        title: "Compte créé avec succès",
        description: "Bienvenue sur Central Bet Africa!",
      });
      
      setIsLoading(false);
      navigate("/account");
    }, 1500);
  }

  const fillFormWithTestData = () => {
    form.setValue("fullName", "Jean Dupont");
    form.setValue("email", "jean.dupont@example.com");
    form.setValue("phone", "655123456");
    form.setValue("password", "password123");
  };

  return (
    <>
      <Navbar />
      <div className="container max-w-md mx-auto py-10">
        <Card>
          <CardHeader>
            <CardTitle>Créer un compte</CardTitle>
            <CardDescription>
              Rejoignez Central Bet Africa et commencez à parier dès aujourd'hui.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="fullName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nom complet</FormLabel>
                      <FormControl>
                        <Input placeholder="Jean Dupont" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="votre@email.com" type="email" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Téléphone</FormLabel>
                      <FormControl>
                        <Input placeholder="655123456" type="tel" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mot de passe</FormLabel>
                      <FormControl>
                        <Input placeholder="••••••••" type="password" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? "Création du compte..." : "S'inscrire"}
                </Button>
              </form>
            </Form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button variant="outline" className="w-full" onClick={() => navigate("/login")}>
              Déjà inscrit? Se connecter
            </Button>
            <Button variant="secondary" className="w-full" onClick={fillFormWithTestData}>
              Remplir avec des données de test
            </Button>
          </CardFooter>
        </Card>
      </div>
      <Footer />
    </>
  );
}
