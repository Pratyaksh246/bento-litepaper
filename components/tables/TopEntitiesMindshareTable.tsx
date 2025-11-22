'use client';

import { useEffect, useState } from 'react';
import { fetchTopEntities } from '@/lib/api/bentoMarketApi';
import type { TopEntityDatum } from '@/lib/types/markets';

export const TopEntitiesMindshareTable = () => {
  const [entities, setEntities] = useState<TopEntityDatum[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTopEntities()
      .then(data => {
        // Sort by number of markets (mindshare) instead of volume
        const sorted = [...data].sort((a, b) => b.markets - a.markets);
        setEntities(sorted.slice(0, 15));
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="overflow-x-auto">
        <h4 className="text-lg font-bold mb-1">Top Entities by Mindshare</h4>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Data from Polymarket 2021-2025</p>
        <div className="h-[400px] animate-pulse bg-gray-100" />
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <h4 className="text-lg font-bold mb-1">Top Entities by Mindshare</h4>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Data from Polymarket 2021-2025</p>
      <table>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Entity</th>
            <th>Domain</th>
            <th>Markets</th>
            <th>Volume ($B)</th>
          </tr>
        </thead>
        <tbody>
          {entities.map((entity, idx) => (
            <tr key={entity.name}>
              <td>{idx + 1}</td>
              <td>{entity.name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</td>
              <td>{entity.domain.replace(/_/g, ' ')}</td>
              <td>{entity.markets.toLocaleString()}</td>
              <td>${entity.value.toFixed(2)}B</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 italic">
        Ranked by number of markets created, showing cultural relevance and community interest
      </p>
    </div>
  );
};
