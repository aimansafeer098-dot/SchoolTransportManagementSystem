import React, { useState } from "react";
import { Form, Button, Card, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // add this


const StudentRegistration = () => {
 const [form, setForm] = useState({
  fullName: "",
  fatherName: "",
  email: "",
  phone: "",
  cnic: "",
  dob: "",
  gender: "",
  schoolName: "",
  studentClass: "",
  rollNumber: "",
  section: "",
  address: "",
  busStop: "", // changed from nearestBusStop
  city: "",
  pickupTime: "", // changed from pickupPreference
  route: "",
  distance: "", // changed from distanceFromSchool
  guardianName: "",
  guardianPhone: "",
  relationship: "",
  password: "",
  confirmPassword: "",
  securityQuestion: "",
   collegeCode: "",   // ✅ new field
});

  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setForm({ ...form, [name]: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };
 




const navigate = useNavigate(); // inside component

const handleSubmit = async (e) => {
  e.preventDefault();

  if (form.password.length < 6) {
    alert('Password must be at least 6 characters long');
    return;
  }

  const formData = new FormData();
  Object.keys(form).forEach((key) => {
    formData.append(key, form[key]);
  });

  try {
    const response = await axios.post('http://localhost:5000/api/students/register', formData);
;
    if (response.status === 201) {
      alert('Student Registered ✅');
      navigate('/login'); // redirect after success
    }
  } catch (err) {
    if (err.response?.status === 409) {
      alert('Student already registered. Please login.');
      navigate('/login');
    } else {
      alert('Registration failed ❌');
      console.error(err);
    }
  }
};

  return (
    <div className="d-flex justify-content-center align-items-center p-3" style={{ minHeight: "100vh", background: "#f9f9f9" }}>
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ width: "100%", maxWidth: "800px" }}
      >
        <Card className="shadow p-4">
          <div className="text-center mb-3">
            <img src="/logo.jpg" alt="Logo" style={{ width: "80px", height: "80px" }} />
          </div>
          <h4 className="text-center mb-4 text-primary">Student Registration for Bus Service</h4>

          <Form onSubmit={handleSubmit} encType="multipart/form-data">
            {/* Personal Details */}
            <h5>🔹 Personal Details</h5>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control name="fullName" value={form.fullName} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Father's Name </Form.Label>
                  <Form.Control name="fatherName" value={form.fatherName} onChange={handleChange} />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control type="email" name="email" value={form.email} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Phone</Form.Label>
                  <Form.Control name="phone" value={form.phone} onChange={handleChange} required />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>CNIC / B-Form</Form.Label>
                  <Form.Control name="cnic" value={form.cnic} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Date of Birth</Form.Label>
                  <Form.Control type="date" name="dob" value={form.dob} onChange={handleChange} required />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-4">
              <Form.Label>Gender</Form.Label>
              <Form.Select name="gender" value={form.gender} onChange={handleChange} required>
                <option value="">Select</option>
                
                <option value="Female">Female</option>
              </Form.Select>
            </Form.Group>

            {/* School Details */}
            <h5>🔹 School Details</h5>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>School Name</Form.Label>
                  <Form.Control name="schoolName" value={form.schoolName} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Class / Grade</Form.Label>
                  <Form.Control name="studentClass" value={form.studentClass} onChange={handleChange} required />
                </Form.Group>
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Roll Number </Form.Label>
                  <Form.Control name="rollNumber" value={form.rollNumber} onChange={handleChange} />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Section (Optional)</Form.Label>
                  <Form.Control name="section" value={form.section} onChange={handleChange} />
                </Form.Group>
              </Col>
            </Row>

            {/* Address & Location */}
            <h5>🔹 Address & Location</h5>
            <Form.Group className="mb-3">
              <Form.Label>Home Address</Form.Label>
              <Form.Control name="address" value={form.address} onChange={handleChange} required />
            </Form.Group>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Nearest Bus Stop</Form.Label>
                  <Form.Control name="busStop" value={form.busStop} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>City / Area</Form.Label>
                  <Form.Control name="city" value={form.city} onChange={handleChange} required />
                </Form.Group>
              </Col>
            </Row>

            {/* Bus Service Preferences */}
            <h5>🔹 Bus Service Preferences</h5>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Pickup Time</Form.Label>
                  <Form.Select name="pickupTime" value={form.pickupTime} onChange={handleChange}>
                    <option value="">Select</option>
                    <option value="Morning">Morning Shift</option>
                    <option value="Afternoon">Afternoon Shift</option>
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Route (Optional)</Form.Label>
                  <Form.Control name="route" value={form.route} onChange={handleChange} />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-4">
              <Form.Label>Distance from School (Optional)</Form.Label>
              <Form.Control name="distance" value={form.distance} onChange={handleChange} />
            </Form.Group>

            {/* Guardian Details */}
            <h5>🔹 Parent / Guardian Details</h5>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Guardian Name</Form.Label>
                  <Form.Control name="guardianName" value={form.guardianName} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Guardian Phone</Form.Label>
                  <Form.Control name="guardianPhone" value={form.guardianPhone} onChange={handleChange} required />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-4">
              <Form.Label>Relationship</Form.Label>
              <Form.Control name="relationship" value={form.relationship} onChange={handleChange} required />
            </Form.Group>

            {/* Account Details */}
            <h5>🔹 Account Details</h5>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control type="password" name="password" value={form.password} onChange={handleChange} required />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Confirm Password</Form.Label>
                  <Form.Control type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} required />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3">
  <Form.Label>College Code</Form.Label>
  <Form.Control
    name="collegeCode"
    value={form.collegeCode}
    onChange={handleChange}
    required
  />
</Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Security Question (Optional)</Form.Label>
              <Form.Control name="securityQuestion" value={form.securityQuestion} onChange={handleChange} />
            </Form.Group>
            <Button type="submit" variant="primary" className="w-100">
              Register
            </Button>
          </Form>

          <div className="text-center mt-3">
            <small>
              Already have an account? <Link to="/login">Login here</Link>
            </small>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default StudentRegistration;
