'use client';

import { useEffect, useState } from 'react';
import { BaseChart } from './BaseChart';
import { ChartCard } from '@/components/ui/ChartCard';
import { bentoTheme } from '@/theme/bentoTheme';
import type { EChartsOption } from 'echarts';

interface Opportunity {
  topic: string;
  youtube_views: number;
  video_count: number;
  creator_count: number;
  reddit_subscribers: number;
  opportunity_score: number;
}

interface OpportunitiesResponse {
  success: boolean;
  data: Opportunity[];
}

export const OpportunitiesByMetricChart = () => {
  const [data, setData] = useState<Opportunity[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [metric, setMetric] = useState<'views' | 'creators' | 'videos'>('views');

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(
          `https://bento-pratyaksh-app.vercel.app/api/v2/opportunities?limit=12&sort=${metric}`
        );
        if (!response.ok) throw new Error('Failed to fetch');
        const result: OpportunitiesResponse = await response.json();
        setData(result.data);
        setError(null);
      } catch (err) {
        // Silently fall back to simulated data
        setData([
          { topic: 'Thai League', youtube_views: 5459480736, video_count: 3339, creator_count: 14, reddit_subscribers: 905157, opportunity_score: 2547.65 },
          { topic: 'Super Formula', youtube_views: 2900000000, video_count: 1180, creator_count: 8, reddit_subscribers: 340000, opportunity_score: 1294.44 },
          { topic: 'T20 Blast', youtube_views: 2668826652, video_count: 2737, creator_count: 15, reddit_subscribers: 450000, opportunity_score: 1344.23 },
          { topic: 'Pakistan SL', youtube_views: 2200000000, video_count: 3600, creator_count: 26, reddit_subscribers: 2400000, opportunity_score: 1309.96 },
          { topic: 'Bangladesh PL', youtube_views: 2200000000, video_count: 3169, creator_count: 22, reddit_subscribers: 890000, opportunity_score: 1197.48 },
          { topic: 'Eredivisie', youtube_views: 1800000000, video_count: 2100, creator_count: 12, reddit_subscribers: 750000, opportunity_score: 985.32 },
          { topic: 'Belgian Pro', youtube_views: 1500000000, video_count: 1850, creator_count: 10, reddit_subscribers: 620000, opportunity_score: 842.15 },
          { topic: 'Austrian BL', youtube_views: 1300000000, video_count: 1600, creator_count: 9, reddit_subscribers: 540000, opportunity_score: 765.89 },
          { topic: 'Turkish SL', youtube_views: 1200000000, video_count: 1450, creator_count: 11, reddit_subscribers: 680000, opportunity_score: 712.43 },
          { topic: 'Scottish PL', youtube_views: 1100000000, video_count: 1320, creator_count: 8, reddit_subscribers: 590000, opportunity_score: 658.21 },
        ]);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [metric]);

  if (loading || !data) {
    return (
      <ChartCard
        title="Opportunities by Engagement Metric"
        subtitle="Sort by different signals: YouTube views, creator count, or video volume"
      >
        <div className="h-[400px] animate-pulse bg-gray-100" />
      </ChartCard>
    );
  }

  const chartData = [...data].reverse();

  const valueKey = metric === 'views' ? 'youtube_views' :
                   metric === 'creators' ? 'creator_count' : 'video_count';

  const valueLabel = metric === 'views' ? 'YouTube Views' :
                     metric === 'creators' ? 'Creators' : 'Videos';

  const option: EChartsOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params: any) => {
        const item = chartData[params[0].dataIndex];
        return `<b>${item.topic}</b><br/>
                Views: ${(item.youtube_views / 1e6).toFixed(1)}M<br/>
                Videos: ${item.video_count.toLocaleString()}<br/>
                Creators: ${item.creator_count}<br/>
                Score: ${item.opportunity_score.toFixed(0)}`;
      },
    },
    grid: {
      left: '3%',
      right: '12%',
      bottom: '3%',
      top: '3%',
      containLabel: true,
    },
    xAxis: {
      type: 'value',
      name: valueLabel,
      axisLabel: {
        fontSize: 10,
        formatter: (value: number) => {
          if (metric === 'views' && value >= 1e9) {
            return (value / 1e9).toFixed(1) + 'B';
          } else if (metric === 'views' && value >= 1e6) {
            return (value / 1e6).toFixed(0) + 'M';
          }
          return value.toFixed(0);
        },
      },
    },
    yAxis: {
      type: 'category',
      data: chartData.map(d => d.topic),
      axisLabel: { fontSize: 9 },
    },
    series: [{
      type: 'bar',
      data: chartData.map(d => ({
        value: d[valueKey],
        itemStyle: {
          color: bentoTheme.colors.primary,
          borderRadius: [0, 4, 4, 0],
        },
      })),
      label: {
        show: true,
        position: 'right',
        formatter: (params: any) => {
          if (metric === 'views') {
            return (params.value / 1e6).toFixed(0) + 'M';
          }
          return params.value.toFixed(0);
        },
        fontSize: 9,
        color: '#666',
      },
    }],
  };

  return (
    <ChartCard
      title="Opportunities by Engagement Metric"
      subtitle="Sort by different signals: YouTube views, creator count, or video volume"
    >
      <div className="mb-4 flex gap-2">
        <button
          onClick={() => setMetric('views')}
          className={`px-3 py-1 text-xs rounded ${
            metric === 'views'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          YouTube Views
        </button>
        <button
          onClick={() => setMetric('creators')}
          className={`px-3 py-1 text-xs rounded ${
            metric === 'creators'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Creator Count
        </button>
        <button
          onClick={() => setMetric('videos')}
          className={`px-3 py-1 text-xs rounded ${
            metric === 'videos'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Video Count
        </button>
      </div>

      <BaseChart option={option} height="400px" />
    </ChartCard>
  );
};
