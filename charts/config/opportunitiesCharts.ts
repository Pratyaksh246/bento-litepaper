// charts/config/opportunitiesCharts.ts
import { bentoTheme } from "@/theme/bentoTheme";
import type { EChartsOption } from "echarts";
import type { OpportunitiesData } from "@/lib/types/markets";

export const highEngagementTopicsConfig = (
  data: OpportunitiesData
): EChartsOption => {
  const topOpps = data.top_opportunities.slice(0, 10);

  return {
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "shadow" },
      formatter: (params: any) => {
        const item = params[0];
        const opp = topOpps[item.dataIndex];
        return `${opp.topic}<br/>Views: ${(opp.youtube_views / 1e9).toFixed(2)}B<br/>Videos: ${opp.video_count.toLocaleString()}<br/>Engagement: ${(opp.avg_engagement * 100).toFixed(2)}%`;
      },
    },
    grid: { left: 140, right: 40, bottom: 40, top: 20 },
    xAxis: {
      type: "value",
      name: "YouTube Views (B)",
      axisLabel: {
        formatter: (value: number) => `${(value / 1e9).toFixed(1)}B`,
      },
    },
    yAxis: {
      type: "category",
      data: topOpps.map((d) => d.topic),
      axisLabel: { fontSize: 11 },
    },
    series: [
      {
        name: "Views",
        type: "bar",
        data: topOpps.map((d, i) => ({
          value: d.youtube_views,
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

export const googleTrendsConfig = (
  data: OpportunitiesData
): EChartsOption => {
  const topOpps = data.top_opportunities.slice(0, 12);

  return {
    tooltip: {
      trigger: "axis",
      formatter: (params: any) => {
        const item = params[0];
        const opp = topOpps[item.dataIndex];
        return `${opp.topic}<br/>Opportunity Score: ${opp.opportunity_score.toFixed(2)}<br/>Views: ${(opp.youtube_views / 1e9).toFixed(2)}B<br/>Creators: ${opp.creator_count}`;
      },
    },
    grid: { left: 60, right: 40, bottom: 60, top: 40 },
    xAxis: {
      type: "category",
      data: topOpps.map((d) => d.topic),
      axisLabel: {
        rotate: 45,
        fontSize: 10,
      },
    },
    yAxis: {
      type: "value",
      name: "Opportunity Score",
    },
    series: [
      {
        name: "Score",
        type: "line",
        data: topOpps.map((d) => d.opportunity_score),
        smooth: true,
        symbol: "circle",
        symbolSize: 6,
        lineStyle: {
          width: 2,
          color: bentoTheme.colors.primary,
        },
        itemStyle: { color: bentoTheme.colors.primary },
        areaStyle: { color: "rgba(45, 202, 4, 0.1)" },
      },
    ],
  };
};

export const geographicDistributionConfig = (
  data: OpportunitiesData
): EChartsOption => {
  const stats = data.stats;

  return {
    tooltip: {
      trigger: "item",
      formatter: (params: any) => {
        return `${params.name}<br/>${params.value.toLocaleString()}`;
      },
    },
    series: [
      {
        name: "Geographic Stats",
        type: "pie",
        radius: ["40%", "70%"],
        data: [
          {
            name: "Countries Reached",
            value: stats.countries_reached,
            itemStyle: { color: bentoTheme.colors.chartPalette[0] },
          },
          {
            name: "Total Subreddits",
            value: stats.total_subreddits,
            itemStyle: { color: bentoTheme.colors.chartPalette[1] },
          },
          {
            name: "Topics Covered",
            value: stats.topics_covered,
            itemStyle: { color: bentoTheme.colors.chartPalette[2] },
          },
        ],
        label: {
          show: true,
          formatter: "{b}\n{c}",
          fontSize: 11,
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 13,
            fontWeight: "bold",
          },
        },
      },
    ],
  };
};
