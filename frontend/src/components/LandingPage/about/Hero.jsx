
import { Link } from "react-router-dom";

function Hero() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center align-items-center py-lg-5">
        <div className="col-lg-9 col-xl-8 text-center">

          <span
            className="badge rounded-pill px-3 py-2 mb-3"
            style={{
              backgroundColor: "#eaf2ff",
              color: "#1769e8",
              fontSize: "14px",
            }}
          >
            ABOUT STOCKPILOT
          </span>

          <h1
            className="display-5 fw-semibold mb-4"
            style={{ lineHeight: "1.3" }}
          >
            Empowering Smarter
            <span style={{ color: "#1769e8" }}> Investment </span>
            Decisions
          </h1>

          <p
            className="text-muted fs-5 mb-4 mx-auto"
            style={{
              maxWidth: "720px",
              lineHeight: "1.8",
            }}
          >
            StockPilot is designed to make managing investments simpler and
            more organized. Track your portfolio, explore stocks, and
            understand your investment performance — all from one place.
          </p>

          <div className="d-flex justify-content-center flex-wrap gap-3">
            <Link
              to="/signup"
              className="btn btn-primary px-4 py-2"
              style={{ backgroundColor: "#2563eb", borderColor: "#2563eb" }}
            >
              Get Started
              <i className="fa-solid fa-arrow-right ms-2"></i>
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Hero;
