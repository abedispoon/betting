import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

// Demo components exported for individual pages
export const CoinFlipDemo = () => {
  const [result, setResult] = useState<string | null>(null);
  const flip = () => setResult(Math.random() > 0.5 ? "Face" : "Pile");
  return (
    <Card>
      <CardContent>
        <h3 className="font-medium mb-2">Coin Flip</h3>
        <p className="mb-2">Pile ou face (démo)</p>
        <div className="flex gap-2 items-center">
          <Button onClick={flip}>Lancer</Button>
          <div className="ml-4 font-bold">{result ?? "-"}</div>
        </div>
      </CardContent>
    </Card>
  );
};

export const DiceRollDemo = () => {
  const [roll, setRoll] = useState<number | null>(null);
  const rollDice = (dice = 6) => setRoll(Math.floor(Math.random() * dice) + 1);
  return (
    <Card>
      <CardContent>
        <h3 className="font-medium mb-2">Jeu de dés</h3>
        <p className="mb-2">Lancer 1d6 ou 2d6 (démo)</p>
        <div className="flex items-center gap-3">
          <Button onClick={() => rollDice(6)}>1d6</Button>
          <Button
            onClick={() => {
              const a =
                Math.floor(Math.random() * 6) +
                1 +
                Math.floor(Math.random() * 6) +
                1;
              setRoll(a);
            }}
          >
            2d6
          </Button>
          <div className="ml-4 font-bold">{roll ?? "-"}</div>
        </div>
      </CardContent>
    </Card>
  );
};

export const SlotMachineDemo = () => {
  const symbols = ["🍒", "🔔", "🍋", "⭐", "💎"];
  const [reels, setReels] = useState<string[]>(["-", "-", "-"]);
  const spin = () =>
    setReels(
      [0, 1, 2].map(() => symbols[Math.floor(Math.random() * symbols.length)])
    );
  return (
    <Card>
      <CardContent>
        <h3 className="font-medium mb-2">Machine à sous</h3>
        <div className="flex items-center gap-4 mb-3 text-2xl">
          <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded">
            {reels[0]}
          </div>
          <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded">
            {reels[1]}
          </div>
          <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded">
            {reels[2]}
          </div>
        </div>
        <Button onClick={spin}>Spin</Button>
      </CardContent>
    </Card>
  );
};

export const RouletteDemo = () => {
  const [result, setResult] = useState<string | null>(null);
  const spin = (type: "european" | "american") => {
    if (type === "european") setResult(String(Math.floor(Math.random() * 37)));
    else {
      const r = Math.random();
      if (r < 1 / 38) setResult("00");
      else if (r < 2 / 38) setResult("0");
      else
        setResult(String(Math.floor(((r - 2 / 38) * 36) / (1 - 2 / 38)) + 1));
    }
  };
  return (
    <Card>
      <CardContent>
        <h3 className="font-medium mb-2">Roulette</h3>
        <div className="flex gap-2 mb-3">
          <Button onClick={() => spin("european")}>Europeenne</Button>
          <Button onClick={() => spin("american")}>Americaine</Button>
        </div>
        <div className="font-bold">{result ?? "-"}</div>
      </CardContent>
    </Card>
  );
};

