
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-primary text-white py-10 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">CENTRAL<span className="text-secondary">BET</span></h3>
            <p className="text-sm opacity-80">
              La première plateforme de paris sportifs adaptée à l'Afrique Centrale.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Liens Rapides</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-sm opacity-80 hover:opacity-100">Accueil</Link></li>
              <li><Link to="/sports" className="text-sm opacity-80 hover:opacity-100">Sports</Link></li>
              <li><Link to="/live" className="text-sm opacity-80 hover:opacity-100">En Direct</Link></li>
              <li><Link to="/promotions" className="text-sm opacity-80 hover:opacity-100">Promotions</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Informations</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-sm opacity-80 hover:opacity-100">À Propos</Link></li>
              <li><Link to="/responsible-gaming" className="text-sm opacity-80 hover:opacity-100">Jeu Responsable</Link></li>
              <li><Link to="/terms" className="text-sm opacity-80 hover:opacity-100">Conditions Générales</Link></li>
              <li><Link to="/contact" className="text-sm opacity-80 hover:opacity-100">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Moyens de Paiement</h4>
            <div className="flex flex-wrap gap-2">
              <div className="bg-white text-primary rounded px-2 py-1 text-xs">Orange Money</div>
              <div className="bg-white text-primary rounded px-2 py-1 text-xs">MTN Mobile Money</div>
              <div className="bg-white text-primary rounded px-2 py-1 text-xs">Moov Money</div>
              <div className="bg-white text-primary rounded px-2 py-1 text-xs">Carte Prépayée</div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm opacity-60">
          <p>© {new Date().getFullYear()} Central Bet Africa. Tous droits réservés.</p>
          <p className="mt-2">Jouer comporte des risques : endettement, isolement, dépendance.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
