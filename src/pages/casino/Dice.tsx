import React from "react";
import { Link } from "react-router-dom";
import { DiceRollDemo } from "../Casino";

export default function DicePage() {
  return (
    <main className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Jeu de dés</h1>
        <Link to="/casino" className="text-primary">
          Retour
        </Link>
      </div>
      <DiceRollDemo />
    </main>
  );
}
