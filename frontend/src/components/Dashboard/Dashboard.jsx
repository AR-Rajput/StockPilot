import { Route, Routes } from "react-router-dom";

import Holdings from "./Holdings";
import Summary from "./Summary";
import WatchList from "./WatchList";
import Orders from "./Orders";
import BuyWindow from "./BuyWindow";
import SellWindow from "./SellWindow";
import BuyMoreWindow from "./BuyMoreWindow";

function DashboardNotFound() {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center text-center p-5">
      <h1 style={{ color: "#2563eb", fontSize: "60px" }}>404</h1>
      <h4>Page Not Found</h4>
      <p className="text-muted">
        The dashboard page you're looking for doesn't exist.
      </p>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="dashboard-container">
      <WatchList />

      <div className="content">
        <Routes>
          <Route index element={<Summary />} />
          <Route path="holdings" element={<Holdings />} />
          <Route path="orders" element={<Orders />} />

          <Route path="buy/:stockName" element={<BuyWindow />} />
          <Route path="sell/:stockName/:stockQty" element={<SellWindow />} />
          <Route path="buyMore/:stockName/:stockQty" element={<BuyMoreWindow />} />

          {/* Handles invalid dashboard URLs */}
          <Route path="/*" element={<DashboardNotFound />} />
        </Routes>
      </div>
    </div>
  );
}
