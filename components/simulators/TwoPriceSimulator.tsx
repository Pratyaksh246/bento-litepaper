'use client';

import { useState, useMemo } from 'react';
import { calculateTotalSpread, type Compartment } from '@/lib/math/pricing';

export function TwoPriceSimulator() {
  const defaults = {
    oraclePrice: 0.62,
    utilization: 0.45,
    skew: 0.20,
    enteringCrowded: true,
    orderSize: 10000,
    availableLiquidity: 4000000,
    compartment: 'Sports' as Compartment,
  };

  const [oraclePrice, setOraclePrice] = useState(defaults.oraclePrice);
  const [utilization, setUtilization] = useState(defaults.utilization);
  const [skew, setSkew] = useState(defaults.skew);
  const [enteringCrowded, setEnteringCrowded] = useState(defaults.enteringCrowded);
  const [orderSize, setOrderSize] = useState(defaults.orderSize);
  const [availableLiquidity, setAvailableLiquidity] = useState(defaults.availableLiquidity);
  const [compartment, setCompartment] = useState<Compartment>(defaults.compartment);

  const resetAll = () => {
    setOraclePrice(defaults.oraclePrice);
    setUtilization(defaults.utilization);
    setSkew(defaults.skew);
    setEnteringCrowded(defaults.enteringCrowded);
    setOrderSize(defaults.orderSize);
    setAvailableLiquidity(defaults.availableLiquidity);
    setCompartment(defaults.compartment);
  };

  const spreadBreakdown = useMemo(() => {
    return calculateTotalSpread({
      oraclePrice,
      utilization,
      skew,
      enteringCrowdedSide: enteringCrowded,
      orderSize,
      availableLiquidity,
      compartment
    });
  }, [oraclePrice, utilization, skew, enteringCrowded, orderSize, availableLiquidity, compartment]);

  const executionPrice = useMemo(() => {
    return oraclePrice + spreadBreakdown.total;
  }, [oraclePrice, spreadBreakdown]);

  return (
    <div className="w-full bg-white dark:bg-gray-900 rounded-lg p-6 shadow-lg space-y-6">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Two-Price System Simulator
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Oracle price for PnL vs. Execution price with dynamic spreads
          </p>
        </div>
        <button
          onClick={resetAll}
          className="text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 px-3 py-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          aria-label="Reset simulator to default values"
        >
          Reset
        </button>
      </div>

      {/* Price Display */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">Oracle Price</div>
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            ${oraclePrice.toFixed(3)}
          </div>
          <div className="text-xs text-gray-500">Used for PnL</div>
        </div>

        <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">Total Spread</div>
          <div className="text-2xl font-bold text-red-600 dark:text-red-400">
            {(spreadBreakdown.total * 100).toFixed(3)}%
          </div>
          <div className="text-xs text-gray-500">LP Protection</div>
        </div>

        <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">Execution Price</div>
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            ${executionPrice.toFixed(3)}
          </div>
          <div className="text-xs text-gray-500">Actual Fill</div>
        </div>
      </div>

      {/* Compartment Selector */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Compartment
        </label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2" role="group" aria-label="Compartment selection">
          {(['Sports', 'Politics', 'Crypto', 'Culture'] as Compartment[]).map((comp) => (
            <button
              key={comp}
              onClick={() => setCompartment(comp)}
              aria-pressed={compartment === comp}
              aria-label={`Select ${comp} compartment`}
              className={`py-2 px-4 rounded-lg font-medium transition-colors ${
                compartment === comp
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {comp}
            </button>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Oracle Price: {(oraclePrice * 100).toFixed(0)}%
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={oraclePrice}
            onChange={(e) => setOraclePrice(Number(e.target.value))}
            aria-label="Oracle Price"
            aria-valuemin={0}
            aria-valuemax={1}
            aria-valuenow={oraclePrice}
            aria-valuetext={`${(oraclePrice * 100).toFixed(0)}%`}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Utilization: {(utilization * 100).toFixed(0)}%
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={utilization}
            onChange={(e) => setUtilization(Number(e.target.value))}
            aria-label="Utilization"
            aria-valuemin={0}
            aria-valuemax={1}
            aria-valuenow={utilization}
            aria-valuetext={`${(utilization * 100).toFixed(0)}%`}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Skew: {(skew * 100).toFixed(0)}%
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={skew}
            onChange={(e) => setSkew(Number(e.target.value))}
            aria-label="Skew"
            aria-valuemin={0}
            aria-valuemax={1}
            aria-valuenow={skew}
            aria-valuetext={`${(skew * 100).toFixed(0)}%`}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Order Size: ${orderSize.toLocaleString()}
          </label>
          <input
            type="range"
            min="1000"
            max="100000"
            step="1000"
            value={orderSize}
            onChange={(e) => setOrderSize(Number(e.target.value))}
            aria-label="Order Size"
            aria-valuemin={1000}
            aria-valuemax={100000}
            aria-valuenow={orderSize}
            aria-valuetext={`$${orderSize.toLocaleString()}`}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>
      </div>

      {/* Crowded Side Toggle */}
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="crowded"
          checked={enteringCrowded}
          onChange={(e) => setEnteringCrowded(e.target.checked)}
          aria-label="Entering crowded side applies skew spread"
          className="w-4 h-4 text-blue-600 rounded"
        />
        <label htmlFor="crowded" className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Entering crowded side (applies skew spread)
        </label>
      </div>

      {/* Info */}
      <div className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
        <p><strong>Oracle Price:</strong> External reference from Polymarket/Kalshi (used for PnL calculation)</p>
        <p><strong>Execution Price:</strong> Oracle price + dynamic spreads (actual trade fill price)</p>
        <p><strong>Spreads protect LPs</strong> from timing attacks and certainty farming</p>
      </div>
    </div>
  );
}
