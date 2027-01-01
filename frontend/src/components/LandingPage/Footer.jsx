import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="stockpilot-footer">

      <div className="container">

        <div className="row gy-5 pb-5">

          {/* Brand Section */}
          <div className="col-lg-4 col-md-6">
            <Link to="/" className="footer-brand">
              <img
                src="/media/images/StockPilotLogo.png"
                alt="StockPilot"
              />
            </Link>

            <p className="footer-description mt-3">
              Your investments, all in one place. Manage your stock
              holdings, explore stocks, track transactions, and
              understand your portfolio performance with StockPilot.
            </p>

            <div className="footer-socials d-flex gap-3 mt-4">
              <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>

              <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub">
                <i className="fa-brands fa-github"></i>
              </a>

              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                <i className="fa-brands fa-instagram"></i>
              </a>
            </div>
          </div>

          {/* Company */}
          <div className="col-lg-2 col-md-6 col-6">
            <h6 className="footer-heading">Company</h6>

            <ul className="footer-list">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/#about-features">Our Features</Link></li>
              <li><Link to="/">Home</Link></li>
            </ul>
          </div>

          {/* Platform */}
          <div className="col-lg-2 col-md-6 col-6">
            <h6 className="footer-heading">Platform</h6>

            <ul className="footer-list">
              <li><Link to="/login">Portfolio</Link></li>
              <li><Link to="/login">Holdings</Link></li>
              <li><Link to="/login">Watchlist</Link></li>
              <li><Link to="/login">Orders</Link></li>
            </ul>
          </div>

          {/* Account */}
          <div className="col-lg-2 col-md-6 col-6">
            <h6 className="footer-heading">Account</h6>

            <ul className="footer-list">
              <li><Link to="/signup">Create Account</Link></li>
              <li><Link to="/login">Login</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-lg-2 col-md-6 col-6">
            <h6 className="footer-heading">Support</h6>

            <ul className="footer-list">
              <li><Link to="/contact">Contact Support</Link></li>
              <li><Link to="/about">About StockPilot</Link></li>
            </ul>
          </div>

        </div>

        {/* Disclaimer */}
        <div className="footer-disclaimer">
          <p className="mb-0">
            <strong>Disclaimer:</strong> StockPilot is a stock portfolio
            management and tracking application. The information displayed
            is intended for educational and informational purposes only
            and should not be considered financial advice or a
            recommendation to buy or sell securities.
          </p>
        </div>

        {/* Bottom Section */}
        <div className="footer-bottom d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <p className="mb-0">
            © {new Date().getFullYear()} StockPilot. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
