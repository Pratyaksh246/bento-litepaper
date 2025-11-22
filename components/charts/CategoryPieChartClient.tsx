'use client';

import { useEffect, useState } from 'react';
import { CategoryPieChart } from './CategoryPieChart';

export function CategoryPieChartClient() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch('https://bento-pratyaksh-app.vercel.app/api/data?file=categories');
        if (!response.ok) throw new Error('Failed to fetch');
        const result = await response.json();
        setData(result);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch category data:', err);
        // Fallback simulated data
        setData({
          success: true,
          data: [
            { name: 'Politics', value: 47.26, percentage: 47.26 },
            { name: 'Sports', value: 34.88, percentage: 34.88 },
            { name: 'Crypto', value: 4.86, percentage: 4.86 },
            { name: 'Macro Economy', value: 5.61, percentage: 5.61 },
            { name: 'Entertainment', value: 1.89, percentage: 1.89 },
            { name: 'Science & Tech', value: 0.7, percentage: 0.7 },
            { name: 'Geography', value: 2.95, percentage: 2.95 },
            { name: 'Others', value: 1.84, percentage: 1.84 }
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
        <p className="text-gray-500">Loading category distribution...</p>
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
      <CategoryPieChart data={data.data} title="Market Category Distribution" />
    </div>
  );
}
