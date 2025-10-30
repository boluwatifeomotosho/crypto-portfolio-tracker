const BASE_URL = "https://api.coingecko.com/api/v3";

export const fetchCoinMarkets = async (vs_currency = "usd", per_page = 100) => {
  try {
    const response = await fetch(
      `${BASE_URL}/coins/markets?vs_currency=${vs_currency}&order=market_cap_desc&per_page=${per_page}&page=1&sparkline=false&price_change_percentage=24h`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching coin markets:", error);
    throw error;
  }
};

export const fetchCoinList = async () => {
  try {
    const response = await fetch(`${BASE_URL}/coins/list`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching coin list:", error);
    throw error;
  }
};

export const fetchCoinHistory = async (coinId, days = 7) => {
  try {
    const response = await fetch(
      `${BASE_URL}/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching coin history:", error);
    throw error;
  }
};
