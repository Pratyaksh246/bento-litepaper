'use client';

import { useEffect, useState } from 'react';
import { InterestRateChart } from './InterestRateChart';
import { BentoAPI } from '@/lib/api';

export function InterestRateChartClient() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const result = await BentoAPI.getInterestRates();
        setData(result);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch interest rate data:', err);
        setError('Unable to load data. Using simulated data for demonstration.');
        // Provide fallback simulated data
        setData({
          success: true,
          data: generateSimulatedInterestRates()
        });
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="w-full h-[500px] bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse flex items-center justify-center">
        <p className="text-gray-500">Loading interest rate data...</p>
      </div>
    );
  }

  if (!data || !data.data) {
    return (
      <div className="w-full h-[500px] bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
        <p className="text-gray-500">No data available</p>
      </div>
    );
  }

  return (
    <div>
      {error && (
        <div className="mb-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg text-sm text-yellow-800 dark:text-yellow-200">
          {error}
        </div>
      )}
      <InterestRateChart data={data.data} title="Borrow APR by Utilization and Tier" />
    </div>
  );
}

function generateSimulatedInterestRates() {
  const tiers = ['Tier 1', 'Tier 2', 'Tier 3', 'Tier 4', 'Tier 5'];
  const data = [];

  for (let util = 0; util <= 100; util++) {
    for (const tier of tiers) {
      let apr;
      if (util < 50) {
        apr = (util / 50) * (tier === 'Tier 1' ? 10 : tier === 'Tier 2' ? 15 : tier === 'Tier 3' ? 20 : tier === 'Tier 4' ? 25 : 30);
      } else if (util < 70) {
        apr = (tier === 'Tier 1' ? 10 : tier === 'Tier 2' ? 15 : tier === 'Tier 3' ? 20 : tier === 'Tier 4' ? 25 : 30) +
              ((util - 50) / 20) * 15;
      } else if (util < 85) {
        apr = (tier === 'Tier 1' ? 25 : tier === 'Tier 2' ? 30 : tier === 'Tier 3' ? 35 : tier === 'Tier 4' ? 40 : 45) +
              ((util - 70) / 15) * 25;
      } else {
        apr = (tier === 'Tier 1' ? 50 : tier === 'Tier 2' ? 55 : tier === 'Tier 3' ? 60 : tier === 'Tier 4' ? 65 : 70) +
              ((util - 85) / 15) * 30;
      }

      data.push({
        utilization: util,
        borrow_apr: apr.toFixed(4),
        tier,
        tier_range: util < 30 ? '0-30%' : util < 60 ? '30-60%' : util < 80 ? '60-80%' : util < 90 ? '80-90%' : '90-100%'
      });
    }
  }

  return data;
}
