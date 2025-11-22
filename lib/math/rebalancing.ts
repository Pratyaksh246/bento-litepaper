/**
 * COMB Pool Rebalancing Functions
 */

export interface CompartmentAllocations {
  sports: number;
  politics: number;
  crypto: number;
  technology: number;
  culture: number;
  economy: number;
}

/**
 * Default target allocations (as percentages)
 */
export const DEFAULT_TARGETS: CompartmentAllocations = {
  sports: 35,
  politics: 25,
  crypto: 20,
  technology: 10,
  culture: 7,
  economy: 3
};

/**
 * Calculate target amounts from total value
 */
export function calculateTargetAmounts(
  totalValue: number,
  targets: CompartmentAllocations = DEFAULT_TARGETS
): CompartmentAllocations {
  return {
    sports: (totalValue * targets.sports) / 100,
    politics: (totalValue * targets.politics) / 100,
    crypto: (totalValue * targets.crypto) / 100,
    technology: (totalValue * targets.technology) / 100,
    culture: (totalValue * targets.culture) / 100,
    economy: (totalValue * targets.economy) / 100
  };
}

/**
 * Calculate total value across all compartments
 */
export function calculateTotalValue(allocations: CompartmentAllocations): number {
  return Object.values(allocations).reduce((sum, val) => sum + val, 0);
}

/**
 * Apply a PnL shock to a specific compartment
 */
export function applyShock(
  allocations: CompartmentAllocations,
  compartment: keyof CompartmentAllocations,
  shockPercentage: number
): CompartmentAllocations {
  const newAllocations = { ...allocations };
  newAllocations[compartment] = allocations[compartment] * (1 + shockPercentage / 100);
  return newAllocations;
}

/**
 * Calculate rebalancing transfers for a single step
 */
export function calculateRebalancingStep(
  current: CompartmentAllocations,
  target: CompartmentAllocations,
  hoursRemaining: number,
  totalHours: number = 72
): {
  transfers: CompartmentAllocations;
  newAllocations: CompartmentAllocations;
} {
  const transfers: CompartmentAllocations = {
    sports: 0,
    politics: 0,
    crypto: 0,
    technology: 0,
    culture: 0,
    economy: 0
  };

  const newAllocations: CompartmentAllocations = { ...current };

  // Calculate hourly transfer amount for each compartment
  const compartments: Array<keyof CompartmentAllocations> = [
    'sports',
    'politics',
    'crypto',
    'technology',
    'culture',
    'economy'
  ];

  for (const comp of compartments) {
    const difference = target[comp] - current[comp];
    const hourlyTransfer = difference / hoursRemaining;

    transfers[comp] = hourlyTransfer;
    newAllocations[comp] = current[comp] + hourlyTransfer;
  }

  return { transfers, newAllocations };
}

/**
 * Simulate full 72-hour rebalancing timeline
 */
export function simulateRebalancing(
  initialAllocations: CompartmentAllocations,
  totalValue?: number,
  targets: CompartmentAllocations = DEFAULT_TARGETS,
  totalHours: number = 72,
  snapshotInterval: number = 1 // Take snapshot every N hours
): Array<{
  hour: number;
  allocations: CompartmentAllocations;
  percentages: CompartmentAllocations;
  isBalanced: boolean;
}> {
  const timeline = [];

  // Calculate target amounts
  const currentTotal = totalValue ?? calculateTotalValue(initialAllocations);
  const targetAmounts = calculateTargetAmounts(currentTotal, targets);

  let currentAllocations = { ...initialAllocations };

  for (let hour = 0; hour <= totalHours; hour += snapshotInterval) {
    const hoursRemaining = totalHours - hour;

    // Calculate percentages
    const total = calculateTotalValue(currentAllocations);
    const percentages: CompartmentAllocations = {
      sports: (currentAllocations.sports / total) * 100,
      politics: (currentAllocations.politics / total) * 100,
      crypto: (currentAllocations.crypto / total) * 100,
      technology: (currentAllocations.technology / total) * 100,
      culture: (currentAllocations.culture / total) * 100,
      economy: (currentAllocations.economy / total) * 100
    };

    // Check if balanced (within 0.1% tolerance)
    const isBalanced = Object.keys(targets).every((key) => {
      const k = key as keyof CompartmentAllocations;
      return Math.abs(percentages[k] - targets[k]) < 0.1;
    });

    timeline.push({
      hour,
      allocations: { ...currentAllocations },
      percentages,
      isBalanced
    });

    // Calculate next step (if not at end)
    if (hour < totalHours && hoursRemaining > 0) {
      const { newAllocations } = calculateRebalancingStep(
        currentAllocations,
        targetAmounts,
        hoursRemaining,
        totalHours
      );
      currentAllocations = newAllocations;
    }
  }

  return timeline;
}

/**
 * Calculate utilization for a compartment
 */
export function calculateUtilization(
  borrowed: number,
  available: number
): number {
  return borrowed / (borrowed + available);
}
