import { useState, useEffect, useCallback } from "react";
import { fetchCoinMarkets, fetchCoinList } from "../utils/api";

export const useCryptoData = () => {
  const [marketData, setMarketData] = useState([]);
  const [coinList, setCoinList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMarketData = useCallback(async () => {
    try {
      setError(null);
      const data = await fetchCoinMarkets();
      setMarketData(data);
    } catch (err) {
      setError("Failed to fetch market data");
      console.error("Error fetching market data:", err);
    }
  }, []);

  const fetchCoins = useCallback(async () => {
    try {
      const data = await fetchCoinList();
      setCoinList(data);
    } catch (err) {
      console.error("Error fetching coin list:", err);
    }
  }, []);

  useEffect(() => {
    const loadInitialData = async () => {
      setLoading(true);
      await Promise.all([fetchMarketData(), fetchCoins()]);
      setLoading(false);
    };

    loadInitialData();

    // Set up interval for real-time updates
    const interval = setInterval(fetchMarketData, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [fetchMarketData, fetchCoins]);

  return {
    marketData,
    coinList,
    loading,
    error,
    refetch: fetchMarketData,
  };
};
