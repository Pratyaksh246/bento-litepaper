// charts/config/volumeTrend.ts
import { bentoTheme } from "@/theme/bentoTheme";
import type { EChartsOption } from "echarts";
import type { VolumeDatum } from "@/lib/types/markets";

export const volumeTrendConfig = (data: VolumeDatum[]): EChartsOption => ({
  tooltip: { trigger: "axis" },
  grid: { left: 40, right: 24, bottom: 40, top: 20 },
  xAxis: {
    type: "category",
    data: data.map((d) => d.date),
  },
  yAxis: { type: "value" },
  series: [
    {
      name: "Volume",
      type: "line",
      smooth: true,
      symbol: "circle",
      symbolSize: 4,
      lineStyle: {
        width: 3,
        color: bentoTheme.colors.primary,
      },
      itemStyle: { color: bentoTheme.colors.primary },
      areaStyle: { color: "rgba(45, 202, 4, 0.12)" },
      data: data.map((d) => d.volume),
    },
  ],
});
