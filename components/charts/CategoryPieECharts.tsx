// components/charts/CategoryPieECharts.tsx
import { Suspense } from "react";
import { fetchCategories } from "@/lib/api/bentoMarketApi";
import { categoryDistributionConfig } from "@/charts/config/categoryDistribution";
import { BaseChart } from "./BaseChart";
import { ChartCard } from "@/components/ui/ChartCard";

export const CategoryPieECharts = async () => {
  const categories = await fetchCategories();
  const option = categoryDistributionConfig(categories);

  return (
    <ChartCard
      title="Prediction Markets by Category"
      subtitle="Share of markets by category across existing platforms"
    >
      <Suspense fallback={<div className="h-[320px] animate-pulse bg-gray-100" />}>
        <BaseChart option={option} />
      </Suspense>
    </ChartCard>
  );
};
