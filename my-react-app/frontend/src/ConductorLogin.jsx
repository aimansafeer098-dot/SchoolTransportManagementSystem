import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";

const ConductorLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Invalid email format";

    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const res = await fetch(
        "http://localhost:5000/api/drivers-login/login-driver1",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: formData.email, password: formData.password }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      // ✅ Clear student token if exists
      localStorage.removeItem("studentToken");

      // ✅ Save driver/conductor token
      if (data.token) {
        localStorage.setItem("driverToken", data.token);
      }

      // ✅ Save user details
      if (data.user && data.user._id) {
        localStorage.setItem("userId", data.user._id);
        localStorage.setItem("driverRole", data.user.role || "");
        localStorage.setItem("driverEmail", data.user.email || "");
        localStorage.setItem("driverName", data.user.fullName || "");
      }

      alert(data.message || "Login successful");

      // 🔹 Auto redirect based on role
      const role = data.user.role.toLowerCase();
      if (role === "driver") navigate("/driver-dashboard");
      else if (role === "conductor") navigate("/conductor-dashboard");
      else navigate("/cd-dashboard"); // fallback
    } catch (error) {
      console.error("Login error:", error);
      alert(error.message);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #83a4d4, #b6fbff)",
        paddingTop: "50px",
      }}
    >
      <div className="card p-4 shadow-lg rounded" style={{ width: "450px" }}>
        <div className="text-center mb-3">
          <img
            src="/logo.jpg"
            alt="Logo"
            style={{ width: 80, height: 80, borderRadius: "50%" }}
          />
        </div>
        <h3 className="text-center mb-3">Driver / Conductor Login</h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-bold">Enter Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter email"
              onChange={handleChange}
              value={formData.email}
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
                onChange={handleChange}
                value={formData.password}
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

          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>

        <div className="text-center mt-3">
          <small>
            Don't have an account?{" "}
            <Link to="/register-conductor" className="text-primary">
              Register here
            </Link>
          </small>
        </div>
      </div>
    </div>
  );
};

export default ConductorLogin;
