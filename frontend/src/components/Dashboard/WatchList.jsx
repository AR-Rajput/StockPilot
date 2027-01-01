const API_URL = import.meta.env.VITE_API_URL;
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function WatchList() {
  const navigate = useNavigate();

  const [allWatchlist, setAllWatchlist] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchWatchlist = async () => {
      try {
        const response = await axios.get(`${API_URL}/watchlists`);

        setAllWatchlist(response.data);
      } catch (error) {
        console.log("Error fetching watchlist:", error);
      }
    };

    fetchWatchlist();
  }, []);

  // Filter watchlist according to search input
  const filteredWatchlist = allWatchlist.filter((stock) =>
    stock.name.toLowerCase().includes(search.toLowerCase().trim())
  );

  return (
    <aside className="watchlist-container">
      <div className="watchlist-heading">
        <h3>Market Watch</h3>

        <span className="watchlist-count">
          {allWatchlist.length} Stocks
        </span>
      </div>

      <div style={{ padding: "0.5rem 0" }}>
        <input
          type="text"
          placeholder="Search stocks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            padding: "0.5rem 0.75rem",
            border: "1px solid #ccc",
            borderRadius: "5px",
            outline: "none",
            boxSizing: "border-box",
          }}
        />
      </div>

      <div className="watchlist-table-wrap">
        <table className="watchlist-table">
          <thead>
            <tr>
              <th>Stock</th>
              <th>LTP</th>
              <th>Change</th>
              <th>Price</th>
            </tr>
          </thead>

          <tbody>
            {filteredWatchlist.length > 0 ? (
              filteredWatchlist.map((stock) => (
                <tr key={stock._id}>
                  <td>
                    {stock.name}

                    <button
                      onClick={() =>
                        navigate(
                          `/dashboard/buy/${encodeURIComponent(stock.name)}`
                        )
                      }
                      style={{
                        marginLeft: "0.5rem",
                        height: "1.5rem",
                        width: "1.5rem",
                        fontSize: "0.7rem",
                        backgroundColor: "#2563eb",
                      }}
                      className="btn btn-success"
                    >
                      Buy
                    </button>
                  </td>

                  <td>{stock.prevClose}</td>

                  <td className={stock.isDown ? "loss" : "profit"}>
                    {stock.percent}
                  </td>

                  <td>{stock.price}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: "center", padding: "1rem" }}>
                  No matching stocks found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </aside>
  );
}
