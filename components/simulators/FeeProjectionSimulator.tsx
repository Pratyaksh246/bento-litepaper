'use client';

import { useState, useMemo } from 'react';

interface CompartmentData {
  name: string;
  allocation: number; // percentage
  dailyVolume: number;
  utilization: number;
  borrowAPR: number;
  avgLeverage: number;
}

const DEFAULT_COMPARTMENTS: CompartmentData[] = [
  { name: 'Sports', allocation: 40, dailyVolume: 500000, utilization: 0.1137, borrowAPR: 3.67, avgLeverage: 10.625 },
  { name: 'Politics', allocation: 30, dailyVolume: 385000, utilization: 0.1179, borrowAPR: 3.93, avgLeverage: 12 },
  { name: 'Crypto', allocation: 20, dailyVolume: 215000, utilization: 0.0993, borrowAPR: 3.31, avgLeverage: 12.5 },
  { name: 'Culture', allocation: 10, dailyVolume: 47500, utilization: 0.0415, borrowAPR: 1.38, avgLeverage: 8 },
];

export function FeeProjectionSimulator() {
  const [totalPoolSize, setTotalPoolSize] = useState(10000000); // $10M
  const [tradingFeeRate, setTradingFeeRate] = useState(0.001); // 0.1%
  const [houseEdge, setHouseEdge] = useState(0.70); // 70% of traders lose
  const [volumeMultiplier, setVolumeMultiplier] = useState(1.0); // Scale volumes

  const projections = useMemo(() => {
    return DEFAULT_COMPARTMENTS.map(comp => {
      const liquidity = (totalPoolSize * comp.allocation) / 100;
      const dailyVolume = comp.dailyVolume * volumeMultiplier;
      const borrowedCapital = liquidity * comp.utilization;

      // Daily fees
      const dailyBorrowFee = (borrowedCapital * comp.borrowAPR / 100) / 365;
      const dailyTradingFee = dailyVolume * tradingFeeRate;
      const dailyCollateral = dailyVolume / comp.avgLeverage;

      // Monthly projections (30 days)
      const monthlyCollateral = dailyCollateral * 30;
      const monthlyTraderLoss = monthlyCollateral * houseEdge;
      const monthlyBorrowFee = dailyBorrowFee * 30;
      const monthlyTradingFee = dailyTradingFee * 30;

      // Annual projections (365 days)
      const annualBorrowFee = dailyBorrowFee * 365;
      const annualTradingFee = dailyTradingFee * 365;
      const annualTraderLoss = monthlyTraderLoss * 12;

      const totalLPRevenue = annualBorrowFee + annualTradingFee + annualTraderLoss;
      const lpAPY = (totalLPRevenue / liquidity) * 100;

      return {
        ...comp,
        liquidity,
        dailyVolume,
        dailyBorrowFee,
        dailyTradingFee,
        monthlyBorrowFee,
        monthlyTradingFee,
        monthlyTraderLoss,
        annualBorrowFee,
        annualTradingFee,
        annualTraderLoss,
        totalLPRevenue,
        lpAPY
      };
    });
  }, [totalPoolSize, tradingFeeRate, houseEdge, volumeMultiplier]);

  const totals = useMemo(() => {
    return {
      dailyBorrow: projections.reduce((sum, p) => sum + p.dailyBorrowFee, 0),
      dailyTrading: projections.reduce((sum, p) => sum + p.dailyTradingFee, 0),
      annualBorrow: projections.reduce((sum, p) => sum + p.annualBorrowFee, 0),
      annualTrading: projections.reduce((sum, p) => sum + p.annualTradingFee, 0),
      annualTraderLoss: projections.reduce((sum, p) => sum + p.annualTraderLoss, 0),
      totalRevenue: projections.reduce((sum, p) => sum + p.totalLPRevenue, 0),
      avgAPY: (projections.reduce((sum, p) => sum + p.lpAPY * p.liquidity, 0)) / totalPoolSize
    };
  }, [projections, totalPoolSize]);

  return (
    <div className="w-full bg-white dark:bg-gray-900 rounded-lg p-6 shadow-lg space-y-6">
      <div className="space-y-2">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          Fee & Revenue Projection Simulator
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Based on COMB Pool economics - adjust parameters to project LP returns
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">Pool Size</div>
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            ${(totalPoolSize / 1000000).toFixed(1)}M
          </div>
          <div className="text-xs text-gray-500">Total liquidity</div>
        </div>

        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">Annual Revenue</div>
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            ${(totals.totalRevenue / 1000000).toFixed(2)}M
          </div>
          <div className="text-xs text-gray-500">All sources</div>
        </div>

        <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">Average LP APY</div>
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
            {totals.avgAPY.toFixed(1)}%
          </div>
          <div className="text-xs text-gray-500">Weighted average</div>
        </div>

        <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">House Edge</div>
          <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
            {(houseEdge * 100).toFixed(0)}%
          </div>
          <div className="text-xs text-gray-500">Trader loss rate</div>
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Total Pool Size: ${(totalPoolSize / 1000000).toFixed(1)}M
          </label>
          <input
            type="range"
            min="1000000"
            max="100000000"
            step="1000000"
            value={totalPoolSize}
            onChange={(e) => setTotalPoolSize(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Volume Multiplier: {volumeMultiplier.toFixed(1)}x
          </label>
          <input
            type="range"
            min="0.1"
            max="5"
            step="0.1"
            value={volumeMultiplier}
            onChange={(e) => setVolumeMultiplier(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Trading Fee: {(tradingFeeRate * 100).toFixed(2)}%
          </label>
          <input
            type="range"
            min="0.0005"
            max="0.005"
            step="0.0001"
            value={tradingFeeRate}
            onChange={(e) => setTradingFeeRate(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            House Edge: {(houseEdge * 100).toFixed(0)}%
          </label>
          <input
            type="range"
            min="0.5"
            max="0.9"
            step="0.01"
            value={houseEdge}
            onChange={(e) => setHouseEdge(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>
      </div>

      {/* Compartment Breakdown Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-800">
              <th className="text-left p-2">Compartment</th>
              <th className="text-right p-2">Liquidity</th>
              <th className="text-right p-2">Daily Vol</th>
              <th className="text-right p-2">Daily Fees</th>
              <th className="text-right p-2">Annual Revenue</th>
              <th className="text-right p-2">LP APY</th>
            </tr>
          </thead>
          <tbody>
            {projections.map((proj) => (
              <tr key={proj.name} className="border-b border-gray-200 dark:border-gray-700">
                <td className="p-2 font-medium">{proj.name}</td>
                <td className="text-right p-2">${(proj.liquidity / 1000000).toFixed(1)}M</td>
                <td className="text-right p-2">${(proj.dailyVolume / 1000).toFixed(0)}k</td>
                <td className="text-right p-2">${(proj.dailyBorrowFee + proj.dailyTradingFee).toFixed(0)}</td>
                <td className="text-right p-2 font-semibold">${(proj.totalLPRevenue / 1000000).toFixed(2)}M</td>
                <td className="text-right p-2 font-bold text-green-600 dark:text-green-400">
                  {proj.lpAPY.toFixed(1)}%
                </td>
              </tr>
            ))}
            <tr className="bg-gray-50 dark:bg-gray-800 font-bold">
              <td className="p-2">TOTAL</td>
              <td className="text-right p-2">${(totalPoolSize / 1000000).toFixed(1)}M</td>
              <td className="text-right p-2">-</td>
              <td className="text-right p-2">${(totals.dailyBorrow + totals.dailyTrading).toFixed(0)}</td>
              <td className="text-right p-2">${(totals.totalRevenue / 1000000).toFixed(2)}M</td>
              <td className="text-right p-2 text-green-600 dark:text-green-400">
                {totals.avgAPY.toFixed(1)}%
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Revenue Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Borrow Fees</div>
          <div className="text-lg font-bold text-gray-900 dark:text-gray-100">
            ${(totals.annualBorrow / 1000).toFixed(1)}k/year
          </div>
          <div className="text-xs text-gray-500">
            {((totals.annualBorrow / totals.totalRevenue) * 100).toFixed(1)}% of revenue
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Trading Fees</div>
          <div className="text-lg font-bold text-gray-900 dark:text-gray-100">
            ${(totals.annualTrading / 1000).toFixed(1)}k/year
          </div>
          <div className="text-xs text-gray-500">
            {((totals.annualTrading / totals.totalRevenue) * 100).toFixed(1)}% of revenue
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Trader Losses</div>
          <div className="text-lg font-bold text-gray-900 dark:text-gray-100">
            ${(totals.annualTraderLoss / 1000000).toFixed(2)}M/year
          </div>
          <div className="text-xs text-gray-500">
            {((totals.annualTraderLoss / totals.totalRevenue) * 100).toFixed(1)}% of revenue
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
        <p><strong>Revenue Sources:</strong> Borrow fees from leverage, trading fees on volume, and house edge (% of traders who lose)</p>
        <p><strong>Based on:</strong> Real COMB Pool simulation data with 0.5% of Polymarket volume assumption</p>
        <p><strong>LP Distribution:</strong> Total revenue shown is before protocol fees (typically 60% goes to LPs)</p>
      </div>
    </div>
  );
}
