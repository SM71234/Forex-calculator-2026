// calculations.js

const PIP_SIZE = 0.0001;
const CONTRACT_SIZE = 100000;

// Pip Difference
export function calculatePips(entry, exit) {
  return Math.abs(exit - entry) / PIP_SIZE;
}

// Pip Value (USD pairs)
export function calculatePipValue(lot) {
  return lot * 10;
}

// Profit / Loss
export function calculateProfit(pips, pipValue, type, entry, exit) {
  if (type === "buy") {
    return (exit - entry) / PIP_SIZE * pipValue;
  } else {
    return (entry - exit) / PIP_SIZE * pipValue;
  }
}

// Margin
export function calculateMargin(lot, price, leverage) {
  return (lot * CONTRACT_SIZE * price) / leverage;
}

// Spread Cost
export function calculateSpread(bid, ask, pipValue) {
  const spread = (ask - bid) / PIP_SIZE;
  return spread * pipValue;
}
