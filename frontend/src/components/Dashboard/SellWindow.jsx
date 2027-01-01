import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
const API_URL = import.meta.env.VITE_API_URL;

export default function SellWindow() {
  const { stockName, stockQty } = useParams();
  const navigate = useNavigate();

  const availableQty = Number(stockQty);

  const [qty, setQty] = useState(1);
  const [selling, setSelling] = useState(false);

  const handleSell = async () => {
    const sellQty = Number(qty);

    if (!Number.isInteger(sellQty) || sellQty <= 0) {
      toast.error("Please enter a valid quantity");
      return;
    }

    if (sellQty > availableQty) {
      toast.error(`You only have ${availableQty} shares available.`);
      return;
    }

    try {
      setSelling(true);

      const response = await axios.post(
        `${API_URL}/sellStock`,
        {
          name: stockName,
          qty: sellQty,
        },
        {
          withCredentials: true,
        },
      );

      if (response.data.success) {
        toast.success("Stock sold successfully!");
        navigate("/dashboard/holdings");
      }
    } catch (error) {
      console.error("Sell error:", error);

      toast.error(error.response?.data?.message || "Failed to sell stock");
    } finally {
      setSelling(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card shadow-sm border-0">
            <div
              style={{ backgroundColor: "#2563eb" }}
              className="card-header text-white py-3"
            >
              <h4 className="mb-0">Sell Stock</h4>
              <small>Review your selling details</small>
            </div>

            <div className="card-body p-4">
              {/* Stock Name */}
              <div className="mb-3">
                <label className="form-label fw-semibold">Stock Name</label>

                <input
                  type="text"
                  className="form-control bg-light"
                  value={decodeURIComponent(stockName)}
                  readOnly
                />
              </div>

              {/* Available Quantity */}
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Available Quantity
                </label>

                <input
                  type="number"
                  className="form-control bg-light"
                  value={availableQty}
                  readOnly
                />
              </div>

              {/* Selling Quantity */}
              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Quantity to Sell
                </label>

                <input
                  type="number"
                  className="form-control"
                  min="1"
                  max={availableQty}
                  step="1"
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                />

                <div className="form-text">
                  Enter how many shares you want to sell.
                </div>
              </div>

              {/* Buttons */}
              <div className="d-flex gap-2 mt-4">
                <button
                  className="btn btn-danger flex-grow-1"
                  onClick={handleSell}
                  disabled={
                    selling ||
                    !Number.isInteger(Number(qty)) ||
                    Number(qty) <= 0 ||
                    Number(qty) > availableQty
                  }
                >
                  {selling ? "Processing..." : "Confirm Sell"}
                </button>

                <button
                  style={{ backgroundColor: "#6d6764" }}
                  className="btn btn-outline-secondary"
                  onClick={() => navigate("/dashboard/holdings")}
                  disabled={selling}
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
