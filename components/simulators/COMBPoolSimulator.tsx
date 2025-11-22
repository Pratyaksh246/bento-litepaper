'use client';

import { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend } from 'recharts';
import {
  DEFAULT_TARGETS,
  applyShock,
  simulateRebalancing,
  type CompartmentAllocations
} from '@/lib/math/rebalancing';

export function COMBPoolSimulator() {
  const [totalDeposit, setTotalDeposit] = useState(10000);
  const [shockCompartment, setShockCompartment] = useState<keyof CompartmentAllocations>('sports');
  const [shockPercentage, setShockPercentage] = useState(20);
  const [hasShock, setHasShock] = useState(false);

  const initialAllocations = useMemo(() => {
    const allocations: CompartmentAllocations = {
      sports: (totalDeposit * DEFAULT_TARGETS.sports) / 100,
      politics: (totalDeposit * DEFAULT_TARGETS.politics) / 100,
      crypto: (totalDeposit * DEFAULT_TARGETS.crypto) / 100,
      technology: (totalDeposit * DEFAULT_TARGETS.technology) / 100,
      culture: (totalDeposit * DEFAULT_TARGETS.culture) / 100,
      economy: (totalDeposit * DEFAULT_TARGETS.economy) / 100
    };

    if (hasShock) {
      return applyShock(allocations, shockCompartment, shockPercentage);
    }

    return allocations;
  }, [totalDeposit, hasShock, shockCompartment, shockPercentage]);

  const rebalancingTimeline = useMemo(() => {
    return simulateRebalancing(initialAllocations, undefined, DEFAULT_TARGETS, 72, 24);
  }, [initialAllocations]);

  const currentState = rebalancingTimeline[0];
  const finalState = rebalancingTimeline[rebalancingTimeline.length - 1];

  const compartmentColors: Record<string, string> = {
    sports: '#0074ff',    // Bento Blue
    politics: '#FF5722',  // Bento Red
    crypto: '#FFC107',    // Bento Yellow
    technology: '#00C853', // Bento Green
    culture: '#0074ff',   // Bento Blue (repeat)
    economy: '#FFC107'    // Bento Yellow (repeat)
  };

  const currentChartData = Object.entries(currentState.allocations).map(([name, value]) => ({
    name: name.charAt(0).toUpperCase() + name.slice(1),
    current: value,
    target: (Object.values(finalState.allocations).reduce((a, b) => a + b, 0) *
      DEFAULT_TARGETS[name as keyof CompartmentAllocations]) / 100,
    percentage: currentState.percentages[name as keyof CompartmentAllocations]
  }));

  return (
    <div className="w-full bg-white dark:bg-gray-900 rounded-lg p-6 shadow-lg space-y-6">
      <div className="space-y-2">
        <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
          COMB Pool Compartment Simulator
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Simulate PnL shocks and observe 72-hour rebalancing
        </p>
      </div>

      {/* Status Display */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">Total Value</div>
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            ${Object.values(currentState.allocations).reduce((a, b) => a + b, 0).toLocaleString()}
          </div>
          <div className="text-xs text-gray-500">Across all compartments</div>
        </div>

        <div className="bg-amber-50 dark:bg-amber-900/20 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">Balance Status</div>
          <div className={`text-2xl font-bold ${currentState.isBalanced ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
            {currentState.isBalanced ? 'Balanced' : 'Rebalancing'}
          </div>
          <div className="text-xs text-gray-500">Target allocation reached</div>
        </div>

        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">After 72 Hours</div>
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            ${Object.values(finalState.allocations).reduce((a, b) => a + b, 0).toLocaleString()}
          </div>
          <div className="text-xs text-gray-500">Fully rebalanced</div>
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Total LP Deposit: ${totalDeposit.toLocaleString()}
          </label>
          <input
            type="range"
            min="1000"
            max="100000"
            step="1000"
            value={totalDeposit}
            onChange={(e) => setTotalDeposit(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="shock"
            checked={hasShock}
            onChange={(e) => setHasShock(e.target.checked)}
            className="w-4 h-4 text-blue-600 rounded"
          />
          <label htmlFor="shock" className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Apply PnL Shock
          </label>
        </div>

        {hasShock && (
          <>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Shock Compartment
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(DEFAULT_TARGETS) as Array<keyof CompartmentAllocations>).map((comp) => (
                  <button
                    key={comp}
                    onClick={() => setShockCompartment(comp)}
                    className={`py-2 px-3 rounded-lg font-medium text-sm transition-colors ${
                      shockCompartment === comp
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    {comp.charAt(0).toUpperCase() + comp.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Shock Percentage: {shockPercentage > 0 ? '+' : ''}{shockPercentage}%
              </label>
              <input
                type="range"
                min="-50"
                max="100"
                step="5"
                value={shockPercentage}
                onChange={(e) => setShockPercentage(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
              />
            </div>
          </>
        )}
      </div>

      {/* Current Allocations Chart */}
      <div className="h-[400px]">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Current vs Target Allocations
        </h4>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={currentChartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="name" stroke="#9ca3af" />
            <YAxis
              stroke="#9ca3af"
              label={{ value: 'Value (USDC)', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: '1px solid #374151',
                borderRadius: '0.5rem'
              }}
              formatter={(value: number, name: string) => [
                `$${value.toLocaleString()}`,
                name === 'current' ? 'Current' : 'Target (72h)'
              ]}
            />
            <Legend />
            <Bar dataKey="current" fill="#0074ff" name="Current" />
            <Bar dataKey="target" fill="#00C853" name="Target" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Info */}
      <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
        <p><strong>Compartment Isolation:</strong> Shocks in one compartment don't affect others</p>
        <p><strong>72-Hour Rebalancing:</strong> Gradual restoration to target allocations</p>
        <p><strong>Target Allocations:</strong> Sports {DEFAULT_TARGETS.sports}%, Politics {DEFAULT_TARGETS.politics}%, Crypto {DEFAULT_TARGETS.crypto}%, Tech {DEFAULT_TARGETS.technology}%, Culture {DEFAULT_TARGETS.culture}%, Economy {DEFAULT_TARGETS.economy}%</p>
      </div>
    </div>
  );
}
