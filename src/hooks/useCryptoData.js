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
      const cachedCoinList = localStorage.getItem("coinList");
      if (cachedCoinList) {
        setCoinList(JSON.parse(cachedCoinList));
      } else {
        const data = await fetchCoinList();
        localStorage.setItem("coinList", JSON.stringify(data));
        setCoinList(data);
      }
    } catch (err) {
      console.error("Error fetching coin list:", err);
      setError("Failed to fetch the list of available coins.");
    }
  }, []);

  const refetchCoinList = useCallback(async () => {
    console.log("Force refetching coin list...");
    localStorage.removeItem("coinList");
    await fetchCoins();
  }, [fetchCoins]);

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
    refetchCoinList,
  };
};
