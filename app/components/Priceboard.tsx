"use client";
import React, { useEffect, useState } from "react";

type Coin = {
  name: string;
  symbol: string;
  price: number;
  change: number; // in percentage
};

const initialCoins: Coin[] = [
  { name: "Bitcoin", symbol: "BTC", price: 40000, change: 0 },
  { name: "Ethereum", symbol: "ETH", price: 3000, change: 0 },
  { name: "Spark", symbol: "SPK", price: 80, change: 0 },
];

const getRandomChange = () => {
  return parseFloat((Math.random() * 4 - 2).toFixed(2)); // -2% to +2%
};

const PriceBoard: React.FC = () => {
  const [coins, setCoins] = useState<Coin[]>(initialCoins);

  useEffect(() => {
    const interval = setInterval(() => {
      setCoins(prevCoins =>
        prevCoins.map(coin => {
          const change = getRandomChange();
          const newPrice = parseFloat((coin.price * (1 + change / 100)).toFixed(2));
          return { ...coin, price: newPrice, change };
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full max-w-md mx-auto mt-20 font-sans p-4 bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center">Crypto Price Board</h2>
      <table className="w-full table-auto border-collapse">
        <thead>
          <tr>
            <th className="border-b border-gray-300 text-left px-2 py-1">Coin</th>
            <th className="border-b border-gray-300 text-right px-2 py-1">Price (₹)</th>
            <th className="border-b border-gray-300 text-right px-2 py-1">Change (%)</th>
          </tr>
        </thead>
        <tbody>
          {coins.map(coin => (
            <tr key={coin.symbol} className="hover:bg-gray-50">
              <td className="px-2 py-1">{coin.name} ({coin.symbol})</td>
              <td className="px-2 py-1 text-right">{coin.price.toLocaleString()}</td>
              <td
                className={`px-2 py-1 text-right font-semibold ${
                  coin.change >= 0 ? "text-green-500" : "text-red-500"
                }`}
              >
                {coin.change >= 0 ? "+" : ""}
                {coin.change}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PriceBoard;
