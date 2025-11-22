// components/charts/RiskComparisonRadarECharts.tsx
import { Suspense } from "react";
import { fetchRiskComparison } from "@/lib/api/bentoProtocolApi";
import { riskComparisonRadarConfig } from "@/charts/config/riskComparisonRadar";
import { BaseChart } from "./BaseChart";
import { ChartCard } from "@/components/ui/ChartCard";

export const RiskComparisonRadarECharts = async () => {
  const comparison = await fetchRiskComparison();
  const option = riskComparisonRadarConfig(comparison);

  return (
    <ChartCard
      title="Risk Architecture Comparison"
      subtitle="COMB vs Traditional Orderbook vs Single Pool CDP"
    >
      <Suspense fallback={<div className="h-[400px] animate-pulse bg-gray-100" />}>
        <BaseChart option={option} height="400px" />
      </Suspense>
    </ChartCard>
  );
};
