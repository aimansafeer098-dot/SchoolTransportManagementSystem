import React from "react";
import { Link } from "react-router-dom";
import { LogOut, Home, Info, Phone } from "lucide-react"; // Lucide icons

const Navbar = () => {
  return (
    <nav
      className="navbar navbar-expand-lg shadow"
      style={{ backgroundColor: "#e5e0ebff" }}
    >
      <div className="container-fluid px-4">
        {/* Logo and Title */}
        <Link
          to="/"
          className="navbar-brand d-flex align-items-center text-dark fw-bold fs-5"
        >
          <img
            src="/logo.jpg"
            alt="Logo"
            style={{
              height: "45px",
              width: "45px",
              marginRight: "12px",
              borderRadius: "50%",
            }}
          />
          IMCG F-6/2 SCHOOL TRANSPORT
        </Link>

        {/* Navbar Toggler (for mobile) */}
        <button
          className="navbar-toggler text-dark"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav align-items-center">
            <li className="nav-item mx-2">
              <Link to="/" className="nav-link text-dark d-flex align-items-center">
                <Home size={18} className="me-1" />
                Home
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link to="/about" className="nav-link text-dark d-flex align-items-center">
                <Info size={18} className="me-1" />
                About Us
              </Link>
            </li>
            <li className="nav-item mx-2">
              <Link to="/contact" className="nav-link text-dark d-flex align-items-center">
                <Phone size={18} className="me-1" />
                Contact Us
              </Link>
            </li>

            {/* Signup Dropdown */}
            <li className="nav-item dropdown mx-2">
              <button
                className="btn btn-outline-dark dropdown-toggle d-flex align-items-center"
                id="signupDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <LogOut size={18} className="me-2" />
                Signup
              </button>
              <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="signupDropdown">
                <li>
                  <Link className="dropdown-item" to="/register-admin">Admin</Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/register-conductor">Conductor/Driver</Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/student-parent-register">Student/Parent</Link>
                </li>
              </ul>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
