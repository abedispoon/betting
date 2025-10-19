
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
import { LogIn, User } from "lucide-react";
import { login as apiLogin, me as apiMe } from "@/services/dataService";

type ApiLoginResponse = {
  token?: string;
  user?: Record<string, unknown>;
  error?: string;
};

const formSchema = z.object({
  email: z.string().email({ message: "Veuillez entrer un email valide" }),
  password: z.string().min(1, { message: "Veuillez entrer votre mot de passe" }),
});

const predefinedUsers = [
  {
    id: "admin_1",
    email: "admin@centralbet.com",
    password: "admin123",
    fullName: "Admin Principal",
    role: "admin",
    balance: {
      CDF: 250000,
      USD: 100
    },
  },
  {
    id: "user_1",
    email: "user@example.com",
    password: "user123",
    fullName: "Utilisateur Test",
    phone: "655111222",
    role: "user",
    balance: {
      CDF: 25000,
      USD: 10
    },
  },
];

export default function Login() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    (async () => {
      try {
        const resp = (await apiLogin(values.email, values.password)) as ApiLoginResponse;
        if (resp.error) {
          toast({ title: "Erreur de connexion", description: String(resp.error), variant: "destructive" });
          setIsLoading(false);
          return;
        }
        // resp may contain token and/or user
        const token = resp.token;
        let user = resp.user ?? null;
        if (token && !user) {
          // fetch /me
          const meResp = (await apiMe(token)) as Record<string, unknown>;
          if (meResp && typeof meResp === 'object' && 'error' in meResp) {
            toast({ title: "Erreur", description: "Impossible de récupérer le profil", variant: "destructive" });
            setIsLoading(false);
            return;
          }
          user = meResp;
        }
        if (!token || !user) {
          toast({ title: "Erreur de connexion", description: "Réponse invalide du serveur", variant: "destructive" });
          setIsLoading(false);
          return;
        }
        localStorage.setItem("authToken", token);
        localStorage.setItem("currentUser", JSON.stringify(user));
        toast({ title: "Connexion réussie", description: `Bienvenue ${user.full_name || user.fullName || user.username || ''}!` });
  const role = (user as Record<string, unknown>)['role'] as string | undefined;
  if (role === "admin") navigate("/admin");
  else navigate("/account");
      } catch (err) {
        console.error("login error", err);
        toast({ title: "Erreur réseau", description: "Impossible de joindre le serveur", variant: "destructive" });
      } finally {
        setIsLoading(false);
      }
    })();
  }

  const fillFormAsUser = () => {
    form.setValue("email", "user@example.com");
    form.setValue("password", "user123");
  };

  const fillFormAsAdmin = () => {
    form.setValue("email", "admin@centralbet.com");
    form.setValue("password", "admin123");
  };

  return (
    <>
      <Navbar />
      <div className="container max-w-md mx-auto py-10">
        <Card>
          <CardHeader>
            <CardTitle>Connexion</CardTitle>
            <CardDescription>
              Connectez-vous à votre compte Central Bet Africa
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                
                <Button type="submit" className="w-full flex gap-2 items-center" disabled={isLoading}>
                  <LogIn className="h-4 w-4" />
                  {isLoading ? "Connexion..." : "Se connecter"}
                </Button>
              </form>
            </Form>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button variant="outline" className="w-full" onClick={() => navigate("/signup")}>
              Pas encore inscrit? Créer un compte
            </Button>
            <div className="grid grid-cols-2 gap-2 w-full">
              <Button variant="secondary" className="w-full flex gap-2 items-center" onClick={fillFormAsUser}>
                <User className="h-4 w-4" />
                Remplir parieur
              </Button>
              <Button variant="secondary" className="w-full flex gap-2 items-center" onClick={fillFormAsAdmin}>
                <User className="h-4 w-4" />
                Remplir admin
              </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
      <Footer />
    </>
  );
}
