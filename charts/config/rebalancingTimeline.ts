// charts/config/rebalancingTimeline.ts
import { bentoTheme } from "@/theme/bentoTheme";
import type { EChartsOption } from "echarts";
import type { RebalancingResponse } from "@/lib/types/protocol";

// Generate more granular mock data for better visualization
function generateDetailedRebalancingData() {
  const totalDeposit = 10000;
  const targets = {
    sports: 35,
    politics: 25,
    crypto: 20,
    technology: 10,
    culture: 7,
    economy: 3
  };

  const initial = {
    sports: 7000,
    politics: 3000,
    crypto: 2000,
    technology: 1000,
    culture: 700,
    economy: 300
  };

  const timeline = [];
  for (let hour = 0; hour <= 72; hour += 3) { // Every 3 hours for more detail
    const progress = hour / 72;
    const snapshot: any = { hour };

    Object.keys(targets).forEach(compartment => {
      const target = totalDeposit * (targets[compartment as keyof typeof targets] / 100);
      const start = initial[compartment as keyof typeof initial];
      snapshot[compartment] = ((start + (target - start) * progress) / totalDeposit) * 100;
    });

    snapshot.status = hour === 0 ? 'Initial' : hour === 72 ? 'Balanced' : 'Rebalancing';
    snapshot.rebalancing_needed = hour < 72;
    timeline.push(snapshot);
  }

  return timeline;
}

export const rebalancingTimelineConfig = (
  data: RebalancingResponse | null
): EChartsOption => {
  // Use provided data or generate detailed mock data
  const timeline = data?.data?.timeline || generateDetailedRebalancingData();
  const compartments = data?.data?.target_allocations
    ? Object.keys(data.data.target_allocations)
    : ['sports', 'politics', 'crypto', 'technology', 'culture', 'economy'];

  return {
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "cross" },
      formatter: (params: any) => {
        let result = `<strong>Hour ${params[0].axisValue}</strong><br/>`;
        params.forEach((param: any) => {
          result += `${param.marker} ${param.seriesName}: ${param.value.toFixed(2)}%<br/>`;
        });
        return result;
      },
    },
    legend: {
      top: 0,
      textStyle: { color: bentoTheme.colors.textSecondary, fontSize: 11 },
      data: compartments.map(c => c.charAt(0).toUpperCase() + c.slice(1)),
    },
    grid: { left: 60, right: 40, bottom: 40, top: 60 },
    xAxis: {
      type: "category",
      boundaryGap: false,
      data: timeline.map((t) => t.hour),
      name: "Hours",
      nameLocation: "middle",
      nameGap: 25,
      axisLabel: { fontSize: 11 },
    },
    yAxis: {
      type: "value",
      name: "Allocation (%)",
      axisLabel: {
        formatter: "{value}%",
        fontSize: 11,
      },
    },
    series: compartments.map((compartment, idx) => ({
      name: compartment.charAt(0).toUpperCase() + compartment.slice(1),
      type: "line",
      smooth: true,
      symbol: "circle",
      symbolSize: 4,
      lineStyle: {
        width: 2,
        color:
          bentoTheme.colors.chartPalette[
            idx % bentoTheme.colors.chartPalette.length
          ],
      },
      itemStyle: {
        color:
          bentoTheme.colors.chartPalette[
            idx % bentoTheme.colors.chartPalette.length
          ],
      },
      emphasis: {
        focus: "series",
      },
      data: timeline.map((t) => {
        const value = t[compartment as keyof typeof t];
        return typeof value === 'number' ? value : 0;
      }),
    })),
  };
};
