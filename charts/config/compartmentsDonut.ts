// charts/config/compartmentsDonut.ts
import { bentoTheme } from "@/theme/bentoTheme";
import type { EChartsOption } from "echarts";
import type { CompartmentsResponse } from "@/lib/types/protocol";

export const compartmentsDonutConfig = (
  data: CompartmentsResponse
): EChartsOption => ({
  tooltip: {
    trigger: "item",
    formatter: "{b}: {c}% <br/>Risk: {d}",
  },
  legend: {
    bottom: 0,
    textStyle: {
      color: bentoTheme.colors.textSecondary,
    },
  },
  series: [
    {
      name: "COMB Allocation",
      type: "pie",
      radius: ["45%", "75%"],
      avoidLabelOverlap: false,
      itemStyle: {
        borderRadius: 8,
        borderColor: "#fff",
        borderWidth: 2,
      },
      label: {
        show: true,
        formatter: "{b}\n{c}%",
        fontSize: 11,
      },
      emphasis: {
        label: {
          show: true,
          fontSize: 13,
          fontWeight: "bold",
        },
      },
      data: data.data.map((compartment, i) => ({
        name: compartment.name,
        value: compartment.allocation_percentage,
        itemStyle: {
          color:
            bentoTheme.colors.chartPalette[
              i % bentoTheme.colors.chartPalette.length
            ],
        },
        d: compartment.risk_level,
      })),
    },
  ],
});
