export const formatCurrency = (
  amount,
  currency = "USD",
  minimumFractionDigits = 2
) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits,
    maximumFractionDigits: minimumFractionDigits,
  }).format(amount);
};

export const formatNumber = (number, decimals = 2) => {
  if (number === 0) return "0";
  if (Math.abs(number) < 0.01) {
    return number.toExponential(2);
  }
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(number);
};

export const formatPercentage = (percentage, decimals = 2) => {
  return `${percentage >= 0 ? "+" : ""}${percentage.toFixed(decimals)}%`;
};

export const formatMarketCap = (marketCap) => {
  if (marketCap >= 1e12) {
    return `$${(marketCap / 1e12).toFixed(2)}T`;
  }
  if (marketCap >= 1e9) {
    return `$${(marketCap / 1e9).toFixed(2)}B`;
  }
  if (marketCap >= 1e6) {
    return `$${(marketCap / 1e6).toFixed(2)}M`;
  }
  return formatCurrency(marketCap, "USD", 0);
};

export const getChangeColor = (change) => {
  if (change > 0) return "text-green-600 dark:text-green-400";
  if (change < 0) return "text-red-600 dark:text-red-400";
  return "text-gray-600 dark:text-gray-400";
};
