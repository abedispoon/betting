import React from "react";
import { Link } from "react-router-dom";
import { SlotMachineDemo } from "../Casino";

export default function SlotsPage() {
  return (
    <main className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Machines à sous</h1>
        <Link to="/casino" className="text-primary">
          Retour
        </Link>
      </div>
      <SlotMachineDemo />
    </main>
  );
}
