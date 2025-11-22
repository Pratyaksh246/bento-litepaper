/**
 * LMSR (Logarithmic Market Scoring Rule) Pricing Functions
 */

export interface LMSRState {
  qYes: number;
  qNo: number;
  b: number; // liquidity parameter
}

/**
 * Calculate the cost function for LMSR
 * C(q) = b * ln(exp(qYes/b) + exp(qNo/b))
 */
export function costFunction(state: LMSRState): number {
  const { qYes, qNo, b } = state;
  return b * Math.log(Math.exp(qYes / b) + Math.exp(qNo / b));
}

/**
 * Calculate the instantaneous price for YES
 * P(YES) = exp(qYes/b) / (exp(qYes/b) + exp(qNo/b))
 */
export function calculateYesPrice(state: LMSRState): number {
  const { qYes, qNo, b } = state;
  const expYes = Math.exp(qYes / b);
  const expNo = Math.exp(qNo / b);
  return expYes / (expYes + expNo);
}

/**
 * Calculate the instantaneous price for NO
 */
export function calculateNoPrice(state: LMSRState): number {
  return 1 - calculateYesPrice(state);
}

/**
 * Calculate the cost to buy a certain quantity of shares
 */
export function calculatePurchaseCost(
  state: LMSRState,
  sharesToBuy: number,
  buyYes: boolean
): number {
  const before = costFunction(state);
  const after = buyYes
    ? costFunction({ ...state, qYes: state.qYes + sharesToBuy })
    : costFunction({ ...state, qNo: state.qNo + sharesToBuy });
  return after - before;
}

/**
 * Calculate average price for a trade
 */
export function calculateAveragePrice(
  state: LMSRState,
  sharesToBuy: number,
  buyYes: boolean
): number {
  const cost = calculatePurchaseCost(state, sharesToBuy, buyYes);
  return cost / sharesToBuy;
}

/**
 * Simulate a series of trades
 */
export function simulateTrades(
  initialState: LMSRState,
  trades: Array<{ amount: number; buyYes: boolean }>
): Array<{ state: LMSRState; price: number }> {
  const results = [];
  let currentState = { ...initialState };

  for (const trade of trades) {
    if (trade.buyYes) {
      currentState = { ...currentState, qYes: currentState.qYes + trade.amount };
    } else {
      currentState = { ...currentState, qNo: currentState.qNo + trade.amount };
    }
    results.push({
      state: { ...currentState },
      price: calculateYesPrice(currentState)
    });
  }

  return results;
}
