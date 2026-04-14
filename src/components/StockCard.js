import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

function StockCard({ symbol, price, change, onSelect }) {
  const { addToWatchlist, addToPortfolio } = useContext(AppContext);
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1); // 🔥 quantity state

  return (
    <div
      style={styles.card}
      onClick={() => {
        onSelect(symbol);
        navigate("/stock");
      }}
    >
      <h2>{symbol}</h2>

      <p>💰 Price: ${price}</p>

      <p style={{ color: change >= 0 ? "limegreen" : "red" }}>
        📈 Change: {change}
      </p>

      {/* 🔢 Quantity input */}
      <input
        type="number"
        value={quantity}
        min="1"
        onChange={(e) => setQuantity(e.target.value)}
        style={styles.input}
        onClick={(e) => e.stopPropagation()}
      />

      {/* 💰 Buy button */}
      <button
        style={styles.button}
        onClick={(e) => {
          e.stopPropagation();
          addToPortfolio({ symbol, price }, quantity);
        }}
      >
        💰 Buy
      </button>

      {/* ⭐ Add to Watchlist */}
      <button
        style={styles.button}
        onClick={(e) => {
          e.stopPropagation();
          addToWatchlist({ symbol, price, change });
        }}
      >
        ➕ Add to Watchlist
      </button>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "15px",
    margin: "10px",
    width: "200px",
    backgroundColor: "#1a1a1a",
    color: "white",
    cursor: "pointer",
  },
  button: {
    marginTop: "10px",
    padding: "8px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    backgroundColor: "#00ffcc",
    fontWeight: "bold",
    display: "block",
    width: "100%",
  },
  input: {
    marginTop: "10px",
    padding: "5px",
    width: "60px",
  },
};

export default StockCard;