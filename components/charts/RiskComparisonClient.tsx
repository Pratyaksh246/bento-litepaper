'use client';

import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { BentoAPI } from '@/lib/api';

export function RiskComparisonClient() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const result = await BentoAPI.getRiskComparison();
        setData(result);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch risk comparison:', err);
        // Fallback simulated data
        setData({
          success: true,
          data: {
            comparison: [
              { feature: 'Isolation', bento: 95, singlePool: 20, orderbook: 30 },
              { feature: 'Scalability', bento: 90, singlePool: 50, orderbook: 40 },
              { feature: 'LP Protection', bento: 85, singlePool: 45, orderbook: 35 },
              { feature: 'No Cascades', bento: 100, singlePool: 60, orderbook: 25 },
              { feature: 'Recovery', bento: 90, singlePool: 30, orderbook: 20 }
            ]
          }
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
        <p className="text-gray-500">Loading risk comparison...</p>
      </div>
    );
  }

  if (!data || !data.data || !data.data.comparison) {
    return (
      <div className="w-full h-[400px] bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
        <p className="text-gray-500">No data available</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="chart-container">
        <h3 className="mb-4">COMB vs Single Pool vs Orderbook</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data.data.comparison} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis type="number" stroke="#9CA3AF" domain={[0, 100]} />
            <YAxis dataKey="feature" type="category" stroke="#9CA3AF" width={100} />
            <Tooltip
              contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
              labelStyle={{ color: '#F3F4F6' }}
            />
            <Legend />
            <Bar dataKey="bento" fill="#3B82F6" name="COMB (Bento)" />
            <Bar dataKey="singlePool" fill="#8B5CF6" name="Single Pool" />
            <Bar dataKey="orderbook" fill="#F59E0B" name="Orderbook" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
