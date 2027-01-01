const API_URL = import.meta.env.VITE_API_URL;
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Holdings() {
  const navigate = useNavigate();

  const [allHoldings, setAllHoldings] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchHoldings = async () => {
      try {
        const response = await axios.get(`${API_URL}/holdings`, {
          withCredentials: true,
        });

        setAllHoldings(response.data);
      } catch (error) {
        console.log("Error fetching holdings:", error);
      }
    };

    fetchHoldings();
  }, []);

  // Filter holdings according to search input
  const filteredHoldings = allHoldings.filter((stock) =>
    stock.name.toLowerCase().includes(search.toLowerCase().trim())
  );

  return (
    <div className="holdings-page">
      <div className="page-heading">
        <div>
          <h3 className="title">
            My Holdings ({allHoldings.length})
          </h3>

          <p className="page-subtitle">
            Track your portfolio performance and stock positions.
          </p>
        </div>

        <input
          type="text"
          placeholder="Search holdings..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            padding: "0.5rem 0.75rem",
            border: "1px solid #ccc",
            borderRadius: "5px",
            outline: "none",
          }}
        />
      </div>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Stock</th>
              <th>Qty.</th>
              <th>LTP</th>
              <th>Pur. Price</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
            </tr>
          </thead>

          <tbody>
            {filteredHoldings.length > 0 ? (
              filteredHoldings.map((stock) => (
                <tr key={stock._id}>
                  <td>
                    {stock.name}

                    <button
                      onClick={() =>
                        navigate(
                          `/dashboard/buyMore/${encodeURIComponent(stock.name)}/${encodeURIComponent(stock.qty)}`
                        )
                      }
                      style={{
                        marginLeft: "0.5rem",
                        height: "1.5rem",
                        width: "5.4rem",
                        fontSize: "0.7rem",
                        backgroundColor: "#2563eb",
                      }}
                      className="btn btn-success"
                    >
                      Buy More
                    </button>

                    <button
                      onClick={() =>
                        navigate(
                          `/dashboard/sell/${encodeURIComponent(stock.name)}/${encodeURIComponent(stock.qty)}`
                        )
                      }
                      style={{
                        marginLeft: "0.5rem",
                        height: "1.5rem",
                        width: "1.5rem",
                        fontSize: "0.7rem",
                        backgroundColor: "#ff5722",
                      }}
                      className="btn btn-success"
                    >
                      Sell
                    </button>
                  </td>

                  <td>{stock.qty}</td>
                  <td>{stock.prevClose}</td>
                  <td>{stock.price}</td>
                  <td>{stock.curValue}</td>

                  <td className={stock.isDown ? "loss" : "profit"}>
                    {stock.percent}
                  </td>

                  <td className={stock.isDown ? "loss" : "profit"}>
                    ₹{stock.net}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", padding: "1rem" }}>
                  No matching holdings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
