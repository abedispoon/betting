import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NUM_SLOTS = 37; // 0..36
const SLOTS = Array.from({ length: NUM_SLOTS }, (_, i) => i);

export default function RoulettePage() {
  const [angle, setAngle] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<number | null>(null);
  const wheelRef = useRef<HTMLDivElement | null>(null);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);

    const chosen = Math.floor(Math.random() * NUM_SLOTS);
    const slotAngle = 360 / NUM_SLOTS;
    // Make the wheel spin longer and decelerate
    const extraSpins = 12 + Math.floor(Math.random() * 8); // 12..19 full spins (slower)
    // add a bit of random offset so the stopping position feels natural
    const jitter = Math.random() * slotAngle - slotAngle / 2;
    const targetAngle =
      extraSpins * 360 +
      (NUM_SLOTS - chosen) * slotAngle +
      slotAngle / 2 +
      jitter;

    setAngle((prev) => prev + targetAngle);

    // match timeout with CSS transition duration below (10000ms)
    setTimeout(() => {
      setSpinning(false);
      setResult(chosen);
    }, 10200);
  };

  return (
    <main className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Roulette</h1>
        <Link to="/casino" className="text-primary">
          Retour
        </Link>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6">
        <div className="w-80 h-80 relative">
          <div
            ref={wheelRef}
            style={{
              transform: `rotate(${angle}deg)`,
              transition: "transform 10s cubic-bezier(.18,.67,.34,1)",
            }}
            className="w-full h-full rounded-full border-4 border-gray-800 overflow-hidden bg-gradient-to-b from-gray-900 to-gray-700 flex items-center justify-center"
          >
            {SLOTS.map((n, idx) => (
              <div
                key={n}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  transform: `rotate(${
                    idx * (360 / NUM_SLOTS)
                  }deg) translate(0, -36%)`,
                  transformOrigin: "center center",
                  width: "20%",
                  textAlign: "center",
                  color: "white",
                  fontSize: "0.8rem",
                }}
              >
                <div
                  style={{
                    transform: `rotate(${-idx * (360 / NUM_SLOTS)}deg)`,
                  }}
                >
                  {n}
                </div>
              </div>
            ))}
          </div>

          <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-2 top-0 z-10">
            <div className="w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-b-16 border-b-red-600" />
          </div>
        </div>

        <div className="flex-1">
          <p className="mb-4">
            Cliquez sur "Tourner" pour lancer la roue. La valeur sélectionnée
            s'affichera ici.
          </p>
          <div className="flex items-center gap-4">
            <Button onClick={spin} disabled={spinning}>
              {spinning ? "En cours..." : "Tourner"}
            </Button>
            <div className="text-lg">
              Résultat: {result === null ? "—" : result}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
