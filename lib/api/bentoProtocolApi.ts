// lib/api/bentoProtocolApi.ts
// API client for Bento Protocol endpoints

import {
  InterestRatePoint,
  RevenueResponse,
  CompartmentsResponse,
  RiskComparisonResponse,
  RebalancingResponse,
} from "@/lib/types/protocol";

const BASE = "https://bento-pratyaksh-jaybpksjb-pratyakshs-projects-63c02efd.vercel.app/api";

export async function fetchInterestRates(params?: {
  tier?: string;
  min_utilization?: number;
  max_utilization?: number;
}): Promise<InterestRatePoint[]> {
  const qs = new URLSearchParams();
  if (params?.tier) qs.set("tier", params.tier);
  if (params?.min_utilization !== undefined)
    qs.set("min_utilization", String(params.min_utilization));
  if (params?.max_utilization !== undefined)
    qs.set("max_utilization", String(params.max_utilization));

  const res = await fetch(`${BASE}/interest-rate?${qs.toString()}`, {
    next: { revalidate: 3600 } // Cache for 1 hour
  });
  if (!res.ok) throw new Error("Failed to fetch interest rates");

  const json: { success: boolean; data: InterestRatePoint[] } = await res.json();
  return json.data;
}

export async function fetchRevenue(
  type?: "fees" | "allocation"
): Promise<RevenueResponse> {
  const qs = type ? `?type=${type}` : "";
  const res = await fetch(`${BASE}/revenue${qs}`, {
    next: { revalidate: 3600 }
  });
  if (!res.ok) throw new Error("Failed to fetch revenue");

  return res.json();
}

export async function fetchCompartments(params?: {
  compartment?: string;
  min_allocation?: number;
  risk_level?: string;
}): Promise<CompartmentsResponse> {
  const qs = new URLSearchParams();
  if (params?.compartment) qs.set("compartment", params.compartment);
  if (params?.min_allocation !== undefined)
    qs.set("min_allocation", String(params.min_allocation));
  if (params?.risk_level) qs.set("risk_level", params.risk_level);

  const res = await fetch(`${BASE}/compartments?${qs.toString()}`, {
    next: { revalidate: 3600 }
  });
  if (!res.ok) throw new Error("Failed to fetch compartments");

  return res.json();
}

export async function fetchRiskComparison(params?: {
  feature?: string;
  platform?: string;
}): Promise<RiskComparisonResponse> {
  const qs = new URLSearchParams();
  if (params?.feature) qs.set("feature", params.feature);
  if (params?.platform) qs.set("platform", params.platform);

  const res = await fetch(`${BASE}/risk-comparison?${qs.toString()}`, {
    next: { revalidate: 3600 }
  });
  if (!res.ok) throw new Error("Failed to fetch risk comparison");

  return res.json();
}

export async function fetchRebalancing(params?: {
  hour?: number;
  compartment?: string;
}): Promise<RebalancingResponse> {
  const qs = new URLSearchParams();
  if (params?.hour !== undefined) qs.set("hour", String(params.hour));
  if (params?.compartment) qs.set("compartment", params.compartment);

  const res = await fetch(`${BASE}/rebalancing?${qs.toString()}`, {
    next: { revalidate: 3600 }
  });
  if (!res.ok) throw new Error("Failed to fetch rebalancing");

  return res.json();
}
