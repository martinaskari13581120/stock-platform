import React, { useEffect, useState } from "react";
import StockCard from "../components/StockCard";
import { getStockPrice, getMultipleStocks } from "../services/stockApi";

function Landing({ onSelectStock }) {
  const [stocks, setStocks] = useState([]);
  const [search, setSearch] = useState("");

  // 📡 Fetch initial stock data (⚠️ reduced to avoid API limit)
  useEffect(() => {
    async function fetchData() {
      const data = await getMultipleStocks(["AAPL"]); // 🔥 فقط یکی
      setStocks(data);
    }

    fetchData();
  }, []);

  // 🔍 Search handler (FIXED ✅)
  const handleSearch = async () => {
    if (!search) return;

    try {
      const symbol = search.toUpperCase(); // convert input to uppercase

      const data = await getStockPrice(symbol);

      console.log("SEARCH RESPONSE:", data);

      // ❌ If API returns empty (likely rate limit)
      if (!data || Object.keys(data).length === 0) {
        alert("API limit reached ❌ wait 1 minute");
        return;
      }

      // ❌ If no valid stock symbol in response
      if (!data["01. symbol"]) {
        alert("Stock not found ❌");
        return;
      }

      // ✅اAdd new stock to the top and remove duplicates
      setStocks((prev) => [
        data,
        ...prev.filter((s) => s["01. symbol"] !== data["01. symbol"]),
      ]);

      setSearch(""); // Clear input
    } catch (err) {
      console.error("Search error:", err);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>📊 Market Overview</h2>

      {/* 🔍 Search Box */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter stock (AAPL, TSLA...)"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.input}
        />

        <button onClick={handleSearch} style={styles.button}>
          Search
        </button>
      </div>

      {/* 📊 Stock List */}
      <div style={styles.grid}>
        {stocks.map((s) => (
          <StockCard
            key={s["01. symbol"]}
            symbol={s["01. symbol"]}
            price={s["05. price"]}
            change={s["10. change percent"]}
            onSelect={onSelectStock}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "20px", color: "white" },
  title: { fontSize: "24px", marginBottom: "15px" },
  grid: { display: "flex", flexWrap: "wrap", gap: "15px" },
  input: { padding: "8px", marginRight: "10px" },
  button: { padding: "8px" },
};

export default Landing;