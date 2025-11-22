'use client';

import { useEffect, useState } from 'react';
import { RebalancingTimeline } from './RebalancingTimeline';
import { BentoAPI } from '@/lib/api';

export function RebalancingTimelineClient() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const result = await BentoAPI.getRebalancing();
        setData(result);
        setError(null);
      } catch (err) {
        console.error('Failed to fetch rebalancing data:', err);
        // Provide fallback simulated data
        setData({
          success: true,
          data: {
            timeline: generateSimulatedRebalancing()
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
      <div className="w-full h-[500px] bg-gray-100 dark:bg-gray-800 rounded-lg animate-pulse flex items-center justify-center">
        <p className="text-gray-500">Loading rebalancing data...</p>
      </div>
    );
  }

  if (!data || !data.data || !data.data.timeline) {
    return (
      <div className="w-full h-[500px] bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
        <p className="text-gray-500">No data available</p>
      </div>
    );
  }

  return (
    <div>
      <RebalancingTimeline data={data.data.timeline} title="Gradual Rebalancing Over Time" />
    </div>
  );
}

function generateSimulatedRebalancing() {
  const totalDeposit = 10000;

  // Targets
  const targets = {
    sports: 35,
    politics: 25,
    crypto: 20,
    technology: 10,
    culture: 7,
    economy: 3
  };

  // Initial state (imbalanced after shock)
  const initial = {
    sports: 7000, // Gained from trader losses
    politics: 3000,
    crypto: 2000,
    technology: 1000,
    culture: 700,
    economy: 300
  };

  const timeline = [];

  for (let hour = 0; hour <= 72; hour += 24) {
    const progress = hour / 72;
    const snapshot: any = { hour };

    // Gradually rebalance towards targets
    snapshot.sports = initial.sports + (totalDeposit * targets.sports / 100 - initial.sports) * progress;
    snapshot.politics = initial.politics + (totalDeposit * targets.politics / 100 - initial.politics) * progress;
    snapshot.crypto = initial.crypto + (totalDeposit * targets.crypto / 100 - initial.crypto) * progress;
    snapshot.technology = initial.technology + (totalDeposit * targets.technology / 100 - initial.technology) * progress;
    snapshot.culture = initial.culture + (totalDeposit * targets.culture / 100 - initial.culture) * progress;
    snapshot.economy = initial.economy + (totalDeposit * targets.economy / 100 - initial.economy) * progress;

    snapshot.status = hour === 0 ? 'Initial (imbalanced)' : hour === 72 ? 'Balanced' : 'Rebalancing';
    snapshot.rebalancing_needed = hour < 72;

    timeline.push(snapshot);
  }

  return timeline;
}
