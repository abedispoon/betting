import React from "react";
import { Link } from "react-router-dom";
import { PokerFiveDemo } from "../Casino";

export default function Poker5Page() {
  return (
    <main className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Poker 5-cartes</h1>
        <Link to="/casino" className="text-primary">
          Retour
        </Link>
      </div>
      <PokerFiveDemo />
    </main>
  );
}
