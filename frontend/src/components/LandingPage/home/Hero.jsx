
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="bg-white py-5 overflow-hidden">
      <div className="container py-lg-5">
        <div className="row align-items-center g-5">

          {/* Hero Content */}
          <div className="col-lg-5">

            <span
              className="badge rounded-pill px-3 py-2 fw-normal"
              style={{
                color: "#2563eb",
                backgroundColor: "#eff6ff",
                fontSize: "14px",
              }}
            >
              <i className="fa-solid fa-chart-line me-2"></i>
              Your Portfolio, Your Control
            </span>

            <h1
              className="mt-4 mb-3"
              style={{
                color: "#1e293b",
                fontSize: "clamp(2.5rem, 4.5vw, 4rem)",
                fontWeight: 600,
                lineHeight: 1.2,
                letterSpacing: "-1.5px",
              }}
            >
              Take Control of
              <span style={{ color: "#2563eb" }}>
                {" "}Your Investments.
              </span>
            </h1>

            <p
              className="mt-4 mb-4"
              style={{
                color: "#64748b",
                fontSize: "1.1rem",
                lineHeight: 1.8,
                maxWidth: "500px",
              }}
            >
              Manage your stock portfolio, monitor market movements,
              and track your investments — all from one simple platform.
            </p>

            {/* Action Buttons */}
            <div className="d-flex flex-wrap gap-3 mt-4">

              <Link
                to="/signup"
                className="btn px-4 py-3 text-white"
                style={{
                  backgroundColor: "#2563eb",
                  borderRadius: "7px",
                }}
              >
                Get Started
                <i className="fa-solid fa-arrow-right ms-2"></i>
              </Link>

              <Link
                to="/about"
                className="btn btn-outline-secondary px-4 py-3"
                style={{ borderRadius: "7px" }}
              >
                Learn More
              </Link>

            </div>

            <p
              className="mt-4 mb-0"
              style={{
                color: "#64748b",
                fontSize: "14px",
              }}
            >
              <i
                className="fa-solid fa-circle-check me-2"
                style={{ color: "#16a34a" }}
              ></i>
              A simpler way to manage your stock portfolio.
            </p>

          </div>

          {/* Dashboard Preview */}
          <div className="col-lg-7">
            <div
              className="position-relative p-3"
              style={{ isolation: "isolate" }}
            >

              {/* Background Accent */}
              <div
                className="position-absolute rounded-4"
                style={{
                  backgroundColor: "#eff6ff",
                  width: "75%",
                  height: "75%",
                  right: 0,
                  top: 0,
                  zIndex: -1,
                }}
              ></div>

              <img
                src="/media/images/StockPilotDashboard.png"
                alt="StockPilot portfolio dashboard"
                className="img-fluid rounded-3 border shadow"
                style={{
                  width: "100%",
                  height: "auto",
                }}
              />

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
