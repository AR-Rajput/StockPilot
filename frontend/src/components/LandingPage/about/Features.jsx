
function Features() {
  const features = [
    {
      icon: "fa-solid fa-briefcase",
      title: "Portfolio Tracking",
      description:
        "View and manage your stock holdings while keeping track of your investment value and overall profit or loss.",
      color: "#1769e8",
      bg: "#eaf2ff",
    },
    {
      icon: "fa-solid fa-eye",
      title: "Stock Watchlist",
      description:
        "Explore available stocks, monitor their displayed prices, and keep your preferred stocks organized in one place.",
      color: "#7952d6",
      bg: "#f1edff",
    },
    {
      icon: "fa-solid fa-arrow-right-arrow-left",
      title: "Buy & Sell Stocks",
      description:
        "Manage your stock purchases and sales by selecting stocks, entering quantities, and tracking your transactions.",
      color: "#16a36a",
      bg: "#e9f9f0",
    },
    {
      icon: "fa-solid fa-chart-pie",
      title: "Portfolio Analytics",
      description:
        "Understand your portfolio through visual summaries of your holdings, investment value, and profit or loss.",
      color: "#e58a20",
      bg: "#fff4e5",
    },
  ];

  return (
    <div className="container py-5 my-4" id="about-features">

      {/* Heading */}
      <div className="text-center mb-5">
        <span
          className="badge rounded-pill px-3 py-2 mb-3"
          style={{
            backgroundColor: "#eaf2ff",
            color: "#1769e8",
            fontSize: "14px",
          }}
        >
          WHAT WE OFFER
        </span>

        <h1 className="display-6 fw-semibold mb-3">
          Everything You Need to
          <span style={{ color: "#1769e8" }}> Manage Your Portfolio</span>
        </h1>

        <p
          className="text-muted fs-5 mx-auto"
          style={{ maxWidth: "650px", lineHeight: "1.7" }}
        >
          StockPilot brings essential portfolio management tools together
          to help you organize your holdings, manage stock transactions,
          and understand your investment performance.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="row g-4">
        {features.map((feature, index) => (
          <div className="col-lg-3 col-md-6 col-12" key={index}>
            <div
              className="card h-100 border-0 rounded-4 p-4"
              style={{
                boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow =
                  "0 8px 25px rgba(0,0,0,0.09)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 20px rgba(0,0,0,0.06)";
              }}
            >
              <div
                className="rounded-3 d-flex align-items-center justify-content-center mb-4"
                style={{
                  width: "60px",
                  height: "60px",
                  backgroundColor: feature.bg,
                  color: feature.color,
                }}
              >
                <i className={`${feature.icon} fs-3`}></i>
              </div>

              <h5 className="fw-semibold mb-3">
                {feature.title}
              </h5>

              <p
                className="text-muted mb-0"
                style={{ lineHeight: "1.7" }}
              >
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Features;
