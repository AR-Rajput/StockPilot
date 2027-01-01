import React, { useEffect, useState } from "react";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

export default function Orders() {
  const [allOrders, setAllOrders] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get(`${API_URL}/orders`, {
          withCredentials: true,
        });

        setAllOrders(response.data);
      } catch (error) {
        console.log("Error fetching orders:", error);
      }
    };

    fetchOrders();
  }, []);

  // Filter orders according to stock name or order type
  const filteredOrders = allOrders.filter((stock) =>
    stock.name.toLowerCase().includes(search.toLowerCase().trim()) ||
    stock.mode.toLowerCase().includes(search.toLowerCase().trim())
  );

  return (
    <div className="holdings-page">
      <div className="page-heading">
        <div>
          <h3 className="title">
            My Orders ({allOrders.length})
          </h3>

          <p className="page-subtitle">
            Track your orders.
          </p>
        </div>

        <input
          type="text"
          placeholder="Search orders..."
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
              <th>Date & Time</th>
              <th>Stock</th>
              <th>Qty.</th>
              <th>Buy/Sell</th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((stock) => (
                <tr key={stock._id}>
                  <td>
                    {new Date(stock.createdAt).toLocaleString("en-IN")}
                  </td>

                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.mode}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: "center", padding: "1rem" }}>
                  No matching orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
