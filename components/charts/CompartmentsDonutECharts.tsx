// components/charts/CompartmentsDonutECharts.tsx
import { Suspense } from "react";
import { fetchCompartments } from "@/lib/api/bentoProtocolApi";
import { compartmentsDonutConfig } from "@/charts/config/compartmentsDonut";
import { BaseChart } from "./BaseChart";
import { ChartCard } from "@/components/ui/ChartCard";

export const CompartmentsDonutECharts = async () => {
  const compartments = await fetchCompartments();
  const option = compartmentsDonutConfig(compartments);

  return (
    <ChartCard
      title="COMB Pool Allocation"
      subtitle="Default compartment allocation by category"
    >
      <Suspense fallback={<div className="h-[360px] animate-pulse bg-gray-100" />}>
        <BaseChart option={option} height="360px" />
      </Suspense>
    </ChartCard>
  );
};
