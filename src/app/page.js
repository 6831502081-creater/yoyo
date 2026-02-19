"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [moisture, setMoisture] = useState(100);
  const dryRate = 1; // percent per second

  useEffect(() => {
    const interval = setInterval(() => {
      setMoisture((m) => Math.max(0, m - dryRate));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleWater = async () => {
    setMoisture(100);
    try {
      await fetch("/api/water", { method: "POST" });
    } catch (err) {
      console.error("failed to send water command", err);
    }
  };

  // compute vertical position (0% top, 100% bottom)
  const topPos = 100 - moisture;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-3xl font-bold mb-6">Gravity Meter</h1>
      <div className="relative w-24 h-64 border border-gray-400 bg-white">
        <div
          className="absolute left-1/2 -translate-x-1/2 w-8 h-8 text-3xl transition-all duration-500"
          style={{ top: `${topPos}%` }}
        >
          🌱
        </div>
      </div>
      <p className="mt-4">Soil moisture: {moisture}%</p>
      <button
        onClick={handleWater}
        className="mt-6 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Water
      </button>
    </div>
  );
}
