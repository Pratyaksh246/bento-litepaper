// charts/config/categoryDistribution.ts
import type { EChartsOption } from "echarts";
import type { CategoryDatum } from "@/lib/types/markets";
import { bentoTheme } from "@/theme/bentoTheme";

export const categoryDistributionConfig = (
  data: CategoryDatum[]
): EChartsOption => ({
  tooltip: {
    trigger: "item",
  },
  legend: {
    bottom: 0,
    textStyle: {
      color: bentoTheme.colors.textSecondary,
      fontSize: 12,
    },
  },
  series: [
    {
      name: "Category Share",
      type: "pie",
      radius: ["40%", "70%"],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 8,
        borderColor: "#ffffff",
        borderWidth: 2,
      },
      label: { show: false },
      emphasis: {
        label: {
          show: true,
          formatter: "{b}: {d}%",
          fontWeight: 600,
          color: bentoTheme.colors.textPrimary,
        },
      },
      data: data.map((d, i) => ({
        name: d.category,
        value: d.percentage,
        itemStyle: {
          color:
            bentoTheme.colors.chartPalette[
              i % bentoTheme.colors.chartPalette.length
            ],
        },
      })),
    },
  ],
});