// Small table games / demos
export const CrapsDemo = () => {
  const [rolls, setRolls] = useState<number[] | null>(null);
  const rollCraps = () =>
    setRolls([
      Math.floor(Math.random() * 6) + 1,
      Math.floor(Math.random() * 6) + 1,
    ]);
  return (
    <Card>
      <CardContent>
        <h3 className="font-medium mb-2">Craps (démo)</h3>
        <div className="flex items-center gap-3">
          <Button onClick={rollCraps}>Lancer 2d6</Button>
          <div className="ml-4 font-bold">
            {rolls ? `${rolls[0]} + ${rolls[1]} = ${rolls[0] + rolls[1]}` : "-"}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export const SicBoDemo = () => {
  const [rolls, setRolls] = useState<number[] | null>(null);
  const rollSicBo = () =>
    setRolls([1, 2, 3].map(() => Math.floor(Math.random() * 6) + 1));
  return (
    <Card>
      <CardContent>
        <h3 className="font-medium mb-2">Sic Bo (démo)</h3>
        <div className="flex items-center gap-3">
          <Button onClick={rollSicBo}>Lancer 3d6</Button>
          <div className="ml-4 font-bold">
            {rolls
              ? `${rolls.join(" + ")} = ${rolls.reduce((a, b) => a + b, 0)}`
              : "-"}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export const BlackjackDemo = () => {
  const makeDeck = () => {
    const values = ["A", 2, 3, 4, 5, 6, 7, 8, 9, 10, "J", "Q", "K"];
    const suits = ["♠", "♥", "♦", "♣"];
    const d: string[] = [];
    for (const v of values) for (const s of suits) d.push(`${v}${s}`);
    return d;
  };
  const [player, setPlayer] = useState<string[]>([]);
  const [dealer, setDealer] = useState<string[]>([]);
  const deal = () => {
    const d = makeDeck();
    for (let i = d.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [d[i], d[j]] = [d[j], d[i]];
    }
    setPlayer([d.pop() as string, d.pop() as string]);
    setDealer([d.pop() as string, d.pop() as string]);
  };
  return (
    <Card>
      <CardContent>
        <h3 className="font-medium mb-2">Blackjack (démo)</h3>
        <div className="flex items-center gap-3">
          <Button onClick={deal}>Distribuer</Button>
          <div className="ml-4">
            <div>Joueur: {player.join(", ") || "-"}</div>
            <div>Croupier: {dealer.join(", ") || "-"}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export const PokerFiveDemo = () => {
  const [hand, setHand] = useState<string[] | null>(null);
  const deal = () => {
    const values = ["A", 2, 3, 4, 5, 6, 7, 8, 9, 10, "J", "Q", "K"];
    const suits = ["♠", "♥", "♦", "♣"];
    const d: string[] = [];
    for (const v of values) for (const s of suits) d.push(`${v}${s}`);
    for (let i = d.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [d[i], d[j]] = [d[j], d[i]];
    }
    setHand(d.slice(0, 5));
  };
  return (
    <Card>
      <CardContent>
        <h3 className="font-medium mb-2">Poker 5-cartes (démo)</h3>
        <div className="flex items-center gap-3">
          <Button onClick={deal}>Distribuer</Button>
          <div className="ml-4">{hand ? hand.join(", ") : "-"}</div>
        </div>
      </CardContent>
    </Card>
  );
};

// Main listing page: show cards with links to individual game pages
export default function Casino() {
  const games = [
    {
      id: "coin",
      title: "Coin Flip",
      desc: "Pile ou face (démo)",
      path: "/casino/coin",
    },
    {
      id: "dice",
      title: "Jeu de dés",
      desc: "1d6 / 2d6 (démo)",
      path: "/casino/dice",
    },
    {
      id: "slots",
      title: "Machines à sous",
      desc: "Machine 3 rouleaux (démo)",
      path: "/casino/slots",
    },
    {
      id: "roulette",
      title: "Roulette",
      desc: "Européenne / Américaine (démo)",
      path: "/casino/roulette",
    },
    { id: "craps", title: "Craps", desc: "2d6 (démo)", path: "/casino/craps" },
    {
      id: "sicbo",
      title: "Sic Bo",
      desc: "3 dés (démo)",
      path: "/casino/sicbo",
    },
    {
      id: "blackjack",
      title: "Blackjack",
      desc: "Distribution initiale (démo)",
      path: "/casino/blackjack",
    },
    {
      id: "poker5",
      title: "Poker 5-cartes",
      desc: "Distribution 5 cartes (démo)",
      path: "/casino/poker5",
    },
  ];

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-4">Casino en ligne</h1>
      <p className="mb-6 text-gray-600">
        Liste des jeux disponibles (cliquez pour ouvrir la page du jeu)
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {games.map((g) => (
          <Card key={g.id}>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{g.title}</div>
                  <div className="text-sm text-gray-600">{g.desc}</div>
                </div>
                <div>
                  <Link to={g.path} className="text-primary font-medium">
                    Voir
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
