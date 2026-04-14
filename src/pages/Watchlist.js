import React, { useContext } from "react";
import { AppContext } from "../context/AppContext";

function Watchlist() {
  const { watchlist, removeFromWatchlist } = useContext(AppContext);
  console.log("WATCHLIST:", watchlist);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>⭐ Watchlist</h2>

      {watchlist.length === 0 && (
        <p style={styles.empty}>No stocks added yet</p>
      )}

      <div style={styles.list}>
        {watchlist.map((stock) => (
          <div key={stock.symbol} style={styles.card}>
            <h3>{stock.symbol}</h3>
            <p>💰 Price: ${stock.price}</p>
            <p
              style={{
                color: parseFloat(stock.change) >= 0 ? "limegreen" : "red",
              }}
            >
              📈 Change: {stock.change}
            </p>

           <button
              style={styles.removeBtn}
              onClick={() => removeFromWatchlist(stock.symbol)}
            >
              ❌ Remove
            </button>
 
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    color: "white",
  },
  title: {
    fontSize: "24px",
    marginBottom: "15px",
  },
  empty: {
    opacity: 0.7,
  },
  list: {
    display: "flex",
    flexWrap: "wrap",
    gap: "15px",
  },
  card: {
    backgroundColor: "#1a1a1a",
    padding: "15px",
    borderRadius: "10px",
    width: "200px",
    border: "1px solid #333",
  },
  removeBtn: {
    marginTop: "10px",
    padding: "8px",
    width: "100%",
    backgroundColor: "#ff4444",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    color: "white",
    fontWeight: "bold",
  },
};

export default Watchlist;
