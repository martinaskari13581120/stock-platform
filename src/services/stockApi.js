import axios from "axios";

const API_KEY = "4PK3BW4HRPPEPJOS";

export const getStockNews = async (symbol) => {
  try {
    const response = await axios.get(
      `https://www.alphavantage.co/query?function=NEWS_SENTIMENT&tickers=${symbol}&apikey=${API_KEY}`
    );

    return response.data.feed || [];
  } catch (error) {
    console.error("News API Error:", error);
    return [];
  }
};

export const getStockPrice = async (symbol) => {
  try {
    const response = await axios.get(
      `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${API_KEY}`
    );

    return response.data["Global Quote"];
  } catch (error) {
    console.error("API Error:", error);
    return null;
  }
};
export const getStockChart = async (symbol) => {
  try {
    const response = await axios.get(
      `https://www.alphavantage.co/query?function=TIME_SERIES_DAILY&symbol=${symbol}&apikey=${API_KEY}`
    );

    const data = response.data["Time Series (Daily)"];

    if (!data) return [];

    const chartData = Object.keys(data)
      .slice(0, 7)
      .map((date) => ({
        date,
        price: parseFloat(data[date]["4. close"]),
      }))
      .reverse();

    return chartData;
  } catch (error) {
    console.error("Chart API Error:", error);
    return [];
  }
};
export const getMultipleStocks = async (symbols) => {
  const results = [];

  for (let symbol of symbols) {
    const data = await getStockPrice(symbol);
    if (data) results.push(data);
  }

  return results;
};
