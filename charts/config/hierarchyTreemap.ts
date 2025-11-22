// charts/config/hierarchyTreemap.ts
import { bentoTheme } from "@/theme/bentoTheme";
import type { EChartsOption } from "echarts";
import type { HierarchyDatum } from "@/lib/types/markets";

export const hierarchyTreemapConfig = (
  data: HierarchyDatum[]
): EChartsOption => ({
  tooltip: {
    trigger: "item",
    formatter: (params: any) => {
      const value = params.value;
      const name = params.name;
      return `${name}: ${value.toFixed(2)}%`;
    },
  },
  series: [
    {
      type: "treemap",
      data: data,
      width: "100%",
      height: "100%",
      roam: false,
      nodeClick: false,
      breadcrumb: {
        show: false,
      },
      label: {
        show: true,
        formatter: (params: any) => {
          const value = params.value;
          if (value > 2) {
            return `{name|${params.name}}\n{value|${value.toFixed(1)}%}`;
          }
          return "";
        },
        rich: {
          name: {
            fontSize: 11,
            color: "#fff",
            fontWeight: 600,
          },
          value: {
            fontSize: 10,
            color: "rgba(255,255,255,0.8)",
          },
        },
      },
      upperLabel: {
        show: true,
        height: 30,
        color: "#fff",
        fontSize: 12,
        fontWeight: 600,
      },
      itemStyle: {
        borderColor: "#fff",
        borderWidth: 2,
        gapWidth: 2,
      },
      levels: [
        {
          itemStyle: {
            borderColor: "#fff",
            borderWidth: 0,
            gapWidth: 1,
          },
        },
        {
          color: bentoTheme.colors.chartPalette,
          colorSaturation: [0.5, 0.8],
        },
        {
          colorSaturation: [0.4, 0.6],
        },
        {
          colorSaturation: [0.3, 0.5],
        },
      ],
    },
  ],
});
