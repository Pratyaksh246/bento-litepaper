// charts/config/riskComparisonRadar.ts
import { bentoTheme } from "@/theme/bentoTheme";
import type { EChartsOption } from "echarts";
import type { RiskComparisonResponse } from "@/lib/types/protocol";

export const riskComparisonRadarConfig = (
  data: RiskComparisonResponse
): EChartsOption => {
  const features = data.data.features;
  const indicators = features.map(f => ({
    name: f.feature,
    max: 100
  }));

  return {
    tooltip: {
      trigger: "item",
    },
    legend: {
      bottom: 0,
      textStyle: { color: bentoTheme.colors.textSecondary },
      data: ["COMB (Bento)", "Orderbook", "Single Pool CDP"],
    },
    radar: {
      indicator: indicators,
      shape: "polygon",
      splitNumber: 4,
      axisName: {
        color: bentoTheme.colors.textSecondary,
        fontSize: 12,
      },
      splitLine: {
        lineStyle: {
          color: bentoTheme.colors.borderSubtle,
        },
      },
      splitArea: {
        areaStyle: {
          color: ["transparent", "transparent"],
        },
      },
    },
    series: [
      {
        name: "Risk Comparison",
        type: "radar",
        data: [
          {
            value: features.map(f => f.bento_comb.score),
            name: "COMB (Bento)",
            itemStyle: { color: bentoTheme.colors.chartPalette[0] },
            areaStyle: { opacity: 0.2 },
          },
          {
            value: features.map(f => f.traditional_orderbook.score),
            name: "Orderbook",
            itemStyle: { color: bentoTheme.colors.chartPalette[1] },
            areaStyle: { opacity: 0.2 },
          },
          {
            value: features.map(f => f.single_pool_cdp.score),
            name: "Single Pool CDP",
            itemStyle: { color: bentoTheme.colors.chartPalette[2] },
            areaStyle: { opacity: 0.2 },
          },
        ],
      },
    ],
  };
};
