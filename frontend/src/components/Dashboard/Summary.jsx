import { useEffect, useMemo, useState } from "react";
import axios from "axios";
const API_URL = import.meta.env.VITE_API_URL;

import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Summary() {
  const [holdings, setHoldings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch holdings from backend
  useEffect(() => {
    const fetchHoldings = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/holdings`,
          {
            withCredentials: true,
          }
        );

        setHoldings(response.data);
      } catch (error) {
        console.error("Error fetching holdings:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHoldings();
  }, []);

  // Calculate portfolio details
  const portfolio = useMemo(() => {
    const investment = holdings.reduce(
      (total, stock) =>
        total + Number(stock.price) * Number(stock.qty),
      0
    );

    const currentValue = holdings.reduce(
      (total, stock) =>
        total +
        (Number(stock.curValue) ||
          Number(stock.prevClose) * Number(stock.qty)),
      0
    );

    const profitLoss = currentValue - investment;

    const percentage =
      investment > 0
        ? (profitLoss / investment) * 100
        : 0;

    return {
      investment,
      currentValue,
      profitLoss,
      percentage,
    };
  }, [holdings]);

  // Doughnut chart data
  const chartData = {
    labels: holdings.map((stock) => stock.name),

    datasets: [
      {
        label: "Current Value",
        data: holdings.map(
          (stock) =>
            Number(stock.curValue) ||
            Number(stock.prevClose) * Number(stock.qty)
        ),
        backgroundColor: [
          "#387ed1",
          "#00b386",
          "#ffb347",
          "#ff6384",
          "#9966ff",
          "#36a2eb",
          "#ff9f40",
          "#4bc0c0",
          "#c9cbcf",
          "#8bc34a",
          "#e91e63",
          "#795548",
        ],
        borderWidth: 2,
        borderColor: "#ffffff",
        hoverOffset: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: "bottom",
      },

      tooltip: {
        callbacks: {
          label: (context) =>
            `${context.label}: ₹${context.parsed.toLocaleString("en-IN")}`,
        },
      },
    },

    cutout: "65%",
  };

  if (loading) {
    return (
      <div className="text-center p-5">
        <div className="spinner-border text-primary" />
        <p className="mt-2">Loading portfolio...</p>
      </div>
    );
  }

  return (
    <div className="container-fluid p-4">

      {/* Portfolio Summary */}
      <div className="section">

        <h5 className="fw-bold mb-4">
          My Portfolio ({holdings.length})
        </h5>

        <div className="data">

          <div className="first">
            <h3
              className={
                portfolio.profitLoss >= 0
                  ? "profit"
                  : "loss"
              }
            >
              ₹{portfolio.profitLoss.toLocaleString("en-IN", {
                maximumFractionDigits: 2,
              })}

              <small className="ms-2">
                {portfolio.percentage >= 0 ? "+" : ""}
                {portfolio.percentage.toFixed(2)}%
              </small>
            </h3>

            <p>P&L</p>
          </div>

          <hr />

          <div className="second">
            <p>
              Current Value
              <span>
                ₹{portfolio.currentValue.toLocaleString("en-IN", {
                  maximumFractionDigits: 2,
                })}
              </span>
            </p>

            <p>
              Investment
              <span>
                ₹{portfolio.investment.toLocaleString("en-IN", {
                  maximumFractionDigits: 2,
                })}
              </span>
            </p>
          </div>

        </div>

        <hr className="divider" />

      </div>

      {/* Portfolio Chart */}
      <div className="card border-0 shadow-sm mt-4">

        <div className="card-header bg-white border-0 p-3">
          <h5 className="fw-bold mb-0">
            Portfolio Distribution
          </h5>

          <small className="text-muted">
            Current value of your holdings by stock
          </small>
        </div>

        <div className="card-body">

          {holdings.length > 0 ? (
            <div
              style={{
                width: "100%",
                maxWidth: "450px",
                height: "350px",
                margin: "auto",
              }}
            >
              <Doughnut
                data={chartData}
                options={chartOptions}
              />
            </div>
          ) : (
            <div className="text-center text-muted py-5">
              <h6>No holdings available</h6>
              <p className="mb-0">
                Purchase stocks to see your portfolio distribution.
              </p>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}
