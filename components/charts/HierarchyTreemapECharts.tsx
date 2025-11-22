// components/charts/HierarchyTreemapECharts.tsx
'use client';

import { useEffect, useState } from "react";
import { fetchHierarchy } from "@/lib/api/bentoMarketApi";
import type { HierarchyDatum } from "@/lib/types/markets";
import { BaseChart } from "./BaseChart";
import type { EChartsOption } from "echarts";
import { bentoTheme } from "@/theme/bentoTheme";

// Domain color mapping for treemap
const DOMAIN_COLORS: Record<string, string> = {
  politics: '#3B82F6',  // Blue
  sports: '#0EA5E9',     // Sky
  macro_economy: '#14B8A6', // Teal
  crypto: '#A855F7',     // Purple
  geography: '#F97316',  // Orange
  entertainment: '#EC4899', // Pink
  science_tech: '#06B6D4', // Cyan
  equities: '#10B981',   // Green
  legislative: '#F59E0B', // Amber
  business_trade: '#EF4444', // Red
  speculation: '#6B7280', // Gray
  geopolitics: '#6366F1', // Indigo
  culture: '#8B5CF6',    // Violet
  other: '#64748B',      // Slate
  legal: '#78716C',      // Stone
  climate: '#059669',    // Emerald
  social_events: '#F43F5E', // Rose
  disasters: '#D946EF',  // Fuchsia
  health: '#84CC16',     // Lime
  social_media: '#EAB308', // Yellow
  security: '#71717A',   // Zinc
  transportation: '#737373', // Neutral
  demographics: '#60A5FA', // Light blue
};

export const HierarchyTreemapECharts = () => {
  const [hierarchy, setHierarchy] = useState<HierarchyDatum[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHierarchy()
      .then(data => {
        setHierarchy(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Failed to fetch hierarchy:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div>
        <h4 className="text-lg font-bold mb-1">Interactive Mind Map</h4>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Volume Hierarchy Mind Map</p>
        <div className="h-[600px] animate-pulse bg-gray-100 rounded-lg" />
      </div>
    );
  }

  if (!hierarchy || hierarchy.length === 0) {
    return (
      <div>
        <h4 className="text-lg font-bold mb-1">Interactive Mind Map</h4>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Volume Hierarchy Mind Map</p>
        <div className="h-[600px] flex items-center justify-center text-gray-500 bg-gray-50 rounded-lg">
          No data available
        </div>
      </div>
    );
  }

  // Transform data for treemap
  const treemapData = hierarchy.map(domain => ({
    name: domain.name.replace(/_/g, ' ').toUpperCase(),
    value: domain.value,
    children: domain.children,
    itemStyle: {
      color: DOMAIN_COLORS[domain.name] || bentoTheme.colors.primary,
    },
  }));

  const option: EChartsOption = {
    tooltip: {
      formatter: (params: any) => {
        if (params.data) {
          const percent = ((params.data.value / hierarchy.reduce((sum, item) => sum + item.value, 0)) * 100).toFixed(2);
          return `<strong>${params.name}</strong><br/>Volume: ${percent}%<br/>Value: $${params.data.value.toFixed(2)}B`;
        }
        return params.name;
      },
    },
    series: [
      {
        type: 'treemap',
        data: treemapData,
        roam: true,
        nodeClick: 'zoomToNode',
        breadcrumb: {
          show: true,
          itemStyle: {
            color: 'rgba(0,0,0,0.7)',
            textStyle: {
              color: '#fff',
            },
          },
        },
        label: {
          show: true,
          formatter: '{b}',
          fontSize: 14,
          fontWeight: 'bold',
          color: '#fff',
          textShadowBlur: 2,
          textShadowColor: 'rgba(0,0,0,0.5)',
        },
        upperLabel: {
          show: true,
          height: 30,
          textStyle: {
            fontSize: 16,
            fontWeight: 'bold',
          },
        },
        levels: [
          {
            itemStyle: {
              borderColor: '#fff',
              borderWidth: 2,
              gapWidth: 2,
            },
          },
          {
            itemStyle: {
              borderColor: '#fff',
              borderWidth: 1,
              gapWidth: 1,
            },
            colorSaturation: [0.35, 0.5],
          },
          {
            colorSaturation: [0.2, 0.4],
            colorMappingBy: 'value',
          },
        ],
      },
    ],
  };

  return (
    <div>
      <h4 className="text-lg font-bold mb-1">Interactive Mind Map</h4>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Volume Hierarchy Mind Map - Click to explore subcategories</p>
      <BaseChart option={option} height="600px" />
    </div>
  );
};
