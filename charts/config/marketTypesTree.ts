// charts/config/marketTypesTree.ts
import { bentoTheme } from "@/theme/bentoTheme";
import type { EChartsOption } from "echarts";

export const marketTypesTreeConfig = (): EChartsOption => {
  return {
    tooltip: {
      trigger: "item",
      formatter: (params: any) => {
        return `${params.name}`;
      },
    },
    series: [
      {
        type: "tree",
        data: [
          {
            name: "Bento",
            value: 100,
            itemStyle: {
              color: bentoTheme.colors.primary,
            },
            children: [
              {
                name: "Social Layer",
                value: 60,
                itemStyle: {
                  color: bentoTheme.colors.chartPalette[0],
                },
                children: [
                  {
                    name: "Binary Markets",
                    value: 20,
                    itemStyle: {
                      color: bentoTheme.colors.chartPalette[1],
                    },
                  },
                  {
                    name: "Continuous Markets",
                    value: 15,
                    itemStyle: {
                      color: bentoTheme.colors.chartPalette[2],
                    },
                  },
                  {
                    name: "MatchUps",
                    value: 15,
                    itemStyle: {
                      color: bentoTheme.colors.chartPalette[3],
                    },
                  },
                  {
                    name: "Fantasy",
                    value: 10,
                    itemStyle: {
                      color: bentoTheme.colors.chartPalette[4],
                    },
                  },
                ],
              },
              {
                name: "Leverage Layer",
                value: 40,
                itemStyle: {
                  color: bentoTheme.colors.chartPalette[5],
                },
                children: [
                  {
                    name: "Binary Markets",
                    value: 40,
                    itemStyle: {
                      color: bentoTheme.colors.chartPalette[6],
                    },
                  },
                ],
              },
            ],
          },
        ],
        top: "10%",
        bottom: "10%",
        left: "5%",
        right: "5%",
        layout: "orthogonal",
        orient: "TB",
        symbol: "rect",
        symbolSize: (value: any, params: any) => {
          // Smaller boxes for layer 3 to prevent overlap
          const depth = params.treeAncestors?.length || 0;
          if (depth >= 3) {
            return [90, 36];
          }
          return [100, 40];
        },
        edgeShape: "polyline",
        edgeForkPosition: "50%",
        initialTreeDepth: -1,
        lineStyle: {
          width: 2,
          color: "#ccc",
        },
        itemStyle: {
          borderWidth: 2,
          borderColor: "#fff",
        },
        label: {
          position: "inside",
          fontSize: 12,
          fontWeight: "bold",
          color: "#fff",
          formatter: (params: any) => params.name,
        },
        leaves: {
          label: {
            position: "inside",
            fontSize: 10,
            color: "#fff",
          },
        },
        emphasis: {
          focus: "descendant",
        },
        expandAndCollapse: false,
        animationDuration: 550,
        animationDurationUpdate: 750,
      },
    ],
  };
};
