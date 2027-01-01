import React from "react";

function Mission() {
  return (
    <div>
      <div
        className="container-fluid py-5"
        id="our-mission"
        style={{ backgroundColor: "#f8faff" }}
      >
        <div className="container py-4">
          <div className="row align-items-center">
            {/* Left Section */}
            <div className="col-lg-6 col-12 mb-4 mb-lg-0">
              <span
                className="badge rounded-pill px-3 py-2 mb-3"
                style={{
                  backgroundColor: "#e5efff",
                  color: "#1769e8",
                  fontSize: "14px",
                }}
              >
                OUR MISSION
              </span>

              <h1 className="display-6 fw-semibold mb-4">
                Making Investing
                <span style={{ color: "#1769e8" }}> Simpler </span>
                for Everyone
              </h1>

              <p className="text-muted fs-5">
                Our mission is to simplify the way people manage and understand
                their investments. We want to make portfolio tracking, market
                monitoring, and investment analysis accessible through one
                intuitive platform.
              </p>

              <p className="text-muted">
                With StockPilot, users can organize their holdings, follow
                market movements, and gain a clearer picture of their investment
                performance.
              </p>
            </div>

            {/* Right Section */}
            <div className="col-lg-6 col-12">
              <div className="row g-4">
                {/* Principle 1 */}
                <div className="col-12">
                  <div className="d-flex align-items-start bg-white p-4 rounded-3 shadow-sm">
                    <div
                      className="rounded-3 p-3 me-3"
                      style={{
                        backgroundColor: "#eaf2ff",
                        color: "#1769e8",
                      }}
                    >
                      <i className="fa-solid fa-bullseye fs-3"></i>
                    </div>

                    <div>
                      <h5 className="fw-semibold">Simplicity First</h5>
                      <p className="text-muted mb-0">
                        Making investment tracking easy to understand with a
                        clean and user-friendly experience.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Principle 2 */}
                <div className="col-12">
                  <div className="d-flex align-items-start bg-white p-4 rounded-3 shadow-sm">
                    <div
                      className="rounded-3 p-3 me-3"
                      style={{
                        backgroundColor: "#e9f9f0",
                        color: "#16a36a",
                      }}
                    >
                      <i className="fa-solid fa-chart-line fs-3"></i>
                    </div>

                    <div>
                      <h5 className="fw-semibold">Data-Driven Insights</h5>
                      <p className="text-muted mb-0">
                        Helping users understand their portfolio through
                        meaningful data and visual analytics.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Principle 3 */}
                <div className="col-12">
                  <div className="d-flex align-items-start bg-white p-4 rounded-3 shadow-sm">
                    <div
                      className="rounded-3 p-3 me-3"
                      style={{
                        backgroundColor: "#f1edff",
                        color: "#7952d6",
                      }}
                    >
                      <i className="fa-solid fa-users fs-3"></i>
                    </div>

                    <div>
                      <h5 className="fw-semibold">User-Focused Design</h5>
                      <p className="text-muted mb-0">
                        Building useful features around the needs of people
                        managing their investments.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Mission;
