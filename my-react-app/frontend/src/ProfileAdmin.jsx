import React, { useState, useEffect } from "react";
import { Card, Form, Button, Image } from "react-bootstrap";
import axios from "axios";
import {
  FaUserTie,
  FaEnvelope,
  FaPhoneAlt,
  FaIdBadge,
  FaIdCard,
  FaLock,
} from "react-icons/fa";
import "./App.css"; // ✅ make sure CSS is imported
const ProfileAdmin = () => {
  const [profile, setProfile] = useState({
    name: "",
    role: "",
    email: "",
    phone: "",
    cnic: "",
    password: "",
  });
  const [editable, setEditable] = useState(false);
  const [adminId, setAdminId] = useState(null);

  useEffect(() => {
    const id = localStorage.getItem("adminId");
    if (!id) {
      console.warn("⚠️ No adminId found in localStorage");
    }
    setAdminId(id);
  }, []);

  useEffect(() => {
    if (!adminId) return;

    const fetchProfile = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/admin-profile/me`,
          {
            params: { id: adminId },
          }
        );

        setProfile({
          name: res.data.fullName || "",
          role: res.data.role || "",
          email: res.data.email || "",
          phone: res.data.phone || "",
          cnic: res.data.cnic || "",
          password: "",
        });
      } catch (err) {
        console.error(
          "❌ Error fetching profile:",
          err.response?.data || err.message
        );
      }
    };

    fetchProfile();
  }, [adminId]);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleEditToggle = () => {
    setEditable(!editable);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!adminId) {
      alert("Admin ID not found. Please log in again.");
      return;
    }
    try {
      await axios.put(`http://localhost:5000/api/admin-profile/me`, {
        id: adminId,
        phone: profile.phone,
        cnic: profile.cnic,
        password: profile.password,
      });
      alert("✅ Profile updated successfully!");
      setEditable(false);
    } catch (err) {
      console.error(
        "❌ Error updating profile:",
        err.response?.data || err.message
      );
      alert("Failed to update profile");
    }
  };

  return (
    <div
      className="py-5 px-3"
      style={{
       background: "linear-gradient(to right, #83a4d4, #b6fbff)",
        minHeight: "100vh",
      }}
    >
      <Card
        className="mx-auto p-4 shadow-lg border-0"
        style={{ maxWidth: "600px", borderRadius: "20px" }}
      >
        <div className="d-flex justify-content-center mb-4">
          <Image
            src="profile.png"
            alt="Admin Profile"
            roundedCircle
            style={{
              width: "120px",
              height: "120px",
              objectFit: "cover",
              border: "3px solid #0b828dff",
            }}
          />
        </div>

        <h3 className="mb-4 fw-bold text-primary d-flex align-items-center justify-content-center">
          <FaUserTie className="me-2" style={{ color: "#256ebcff" }} /> Admin Profile
        </h3>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>
              <FaUserTie className="me-2" style={{ color: "#3f51b5" }} />{" "}
              <strong>Name</strong>
            </Form.Label>
            <Form.Control type="text" value={profile.name} disabled readOnly />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>
              <FaIdBadge className="me-2" style={{ color: "#ff9800" }} />{" "}
              <strong>Role</strong>
            </Form.Label>
            <Form.Control type="text" value={profile.role} disabled readOnly />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>
              <FaEnvelope className="me-2" style={{ color: "#e91e63" }} />{" "}
              <strong>Email</strong>
            </Form.Label>
            <Form.Control type="email" value={profile.email} disabled readOnly />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>
              <FaIdCard className="me-2" style={{ color: "#9c27b0" }} />{" "}
              <strong>CNIC</strong>
            </Form.Label>
            <Form.Control
              type="text"
              name="cnic"
              value={profile.cnic}
              onChange={handleChange}
              disabled={!editable}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>
              <FaPhoneAlt className="me-2" style={{ color: "#009688" }} />{" "}
              <strong>Contact Number</strong>
            </Form.Label>
            <Form.Control
              type="text"
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              disabled={!editable}
              required
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>
              <FaLock className="me-2" style={{ color: "#f44336" }} />{" "}
              <strong>Password</strong>
            </Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={profile.password}
              onChange={handleChange}
              disabled={!editable}
            />
          </Form.Group>

          <div className="text-end">
            {editable ? (
              <>
                <Button
                  variant="outline-secondary"
                  className="me-2"
                  onClick={handleEditToggle}
                  type="button"
                >
                  Cancel
                </Button>
                <Button type="submit" variant="success">
                  Save Changes
                </Button>
              </>
            ) : (
              <Button
                onClick={handleEditToggle}
                variant="primary"
                type="button"
              >
                Edit Profile
              </Button>
            )}
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default ProfileAdmin;
