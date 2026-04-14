import React, { createContext, useState } from "react";

export const AppContext = createContext();

function AppProvider({ children }) {
  const [watchlist, setWatchlist] = useState([]);
  const [portfolio, setPortfolio] = useState([]);

  // ⭐ Add to Watchlist
  const addToWatchlist = (stock) => {
    const cleanStock = {
      symbol: String(stock.symbol).trim().toUpperCase(),
      price: stock.price,
      change: stock.change,
    };

    setWatchlist((prev) => {
      const exists = prev.find(
        (s) => s.symbol === cleanStock.symbol
      );

      if (exists) return prev;

      return [...prev, cleanStock];
    });
  };

  // ❌ Remove from Watchlist
  const removeFromWatchlist = (symbol) => {
    setWatchlist((prev) =>
      prev.filter(
        (s) => s.symbol !== String(symbol).trim().toUpperCase()
      )
    );
  };

  // 💰 Add to Portfolio
  const addToPortfolio = (stock, quantity) => {
  const cleanStock = {
    symbol: String(stock.symbol).trim().toUpperCase(),
    buyPrice: parseFloat(stock.price), 
    quantity: parseInt(quantity),
  };

  setPortfolio((prev) => [...prev, cleanStock]);
};
  // ❌ Remove from Portfolio
  const removeFromPortfolio = (symbol) => {
    setPortfolio((prev) =>
      prev.filter(
        (s) => s.symbol !== String(symbol).trim().toUpperCase()
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        watchlist,
        portfolio,
        addToWatchlist,
        removeFromWatchlist,
        addToPortfolio,
        removeFromPortfolio,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export default AppProvider;