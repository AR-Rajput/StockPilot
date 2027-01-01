import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
const API_URL = import.meta.env.VITE_API_URL;

export default function BuyMoreWindow() {
  const { stockName, stockQty } = useParams();
  const navigate = useNavigate();

  const availableQty = Number(stockQty);

  const [qty, setQty] = useState(1);
  const [buying, setBuying] = useState(false);

  const purchasePrice = 0; // Will be fetched from Watchlist
  const totalPrice = purchasePrice * Number(qty || 0);

  const handleBuyMore = async () => {
    const additionalQty = Number(qty);

    if (!Number.isInteger(additionalQty) || additionalQty <= 0) {
      toast.error("Please enter a valid quantity");
      return;
    }

    try {
      setBuying(true);

      const response = await axios.put(
        `${API_URL}/buyMore`,
        {
          name: decodeURIComponent(stockName),
          qty: additionalQty,
        },
        {
          withCredentials: true,
        }
      );

      if (response.data.success) {
        toast.success("Additional shares purchased successfully!");
        navigate("/dashboard/holdings");
      }

    } catch (error) {
      console.error("Buy More error:", error);

      toast.error(
        error.response?.data?.message ||
        "Failed to purchase additional shares"
      );

    } finally {
      setBuying(false);
    }
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">

          <div className="card shadow-sm border-0">

            <div className="card-header bg-success text-white py-3">
              <h4 className="mb-0">Buy More Stocks</h4>
              <small>Increase your existing stock holding</small>
            </div>

            <div className="card-body p-4">

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Stock Name
                </label>

                <input
                  type="text"
                  className="form-control bg-light"
                  value={decodeURIComponent(stockName)}
                  readOnly
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Currently Owned Quantity
                </label>

                <input
                  type="number"
                  className="form-control bg-light"
                  value={availableQty}
                  readOnly
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold">
                  Additional Quantity
                </label>

                <input
                  type="number"
                  className="form-control"
                  min="1"
                  step="1"
                  value={qty}
                  onChange={(e) => setQty(e.target.value)}
                />
              </div>

              <div className="d-flex gap-2 mt-4">

                <button
                  className="btn btn-success flex-grow-1"
                  onClick={handleBuyMore}
                  disabled={
                    buying ||
                    !Number.isInteger(Number(qty)) ||
                    Number(qty) <= 0
                  }
                >
                  {buying ? "Processing..." : "Confirm Purchase"}
                </button>

                <button
                  className="btn btn-outline-secondary"
                  onClick={() => navigate("/dashboard/holdings")}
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
