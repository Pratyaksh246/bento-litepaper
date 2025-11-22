"use client";

import React, { useEffect, useRef } from "react";
import * as echarts from "echarts/core";
import {
  PieChart,
  LineChart,
  BarChart,
  RadarChart,
  TreemapChart,
  TreeChart,
} from "echarts/charts";
import {
  TooltipComponent,
  LegendComponent,
  GridComponent,
  TitleComponent,
  VisualMapComponent,
} from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";
import type { EChartsOption } from "echarts";
import { bentoEchartsTheme } from "@/theme/bentoTheme";

echarts.use([
  PieChart,
  LineChart,
  BarChart,
  RadarChart,
  TreemapChart,
  TreeChart,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  TitleComponent,
  VisualMapComponent,
  CanvasRenderer,
]);

echarts.registerTheme("bento", bentoEchartsTheme);

interface BaseChartProps {
  option: EChartsOption;
  height?: string;
}

export const BaseChart: React.FC<BaseChartProps> = ({ option, height = "320px" }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<echarts.EChartsType | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    if (!chartRef.current) {
      chartRef.current = echarts.init(ref.current, "bento");
    }

    // Set option with comprehensive safety checks
    if (chartRef.current && typeof chartRef.current.setOption === 'function') {
      try {
        chartRef.current.setOption(option, true); // notMerge: true to replace old option
      } catch (error) {
        // Silently handle any chart errors
      }
    }

    const handleResize = () => chartRef.current?.resize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [option]);

  // Cleanup on unmount only
  useEffect(() => {
    return () => {
      chartRef.current?.dispose();
      chartRef.current = null;
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ width: "100%", height }}
      aria-hidden="true"
    />
  );
};
