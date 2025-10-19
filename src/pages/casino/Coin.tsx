import React from "react";
import { Link } from "react-router-dom";
import { CoinFlipDemo } from "../Casino";

export default function CoinPage() {
  return (
    <main className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Coin Flip</h1>
        <Link to="/casino" className="text-primary">
          Retour
        </Link>
      </div>
      <CoinFlipDemo />
    </main>
  );
}
