import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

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
    setErrors((prevErrors) => ({
      ...prevErrors,
      [e.target.name]: "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validateForm()) {
      try {
    const response = await fetch("http://localhost:5000/api/adminlogin/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(formData)
});



        const data = await response.json();
         console.log("Login response data:", data);  // <-- Add this to debug

        if (response.ok) {
         localStorage.setItem("adminToken", data.token || "dummy-token");
         localStorage.setItem("adminId", data.adminId); // ✅ matches backend key

         alert("Admin Login Successful!");
         navigate("/admin-dashboard");
      } else {
         alert(data.message || "Login failed.");
}

      } catch (error) {
        console.error("Error logging in:", error);
        alert("Something went wrong.");
      }
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "120vh", paddingTop: "50px",  background: "linear-gradient(to right, #83a4d4, #b6fbff)", }}>
      <div className="card p-4 shadow-lg rounded" style={{ width: "450px" }}>
        <div className="text-center mb-3">
          <img src="/logo.jpg" alt="Logo"
            style={{ width: "80px", height: "80px", borderRadius: "50%" }} />
        </div>

        <h3 className="text-center mb-3">Admin Login</h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-bold">Enter Email</label>
            <input type="email" name="email" className="form-control"
              placeholder="Enter email" onChange={handleChange} />
            {errors.email && (
              <small className="text-danger">{errors.email}</small>
            )}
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
              />
              <span className="input-group-text bg-white"
                onClick={() => setPasswordVisible(!passwordVisible)}
                style={{ cursor: "pointer" }}>
                {passwordVisible ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            {errors.password && (
              <small className="text-danger">{errors.password}</small>
            )}
          </div>

          <button type="submit" className="btn btn-primary w-100 mt-3">
            Login
          </button>
        </form>

        <div className="text-center mt-3">
          <small>
            Don't have an account?{" "}
            <Link to="/register-admin" className="text-primary">
              Register here
            </Link>
          </small>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
