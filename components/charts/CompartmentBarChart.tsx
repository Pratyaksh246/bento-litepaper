'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';

interface CompartmentData {
  name: string;
  allocation_percentage: number;
  max_leverage: string;
  risk_level: string;
}

interface CompartmentBarChartProps {
  data: CompartmentData[];
  title?: string;
}

const RISK_COLORS: Record<string, string> = {
  'Low': '#10b981',
  'Medium': '#f59e0b',
  'High': '#ef4444',
  'Very High': '#dc2626'
};

export function CompartmentBarChart({ data, title }: CompartmentBarChartProps) {
  return (
    <div className="w-full h-[400px] bg-white dark:bg-gray-900 rounded-lg p-6 shadow-lg">
      {title && (
        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
          {title}
        </h3>
      )}
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis
            dataKey="name"
            stroke="#9ca3af"
            angle={-45}
            textAnchor="end"
            height={100}
          />
          <YAxis
            label={{ value: 'Allocation (%)', angle: -90, position: 'insideLeft' }}
            stroke="#9ca3af"
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: '1px solid #374151',
              borderRadius: '0.5rem'
            }}
            formatter={(value: number, name: string, props: any) => [
              `${value}%`,
              `Allocation (Max Leverage: ${props.payload.max_leverage})`
            ]}
          />
          <Legend />
          <Bar dataKey="allocation_percentage" name="Allocation %">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={RISK_COLORS[entry.risk_level] || '#64748b'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
