// components/charts/OpportunityChartsECharts.tsx
'use client';

import { useEffect, useState } from "react";
import { fetchOpportunitiesData } from "@/lib/api/bentoMarketApi";
import {
  highEngagementTopicsConfig,
  googleTrendsConfig,
  geographicDistributionConfig
} from "@/charts/config/opportunitiesCharts";
import { BaseChart } from "./BaseChart";
import { ChartCard } from "@/components/ui/ChartCard";
import type { OpportunitiesData } from "@/lib/types/markets";

export const HighEngagementTopicsChart = () => {
  const [data, setData] = useState<OpportunitiesData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOpportunitiesData()
      .then(result => {
        setData(result);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  if (loading || !data) {
    return (
      <ChartCard
        title="High Engagement Topics"
        subtitle="Top untapped opportunities by YouTube views and engagement"
      >
        <div className="h-[350px] animate-pulse bg-gray-100" />
      </ChartCard>
    );
  }

  const option = highEngagementTopicsConfig(data);

  return (
    <ChartCard
      title="High Engagement Topics"
      subtitle="Top untapped opportunities by YouTube views and engagement"
    >
      <BaseChart option={option} height="350px" />
    </ChartCard>
  );
};

export const GoogleTrendsChart = () => {
  const [data, setData] = useState<OpportunitiesData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOpportunitiesData()
      .then(result => {
        setData(result);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  if (loading || !data) {
    return (
      <ChartCard
        title="Google Trends - Rising Interest"
        subtitle="Opportunity scores based on content creation and engagement"
      >
        <div className="h-[320px] animate-pulse bg-gray-100" />
      </ChartCard>
    );
  }

  const option = googleTrendsConfig(data);

  return (
    <ChartCard
      title="Google Trends - Rising Interest"
      subtitle="Opportunity scores based on content creation and engagement"
    >
      <BaseChart option={option} height="320px" />
    </ChartCard>
  );
};

export const GeographicDistributionChart = () => {
  const [data, setData] = useState<OpportunitiesData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOpportunitiesData()
      .then(result => {
        setData(result);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  if (loading || !data) {
    return (
      <ChartCard
        title="Geographic Distribution"
        subtitle="Global reach metrics across countries and communities"
      >
        <div className="h-[300px] animate-pulse bg-gray-100" />
      </ChartCard>
    );
  }

  const option = geographicDistributionConfig(data);

  return (
    <ChartCard
      title="Geographic Distribution"
      subtitle="Global reach metrics across countries and communities"
    >
      <BaseChart option={option} height="300px" />
    </ChartCard>
  );
};
