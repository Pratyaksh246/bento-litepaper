'use client';

import { marketTypesTreeConfig } from "@/charts/config/marketTypesTree";
import { BaseChart } from "./BaseChart";
import { ChartCard } from "@/components/ui/ChartCard";

export const MarketTypesTreeECharts = () => {
  const option = marketTypesTreeConfig();

  return (
    <ChartCard
      title="Market Type Hierarchy"
      subtitle="Bento's dual-layer market structure"
    >
      <BaseChart option={option} height="400px" />
    </ChartCard>
  );
};
