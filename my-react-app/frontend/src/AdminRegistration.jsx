import React, { useState } from "react";
import { Form, Button, Container, Row, Col, Card } from "react-bootstrap";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const AdminRegistration = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    username: "",
    email: "",
    phone: "",
    cnic: "",
    password: "",
    confirmPassword: "",
    schoolName: "",
    address: "",
    collegeCode: "" // ✅ new
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Frontend Validations
    if (form.password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/api/admins/register", form);
      alert(response.data.message);
      setForm({
        fullName: "",
        username: "",
        email: "",
        phone: "",
        cnic: "",
        password: "",
        confirmPassword: "",
        schoolName: "",
        address: ""
      });
      navigate("/login1");
    } catch (error) {
      console.error("❌ Registration error:", error);
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center min-vh-100">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-100"
      >
        <Card className="shadow p-4 mx-auto" style={{ maxWidth: "600px" }}>
          <Card.Body>
            {/* Logo Image */}
            <div className="text-center mb-4">
              <img src="/logo.jpg" alt="School Logo" style={{ width: "100px", height: "100px" }} />
            </div>

            <h3 className="mb-4 text-center text-primary">Admin Registration</h3>

            <Form onSubmit={handleSubmit}>
              <Row>
                <Col md={6} className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control name="fullName" value={form.fullName} onChange={handleChange} required />
                </Col>
                <Col md={6} className="mb-3">
                  <Form.Label>Username</Form.Label>
                  <Form.Control name="username" value={form.username} onChange={handleChange} required />
                </Col>
              </Row>
              <Row>
                <Col md={6} className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control name="email" type="email" value={form.email} onChange={handleChange} required />
                </Col>
                <Col md={6} className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control name="phone" value={form.phone} onChange={handleChange} required />
                </Col>
              </Row>
              <Row>
                <Col md={6} className="mb-3">
                  <Form.Label>CNIC</Form.Label>
                  <Form.Control name="cnic" value={form.cnic} onChange={handleChange} required />
                </Col>
                <Col md={6} className="mb-3">
                  <Form.Label>School Name</Form.Label>
                  <Form.Control name="schoolName" value={form.schoolName} onChange={handleChange} required />
                </Col>
              </Row>
              <Form.Group className="mb-3">
                <Form.Label>Address</Form.Label>
                <Form.Control name="address" value={form.address} onChange={handleChange} required />
              </Form.Group>
              <Row>
                <Form.Group className="mb-3">
                 <Form.Label>College Code</Form.Label>
                 <Form.Control
                   name="collegeCode"
                    value={form.collegeCode}
                    onChange={handleChange}
                      required
                   />
                </Form.Group>

                <Col md={6} className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control name="password" type="password" value={form.password} onChange={handleChange} required />
                </Col>
                <Col md={6} className="mb-3">
                  <Form.Label>Confirm Password</Form.Label>
                  <Form.Control name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} required />
                </Col>
              </Row>
              <div className="d-grid">
                <Button type="submit" variant="primary" size="lg">Register</Button>
              </div>
            </Form>
          </Card.Body>
        </Card>

        <div className="text-center mt-3">
          Already registered?{" "}
          <Link to="/login1" className="text-decoration-none text-primary fw-semibold">
            Login here
          </Link>
        </div>
      </motion.div>
    </Container>
  );
};

export default AdminRegistration;
