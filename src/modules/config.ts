import { LucideIcon } from 'lucide-react';

export interface GameConfig {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  color: 'gold' | 'purple' | 'red';
  minBet?: number;
  maxBet?: number;
  enabled: boolean;
}

export interface CasinoConfig {
  games: GameConfig[];
  currency: string;
  defaultLanguage: string;
  theme: {
    primary: string;
    secondary: string;
    accent: string;
  };
}

const defaultConfig: CasinoConfig = {
  games: [],
  currency: 'EUR',
  defaultLanguage: 'fr',
  theme: {
    primary: '#1a1a1a',
    secondary: '#2a2a2a',
    accent: '#ffd700'
  }
};

export default defaultConfig;