"use client"; // ✅ Needed to use hooks

import Image from "next/image";
import Navbar from "./components/Navbar";
import PriceBoard from "./components/Priceboard"; // Make sure the file name matches
import Controls from "./components/controls"; // Your GameControls component
import { useGameStore } from "./store/useGameStore"; // import your Zustand store
import { useEffect } from "react";

export default function Home() {
  // ✅ Destructure state & functions from Zustand
  const {
    buyCoin,
    sellCoin,
    startGame,
    resetGame,
    isRunning,
    tick,
    balance,
    holdings,
    price,
    timeLeft,
  } = useGameStore();

  // ✅ Price & timer update
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => tick(), 1000);
    return () => clearInterval(interval);
  }, [isRunning, tick]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex flex-col items-center pt-20">
      {/* Navbar */}
      <Navbar />

      {/* Price display */}
      <PriceBoard />

      {/* Game Controls */}
      <Controls
        onBuy={buyCoin}
        onSell={sellCoin}
        onStart={startGame}
        onRestart={resetGame}
        isGameRunning={isRunning}
      />

      {/* Optional Stats */}
      <div className="text-white mt-6 text-center">
        <p>💰 Balance: ₹{balance}</p>
        <p>🪙 Holdings: {holdings}</p>
        <p>⏳ Time Left: {timeLeft}s</p>
        <p>💹 Current Price: ₹{price}</p>
      </div>
    </div>
  );
}
