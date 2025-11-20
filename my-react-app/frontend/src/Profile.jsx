import React, { useState, useEffect } from "react";
import { Card, Form, Button, Image } from "react-bootstrap";
import axios from "axios";
import Swal from "sweetalert2";
import { FaUser, FaEnvelope, FaPhoneAlt, FaBook, FaLock } from "react-icons/fa";

const Profile = () => {
  const [profile, setProfile] = useState({});
  const [editable, setEditable] = useState(false);
  const [image, setImage] = useState(null);
  const [newPassword, setNewPassword] = useState(""); // 🔹 Password alag state

  const token = localStorage.getItem("studentToken"); // 🔐 JWT token after login

  // 🔽 Fetch student profile after login
  useEffect(() => {
    const token = localStorage.getItem("studentToken");

    axios
      .get("http://localhost:5000/api/student-profile/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => setProfile(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleEditToggle = () => {
    setEditable(!editable);
    setImage(null);
    setNewPassword(""); // 🔹 Reset password field
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("email", profile.email);
    formData.append("phone", profile.phone);
    if (newPassword) formData.append("password", newPassword); // 🔹 Sirf naya password bhejo
    if (image) formData.append("profilePicture", image);

    try {
      const res = await axios.put(
        "http://localhost:5000/api/student-profile/update",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setProfile(res.data.student);
      Swal.fire("🎉 Success", "Profile updated successfully!", "success");
      setEditable(false);
      setNewPassword(""); // 🔹 Clear password field after save
    } catch (err) {
      Swal.fire("❌ Error", "Something went wrong!", "error");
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
        <div className="d-flex flex-column align-items-center mb-4">
          <Image
            src={
              profile.profilePicturePath
                ? `/uploads/${profile.profilePicturePath}`
                : "/profile1.png"
            }
            alt="Profile"
            roundedCircle
            style={{
              width: "120px",
              height: "120px",
              objectFit: "cover",
              border: "3px solid #61b8ffff",
            }}
          />
        </div>

        {editable && (
          <Form.Group className="mb-3">
            <Form.Label>
              <strong>Change Profile Picture</strong>
            </Form.Label>
            <Form.Control type="file" onChange={handleImageChange} />
          </Form.Group>
        )}

        <h3
          className="mb-4 fw-bold text-center"
          style={{ color: "#61a3ffff" }}
        >
          <FaUser className="me-2 text-primary" /> Student Profile
        </h3>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>
              <FaUser className="me-2 text-success" />
              <strong>Name</strong>
            </Form.Label>
            <Form.Control
              type="text"
              value={profile.studentName || ""}
              disabled
              className="shadow-sm"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>
              <FaBook className="me-2 text-warning" />
              <strong>Semester / Class</strong>
            </Form.Label>
            <Form.Control
              type="text"
              value={profile.studentClass || ""}
              disabled
              className="shadow-sm"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>
              <FaEnvelope className="me-2 text-danger" /> <strong>Email</strong>
            </Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={profile.email || ""}
              onChange={handleChange}
              disabled
              className="shadow-sm"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>
              <FaPhoneAlt className="me-2 text-info" />{" "}
              <strong>Phone Number</strong>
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

          {/* 🔹 Password field */}
          <Form.Group className="mb-4">
            <Form.Label>
              <FaLock className="me-2 text-purple" /> <strong>Password</strong>
            </Form.Label>
            <Form.Control
              type="password"
              name="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              disabled={!editable}
              className="shadow-sm"
              placeholder="Enter new password"
            />
          </Form.Group>

          <div className="text-end">
            {editable ? (
              <>
                <Button
                  variant="outline-secondary"
                  className="me-2"
                  onClick={handleEditToggle}
                >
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

export default Profile;
