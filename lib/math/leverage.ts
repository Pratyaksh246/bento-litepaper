/**
 * Dynamic Leverage Calculation Functions
 */

/**
 * Probability decay function
 * Maps probability to a leverage multiplier
 *
 * Formula:
 * f_prob(p) = {
 *   1.0,                         if 0.30 <= p <= 0.70 (neutral zone)
 *   0.05 + 0.95(1 - |2p - 1|),  otherwise (decay zone)
 * }
 */
export function calculateProbabilityDecay(probability: number): number {
  // Neutral zone: 30-70%
  if (probability >= 0.30 && probability <= 0.70) {
    return 1.0;
  }

  // Calculate certainty (distance from 50%)
  const certainty = Math.abs(2 * probability - 1);

  // Decay formula: 0.05 + 0.95 * (1 - certainty)
  return 0.05 + 0.95 * (1 - certainty);
}

/**
 * Time decay function
 * Reduces leverage as expiry approaches
 *
 * Formula:
 * f_time(t) = {
 *   1.0,              if t > d (beyond decay band)
 *   0.05 + 0.95(t/d), if 0 <= t <= d (within decay band)
 * }
 *
 * @param timeRemaining - Time remaining as fraction (0 to 1)
 * @param decayBand - Decay band threshold (0.10 for 7-30 day markets, 0.07 for 30-90 day)
 */
export function calculateTimeDecay(
  timeRemaining: number,
  decayBand: number = 0.10
): number {
  if (timeRemaining > decayBand) {
    return 1.0;
  }

  return 0.05 + 0.95 * (timeRemaining / decayBand);
}

/**
 * Calculate maximum allowed leverage
 *
 * Formula:
 * L(p,t) = min(L_max, L_max × f_prob(p) × f_time(t))
 *
 * @param maxLeverage - Maximum leverage for the compartment/tier
 * @param probability - Market probability (0 to 1)
 * @param timeRemaining - Time remaining as fraction (0 to 1)
 * @param decayBand - Time decay band threshold
 */
export function calculateMaxLeverage(
  maxLeverage: number,
  probability: number,
  timeRemaining: number,
  decayBand: number = 0.10
): number {
  const probDecay = calculateProbabilityDecay(probability);
  const timeDecay = calculateTimeDecay(timeRemaining, decayBand);

  const adjustedLeverage = maxLeverage * probDecay * timeDecay;

  return Math.min(maxLeverage, adjustedLeverage);
}

/**
 * Calculate liquidation threshold
 *
 * @param collateral - Initial collateral posted
 * @param leverage - Leverage multiplier
 * @param maintenanceMargin - Maintenance margin percentage (e.g., 0.03 for 3%)
 * @param openFee - Open fee percentage (e.g., 0.003 for 0.3%)
 */
export function calculateLiquidationPrice(
  collateral: number,
  leverage: number,
  maintenanceMargin: number,
  openFee: number
): {
  liquidationThreshold: number;
  maxLossPercentage: number;
  netCollateral: number;
} {
  const notional = collateral * leverage;
  const openFeeCost = notional * openFee;
  const netCollateral = collateral - openFeeCost;

  const maintenanceAmount = notional * maintenanceMargin;
  const maxLoss = netCollateral - maintenanceAmount;
  const maxLossPercentage = maxLoss / notional;

  return {
    liquidationThreshold: maintenanceAmount,
    maxLossPercentage,
    netCollateral
  };
}

/**
 * Generate leverage surface data for visualization
 * Creates a grid of leverage values across probability and time dimensions
 */
export function generateLeverageSurface(
  maxLeverage: number,
  probabilitySteps: number = 20,
  timeSteps: number = 20,
  decayBand: number = 0.10
): Array<{ probability: number; timeRemaining: number; leverage: number }> {
  const surface = [];

  for (let i = 0; i <= probabilitySteps; i++) {
    const probability = i / probabilitySteps;

    for (let j = 0; j <= timeSteps; j++) {
      const timeRemaining = j / timeSteps;
      const leverage = calculateMaxLeverage(maxLeverage, probability, timeRemaining, decayBand);

      surface.push({
        probability,
        timeRemaining,
        leverage
      });
    }
  }

  return surface;
}
