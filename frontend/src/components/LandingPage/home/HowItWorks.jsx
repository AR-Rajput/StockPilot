
function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: "fa-solid fa-user-plus",
      title: "Create Your Account",
      description:
        "Sign up for StockPilot and access your personal stock portfolio dashboard.",
    },
    {
      number: "02",
      icon: "fa-solid fa-magnifying-glass-chart",
      title: "Explore Your Watchlist",
      description:
        "Browse the available stocks, check their displayed prices, and find stocks you want to track.",
    },
    {
      number: "03",
      icon: "fa-solid fa-arrow-right-arrow-left",
      title: "Buy or Sell Stocks",
      description:
        "Choose a stock, enter the quantity, and manage your purchases and sales through your dashboard.",
    },
    {
      number: "04",
      icon: "fa-solid fa-chart-line",
      title: "Track Your Portfolio",
      description:
        "Monitor your holdings, portfolio value, profit or loss, and transaction history in one place.",
    },
  ];

  return (
    <section className="py-5" style={{ backgroundColor: "#f8fafc" }}>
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
            HOW IT WORKS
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
            Get Started with{" "}
            <span style={{ color: "#2563eb" }}>StockPilot.</span>
          </h2>

          <p
            className="mb-0"
            style={{
              color: "#64748b",
              fontSize: "1.05rem",
              lineHeight: 1.8,
            }}
          >
            Managing your stock portfolio doesn't have to be complicated.
            Follow these four simple steps to get started.
          </p>
        </div>

        {/* Steps */}
        <div className="row g-4">
          {steps.map((step, index) => (
            <div className="col-12 col-sm-6 col-lg-3" key={step.number}>
              <div className="h-100 position-relative p-4 bg-white rounded-4 border">
                
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <div
                    className="d-flex justify-content-center align-items-center rounded-3"
                    style={{
                      width: "50px",
                      height: "50px",
                      backgroundColor: "#eff6ff",
                      color: "#2563eb",
                      fontSize: "20px",
                    }}
                  >
                    <i className={step.icon}></i>
                  </div>

                  <span
                    style={{
                      color: "#cbd5e1",
                      fontSize: "25px",
                      fontWeight: 600,
                    }}
                  >
                    {step.number}
                  </span>
                </div>

                <h5
                  className="mb-3"
                  style={{
                    color: "#1e293b",
                    fontSize: "17px",
                    fontWeight: 600,
                  }}
                >
                  {step.title}
                </h5>

                <p
                  className="mb-0"
                  style={{
                    color: "#64748b",
                    fontSize: "14px",
                    lineHeight: 1.8,
                  }}
                >
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;
