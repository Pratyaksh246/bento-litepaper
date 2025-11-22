// lib/types/protocol.ts
// Type definitions for Bento Protocol API

export interface InterestRatePoint {
  utilization: number;        // 0–100
  borrow_apr: string;         // "0.0800" as string
  tier: string;               // "Tier 1".."Tier 5"
  tier_range: string;         // "0-30%"
}

export interface RevenueBreakdownItem {
  component: string;
  percentage: number;
  value: string;
  description: string;
}

export interface RevenueDistributionItem {
  recipient: string;
  percentage: number;
  description: string;
}

export interface RevenueResponse {
  success: boolean;
  data: {
    fee_distribution: {
      total_fee: string;
      breakdown: RevenueBreakdownItem[];
    };
    revenue_allocation: {
      total_revenue: string;
      distribution: RevenueDistributionItem[];
    };
  };
}

export interface Compartment {
  id: number;
  name: string;
  allocation_percentage: number;
  max_leverage: string;
  adl_threshold: string;
  circuit_breaker: string;
  example_markets: string[];
  risk_level: string;
  typical_utilization: string;
}

export interface CompartmentsResponse {
  success: boolean;
  count: number;
  total_allocation: number;
  data: Compartment[];
  metadata: {
    total_compartments: number;
    rebalancing_period: string;
    isolation: string;
  };
}

export interface RiskFeaturePlatformInfo {
  rating: string;
  score: number;
  description: string;
  color: string;
}

export interface RiskFeatureComparison {
  feature: string;
  bento_comb: RiskFeaturePlatformInfo;
  traditional_orderbook: RiskFeaturePlatformInfo;
  single_pool_cdp: RiskFeaturePlatformInfo;
}

export interface RiskComparisonResponse {
  success: boolean;
  data: {
    features: RiskFeatureComparison[];
    overall_scores: {
      bento_comb: number;
      traditional_orderbook: number;
      single_pool_cdp: number;
    };
  };
}

export interface RebalancingTimelinePoint {
  hour: number;
  sports?: number;
  politics?: number;
  crypto?: number;
  technology?: number;
  culture?: number;
  economy?: number;
  status: string;
  rebalancing_needed: boolean;
}

export interface RebalancingResponse {
  success: boolean;
  data: {
    total_deposit: number;
    rebalancing_period_hours: number;
    target_allocations: Record<string, number>;
    timeline: RebalancingTimelinePoint[];
  };
}
