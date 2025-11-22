// components/charts/VolumeTrendECharts.tsx
import { Suspense } from "react";
import { fetchVolume } from "@/lib/api/bentoMarketApi";
import { volumeTrendConfig } from "@/charts/config/volumeTrend";
import { BaseChart } from "./BaseChart";
import { ChartCard } from "@/components/ui/ChartCard";

export const VolumeTrendECharts = async () => {
  const volume = await fetchVolume();
  const option = volumeTrendConfig(volume);

  return (
    <ChartCard
      title="Weekly Volume Trend"
      subtitle="Volume growth trajectory over time"
    >
      <Suspense fallback={<div className="h-[320px] animate-pulse bg-gray-100" />}>
        <BaseChart option={option} />
      </Suspense>
    </ChartCard>
  );
};
