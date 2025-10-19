import { useState, useCallback } from 'react';
import { GameConfig } from '../config';

interface UseCasinoGamesProps {
  initialGames: GameConfig[];
}

export const useCasinoGames = ({ initialGames }: UseCasinoGamesProps) => {
  const [currentGame, setCurrentGame] = useState<GameConfig | null>(null);
  const [games] = useState<GameConfig[]>(initialGames);

  const startGame = useCallback((gameId: string) => {
    const game = games.find(g => g.id === gameId);
    if (game && game.enabled) {
      setCurrentGame(game);
    }
  }, [games]);

  const exitGame = useCallback(() => {
    setCurrentGame(null);
  }, []);

  return {
    games,
    currentGame,
    startGame,
    exitGame
  };
};