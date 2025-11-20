import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    let errors = {};
    if (!formData.email) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Invalid email format";
    }

    if (!formData.password) {
      errors.password = "Password is required";
    } else if (formData.password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    setErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };
const handleSubmit = async (e) => {
  e.preventDefault();
  if (!validateForm()) return;

  try {
    const res = await axios.post("http://localhost:5000/api/students/login", {
      email: formData.email.trim(),
      password: formData.password,
    });

    const student = res.data.student;
    const requestStatus = res.data.requestStatus || "Pending";

    // ✅ Clear driver token if exists
    localStorage.removeItem("driverToken");

    // ✅ Save student token
    localStorage.setItem("studentToken", res.data.token);
    localStorage.setItem("student", JSON.stringify(student));
    localStorage.setItem("studentStatus", requestStatus);

    if (requestStatus === "Approved") {
      Swal.fire("✅ Approved", "Your request is approved. Welcome!", "success");
      navigate("/student-dashboard");
    } else if (requestStatus === "Rejected") {
      Swal.fire("❌ Rejected", "Your request was rejected. Please re-submit the form.", "error");
      navigate("/bus-enrollment");
    } else {
      Swal.fire("⏳ Pending", "Your request is still pending admin approval.", "info");
      navigate("/bus-enrollment");
    }
  } catch (err) {
    Swal.fire(
      "Login Error",
      err.response?.data?.message || "Something went wrong",
      "error"
    );
  }
};


  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "100vh", paddingTop: "50px",background: "linear-gradient(to right, #83a4d4, #b6fbff)" }}
    >
      <div className="card p-4 shadow-lg rounded" style={{ width: "450px" }}>
        <div className="text-center mb-3">
          <img src="/logo.jpg" alt="Logo" style={{ width: "80px", height: "80px", borderRadius: "50%" }} />
        </div>

        <h3 className="text-center mb-3">Student Login</h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-bold">Enter Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <small className="text-danger">{errors.email}</small>}
          </div>

          <div className="mb-3 position-relative">
            <label className="form-label fw-bold">Enter Password</label>
            <div className="input-group">
              <input
                type={passwordVisible ? "text" : "password"}
                name="password"
                className="form-control"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
              />
              <span
                className="input-group-text bg-white"
                onClick={() => setPasswordVisible(!passwordVisible)}
                style={{ cursor: "pointer" }}
              >
                {passwordVisible ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            {errors.password && <small className="text-danger">{errors.password}</small>}
          </div>

          <button type="submit" className="btn btn-primary w-100 mt-3">Login</button>
        </form>

        <div className="text-center mt-3">
          <small>
            Don't have an account? <Link to="/student-parent-register" className="text-primary">Register here</Link>
          </small>
        </div>
      </div>
    </div>
  );
};

export default Login;
