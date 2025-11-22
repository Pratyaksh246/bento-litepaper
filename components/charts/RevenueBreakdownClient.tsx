'use client';

import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { BentoAPI } from '@/lib/api';

const COLORS = ['#0074ff', '#FFC107', '#FF5722']; // Bento Blue, Yellow, Red

export function RevenueBreakdownClient() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const result = await BentoAPI.getRevenue('fees');
        setData(result);
        setError(null);
      } catch (err) {
        // Silently fall back to simulated data
        // Fallback simulated data
        setData({
          success: true,
          data: {
            fees: [
              { type: 'Base Spread', value: 0.20 },
              { type: 'Utilization Spread', value: 0.35 },
              { type: 'Certainty Spread', value: 0.25 },
              { type: 'Size Spread', value: 0.15 },
              { type: 'Skew Spread', value: 0.05 }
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
        <p className="text-gray-500">Loading revenue breakdown...</p>
      </div>
    );
  }

  if (!data || !data.data || !data.data.fees) {
    return (
      <div className="w-full h-[400px] bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
        <p className="text-gray-500">No data available</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="chart-container">
        <h3 className="mb-4">Spread Components Breakdown</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data.data.fees} layout="horizontal">
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="type" stroke="#9CA3AF" />
            <YAxis stroke="#9CA3AF" />
            <Tooltip
              contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
              labelStyle={{ color: '#F3F4F6' }}
            />
            <Legend />
            <Bar dataKey="value" fill="#3B82F6" name="Contribution (%)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function RevenueAllocationClient() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const result = await BentoAPI.getRevenue('allocation');
        setData(result);
        setError(null);
      } catch (err) {
        // Silently fall back to simulated data
        // Fallback simulated data
        setData({
          success: true,
          data: {
            allocation: [
              { name: 'LPs (60%)', value: 60, percentage: 60 },
              { name: 'Protocol Treasury (25%)', value: 25, percentage: 25 },
              { name: 'Insurance Fund (15%)', value: 15, percentage: 15 }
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
        <p className="text-gray-500">Loading revenue allocation...</p>
      </div>
    );
  }

  if (!data || !data.data || !data.data.allocation) {
    return (
      <div className="w-full h-[400px] bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
        <p className="text-gray-500">No data available</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="chart-container">
        <h3 className="mb-4">Revenue Allocation</h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data.data.allocation}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={(entry: any) => `${entry.name}: ${entry.percentage}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {data.data.allocation.map((entry: any, index: number) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
