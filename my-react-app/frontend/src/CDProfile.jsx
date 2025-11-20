import React, { useState, useEffect } from "react";
import { Card, Form, Button, Image } from "react-bootstrap";
import {
  FaUserTie,
  FaEnvelope,
  FaPhoneAlt,
  FaIdBadge,
  FaLock,
} from "react-icons/fa";
import axios from "axios";

const ConductorDriverProfile = () => {
  const [profile, setProfile] = useState({
    fullName: "",
    role: "",
    email: "",
    phone: "",
    password: "",
  });
  const [editable, setEditable] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("driverToken");
        if (!token) return console.error("No driverToken found");
        const { data } = await axios.get(
          "http://localhost:5000/api/driver-profile/me",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setProfile({ ...data, password: "" });
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) =>
    setProfile({ ...profile, [e.target.name]: e.target.value });
  const handleEditToggle = () => setEditable(!editable);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("driverToken");
      if (!token) return alert("Not authenticated");
      const { data } = await axios.put(
        "http://localhost:5000/api/driver-profile/update",
        {
          email: profile.email,
          phone: profile.phone,
          password: profile.password,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("✅ " + (data.message || "Profile updated"));
      setEditable(false);
      setProfile((p) => ({ ...p, password: "" }));
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to update profile");
      console.error(err);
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
        style={{ maxWidth: 600, borderRadius: 20, background: "white" }}
      >
        <div className="d-flex justify-content-center mb-4">
          <Image
            src="/cd pic.png" // nicer profile pic
            alt="Profile"
            roundedCircle
            style={{
              width: 130,
              height: 130,
              objectFit: "cover",
              border: "4px solid #61a5ffff",
            }}
          />
        </div>

        <h3
          className="mb-4 fw-bold text-center d-flex align-items-center justify-content-center"
          style={{ color: "#619bffff" }}
        >
          <FaUserTie className="me-2" style={{ color: "#ff6b6b" }} /> Conductor
          / Driver Profile
        </h3>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>
              <FaUserTie className="me-2" style={{ color: "#6f42c1" }} />
              <strong>Name</strong>
            </Form.Label>
            <Form.Control
              type="text"
              value={profile.fullName || ""}
              disabled
              readOnly
              className="shadow-sm"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>
              <FaIdBadge className="me-2" style={{ color: "#20c997" }} />{" "}
              <strong>Role</strong>
            </Form.Label>
            <Form.Control
              type="text"
              value={profile.role || ""}
              disabled
              readOnly
              className="shadow-sm"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>
              <FaEnvelope className="me-2" style={{ color: "#007bff" }} />{" "}
              <strong>Email</strong>
            </Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={profile.email || ""}
              onChange={handleChange}
              disabled={!editable}
              className="shadow-sm"
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>
              <FaPhoneAlt className="me-2" style={{ color: "#fd7e14" }} />{" "}
              <strong>Contact Number</strong>
            </Form.Label>
            <Form.Control
              type="text"
              name="phone"
              value={profile.phone || ""}
              onChange={handleChange}
              disabled={!editable}
              className="shadow-sm"
              required
            />
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label>
              <FaLock className="me-2" style={{ color: "#dc3545" }} />{" "}
              <strong>Password</strong>
            </Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={profile.password || ""}
              onChange={handleChange}
              disabled={!editable}
              className="shadow-sm"
              placeholder="Enter new password"
            />
          </Form.Group>

          <div className="text-end">
            {editable ? (
              <>
                <Button variant="outline-secondary" className="me-2" onClick={handleEditToggle}>
                  Cancel
                </Button>
                <Button type="submit" variant="success">
                  Save Changes
                </Button>
              </>
            ) : (
              <Button onClick={handleEditToggle} variant="primary">
                Edit Profile
              </Button>
            )}
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default ConductorDriverProfile;
