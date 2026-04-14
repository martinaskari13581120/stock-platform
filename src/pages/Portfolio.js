import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { getStockPrice } from "../services/stockApi";

function Portfolio() {
  const { portfolio } = useContext(AppContext);
  const [prices, setPrices] = useState({});

  useEffect(() => {
    const fetchPrices = async () => {
      const newPrices = {};

      for (let stock of portfolio) {
        const data = await getStockPrice(stock.symbol);

        if (data && data["05. price"]) {
          newPrices[stock.symbol] = parseFloat(data["05. price"]);
        }
      }

      setPrices(newPrices);
    };

    if (portfolio.length > 0) {
      fetchPrices();
    }
  }, [portfolio]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>💰 My Portfolio</h2>

      {portfolio.length === 0 ? (
        <p>No stocks in portfolio</p>
      ) : (
        portfolio.map((stock, index) => {
          const currentPrice =
            prices[stock.symbol] || stock.buyPrice;

          const total = currentPrice * stock.quantity;

          const profit =
            (currentPrice - stock.buyPrice) *
            stock.quantity;

          return (
            <div key={index} style={{ marginBottom: "15px" }}>
              <h3>{stock.symbol}</h3>

              <p>Quantity: {stock.quantity}</p>

              <p>Buy Price: ${stock.buyPrice}</p>

              <p>Current Price: ${currentPrice}</p>

              <p>Total Value: ${total.toFixed(2)}</p>

              <p
                style={{
                  color: profit >= 0 ? "limegreen" : "red",
                }}
              >
                Profit/Loss: ${profit.toFixed(2)}
              </p>
            </div>
          );
        })
      )}
    </div>
  );
}

export default Portfolio;