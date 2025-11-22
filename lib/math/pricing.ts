/**
 * Bento Two-Price System: Dynamic Spread Calculation
 */

export type Compartment = 'Sports' | 'Politics' | 'Crypto' | 'Culture';

// Base spreads by compartment
const BASE_SPREADS: Record<Compartment, number> = {
  Sports: 0.0020,    // 0.20%
  Politics: 0.0015,  // 0.15%
  Crypto: 0.0025,    // 0.25%
  Culture: 0.0018    // 0.18%
};

// Weights for spread components
const SPREAD_WEIGHTS: Record<Compartment, {
  utilization: number;
  skew: number;
  certainty: number;
  size: number;
}> = {
  Sports: {
    utilization: 0.10,
    skew: 0.020,
    certainty: 0.40,
    size: 0.015
  },
  Politics: {
    utilization: 0.08,
    skew: 0.015,
    certainty: 0.30,
    size: 0.012
  },
  Crypto: {
    utilization: 0.12,
    skew: 0.025,
    certainty: 0.50,
    size: 0.020
  },
  Culture: {
    utilization: 0.09,
    skew: 0.018,
    certainty: 0.35,
    size: 0.014
  }
};

/**
 * Calculate utilization spread
 * Formula: If util >= 50%: weight × (util - 0.50)²
 */
export function calculateUtilizationSpread(
  utilization: number,
  compartment: Compartment
): number {
  if (utilization < 0.50) return 0;
  const weight = SPREAD_WEIGHTS[compartment].utilization;
  return weight * Math.pow(utilization - 0.50, 2);
}

/**
 * Calculate skew spread
 * Formula: weight × skew (only if entering crowded side)
 */
export function calculateSkewSpread(
  skew: number,
  enteringCrowdedSide: boolean,
  compartment: Compartment
): number {
  if (!enteringCrowdedSide) return 0;
  return SPREAD_WEIGHTS[compartment].skew * skew;
}

/**
 * Calculate certainty spread
 * Formula:
 *  - If 0.30 <= p <= 0.70: 0
 *  - If p < 0.30: weight × (0.30 - p)²
 *  - If p > 0.70: weight × (p - 0.70)²
 */
export function calculateCertaintySpread(
  oraclePrice: number,
  compartment: Compartment
): number {
  const weight = SPREAD_WEIGHTS[compartment].certainty;

  if (oraclePrice >= 0.30 && oraclePrice <= 0.70) return 0;

  if (oraclePrice < 0.30) {
    return weight * Math.pow(0.30 - oraclePrice, 2);
  }

  return weight * Math.pow(oraclePrice - 0.70, 2);
}

/**
 * Calculate size spread
 * Formula: weight × (orderSize / availableLiquidity)
 */
export function calculateSizeSpread(
  orderSize: number,
  availableLiquidity: number,
  compartment: Compartment
): number {
  return SPREAD_WEIGHTS[compartment].size * (orderSize / availableLiquidity);
}

/**
 * Calculate total spread breakdown
 */
export interface SpreadBreakdown {
  base: number;
  utilization: number;
  skew: number;
  certainty: number;
  size: number;
  total: number;
}

export function calculateTotalSpread(params: {
  oraclePrice: number;
  utilization: number;
  skew: number;
  enteringCrowdedSide: boolean;
  orderSize: number;
  availableLiquidity: number;
  compartment: Compartment;
}): SpreadBreakdown {
  const base = BASE_SPREADS[params.compartment];
  const utilization = calculateUtilizationSpread(params.utilization, params.compartment);
  const skew = calculateSkewSpread(params.skew, params.enteringCrowdedSide, params.compartment);
  const certainty = calculateCertaintySpread(params.oraclePrice, params.compartment);
  const size = calculateSizeSpread(params.orderSize, params.availableLiquidity, params.compartment);

  const total = base + utilization + skew + certainty + size;

  return { base, utilization, skew, certainty, size, total };
}

/**
 * Calculate execution price
 */
export function calculateExecutionPrice(
  oraclePrice: number,
  spread: SpreadBreakdown,
  buyingSide: boolean // true = buying YES
): number {
  return buyingSide
    ? oraclePrice + spread.total
    : oraclePrice - spread.total;
}
