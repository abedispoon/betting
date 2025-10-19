import { GameConfig } from '../config';
import { Card } from "@/components/ui/card";

interface GameListProps {
  games: GameConfig[];
  onSelectGame: (gameId: string) => void;
}

export const GameList = ({ games, onSelectGame }: GameListProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      {games.map((game) => {
        const Icon = game.icon;
        return (
          <Card
            key={game.id}
            className={`cursor-pointer transform transition-all duration-300 bg-gradient-to-br ${
              game.color === 'gold'
                ? 'from-gold-dark to-gold-light shadow-gold hover:shadow-glow-gold'
                : game.color === 'purple'
                ? 'from-purple-dark to-purple-light shadow-purple hover:shadow-glow-purple'
                : 'from-red-dark to-red-light shadow-red hover:shadow-red'
            }`}
            onClick={() => onSelectGame(game.id)}
          >
            <div className="p-6">
              <div className="flex items-center gap-4">
                <Icon className="w-8 h-8" />
                <h3 className="text-xl font-bold">{game.title}</h3>
              </div>
              <p className="mt-2 text-gray-300">{game.description}</p>
              {game.minBet && game.maxBet && (
                <p className="mt-2 text-sm text-gray-400">
                  Mise : {game.minBet}€ - {game.maxBet}€
                </p>
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );
};