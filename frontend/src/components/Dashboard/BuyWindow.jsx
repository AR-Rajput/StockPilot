import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
const API_URL = import.meta.env.VITE_API_URL;

export default function BuyWindow() {
  const { stockName } = useParams();
  const navigate = useNavigate();

  const [stock, setStock] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [buying, setBuying] = useState(false);

  useEffect(() => {
    const fetchStock = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/watchlists`,
          { withCredentials: true }
        );

        const selectedStock = response.data.find(
          (item) =>
            item.name.toLowerCase() ===
            decodeURIComponent(stockName).toLowerCase()
        );

        if (!selectedStock) {
          toast.error("Stock not found");
          navigate("/dashboard");
          return;
        }

        setStock(selectedStock);
      } catch (error) {
        console.error("Error fetching stock:", error);
        toast.error("Unable to fetch stock details");
      } finally {
        setLoading(false);
      }
    };

    fetchStock();
  }, [stockName, navigate]);

  const totalPrice = stock ? stock.price * qty : 0;

  const handleBuy = async () => {
    if (!Number.isInteger(Number(qty)) || Number(qty) <= 0) {
      toast.error("Please enter a valid quantity");
      return;
    }

    try {
      setBuying(true);

      const response = await axios.post(
        "http://localhost:4000/newOrder",
        {
          name: stock.name,
          qty: Number(qty),
        },
        { withCredentials: true }
      );

      if (response.data.success) {
        toast.success("Successfully purchased!");
        navigate("/dashboard/holdings");
      }
    } catch (error) {
      console.error("Purchase error:", error);

      toast.error(
        error.response?.data?.message || "Purchase failed"
      );
    } finally {
      setBuying(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2 text-muted">Loading stock details...</p>
      </div>
    );
  }

  if (!stock) return null;

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">

          <div className="card shadow-sm border-0">
            <div className="card-header bg-primary text-white py-3">
              <h4 className="mb-0">Buy Stock</h4>
              <small>Review your purchase details</small>
            </div>

            <div className="card-body p-4">

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Stock Name
                </label>
                <input
                  type="text"
                  className="form-control bg-light"
                  value={stock.name}
                  readOnly
                />
              </div>

              <div className="row">
                <div className="col-sm-6 mb-3">
                  <label className="form-label fw-semibold">
                    LTP
                  </label>
                  <input
                    type="text"
                    className="form-control bg-light"
                    value={`₹${stock.prevClose}`}
                    readOnly
                  />
                </div>

                <div className="col-sm-6 mb-3">
                  <label className="form-label fw-semibold">
                    Purchase Price
                  </label>
                  <input
                    type="text"
                    className="form-control bg-light"
                    value={`₹${stock.price}`}
                    readOnly
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Quantity
                </label>
                <input
                  type="number"
                  className="form-control"
                  min="1"
                  step="1"
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                />
                <div className="form-text">
                  Enter the number of shares you want to purchase.
                </div>
              </div>

              <div className="p-3 rounded bg-light border mb-4">
                <div className="d-flex justify-content-between align-items-center">
                  <span className="fw-semibold">
                    Total Purchase Price
                  </span>
                  <h4 className="mb-0 text-primary">
                    ₹{totalPrice.toFixed(2)}
                  </h4>
                </div>
              </div>

              <div className="d-flex gap-2">
                <button
                  className="btn btn-success flex-grow-1"
                  onClick={handleBuy}
                  disabled={
                    buying ||
                    !Number.isInteger(Number(qty)) ||
                    Number(qty) <= 0
                  }
                >
                  {buying ? "Processing..." : "Confirm Purchase"}
                </button>

                <button
                style={{backgroundColor:"#6d6764"}}
                  className="btn btn-outline-secondary"
                  onClick={() => navigate("/dashboard")}
                  disabled={buying}
                >
                  Cancel
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
