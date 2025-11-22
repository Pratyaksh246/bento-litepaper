// components/charts/TopEntitiesBarECharts.tsx
'use client';

import { useEffect, useState } from "react";
import { fetchTopEntities } from "@/lib/api/bentoMarketApi";
import { topEntitiesBarConfig } from "@/charts/config/topEntitiesBar";
import { BaseChart } from "./BaseChart";
import { ChartCard } from "@/components/ui/ChartCard";
import type { TopEntityDatum } from "@/lib/types/markets";

export const TopEntitiesBarECharts = () => {
  const [entities, setEntities] = useState<TopEntityDatum[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTopEntities()
      .then(data => {
        setEntities(data);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <ChartCard
        title="Top Entities by Volume"
        subtitle="Top 15 entities ranked by total trading volume"
      >
        <div className="h-[400px] animate-pulse bg-gray-100" />
      </ChartCard>
    );
  }

  const option = topEntitiesBarConfig(entities);

  return (
    <ChartCard
      title="Top Entities by Volume"
      subtitle="Top 15 entities ranked by total trading volume | Data from Polymarket 2021-2025"
    >
      <BaseChart option={option} height="400px" />
    </ChartCard>
  );
};
