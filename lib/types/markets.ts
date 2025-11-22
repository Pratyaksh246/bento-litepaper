// lib/types/markets.ts
// Type definitions for Bento Market Analytics API

export interface CategoryDatum {
  category: string;
  percentage: number;
  volume?: number;
}

export interface OpportunityDatum {
  name: string;
  value: number; // e.g. TAM size or #markets
}

export interface VolumeDatum {
  date: string;  // "2024-01-01" or weekly ISO
  volume: number;
}

export interface ProbabilityDatum {
  bucket: string; // e.g. "0-5%", "95-100%"
  count: number;
}

export interface ResolutionDatum {
  bucket: string; // e.g. "<1h", "1-24h", "1-7d", ">7d"
  count: number;
}

export interface MarketTypeDatum {
  type: string;   // "Binary" | "Versus" | "Range" | etc
  count: number;
}

export interface EntityMarketDatum {
  entity: string; // driver/team/fighter
  markets: number;
  volume: number;
}

export interface GeographyDatum {
  region: string;
  markets: number;
  volume: number;
}

export interface HierarchyChild {
  name: string;
  value: number;
  children?: HierarchyChild[];
}

export interface HierarchyDatum {
  name: string;
  value: number;
  children: HierarchyChild[];
}

export interface TopEntityDatum {
  name: string;
  domain: string;
  value: number;
  markets: number;
}

export interface OpportunityItem {
  topic: string;
  youtube_views: number;
  video_count: number;
  avg_engagement: number;
  creator_count: number;
  reddit_subscribers: number;
  subreddit_count: number;
  opportunity_score: number;
}

export interface OpportunitiesData {
  stats: {
    total_videos: number;
    total_views: number;
    total_creators: number;
    total_subreddits: number;
    total_subscribers: number;
    avg_video_views: number;
    topics_covered: number;
    countries_reached: number;
  };
  top_opportunities: OpportunityItem[];
}
