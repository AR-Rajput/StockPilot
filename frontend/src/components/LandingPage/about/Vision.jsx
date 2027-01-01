import React from 'react'
import { Link } from 'react-router-dom';

function Vision() {
    return ( 
        <div className="container my-5 py-4" id="our-vision">
      <div
        className="rounded-4 text-center px-4 py-5 px-lg-5"
        style={{
          background: "linear-gradient(135deg, #101d35, #172d50)",
          color: "#ffffff",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative Background */}
        <div
          style={{
            position: "absolute",
            width: "250px",
            height: "250px",
            borderRadius: "50%",
            background: "rgba(23, 105, 232, 0.15)",
            filter: "blur(60px)",
            top: "-100px",
            right: "-50px",
          }}
        ></div>

        <div
          style={{
            position: "absolute",
            width: "200px",
            height: "200px",
            borderRadius: "50%",
            background: "rgba(22, 163, 106, 0.12)",
            filter: "blur(60px)",
            bottom: "-100px",
            left: "-50px",
          }}
        ></div>

        {/* Content */}
        <div className="position-relative" style={{ zIndex: 1 }}>

          <span
            className="badge rounded-pill px-3 py-2 mb-4"
            style={{
              backgroundColor: "rgba(255,255,255,0.12)",
              color: "#8bbcff",
              fontSize: "14px",
            }}
          >
            OUR VISION
          </span>

          <h1 className="display-5 fw-semibold mb-4">
            Building a Smarter Future for
            <span style={{ color: "#65a4ff" }}> Investors</span>
          </h1>

          <p
            className="fs-5 mx-auto mb-4"
            style={{
              color: "#c5d0e0",
              maxWidth: "750px",
              lineHeight: "1.8",
            }}
          >
            We envision a future where managing investments is
            simple, transparent, and accessible to everyone.
            StockPilot aims to bring clarity to portfolio management
            through intuitive tools, meaningful insights, and
            a seamless user experience.
          </p>

          <h4 className="fw-medium mb-4">
            Your Investments. Your Control.
          </h4>

          <Link
            to="/signup"
            className="btn btn-primary btn-lg px-4 py-3 rounded-3"
            style={{
              backgroundColor: "#2878ed",
              border: "none",
            }}
          >
            Start Your Journey
            <i className="fa-solid fa-arrow-right ms-2"></i>
          </Link>

        </div>
      </div>
    </div>
     );
}

export default Vision;