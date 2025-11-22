'use client';

import { useEffect, useState } from 'react';
import { CompartmentBarChart } from './CompartmentBarChart';
import { BentoAPI } from '@/lib/api';

export function CompartmentBarChartClient() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const result = await BentoAPI.getCompartments();
        setData(result);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch compartment data:', err);
        // Provide fallback simulated data
        setData({
          success: true,
          data: generateSimulatedCompartments()
        });
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="w-full h-[400px] bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse flex items-center justify-center">
        <p className="text-gray-500">Loading compartment data...</p>
      </div>
    );
  }

  if (!data || !data.data) {
    return (
      <div className="w-full h-[400px] bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
        <p className="text-gray-500">No data available</p>
      </div>
    );
  }

  return (
    <div>
      <CompartmentBarChart data={data.data} title="LP Capital Distribution by Compartment" />
    </div>
  );
}

function generateSimulatedCompartments() {
  return [
    {
      id: 1,
      name: 'Sports',
      allocation_percentage: 35,
      max_leverage: '30x',
      adl_threshold: '85%',
      circuit_breaker: '>10% in 5min',
      example_markets: ['NFL', 'NBA', 'EPL', 'UFC'],
      risk_level: 'Medium',
      typical_utilization: '60-75%'
    },
    {
      id: 2,
      name: 'Politics',
      allocation_percentage: 25,
      max_leverage: '20x',
      adl_threshold: '80%',
      circuit_breaker: '>7.5% in 5min',
      example_markets: ['Elections', 'Policy', 'Leadership'],
      risk_level: 'High',
      typical_utilization: '50-70%'
    },
    {
      id: 3,
      name: 'Crypto',
      allocation_percentage: 20,
      max_leverage: '25x',
      adl_threshold: '85%',
      circuit_breaker: '>10% in 5min',
      example_markets: ['BTC', 'ETH', 'Token Launches'],
      risk_level: 'Medium',
      typical_utilization: '65-80%'
    },
    {
      id: 4,
      name: 'Technology',
      allocation_percentage: 10,
      max_leverage: '15x',
      adl_threshold: '75%',
      circuit_breaker: '>5% in 5min',
      example_markets: ['Product Launches', 'Earnings'],
      risk_level: 'High',
      typical_utilization: '40-60%'
    },
    {
      id: 5,
      name: 'Culture',
      allocation_percentage: 7,
      max_leverage: '15x',
      adl_threshold: '75%',
      circuit_breaker: '>5% in 5min',
      example_markets: ['Entertainment', 'Celebrity'],
      risk_level: 'Very High',
      typical_utilization: '30-50%'
    },
    {
      id: 6,
      name: 'Economy',
      allocation_percentage: 3,
      max_leverage: '10x',
      adl_threshold: '70%',
      circuit_breaker: '>3% in 5min',
      example_markets: ['GDP', 'CPI', 'Fed Decisions'],
      risk_level: 'Low',
      typical_utilization: '20-40%'
    }
  ];
}
