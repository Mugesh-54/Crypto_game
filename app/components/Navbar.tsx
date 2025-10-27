"use client";
import React from "react";
import { useGameStore } from "../store/useGameStore";
import { motion } from "framer-motion";

export default function Navbar() {
  const { balance, holdings, timeLeft, isRunning } = useGameStore();

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full fixed top-0 left-0 bg-gradient-to-r from-yellow-500 via-orange-500 to-yellow-600 shadow-lg backdrop-blur-md border-b border-yellow-300/30 z-50"
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-3 text-black font-semibold">
        {/* Game Title */}
        <div className="flex items-center gap-2 text-xl font-bold tracking-wide">
          💰 <span className="text-white">Crypto</span>
          <span className="text-black bg-white/20 px-2 py-1 rounded-lg">Rush</span> 🪙
        </div>

        {/* Game Info Section */}
        <div className="flex items-center gap-6 text-white text-sm sm:text-base">
          <div className="flex flex-col items-center">
            <span className="opacity-70 text-xs">💵 Balance</span>
            <span className="font-semibold text-green-300">₹{balance.toLocaleString()}</span>
          </div>

          <div className="flex flex-col items-center">
            <span className="opacity-70 text-xs">🪙 Coins</span>
            <span className="font-semibold">{holdings}</span>
          </div>

          <div className="flex flex-col items-center">
            <span className="opacity-70 text-xs">⏳ Time</span>
            <span
              className={`font-semibold ${
                isRunning
                  ? timeLeft <= 10
                    ? "text-red-400"
                    : "text-yellow-300"
                  : "text-gray-400"
              }`}
            >
              {isRunning ? `${timeLeft}s` : "—"}
            </span>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
