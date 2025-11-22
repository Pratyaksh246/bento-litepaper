// components/charts/RebalancingTimelineECharts.tsx
'use client';

import { useEffect, useState } from "react";
import { fetchRebalancing } from "@/lib/api/bentoProtocolApi";
import { rebalancingTimelineConfig } from "@/charts/config/rebalancingTimeline";
import { BaseChart } from "./BaseChart";
import { ChartCard } from "@/components/ui/ChartCard";
import type { RebalancingResponse } from "@/lib/types/protocol";

export const RebalancingTimelineECharts = () => {
  const [rebalancing, setRebalancing] = useState<RebalancingResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRebalancing()
      .then(data => {
        setRebalancing(data);
        setLoading(false);
      })
      .catch(() => {
        // Will use mock data from config
        setRebalancing(null);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <ChartCard
        title="72-Hour Rebalancing Timeline"
        subtitle="Gradual rebalancing across compartments (3-hour intervals)"
      >
        <div className="h-[380px] animate-pulse bg-gray-100" />
      </ChartCard>
    );
  }

  const option = rebalancingTimelineConfig(rebalancing);

  return (
    <ChartCard
      title="72-Hour Rebalancing Timeline"
      subtitle="Gradual rebalancing across compartments (3-hour intervals)"
    >
      <BaseChart option={option} height="380px" />
    </ChartCard>
  );
};
