import React from "react";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaFacebook,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";

const Contact = () => {
  return (
    <div className="container my-5">
      {/* Title and Subtitle */}
      <h2 className="text-center text-primary fw-bold mb-3">
        Contact School Transport Team
      </h2>
      <p className="text-center text-muted fs-5">
        Reach out for transport queries, feedback, or emergencies.
      </p>

      <div className="row justify-content-center mt-5">
        {/* Contact Info Card */}
        <div className="col-md-6 col-lg-5">
          <div
            className="card shadow-lg border-0 p-4"
            style={{ borderRadius: "20px" }}
          >
            <h5 className="fw-bold text-primary text-center mb-4">
              📌 Transport Department
            </h5>

            <div className="d-flex align-items-center mb-3">
              <FaMapMarkerAlt className="text-danger fs-4 me-3" />
              <p className="m-0 text-muted fs-6">
                Main Campus Road, School Block A, Lahore
              </p>
            </div>

            <div className="d-flex align-items-center mb-3">
              <FaPhone className="text-success fs-4 me-3" />
              <a
                href="tel:+923001234567"
                className="text-decoration-none text-dark fs-6"
              >
                +92 300-1234567
              </a>
            </div>

            <div className="d-flex align-items-center mb-3">
              <FaEnvelope className="text-warning fs-4 me-3" />
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=transport@school.com"
                target="_blank"
                rel="noreferrer"
                className="text-decoration-none text-primary fw-bold fs-6"
              >
                transport@school.com
              </a>
            </div>

            {/* Social Media */}
            <h6 className="mt-4 text-muted text-center">Follow Us</h6>
            <div className="d-flex justify-content-center gap-4 mt-2">
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                <FaFacebook className="fs-3 text-primary" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer">
                <FaTwitter className="fs-3 text-info" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <FaInstagram className="fs-3 text-danger" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer
        className="mt-5 p-5 shadow-sm text-light"
        style={{ borderRadius: "15px", backgroundColor: "#2c3e50" }}
      >
        <div className="container">
          <div className="row text-center text-md-start">
            {/* About */}
            <div className="col-md-4 mb-4">
              <h6 className="text-primary fw-bold mb-2">About Our System</h6>
              <p className="small">
                Our School Transport Management System ensures safe and reliable
                daily transport for students with real-time updates and support.
              </p>
            </div>

            {/* Links */}
            <div className="col-md-4 mb-4">
              <h6 className="text-primary fw-bold mb-2">Quick Links</h6>
              <p>
                <a href="/" className="text-decoration-none text-light small">
                  Home
                </a>
              </p>
              <p>
                <a
                  href="/about"
                  className="text-decoration-none text-light small"
                >
                  About
                </a>
              </p>
              <p>
                <a
                  href="/contact"
                  className="text-decoration-none text-light small"
                >
                  Contact
                </a>
              </p>
            </div>

            {/* Contact Again */}
            <div className="col-md-4 mb-4">
              <h6 className="text-primary fw-bold mb-2">Need Help?</h6>
              <p className="small mb-1">
                Email:{" "}
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=transport@school.com"
                  target="_blank"
                  rel="noreferrer"
                  className="text-decoration-none text-primary fw-bold"
                >
                  transport@school.com
                </a>
              </p>
              <p className="small mb-1">
                Phone:{" "}
                <a
                  href="tel:+923001234567"
                  className="text-decoration-none text-light"
                >
                  +92 300-1234567
                </a>
              </p>
              <p className="small">Location: Block A, Lahore</p>
              <div className="d-flex justify-content-center justify-content-md-start gap-3 mt-2">
                <a href="https://facebook.com" target="_blank" rel="noreferrer">
                  <FaFacebook className="fs-4 text-primary" />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer">
                  <FaTwitter className="fs-4 text-info" />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer">
                  <FaInstagram className="fs-4 text-danger" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-4 text-center small">
          © 2025 School Transport System. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Contact;
