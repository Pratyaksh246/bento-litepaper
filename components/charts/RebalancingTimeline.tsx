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

interface RebalancingData {
  hour: number;
  sports: number;
  politics: number;
  crypto: number;
  technology?: number;
  culture?: number;
  economy?: number;
}

interface RebalancingTimelineProps {
  data: RebalancingData[];
  title?: string;
}

const COMPARTMENT_COLORS = {
  sports: '#3b82f6',
  politics: '#ef4444',
  crypto: '#f59e0b',
  technology: '#10b981',
  culture: '#8b5cf6',
  economy: '#06b6d4'
};

export function RebalancingTimeline({ data, title }: RebalancingTimelineProps) {
  return (
    <div className="w-full h-[500px] bg-white dark:bg-gray-900 rounded-lg p-6 shadow-lg">
      {title && (
        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
          {title}
        </h3>
      )}
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis
            dataKey="hour"
            label={{ value: 'Time (hours)', position: 'insideBottom', offset: -5 }}
            stroke="#9ca3af"
          />
          <YAxis
            label={{ value: 'Value (USDC)', angle: -90, position: 'insideLeft' }}
            stroke="#9ca3af"
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: '1px solid #374151',
              borderRadius: '0.5rem'
            }}
            formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="sports"
            stroke={COMPARTMENT_COLORS.sports}
            strokeWidth={2}
            name="Sports"
          />
          <Line
            type="monotone"
            dataKey="politics"
            stroke={COMPARTMENT_COLORS.politics}
            strokeWidth={2}
            name="Politics"
          />
          <Line
            type="monotone"
            dataKey="crypto"
            stroke={COMPARTMENT_COLORS.crypto}
            strokeWidth={2}
            name="Crypto"
          />
          <Line
            type="monotone"
            dataKey="technology"
            stroke={COMPARTMENT_COLORS.technology}
            strokeWidth={2}
            name="Technology"
          />
          <Line
            type="monotone"
            dataKey="culture"
            stroke={COMPARTMENT_COLORS.culture}
            strokeWidth={2}
            name="Culture"
          />
          <Line
            type="monotone"
            dataKey="economy"
            stroke={COMPARTMENT_COLORS.economy}
            strokeWidth={2}
            name="Economy"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
