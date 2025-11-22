// API Response Types based on Bento Analytics API

export interface InterestRateData {
  utilization: number;
  borrow_apr: string;
  tier: string;
  tier_range: string;
}

export interface InterestRateResponse {
  success: boolean;
  count: number;
  data: InterestRateData[];
  metadata: {
    tiers: number;
    max_apr: string;
    description: string;
  };
}

export interface FeeBreakdown {
  component: string;
  percentage: number;
  value: string;
  description: string;
}

export interface RevenueAllocation {
  recipient: string;
  percentage: number;
  description: string;
}

export interface RevenueResponse {
  success: boolean;
  data: {
    fee_distribution: {
      total_fee: string;
      breakdown: FeeBreakdown[];
    };
    revenue_allocation: {
      total_revenue: string;
      distribution: RevenueAllocation[];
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

export interface CompartmentResponse {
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

export interface PlatformRisk {
  rating: string;
  score: number;
  description: string;
  color: string;
}

export interface RiskFeature {
  feature: string;
  bento_comb: PlatformRisk;
  traditional_orderbook: PlatformRisk;
  single_pool_cdp: PlatformRisk;
}

export interface RiskComparisonResponse {
  success: boolean;
  data: {
    features: RiskFeature[];
    overall_scores: {
      bento_comb: number;
      traditional_orderbook: number;
      single_pool_cdp: number;
    };
  };
}

export interface RebalancingSnapshot {
  hour: number;
  sports: number;
  politics: number;
  crypto: number;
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
    target_allocations: {
      sports: number;
      politics: number;
      crypto: number;
      technology: number;
      culture: number;
      economy: number;
    };
    timeline: RebalancingSnapshot[];
  };
}

// Simulator Data Types

export interface LMSRParams {
  liquidity: number;
  yesVolume: number;
  noVolume: number;
}

export interface SpreadBreakdown {
  base: number;
  utilization: number;
  skew: number;
  certainty: number;
  size: number;
  total: number;
}

export interface PricingParams {
  oraclePrice: number;
  utilization: number;
  skew: number;
  orderSize: number;
  availableLiquidity: number;
  compartment: 'Sports' | 'Politics' | 'Crypto' | 'Culture';
}

export interface LeverageParams {
  probability: number;
  timeToExpiry: number; // as fraction of total time
  maxLeverage: number;
}

export interface CompartmentAllocation {
  sports: number;
  politics: number;
  crypto: number;
  technology: number;
  culture: number;
  economy: number;
}

export interface COMBShock {
  compartment: keyof CompartmentAllocation;
  shockPercentage: number;
}
