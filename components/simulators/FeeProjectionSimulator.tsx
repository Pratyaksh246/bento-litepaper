'use client';

import { useState, useMemo } from 'react';

interface CompartmentConfig {
  name: string;
  allocation: number; // percentage of total pool
}

const COMPARTMENTS: CompartmentConfig[] = [
  { name: 'Sports', allocation: 40 },
  { name: 'Politics', allocation: 30 },
  { name: 'Crypto', allocation: 20 },
  { name: 'Culture', allocation: 10 },
];

// Calculate borrow APR based on utilization using kinked curve
function calculateBorrowAPR(utilization: number): number {
  // Kinked interest rate curve (simplified from COMB Pool model)
  if (utilization <= 0.1) return 5.0;  // 0-10%: 5% APR
  if (utilization <= 0.3) return 5.0 + (utilization - 0.1) * 50; // 10-30%: 5-15% APR
  if (utilization <= 0.5) return 15.0 + (utilization - 0.3) * 75; // 30-50%: 15-30% APR
  if (utilization <= 0.7) return 30.0 + (utilization - 0.5) * 100; // 50-70%: 30-50% APR
  return 50.0 + (utilization - 0.7) * 100; // 70-100%: 50-80% APR
}

export function FeeProjectionSimulator() {
  const [totalPoolSize, setTotalPoolSize] = useState(10000000); // $10M
  const [volumeToLiquidityRatio, setVolumeToLiquidityRatio] = useState(0.20); // 20%
  const [tradingFeeRate, setTradingFeeRate] = useState(0.002); // 0.2%
  const [traderLossRate, setTraderLossRate] = useState(0.80); // 80% of traders lose
  const avgLeverage = 6; // Fixed at 6x

  const projections = useMemo(() => {
    return COMPARTMENTS.map(comp => {
      // 1. Calculate compartment liquidity
      const liquidity = (totalPoolSize * comp.allocation) / 100;

      // 2. Daily volume = % of liquidity
      const dailyVolume = liquidity * volumeToLiquidityRatio;

      // 3. Collateral and borrowed capital
      const dailyCollateral = dailyVolume / avgLeverage;
      const borrowedCapital = dailyVolume - dailyCollateral;

      // 4. Utilization
      const utilization = borrowedCapital / liquidity;

      // 5. Borrow APR based on utilization
      const borrowAPR = calculateBorrowAPR(utilization);

      // 6. Daily borrow fees
      const dailyBorrowFee = (borrowAPR / 100 * borrowedCapital) / 365;

      // 7. Daily trading fees (on notional = collateral * leverage = dailyVolume)
      const dailyTradingFee = tradingFeeRate * dailyVolume;

      // 8. Monthly trader PnL
      const monthlyCollateral = dailyCollateral * 30;
      // 80% lose all collateral → LP gains
      const lpGainFromLosers = monthlyCollateral * traderLossRate;
      // 20% win with 3x cap → LP loses (capped)
      const lpLossFromWinners = monthlyCollateral * (1 - traderLossRate) * 3;
      const monthlyNetTraderPnL = lpGainFromLosers - lpLossFromWinners;

      // Annual projections
      const annualBorrowFee = dailyBorrowFee * 365;
      const annualTradingFee = dailyTradingFee * 365;
      const annualNetTraderPnL = monthlyNetTraderPnL * 12;

      const totalLPRevenue = annualBorrowFee + annualTradingFee + annualNetTraderPnL;
      const lpAPY = (totalLPRevenue / liquidity) * 100;

      return {
        name: comp.name,
        allocation: comp.allocation,
        liquidity,
        dailyVolume,
        dailyCollateral,
        borrowedCapital,
        utilization,
        borrowAPR,
        dailyBorrowFee,
        dailyTradingFee,
        monthlyNetTraderPnL,
        annualBorrowFee,
        annualTradingFee,
        annualNetTraderPnL,
        totalLPRevenue,
        lpAPY
      };
    });
  }, [totalPoolSize, volumeToLiquidityRatio, tradingFeeRate, traderLossRate]);

  const totals = useMemo(() => {
    return {
      dailyBorrow: projections.reduce((sum, p) => sum + p.dailyBorrowFee, 0),
      dailyTrading: projections.reduce((sum, p) => sum + p.dailyTradingFee, 0),
      annualBorrow: projections.reduce((sum, p) => sum + p.annualBorrowFee, 0),
      annualTrading: projections.reduce((sum, p) => sum + p.annualTradingFee, 0),
      annualTraderPnL: projections.reduce((sum, p) => sum + p.annualNetTraderPnL, 0),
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
          <div className="text-sm text-gray-600 dark:text-gray-400">Leverage</div>
          <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
            {avgLeverage}x
          </div>
          <div className="text-xs text-gray-500">Fixed leverage</div>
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
            Daily Volume / Liquidity: {(volumeToLiquidityRatio * 100).toFixed(0)}%
          </label>
          <input
            type="range"
            min="0.05"
            max="0.5"
            step="0.05"
            value={volumeToLiquidityRatio}
            onChange={(e) => setVolumeToLiquidityRatio(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Trading Fee: {(tradingFeeRate * 100).toFixed(2)}%
          </label>
          <input
            type="range"
            min="0.001"
            max="0.005"
            step="0.0005"
            value={tradingFeeRate}
            onChange={(e) => setTradingFeeRate(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Trader Loss Rate: {(traderLossRate * 100).toFixed(0)}%
          </label>
          <input
            type="range"
            min="0.5"
            max="0.9"
            step="0.05"
            value={traderLossRate}
            onChange={(e) => setTraderLossRate(Number(e.target.value))}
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
              <th className="text-right p-2">Utilization</th>
              <th className="text-right p-2">Borrow APR</th>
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
                <td className="text-right p-2">{(proj.utilization * 100).toFixed(1)}%</td>
                <td className="text-right p-2">{proj.borrowAPR.toFixed(1)}%</td>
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
              <td className="text-right p-2">-</td>
              <td className="text-right p-2">-</td>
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
            {totals.totalRevenue > 0 ? ((totals.annualBorrow / totals.totalRevenue) * 100).toFixed(1) : '0'}% of revenue
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Trading Fees</div>
          <div className="text-lg font-bold text-gray-900 dark:text-gray-100">
            ${(totals.annualTrading / 1000).toFixed(1)}k/year
          </div>
          <div className="text-xs text-gray-500">
            {totals.totalRevenue > 0 ? ((totals.annualTrading / totals.totalRevenue) * 100).toFixed(1) : '0'}% of revenue
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Net Trader PnL</div>
          <div className="text-lg font-bold text-gray-900 dark:text-gray-100">
            ${totals.annualTraderPnL >= 0 ? '' : '-'}${Math.abs(totals.annualTraderPnL / 1000000).toFixed(2)}M/year
          </div>
          <div className="text-xs text-gray-500">
            {totals.totalRevenue > 0 ? ((Math.abs(totals.annualTraderPnL) / totals.totalRevenue) * 100).toFixed(1) : '0'}% of revenue
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
        <p><strong>Model:</strong> Daily volume = {(volumeToLiquidityRatio * 100).toFixed(0)}% of liquidity | Fixed {avgLeverage}x leverage | {(traderLossRate * 100).toFixed(0)}% trader loss rate</p>
        <p><strong>Calculations:</strong> Borrowed = Volume - (Volume/{avgLeverage}) | Utilization drives borrow APR via kinked curve | Winners capped at 3x collateral</p>
        <p><strong>Note:</strong> Total revenue shown is before protocol fees (typically 60% goes to LPs)</p>
      </div>
    </div>
  );
}
