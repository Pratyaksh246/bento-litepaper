'use client';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

interface InterestRateData {
  utilization: number;
  borrow_apr: string;
  tier: string;
}

interface InterestRateChartProps {
  data: InterestRateData[];
  title?: string;
}

const TIER_COLORS: Record<string, string> = {
  'Tier 1': '#3b82f6',
  'Tier 2': '#10b981',
  'Tier 3': '#f59e0b',
  'Tier 4': '#ef4444',
  'Tier 5': '#8b5cf6'
};

export function InterestRateChart({ data, title }: InterestRateChartProps) {
  // Transform data to group by tier
  const tiers = Array.from(new Set(data.map(d => d.tier)));

  // Create data points organized by utilization
  const chartData = data.reduce((acc: any[], curr) => {
    const existing = acc.find(item => item.utilization === curr.utilization);
    if (existing) {
      existing[curr.tier] = parseFloat(curr.borrow_apr);
    } else {
      acc.push({
        utilization: curr.utilization,
        [curr.tier]: parseFloat(curr.borrow_apr)
      });
    }
    return acc;
  }, []);

  return (
    <div className="w-full h-[500px] bg-white dark:bg-gray-900 rounded-lg p-6 shadow-lg">
      {title && (
        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
          {title}
        </h3>
      )}
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis
            dataKey="utilization"
            label={{ value: 'Utilization (%)', position: 'insideBottom', offset: -5 }}
            stroke="#9ca3af"
          />
          <YAxis
            label={{ value: 'Borrow APR (%)', angle: -90, position: 'insideLeft' }}
            stroke="#9ca3af"
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: '1px solid #374151',
              borderRadius: '0.5rem'
            }}
            formatter={(value: number) => [`${value.toFixed(2)}%`, 'APR']}
          />
          <Legend />
          {tiers.map(tier => (
            <Line
              key={tier}
              type="monotone"
              dataKey={tier}
              stroke={TIER_COLORS[tier] || '#64748b'}
              strokeWidth={2}
              dot={false}
              name={tier}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
