
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const AdminNotFound = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <div className="text-primary font-heading text-7xl font-bold mb-4">404</div>
      <h1 className="text-2xl font-bold mb-2">Page non trouvée</h1>
      <p className="text-gray-600 mb-6 text-center max-w-md">
        La page d'administration que vous recherchez n'existe pas ou a été déplacée.
      </p>
      <div className="flex gap-4">
        <Button asChild>
          <Link to="/admin">Retour au tableau de bord</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/">Retour à l'accueil</Link>
        </Button>
      </div>
    </div>
  );
};

export default AdminNotFound;
