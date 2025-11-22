'use client';

import { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import {
  calculateProbabilityDecay,
  calculateTimeDecay,
  calculateMaxLeverage
} from '@/lib/math/leverage';

export function LeverageDecayVisualizer() {
  const [maxLeverage, setMaxLeverage] = useState(30);
  const [probability, setProbability] = useState(0.50);
  const [timeRemaining, setTimeRemaining] = useState(0.60);
  const [decayBand, setDecayBand] = useState(0.10);

  const currentLeverage = useMemo(() => {
    return calculateMaxLeverage(maxLeverage, probability, timeRemaining, decayBand);
  }, [maxLeverage, probability, timeRemaining, decayBand]);

  const probDecay = useMemo(() => calculateProbabilityDecay(probability), [probability]);
  const timeDecay = useMemo(() => calculateTimeDecay(timeRemaining, decayBand), [timeRemaining, decayBand]);

  // Generate probability decay curve
  const probabilityCurve = useMemo(() => {
    const points = [];
    for (let p = 0; p <= 1; p += 0.01) {
      const decay = calculateProbabilityDecay(p);
      const leverage = calculateMaxLeverage(maxLeverage, p, 1.0, decayBand);
      points.push({
        probability: p * 100,
        decay: decay,
        leverage: leverage
      });
    }
    return points;
  }, [maxLeverage, decayBand]);

  // Generate time decay curve
  const timeCurve = useMemo(() => {
    const points = [];
    for (let t = 0; t <= 1; t += 0.01) {
      const decay = calculateTimeDecay(t, decayBand);
      const leverage = calculateMaxLeverage(maxLeverage, 0.5, t, decayBand);
      points.push({
        timeRemaining: t * 100,
        decay: decay,
        leverage: leverage
      });
    }
    return points;
  }, [maxLeverage, decayBand]);

  const examples = [
    {
      name: 'Normal Trade',
      prob: 50,
      time: 60,
      leverage: calculateMaxLeverage(maxLeverage, 0.50, 0.60, decayBand)
    },
    {
      name: 'Favored Outcome',
      prob: 70,
      time: 60,
      leverage: calculateMaxLeverage(maxLeverage, 0.70, 0.60, decayBand)
    },
    {
      name: 'Near Certain',
      prob: 92,
      time: 60,
      leverage: calculateMaxLeverage(maxLeverage, 0.92, 0.60, decayBand)
    },
    {
      name: 'Late Entry',
      prob: 50,
      time: 5,
      leverage: calculateMaxLeverage(maxLeverage, 0.50, 0.05, decayBand)
    },
    {
      name: 'Late + Certain',
      prob: 92,
      time: 5,
      leverage: calculateMaxLeverage(maxLeverage, 0.92, 0.05, decayBand)
    }
  ];

  return (
    <div className="w-full bg-white dark:bg-gray-900 rounded-lg p-6 shadow-lg space-y-6">
      <div className="space-y-2">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          Dynamic Leverage Calculator
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          L(p,t) = L_max × f_prob(p) × f_time(t)
        </p>
      </div>

      {/* Current Leverage Display */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">Max Leverage</div>
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {maxLeverage}x
          </div>
          <div className="text-xs text-gray-500">Tier maximum</div>
        </div>

        <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">Prob Decay</div>
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
            {(probDecay * 100).toFixed(0)}%
          </div>
          <div className="text-xs text-gray-500">f_prob({(probability * 100).toFixed(0)}%)</div>
        </div>

        <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">Time Decay</div>
          <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
            {(timeDecay * 100).toFixed(0)}%
          </div>
          <div className="text-xs text-gray-500">f_time({(timeRemaining * 100).toFixed(0)}%)</div>
        </div>

        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">Allowed Leverage</div>
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            {currentLeverage.toFixed(1)}x
          </div>
          <div className="text-xs text-gray-500">Current maximum</div>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Max Leverage (Tier): {maxLeverage}x
          </label>
          <input
            type="range"
            min="5"
            max="50"
            step="5"
            value={maxLeverage}
            onChange={(e) => setMaxLeverage(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Market Probability: {(probability * 100).toFixed(0)}%
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={probability}
            onChange={(e) => setProbability(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Time Remaining: {(timeRemaining * 100).toFixed(0)}%
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={timeRemaining}
            onChange={(e) => setTimeRemaining(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Decay Band: {(decayBand * 100).toFixed(0)}%
          </label>
          <input
            type="range"
            min="0.05"
            max="0.20"
            step="0.01"
            value={decayBand}
            onChange={(e) => setDecayBand(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>
      </div>

      {/* Probability Decay Curve */}
      <div className="h-[300px]">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Leverage vs. Probability (Certainty Penalty)
        </h4>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={probabilityCurve}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis
              dataKey="probability"
              label={{ value: 'Market Probability (%)', position: 'insideBottom', offset: -5 }}
              stroke="#9ca3af"
            />
            <YAxis
              yAxisId="left"
              label={{ value: 'Max Leverage (x)', angle: -90, position: 'insideLeft' }}
              stroke="#9ca3af"
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              domain={[0, 1]}
              label={{ value: 'Decay Factor', angle: 90, position: 'insideRight' }}
              stroke="#9ca3af"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: '1px solid #374151',
                borderRadius: '0.5rem'
              }}
            />
            <Legend />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="leverage"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
              name="Max Leverage"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="decay"
              stroke="#8b5cf6"
              strokeWidth={2}
              dot={false}
              name="Decay Factor"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Time Decay Curve */}
      <div className="h-[300px]">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Leverage vs. Time to Expiry
        </h4>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={timeCurve}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis
              dataKey="timeRemaining"
              label={{ value: 'Time Remaining (%)', position: 'insideBottom', offset: -5 }}
              stroke="#9ca3af"
            />
            <YAxis
              yAxisId="left"
              label={{ value: 'Max Leverage (x)', angle: -90, position: 'insideLeft' }}
              stroke="#9ca3af"
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              domain={[0, 1]}
              label={{ value: 'Decay Factor', angle: 90, position: 'insideRight' }}
              stroke="#9ca3af"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: '1px solid #374151',
                borderRadius: '0.5rem'
              }}
            />
            <Legend />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="leverage"
              stroke="#10b981"
              strokeWidth={2}
              dot={false}
              name="Max Leverage"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="decay"
              stroke="#f59e0b"
              strokeWidth={2}
              dot={false}
              name="Decay Factor"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Example Scenarios */}
      <div className="space-y-2">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Example Scenarios (Max Leverage: {maxLeverage}x)
        </h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-100 dark:bg-gray-800">
              <tr>
                <th className="px-4 py-2 text-left">Scenario</th>
                <th className="px-4 py-2 text-center">Probability</th>
                <th className="px-4 py-2 text-center">Time Left</th>
                <th className="px-4 py-2 text-center">Max Leverage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {examples.map((ex, index) => (
                <tr key={index}>
                  <td className="px-4 py-2 font-medium">{ex.name}</td>
                  <td className="px-4 py-2 text-center">{ex.prob}%</td>
                  <td className="px-4 py-2 text-center">{ex.time}%</td>
                  <td className="px-4 py-2 text-center font-bold text-blue-600 dark:text-blue-400">
                    {ex.leverage.toFixed(1)}x
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info */}
      <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
        <p><strong>Probability Decay:</strong> Leverage reduced at extremes (0-30% and 70-100%)</p>
        <p><strong>Time Decay:</strong> Leverage reduced as expiry approaches within decay band</p>
        <p><strong>Protection:</strong> Prevents late-stage certainty farming by traders</p>
      </div>
    </div>
  );
}
