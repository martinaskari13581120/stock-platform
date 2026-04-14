import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Portfolio from "./pages/Portfolio";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Watchlist from "./pages/Watchlist";
import StockDetails from "./pages/StockDetailsPage";
import AppProvider from "./context/AppContext";

function App() {
  const [selectedStock, setSelectedStock] = useState("AAPL");

  return (
    <AppProvider>
      <BrowserRouter>
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={<Landing onSelectStock={setSelectedStock} />}
          />

          <Route
            path="/watchlist"
            element={<Watchlist onSelectStock={setSelectedStock} />}
          />

          <Route
            path="/stock"
            element={<StockDetails symbol={selectedStock} />}
          />

          <Route path="/portfolio" element={<Portfolio />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;