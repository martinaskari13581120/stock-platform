import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <h2>📊 Stock Platform</h2>

      <div>
        <Link to="/" style={styles.link}>Home</Link> |{" "}
        <Link to="/watchlist" style={styles.link}>Watchlist</Link> |{" "}
        <Link to="/portfolio" style={styles.link}>Portfolio</Link> |{" "}
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 20px",
    backgroundColor: "#975723",
    color: "white",
  },
  link: {
    color: "white",
    textDecoration: "none",
    margin: "0 5px",
  },
};

export default Navbar;