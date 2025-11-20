import React, { useState, useEffect } from "react";
import { Card, Button, Modal, Form, Toast, ToastContainer } from "react-bootstrap";
import { FaBell, FaPaperPlane, FaEnvelopeOpenText } from "react-icons/fa";
import axios from "axios";

const Notification1 = () => {
  const [notifications, setNotifications] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  // ✅ Fetch notifications
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/notifications/driver-conductor");
        setNotifications(res.data.reverse());
      } catch (error) {
        console.error("Error fetching driver/conductor notifications:", error);
      }
    };
    fetchNotifications();
  }, []);

  // ✅ Send notification to Admin
  const handleSend = async (e) => {
    e.preventDefault();

    if (!title || !message) {
      alert("Please fill in both fields!");
      return;
    }

    const newNotification = {
      title,
      message,
      audience: "admin", // 🔥 Driver/Conductor se sirf Admin ko jayega
      senderRole: "driver-conductor", // 👈 Add this
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };

    try {
      await axios.post("http://localhost:5000/api/notifications", newNotification);
      setTitle("");
      setMessage("");
      setShowModal(false);
      setShowToast(true);
    } catch (error) {
      console.error("Error sending notification:", error);
      alert("Failed to send notification.");
    }
  };

  return (
    <div
      className="py-5 px-3"
      style={{
        background: "linear-gradient(to right, #83a4d4, #b6fbff)", // ✅ gradient background
        minHeight: "100vh",
      }}
    >
      <Card
        className="p-4 shadow-lg border-0 mx-auto"
        style={{ maxWidth: "900px", borderRadius: "20px", backgroundColor: "white" }}
      >
        <h3 className="mb-4 fw-bold d-flex align-items-center">
          <FaBell className="me-2 text-primary" /> Notifications (Driver/Conductor)
        </h3>

        {/* ✅ Send Notification Button */}
        <div className="text-end mb-3">
          <Button variant="primary" onClick={() => setShowModal(true)}>
            <FaPaperPlane className="me-2" /> Send Notification
          </Button>
        </div>

        {/* ✅ Toast after success */}
        <ToastContainer position="top-end" className="p-3">
          <Toast
            bg="success"
            show={showToast}
            onClose={() => setShowToast(false)}
            delay={3000}
            autohide
          >
            <Toast.Header>
              <strong className="me-auto">Success</strong>
            </Toast.Header>
            <Toast.Body className="text-white">Notification sent to Admin!</Toast.Body>
          </Toast>
        </ToastContainer>

        {/* ✅ Modal Form */}
        <Modal show={showModal} onHide={() => setShowModal(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>
              <FaPaperPlane className="me-2 text-success" /> Send Notification to Admin
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form onSubmit={handleSend}>
              <Form.Group className="mb-3">
                <Form.Label>Notification Title</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Enter message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </Form.Group>
              <div className="text-end">
                <Button variant="secondary" onClick={() => setShowModal(false)} className="me-2">
                  Cancel
                </Button>
                <Button type="submit" variant="success">
                  Send
                </Button>
              </div>
            </Form>
          </Modal.Body>
        </Modal>

        {/* ✅ Notifications List */}
        {notifications.length === 0 ? (
          <p className="text-muted">No notifications.</p>
        ) : (
          notifications.map((n) => (
            <div
              key={n._id}
              className="p-3 mb-3 border rounded d-flex align-items-start"
              style={{ backgroundColor: "#f8f9fa" }}
            >
              <FaEnvelopeOpenText className="me-3 text-primary fs-4 mt-1" />
              <div>
                <strong>{n.title}</strong>
                <p className="mb-1">{n.message}</p>
                <small className="text-secondary">{n.date}</small>
              </div>
            </div>
          ))
        )}
      </Card>
    </div>
  );
};

export default Notification1;
