'use client';

import { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { calculateYesPrice, simulateTrades } from '@/lib/math/lmsr';

export function LMSRVisualizer() {
  const [liquidity, setLiquidity] = useState(1000);
  const [yesVolume, setYesVolume] = useState(500);
  const [noVolume, setNoVolume] = useState(500);
  const [tradeSize, setTradeSize] = useState(100);
  const [tradeSide, setTradeSide] = useState<'yes' | 'no'>('yes');

  const initialState = useMemo(() => ({
    qYes: yesVolume,
    qNo: noVolume,
    b: liquidity
  }), [liquidity, yesVolume, noVolume]);

  const currentPrice = useMemo(() => {
    return calculateYesPrice(initialState);
  }, [initialState]);

  // Simulate a series of trades to show price movement
  const priceHistory = useMemo(() => {
    const trades = [];
    const step = tradeSize / 10;

    for (let i = 0; i <= 10; i++) {
      trades.push({
        amount: step,
        buyYes: tradeSide === 'yes'
      });
    }

    const results = simulateTrades(initialState, trades);

    return results.map((result, index) => ({
      shares: step * (index + 1),
      price: result.price,
      pricePercentage: (result.price * 100).toFixed(2)
    }));
  }, [initialState, tradeSize, tradeSide]);

  return (
    <div className="w-full bg-white dark:bg-gray-900 rounded-lg p-6 shadow-lg space-y-6">
      <div className="space-y-2">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          LMSR Pricing Simulator
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Adjust parameters to see how the Logarithmic Market Scoring Rule prices prediction markets
        </p>
      </div>

      {/* Current Price Display */}
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
        <div className="text-sm text-gray-600 dark:text-gray-400">Current YES Price</div>
        <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
          {(currentPrice * 100).toFixed(2)}%
        </div>
        <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
          NO Price: {((1 - currentPrice) * 100).toFixed(2)}%
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Liquidity Parameter (b): {liquidity}
          </label>
          <input
            type="range"
            min="100"
            max="5000"
            step="100"
            value={liquidity}
            onChange={(e) => setLiquidity(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            YES Volume: {yesVolume}
          </label>
          <input
            type="range"
            min="0"
            max="2000"
            step="50"
            value={yesVolume}
            onChange={(e) => setYesVolume(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            NO Volume: {noVolume}
          </label>
          <input
            type="range"
            min="0"
            max="2000"
            step="50"
            value={noVolume}
            onChange={(e) => setNoVolume(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Trade Size: {tradeSize}
          </label>
          <input
            type="range"
            min="10"
            max="500"
            step="10"
            value={tradeSize}
            onChange={(e) => setTradeSize(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>
      </div>

      {/* Trade Side Selector */}
      <div className="flex gap-4">
        <button
          onClick={() => setTradeSide('yes')}
          className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
            tradeSide === 'yes'
              ? 'bg-green-600 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
          }`}
        >
          Buy YES
        </button>
        <button
          onClick={() => setTradeSide('no')}
          className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
            tradeSide === 'no'
              ? 'bg-red-600 text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
          }`}
        >
          Buy NO
        </button>
      </div>

      {/* Price Impact Chart */}
      <div className="h-[300px]">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Price Impact of {tradeSize} {tradeSide.toUpperCase()} Shares
        </h4>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={priceHistory}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis
              dataKey="shares"
              label={{ value: 'Shares Bought', position: 'insideBottom', offset: -5 }}
              stroke="#9ca3af"
            />
            <YAxis
              domain={[0, 1]}
              tickFormatter={(value) => `${(value * 100).toFixed(0)}%`}
              label={{ value: 'YES Price', angle: -90, position: 'insideLeft' }}
              stroke="#9ca3af"
            />
            <Tooltip
              formatter={(value: number) => [`${(value * 100).toFixed(2)}%`, 'Price']}
              contentStyle={{
                backgroundColor: '#1f2937',
                border: '1px solid #374151',
                borderRadius: '0.5rem'
              }}
            />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Information */}
      <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
        <p><strong>How it works:</strong> LMSR uses the formula C(q) = b × ln(exp(q_yes/b) + exp(q_no/b))</p>
        <p><strong>Liquidity (b):</strong> Higher values = less price movement per trade</p>
        <p><strong>Volume:</strong> Represents outstanding shares for each outcome</p>
      </div>
    </div>
  );
}
