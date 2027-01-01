
import { Link } from "react-router-dom";

function Features() {
  const features = [
    {
      icon: "fa-solid fa-eye",
      title: "Personalized Watchlist",
      description:
        "Keep your preferred stocks together and monitor their latest displayed prices and market movements.",
    },
    {
      icon: "fa-solid fa-arrow-right-arrow-left",
      title: "Easy Buy & Sell",
      description:
        "Buy stocks, sell your existing holdings, and manage your transactions through a simple interface.",
    },
    {
      icon: "fa-solid fa-chart-pie",
      title: "Portfolio Insights",
      description:
        "Get an overview of your investments, current portfolio value, and profit or loss.",
    },
    {
      icon: "fa-solid fa-clock-rotate-left",
      title: "Transaction History",
      description:
        "Review your purchase and sale orders to keep track of your trading activity.",
    },
  ];

  return (
    <section className="py-5 bg-white">
      <div className="container py-lg-5">

        {/* Section Heading */}
        <div className="text-center mx-auto mb-5" style={{ maxWidth: "700px" }}>
          <span
            className="badge rounded-pill px-3 py-2 fw-normal"
            style={{
              color: "#2563eb",
              backgroundColor: "#eff6ff",
              letterSpacing: "1px",
            }}
          >
            FEATURES
          </span>

          <h2
            className="mt-3 mb-3"
            style={{
              color: "#1e293b",
              fontSize: "clamp(2rem, 3vw, 2.8rem)",
              fontWeight: 600,
              lineHeight: 1.25,
            }}
          >
            Everything You Need to{" "}
            <span style={{ color: "#2563eb" }}>Manage Your Portfolio.</span>
          </h2>

          <p
            className="mb-0"
            style={{
              color: "#64748b",
              fontSize: "1.05rem",
              lineHeight: 1.8,
            }}
          >
            From tracking stocks to managing transactions, StockPilot gives
            you the essential tools to manage your investment portfolio
            conveniently.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="row g-4">
          {features.map((feature, index) => (
            <div className="col-12 col-sm-6 col-lg-3" key={index}>
              <div
                className="h-100 p-4 rounded-4 border bg-white"
                style={{
                  borderColor: "#e2e8f0",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 25px rgba(0,0,0,0.07)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  className="d-flex justify-content-center align-items-center rounded-3 mb-4"
                  style={{
                    width: "50px",
                    height: "50px",
                    backgroundColor: "#eff6ff",
                    color: "#2563eb",
                    fontSize: "20px",
                  }}
                >
                  <i className={feature.icon}></i>
                </div>

                <h5
                  className="mb-3"
                  style={{
                    color: "#1e293b",
                    fontSize: "17px",
                    fontWeight: 600,
                  }}
                >
                  {feature.title}
                </h5>

                <p
                  className="mb-0"
                  style={{
                    color: "#64748b",
                    fontSize: "14px",
                    lineHeight: 1.8,
                  }}
                >
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-5">
          <Link
            to="/signup"
            className="btn px-4 py-3 text-white"
            style={{
              backgroundColor: "#2563eb",
              borderRadius: "7px",
            }}
          >
            Explore StockPilot
            <i className="fa-solid fa-arrow-right ms-2"></i>
          </Link>
        </div>

      </div>
    </section>
  );
}

export default Features;
