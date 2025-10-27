import { create } from "zustand";

type GameState = {
  balance: number;
  holdings: number;
  price: number;
  timeLeft: number;
  isRunning: boolean;
  startGame: () => void;
  buyCoin: () => void;
  sellCoin: () => void;
  tick: () => void;
  resetGame: () => void;
};

export const useGameStore = create<GameState>((set, get) => ({
  balance: 10000, // starting virtual money
  holdings: 0,
  price: 1000,
  timeLeft: 60, // 1-minute game
  isRunning: false,

  // Start game
  startGame: () => {
    set({
      balance: 10000,
      holdings: 0,
      price: 1000,
      timeLeft: 60,
      isRunning: true,
    });

    const interval = setInterval(() => {
      const { tick, timeLeft } = get();
      if (timeLeft <= 1) {
        clearInterval(interval);
        set({ isRunning: false });
      } else {
        tick();
      }
    }, 1000);
  },

  // Buy coin
  buyCoin: () => {
    const { balance, price, holdings, isRunning } = get();
    if (!isRunning || balance < price) return;
    set({
      balance: balance - price,
      holdings: holdings + 1,
    });
  },

  // Sell coin
  sellCoin: () => {
    const { balance, price, holdings, isRunning } = get();
    if (!isRunning || holdings <= 0) return;
    set({
      balance: balance + price,
      holdings: holdings - 1,
    });
  },

  // Update price + countdown
  tick: () => {
    const { price, timeLeft } = get();
    const randomChange = (Math.random() - 0.5) * 100; // price fluctuates ±50
    const newPrice = Math.max(100, price + randomChange);
    set({
      price: Math.round(newPrice),
      timeLeft: timeLeft - 1,
    });
  },

  // Reset to initial state
  resetGame: () => {
    set({
      balance: 10000,
      holdings: 0,
      price: 1000,
      timeLeft: 60,
      isRunning: false,
    });
  },
}));
