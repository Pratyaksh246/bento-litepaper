// components/charts/HierarchyTreemapECharts.tsx
'use client';

import { useEffect, useState, useRef } from "react";
import { fetchHierarchy } from "@/lib/api/bentoMarketApi";
import type { HierarchyDatum } from "@/lib/types/markets";
import * as echarts from "echarts/core";
import { TreeChart } from "echarts/charts";
import {
  TooltipComponent,
  LegendComponent,
} from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";

echarts.use([TreeChart, TooltipComponent, LegendComponent, CanvasRenderer]);

// Domain color mapping
const DOMAIN_COLORS: Record<string, string> = {
  politics: '#3B82F6',
  sports: '#0EA5E9',
  macro_economy: '#14B8A6',
  crypto: '#A855F7',
  geography: '#F97316',
  entertainment: '#EC4899',
  science_tech: '#06B6D4',
  equities: '#10B981',
  legislative: '#F59E0B',
  business_trade: '#EF4444',
  speculation: '#6B7280',
  geopolitics: '#6366F1',
  culture: '#8B5CF6',
  other: '#64748B',
  legal: '#78716C',
  climate: '#059669',
  social_events: '#F43F5E',
  disasters: '#D946EF',
  health: '#84CC16',
  social_media: '#EAB308',
  security: '#71717A',
  transportation: '#737373',
  demographics: '#60A5FA',
  united_states: '#3B82F6',
};

// Transform hierarchy data for ECharts tree
interface TreeNode {
  name: string;
  value: number;
  itemStyle?: { color: string };
  lineStyle?: { color: string };
  children?: TreeNode[];
  collapsed?: boolean;
}

function transformToTree(data: HierarchyDatum[], total: number): TreeNode {
  // Sort by value and take top domains
  const sortedData = [...data].sort((a, b) => b.value - a.value);
  const topDomains = sortedData.slice(0, 8); // Top 8 domains for readability

  const children: TreeNode[] = topDomains.map(domain => {
    const domainColor = DOMAIN_COLORS[domain.name.toLowerCase()] || '#6B7280';
    const domainPercent = ((domain.value / total) * 100).toFixed(1);

    // Get L2 children (verticals)
    const l2Children: TreeNode[] = (domain.children || [])
      .sort((a, b) => b.value - a.value)
      .slice(0, 5) // Top 5 L2 items per domain
      .map(l2 => {
        const l2Percent = ((l2.value / total) * 100).toFixed(1);

        // Get L3 children (entity classes) with proper spacing
        const l3Children: TreeNode[] = (l2.children || [])
          .sort((a, b) => b.value - a.value)
          .slice(0, 4) // Top 4 L3 items per L2
          .map(l3 => {
            const l3Percent = ((l3.value / total) * 100).toFixed(1);
            return {
              name: `${formatName(l3.name)} (${l3Percent}%)`,
              value: l3.value,
              itemStyle: { color: domainColor },
              lineStyle: { color: domainColor },
            };
          });

        return {
          name: `${formatName(l2.name)} (${l2Percent}%)`,
          value: l2.value,
          itemStyle: { color: domainColor },
          lineStyle: { color: domainColor },
          children: l3Children.length > 0 ? l3Children : undefined,
          collapsed: true, // Start collapsed for L3
        };
      });

    return {
      name: `${formatName(domain.name)} (${domainPercent}%)`,
      value: domain.value,
      itemStyle: { color: domainColor },
      lineStyle: { color: domainColor },
      children: l2Children.length > 0 ? l2Children : undefined,
      collapsed: false, // L1->L2 expanded by default
    };
  });

  return {
    name: 'Prediction Markets',
    value: total,
    itemStyle: { color: '#1f2937' },
    children,
  };
}

function formatName(name: string): string {
  return name
    .replace(/_/g, ' ')
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

export const HierarchyTreemapECharts = () => {
  const [hierarchy, setHierarchy] = useState<HierarchyDatum[]>([]);
  const [loading, setLoading] = useState(true);
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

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

  useEffect(() => {
    if (!chartRef.current || loading || !hierarchy || hierarchy.length === 0) return;

    // Initialize chart
    if (!chartInstance.current) {
      chartInstance.current = echarts.init(chartRef.current);
    }

    const total = hierarchy.reduce((sum, item) => sum + item.value, 0);
    const treeData = transformToTree(hierarchy, total);

    const option = {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'item',
        triggerOn: 'mousemove',
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        padding: [10, 14],
        textStyle: {
          color: '#1f2937',
          fontSize: 12,
        },
        formatter: (params: any) => {
          const value = params.data.value;
          if (!value) return params.name;
          return `<div style="font-weight: 600; margin-bottom: 4px;">${params.name.split(' (')[0]}</div>
                  <div style="color: #6b7280;">Volume: <span style="color: #1f2937; font-weight: 600;">$${value.toFixed(2)}B</span></div>`;
        },
      },
      series: [
        {
          type: 'tree',
          data: [treeData],
          top: '2%',
          left: '12%',
          bottom: '2%',
          right: '25%',
          orient: 'LR',
          symbol: 'circle',
          symbolSize: 10,
          initialTreeDepth: 2, // Show L1 and L2 by default
          expandAndCollapse: true,
          animationDuration: 550,
          animationDurationUpdate: 750,
          layout: 'orthogonal',
          // Key: layerSpacing controls horizontal distance between layers
          // nodeGap controls vertical spacing between siblings
          leaves: {
            label: {
              position: 'right',
              verticalAlign: 'middle',
              align: 'left',
              fontSize: 11,
              color: '#374151',
              distance: 8,
            },
          },
          label: {
            position: 'left',
            verticalAlign: 'middle',
            align: 'right',
            fontSize: 12,
            fontWeight: 500,
            color: '#1f2937',
            distance: 8,
            formatter: (params: any) => {
              // Truncate long names
              const name = params.name;
              if (name.length > 25) {
                return name.substring(0, 22) + '...';
              }
              return name;
            },
          },
          lineStyle: {
            width: 1.5,
            curveness: 0.5,
          },
          emphasis: {
            focus: 'descendant',
            itemStyle: {
              borderWidth: 2,
              borderColor: '#1f2937',
            },
          },
        },
      ],
    };

    try {
      chartInstance.current.setOption(option, true);
    } catch (error) {
      console.error('Chart render error:', error);
    }

    // Handle resize
    const handleResize = () => chartInstance.current?.resize();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [hierarchy, loading]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      chartInstance.current?.dispose();
      chartInstance.current = null;
    };
  }, []);

  if (loading) {
    return (
      <div>
        <h4 className="text-lg font-bold mb-1">Market Category Hierarchy</h4>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Interactive Mind Map: L1 → L2 → L3 (Click nodes to expand)</p>
        <div className="h-[600px] animate-pulse bg-gray-100 rounded-lg" />
      </div>
    );
  }

  if (!hierarchy || hierarchy.length === 0) {
    return (
      <div>
        <h4 className="text-lg font-bold mb-1">Market Category Hierarchy</h4>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">Interactive Mind Map: L1 → L2 → L3</p>
        <div className="h-[600px] flex items-center justify-center text-gray-500 bg-gray-50 rounded-lg">
          No data available
        </div>
      </div>
    );
  }

  return (
    <div>
      <h4 className="text-lg font-bold mb-1">Market Category Hierarchy</h4>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
        Interactive Mind Map: L1 → L2 → L3 (Click nodes to expand/collapse)
      </p>
      <div
        ref={chartRef}
        style={{ width: '100%', height: '650px' }}
        aria-label="Market hierarchy tree visualization"
      />
    </div>
  );
};
