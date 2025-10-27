"use client";
import React from "react";

type Props = {
  onBuy: () => void;
  onSell: () => void;
  onStart: () => void;
  onRestart: () => void;
  isGameRunning: boolean;
};

const GameControls: React.FC<Props> = ({
  onBuy,
  onSell,
  onStart,
  onRestart,
  isGameRunning,
}) => {
  return (
    <div className="flex justify-center gap-4 mt-6">
      {!isGameRunning && (
        <button
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition"
          onClick={onStart}
        >
          Start
        </button>
      )}

      {isGameRunning && (
        <>
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
            onClick={onBuy}
          >
            Buy
          </button>
          <button
            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
            onClick={onSell}
          >
            Sell
          </button>
          <button
            className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 transition"
            onClick={onRestart}
          >
            Restart
          </button>
        </>
      )}
    </div>
  );
};

export default GameControls;
