// charts/config/interestRateCurve.ts
import type { EChartsOption } from "echarts";
import { bentoTheme } from "@/theme/bentoTheme";

interface InterestRateDataPoint {
  utilization: number;
  borrow_apr: number;
  tier: string;
}

export const interestRateCurveConfig = (
  data: InterestRateDataPoint[]
): EChartsOption => {
  const tiers = Array.from(new Set(data.map((d) => d.tier)));

  return {
    tooltip: {
      trigger: "axis",
      formatter: (params: any) => {
        const p = params[0];
        const apr = p.data?.apr ?? p.data?.[1];
        const tier = p.seriesName;
        return `Utilization: ${p.axisValue}%<br/>APR: ${apr}%<br/>${tier}`;
      },
    },
    legend: {
      top: 0,
      textStyle: {
        color: bentoTheme.colors.textSecondary,
        fontSize: 12,
      },
      data: tiers,
    },
    grid: { top: 40, left: 40, right: 24, bottom: 40 },
    xAxis: {
      type: "value",
      name: "Utilization (%)",
      min: 0,
      max: 100,
    },
    yAxis: {
      type: "value",
      name: "Borrow APR (%)",
    },
    series: tiers.map((tier, idx) => {
      const color =
        bentoTheme.colors.chartPalette[
          idx % bentoTheme.colors.chartPalette.length
        ];
      return {
        name: tier,
        type: "line",
        smooth: true,
        showSymbol: false,
        lineStyle: {
          width: 2.5,
          color,
        },
        itemStyle: { color },
        data: data
          .filter((d) => d.tier === tier)
          .map((d) => ({
            value: [d.utilization, d.borrow_apr],
            apr: d.borrow_apr.toFixed(2),
          })),
      };
    }),
  };
};
