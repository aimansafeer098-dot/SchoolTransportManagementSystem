import React, { useState, useEffect } from "react";
import { Card } from "react-bootstrap";
import {
  FaBell,
  FaCheckCircle,
  FaTimesCircle,
  FaExclamationTriangle,
  FaInfoCircle,
} from "react-icons/fa";
import axios from "axios";

const Notification1 = ({ studentId }) => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/notifications/student/${studentId}`
        );
        setNotifications(res.data);
      } catch (error) {
        console.error("Error fetching notifications:", error);
      }
    };

    fetchNotifications();
  }, [studentId]);

  // ✅ Function to pick icon based on title or type
  const getIcon = (title) => {
    if (title.toLowerCase().includes("approved"))
      return <FaCheckCircle className="text-success me-2" size={20} />;
    if (title.toLowerCase().includes("rejected"))
      return <FaTimesCircle className="text-danger me-2" size={20} />;
    if (title.toLowerCase().includes("warning"))
      return <FaExclamationTriangle className="text-warning me-2" size={20} />;
    if (title.toLowerCase().includes("info"))
      return <FaInfoCircle className="text-info me-2" size={20} />;
    return <FaBell className="text-primary me-2" size={20} />;
  };

  return (
    <div
      className="container py-5"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #83a4d4, #b6fbff)",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
      }}
    >
      <Card
        className="p-4 shadow-lg border-0 w-100"
        style={{ maxWidth: "1100px", backgroundColor: "#ffffff" }}
      >
        <h3 className="mb-4 fw-bold d-flex align-items-center text-primary">
          <FaBell className="me-2 text-success" /> Notifications (Student)
        </h3>

        {notifications.length === 0 ? (
          <p className="text-muted">No notifications.</p>
        ) : (
          notifications.map((n) => (
            <div
              key={n._id}
              className="p-3 mb-3 rounded d-flex align-items-start"
              style={{
                backgroundColor: "#f9f9f9",
                border: "1px solid #e0e0e0",
                boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
                transition: "all 0.2s ease-in-out",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#eef6ff";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#f9f9f9";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {/* Icon */}
              <div className="me-3">{getIcon(n.title)}</div>

              {/* Text */}
              <div>
                <strong className="d-block text-dark">{n.title}</strong>
                <p className="mb-1 text-secondary">{n.message}</p>
                <small className="text-muted">{n.date}</small>
              </div>
            </div>
          ))
        )}
      </Card>
    </div>
  );
};

export default Notification1;
