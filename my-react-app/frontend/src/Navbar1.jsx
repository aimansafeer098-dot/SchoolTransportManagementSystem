import React from "react";
import { Link, useNavigate } from "react-router-dom"; // ✅ import useNavigate

const Navbar1 = () => {
  const navigate = useNavigate(); // useNavigate hook

  const handleLogout = () => {
    // Agar future mein token ya localStorage clear karna ho
    // localStorage.removeItem("token");
    navigate("/"); // Redirect to Home page
  };

  return (
    <nav className="navbar navbar-expand-lg" style={{ backgroundColor: "rgba(55, 11, 127, 1)" }}>
      <div className="container">
        <Link to="/" className="navbar-brand d-flex align-items-center text-white">
          <img
            src="logo.jpg"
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
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              {/* ✅ call handleLogout on click */}
              <button className="btn btn-light" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar1;
