import React, { useEffect, useState } from "react";
import StockChart from "../components/StockChart";
import { getStockChart, getStockNews } from "../services/stockApi";
import Chat from "./Chat"; // 🔥 اضافه شد

function StockDetailsPage({ symbol }) {
  const [chartData, setChartData] = useState([]);
  const [news, setNews] = useState([]);

  useEffect(() => {
    if (symbol) {
      loadStock(symbol);
      loadNews(symbol);
    }
  }, [symbol]);

  const loadStock = async (symbol) => {
    const data = await getStockChart(symbol);
    setChartData(data);
  };

  const loadNews = async (symbol) => {
    const data = await getStockNews(symbol);
    setNews(data.slice(0, 5));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📊 {symbol}</h1>

      <StockChart data={chartData} />

      <h2 style={{ marginTop: "30px" }}>📰 Latest News</h2>

      {news.length === 0 ? (
        <p>Loading news...</p>
      ) : (
        news.map((item, index) => (
          <div key={index} style={{ marginBottom: "20px" }}>
            <a href={item.url} target="_blank" rel="noreferrer">
              <h4>{item.title}</h4>
            </a>
            <p>{item.summary}</p>
          </div>
        ))
      )}

      {/* 💬 Chat per stock */}
      <div style={{ marginTop: "40px" }}>
        <Chat symbol={symbol} />
      </div>
    </div>
  );
}

export default StockDetailsPage;