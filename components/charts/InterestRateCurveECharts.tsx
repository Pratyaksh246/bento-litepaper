// components/charts/InterestRateCurveECharts.tsx
'use client';

import { useEffect, useState } from "react";
import { interestRateCurveConfig } from "@/charts/config/interestRateCurve";
import { BaseChart } from "./BaseChart";
import { ChartCard } from "@/components/ui/ChartCard";

interface InterestRateDataPoint {
  utilization: number;
  borrow_apr: number;
  tier: string;
}

export const InterestRateCurveECharts = () => {
  const [rates, setRates] = useState<InterestRateDataPoint[] | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load data from the JSON file
    fetch('/data/interest-rate-curve.json')
      .then(res => res.json())
      .then(data => {
        setRates(data.curve);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  if (loading || !rates) {
    return (
      <ChartCard
        title="Dynamic Interest Rate Curve"
        subtitle="5-Tier utilization-based APR structure"
      >
        <div className="h-[400px] animate-pulse bg-gray-100" />
      </ChartCard>
    );
  }

  const option = interestRateCurveConfig(rates);

  return (
    <ChartCard
      title="Dynamic Interest Rate Curve"
      subtitle="5-Tier utilization-based APR structure"
    >
      <BaseChart option={option} height="400px" />
    </ChartCard>
  );
};
