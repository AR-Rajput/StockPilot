
import { Link } from "react-router-dom";

function OpenAccount() {
  return (
    <section className="py-5 bg-white">
      <div className="container py-lg-5">
        <div
          className="text-center rounded-4 p-4 p-md-5"
          style={{
            backgroundColor: "#eff6ff",
            border: "1px solid #dbeafe",
          }}
        >
          <div
            className="d-flex justify-content-center align-items-center rounded-circle mx-auto mb-4"
            style={{
              width: "60px",
              height: "60px",
              backgroundColor: "#dbeafe",
              color: "#2563eb",
              fontSize: "24px",
            }}
          >
            <i className="fa-solid fa-rocket"></i>
          </div>

          <h2
            className="mb-3"
            style={{
              color: "#1e293b",
              fontSize: "clamp(2rem, 3vw, 2.7rem)",
              fontWeight: 600,
              lineHeight: 1.3,
            }}
          >
            Ready to Take Control of Your{" "}
            <span style={{ color: "#2563eb" }}>Portfolio?</span>
          </h2>

          <p
            className="mx-auto mb-4"
            style={{
              color: "#64748b",
              fontSize: "1.05rem",
              lineHeight: 1.8,
              maxWidth: "620px",
            }}
          >
            Get started with StockPilot and bring your watchlist, holdings,
            and stock transactions together in one convenient dashboard.
          </p>

          <Link
            to="/signup"
            className="btn px-4 py-3 text-white"
            style={{
              backgroundColor: "#2563eb",
              borderRadius: "7px",
            }}
          >
            Create Your Account
            <i className="fa-solid fa-arrow-right ms-2"></i>
          </Link>

          <p
            className="mt-3 mb-0"
            style={{
              color: "#64748b",
              fontSize: "14px",
            }}
          >
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-decoration-none"
              style={{
                color: "#2563eb",
                fontWeight: 500,
              }}
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default OpenAccount;
