// API Client for Bento Analytics

const BASE_URL = 'https://bento-pratyaksh-app.vercel.app';

export class BentoAPI {
  private static async fetchData<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
    const url = new URL(`${BASE_URL}${endpoint}`);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, value);
      });
    }

    const response = await fetch(url.toString(), {
      next: { revalidate: 3600 } // Cache for 1 hour
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`);
    }

    return response.json();
  }

  // Interest Rate Data
  static async getInterestRates(filters?: {
    tier?: string;
    min_utilization?: number;
    max_utilization?: number;
  }) {
    const params: Record<string, string> = {};
    if (filters?.tier) params.tier = filters.tier;
    if (filters?.min_utilization) params.min_utilization = filters.min_utilization.toString();
    if (filters?.max_utilization) params.max_utilization = filters.max_utilization.toString();

    return this.fetchData('/api/interest-rate', Object.keys(params).length ? params : undefined);
  }

  // Revenue Distribution
  static async getRevenue(type?: 'fees' | 'allocation') {
    const params = type ? { type } : undefined;
    return this.fetchData('/api/revenue', params);
  }

  // Compartments
  static async getCompartments(filters?: {
    compartment?: string;
    min_allocation?: number;
    risk_level?: string;
  }) {
    const params: Record<string, string> = {};
    if (filters?.compartment) params.compartment = filters.compartment;
    if (filters?.min_allocation) params.min_allocation = filters.min_allocation.toString();
    if (filters?.risk_level) params.risk_level = filters.risk_level;

    return this.fetchData('/api/compartments', Object.keys(params).length ? params : undefined);
  }

  // Risk Comparison
  static async getRiskComparison(filters?: {
    feature?: string;
    platform?: string;
  }) {
    const params: Record<string, string> = {};
    if (filters?.feature) params.feature = filters.feature;
    if (filters?.platform) params.platform = filters.platform;

    return this.fetchData('/api/risk-comparison', Object.keys(params).length ? params : undefined);
  }

  // Rebalancing Timeline
  static async getRebalancing(filters?: {
    hour?: number;
    compartment?: string;
  }) {
    const params: Record<string, string> = {};
    if (filters?.hour !== undefined) params.hour = filters.hour.toString();
    if (filters?.compartment) params.compartment = filters.compartment;

    return this.fetchData('/api/rebalancing', Object.keys(params).length ? params : undefined);
  }
}
