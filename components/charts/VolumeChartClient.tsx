'use client';

import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';

export function VolumeChartClient() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('https://bento-pratyaksh-app.vercel.app/api/data?file=volume');
        if (!response.ok) throw new Error('Failed to fetch');
        const result = await response.json();
        setData(result);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch volume data:', err);
        // Fallback simulated data
        setData({
          success: true,
          data: [
            { week: 'Week 1', volume: 150 },
            { week: 'Week 2', volume: 280 },
            { week: 'Week 3', volume: 420 },
            { week: 'Week 4', volume: 650 },
            { week: 'Week 5', volume: 890 },
            { week: 'Week 6', volume: 1000 }
          ]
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
        <p className="text-gray-500">Loading volume data...</p>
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
    <div className="w-full">
      <div className="chart-container">
        <h3 className="mb-4">Weekly Volume Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data.data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="week" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip
              contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
              labelStyle={{ color: '#F3F4F6' }}
            />
            <Legend />
            <Area type="monotone" dataKey="volume" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} name="Volume ($M)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
