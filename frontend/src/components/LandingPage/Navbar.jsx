
import { Link, NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navLinkClass = ({ isActive }) =>
    `nav-link ${isActive ? "active-link" : ""}`;

  return (
    <nav className="navbar navbar-expand-lg stockpilot-navbar sticky-top">
      <div className="container py-2">

        {/* Brand Logo */}
        <Link className="navbar-brand stockpilot-brand m-0" to="/">
          <img
            src="/media/images/StockPilotLogo.png"
            alt="StockPilot"
          />
        </Link>

        {/* Mobile Menu Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#stockpilotNavbar"
          aria-controls="stockpilotNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div
          className="collapse navbar-collapse"
          id="stockpilotNavbar"
        >
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 align-items-lg-center">
            <li className="nav-item">
              <NavLink className={navLinkClass} to="/" end>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className={navLinkClass} to="/about">
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className={navLinkClass} to="/contact">
                Contact
              </NavLink>
            </li>
          </ul>

          {/* Authentication Actions */}
          <div className="stockpilot-nav-actions d-flex align-items-center gap-3">
            <Link to="/login" className="stockpilot-login">
              Login
            </Link>

            <Link to="/signup" className="btn stockpilot-register">
              Get Started
              <i className="fa-solid fa-arrow-right ms-2"></i>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
