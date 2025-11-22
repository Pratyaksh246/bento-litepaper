// lib/api/bentoMarketApi.ts
// API client for Bento Market Analytics

import {
  CategoryDatum,
  OpportunityDatum,
  VolumeDatum,
  ProbabilityDatum,
  ResolutionDatum,
  MarketTypeDatum,
  EntityMarketDatum,
  GeographyDatum,
  HierarchyDatum,
  TopEntityDatum,
  OpportunitiesData,
} from "@/lib/types/markets";

const BASE = "https://bento-pratyaksh-app.vercel.app/api/data";

async function fetchFile<T>(file: string): Promise<T> {
  const res = await fetch(`${BASE}?file=${file}`, {
    next: { revalidate: 3600 } // Cache for 1 hour
  });
  if (!res.ok) throw new Error(`Failed to fetch ${file}`);

  const json: { data: T } = await res.json();
  return json.data;
}

export const fetchCategories = () =>
  fetchFile<CategoryDatum[]>("categories");

export const fetchOpportunities = () =>
  fetchFile<OpportunityDatum[]>("opportunities");

export const fetchVolume = () => fetchFile<VolumeDatum[]>("volume");

export const fetchProbabilities = () =>
  fetchFile<ProbabilityDatum[]>("probabilities");

export const fetchResolutionStats = () =>
  fetchFile<ResolutionDatum[]>("resolution");

export const fetchMarketTypes = () =>
  fetchFile<MarketTypeDatum[]>("market_types");

export const fetchEntityMarkets = () =>
  fetchFile<EntityMarketDatum[]>("entity_markets");

export const fetchGeography = () =>
  fetchFile<GeographyDatum[]>("geography");

export const fetchHierarchy = () =>
  fetchFile<HierarchyDatum[]>("hierarchy");

export const fetchTopEntities = () =>
  fetchFile<TopEntityDatum[]>("top_entities");

export const fetchOpportunitiesData = () =>
  fetchFile<OpportunitiesData>("opportunities");
