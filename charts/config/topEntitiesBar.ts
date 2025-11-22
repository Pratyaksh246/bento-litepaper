// charts/config/topEntitiesBar.ts
import { bentoTheme } from "@/theme/bentoTheme";
import type { EChartsOption } from "echarts";
import type { TopEntityDatum } from "@/lib/types/markets";

export const topEntitiesBarConfig = (
  data: TopEntityDatum[]
): EChartsOption => {
  // Take top 15 entities
  const topData = data.slice(0, 15);

  // Calculate total volume for percentage calculation
  const totalVolume = data.reduce((sum, entity) => sum + entity.value, 0);

  return {
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow",
      },
      formatter: (params: any) => {
        const item = params[0];
        const entity = topData[item.dataIndex];
        return `${entity.name}<br/>Volume: $${entity.value.toFixed(2)}B<br/>Markets: ${entity.markets}<br/>Domain: ${entity.domain}`;
      },
    },
    grid: { left: 120, right: 40, bottom: 40, top: 20 },
    xAxis: {
      type: "value",
      name: "Volume ($B)",
      axisLabel: {
        formatter: "${value}B",
      },
    },
    yAxis: {
      type: "category",
      data: topData.map((d) => d.name.replace(/_/g, " ")),
      axisLabel: {
        fontSize: 11,
      },
    },
    series: [
      {
        name: "Volume",
        type: "bar",
        data: topData.map((d, i) => ({
          value: d.value,
          itemStyle: {
            color:
              bentoTheme.colors.chartPalette[
                i % bentoTheme.colors.chartPalette.length
              ],
          },
        })),
        barWidth: "60%",
      },
    ],
  };
};
