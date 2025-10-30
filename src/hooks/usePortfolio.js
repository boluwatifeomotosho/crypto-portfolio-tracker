import { useState, useEffect, useMemo } from "react";

export const usePortfolio = (marketData) => {
  const [holdings, setHoldings] = useState(() => {
    const saved = localStorage.getItem("cryptoHoldings");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("cryptoHoldings", JSON.stringify(holdings));
  }, [holdings]);

  const addHolding = (coinId, amount) => {
    setHoldings((prev) => {
      const existing = prev.find((h) => h.coinId === coinId);
      if (existing) {
        return prev.map((h) =>
          h.coinId === coinId ? { ...h, amount: h.amount + amount } : h
        );
      }
      return [...prev, { coinId, amount, addedAt: Date.now() }];
    });
  };

  const updateHolding = (coinId, amount) => {
    setHoldings((prev) =>
      prev.map((h) => (h.coinId === coinId ? { ...h, amount } : h))
    );
  };

  const removeHolding = (coinId) => {
    setHoldings((prev) => prev.filter((h) => h.coinId !== coinId));
  };

  const portfolioData = useMemo(() => {
    return holdings
      .map((holding) => {
        const marketInfo = marketData.find(
          (coin) => coin.id === holding.coinId
        );
        if (!marketInfo) return null;

        const value = holding.amount * marketInfo.current_price;
        const change24h =
          (holding.amount *
            marketInfo.current_price *
            marketInfo.price_change_percentage_24h) /
          100;

        return {
          ...holding,
          ...marketInfo,
          value,
          change24h,
          changePercent24h: marketInfo.price_change_percentage_24h,
        };
      })
      .filter(Boolean);
  }, [holdings, marketData]);

  const totalValue = useMemo(() => {
    return portfolioData.reduce((sum, coin) => sum + coin.value, 0);
  }, [portfolioData]);

  const totalChange24h = useMemo(() => {
    return portfolioData.reduce((sum, coin) => sum + coin.change24h, 0);
  }, [portfolioData]);

  const totalChangePercent24h = useMemo(() => {
    if (totalValue === 0) return 0;
    return (totalChange24h / (totalValue - totalChange24h)) * 100;
  }, [totalValue, totalChange24h]);

  return {
    holdings,
    portfolioData,
    totalValue,
    totalChange24h,
    totalChangePercent24h,
    addHolding,
    updateHolding,
    removeHolding,
  };
};
