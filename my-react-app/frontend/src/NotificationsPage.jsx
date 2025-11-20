import React, { useState, useEffect } from "react";
import { Card, Button, Form } from "react-bootstrap";
import {
  FaBell,
  FaInbox,
  FaTrash,
  FaUsers,
  FaUserGraduate,
  FaUserTie,
  FaCalendarAlt,
  FaBullhorn,
  FaRegCommentDots,
} from "react-icons/fa";
import axios from "axios";

const NotificationPage = () => {
  const [notifications, setNotifications] = useState([]);
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [audience, setAudience] = useState("all");
  const [date, setDate] = useState("");
  const [showReceived, setShowReceived] = useState(false);

  // Fetch all notifications
  const fetchNotifications = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/notifications");

      if (showReceived) {
        const driverConductorNotifs = res.data.filter(
          (n) => n.senderRole === "driver-conductor"
        );
        setNotifications(driverConductorNotifs);
      } else {
        const adminNotifs = res.data.filter((n) => n.senderRole === "admin");
        setNotifications(adminNotifs);
      }
    } catch (error) {
      console.error("Error fetching notifications:", error);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, [showReceived]);

  // Handle send notification
  const handleSend = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/notifications", {
        title,
        message,
        audience,
        date: date || new Date().toISOString().split("T")[0],
        senderRole: "admin",
      });
      setTitle("");
      setMessage("");
      setAudience("all");
      setDate("");
      fetchNotifications();
    } catch (error) {
      console.error("Error sending notification:", error);
    }
  };

  return (
    <div
      className="py-5"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #83a4d4, #b6fbff)",
      }}
    >
      <div className="container">
        <Card className="p-4 shadow-lg border-0 rounded-4">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold d-flex align-items-center text-primary">
              <FaBell className="me-2 text-warning" /> Notifications (Admin)
            </h3>

            {/* ✅ Toggle button */}
            <Button
              variant={showReceived ? "primary" : "success"}
              onClick={() => setShowReceived(!showReceived)}
              className="fw-bold rounded-pill"
            >
              {showReceived ? "⬅ Back to Sent" : "📥 Receive Notifications"}
            </Button>
          </div>

          {!showReceived ? (
            <>
              {/* Send Notification Form */}
              <Form onSubmit={handleSend} className="mb-4">
                <Form.Group className="mb-3">
                  <Form.Label>
                    <FaBullhorn className="me-2 text-danger" />
                    <b>Notification Title</b>
                  </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Example: Fee Submission Deadline"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>
                    <FaRegCommentDots className="me-2 text-success" />
                    <b>Message / Description</b>
                  </Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Example: Please submit your Transport fee by 25th April."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </Form.Group>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <Form.Label>
                      <FaUsers className="me-2 text-info" />
                      <b>Select Audience</b>
                    </Form.Label>
                    <Form.Select
                      value={audience}
                      onChange={(e) => setAudience(e.target.value)}
                    >
                      <option value="all">All</option>
                      <option value="student">Students</option>
                      <option value="driver">Drivers</option>
                      <option value="conductor">Conductors</option>
                    </Form.Select>
                  </div>

                  <div className="col-md-6 mb-3">
                    <Form.Label>
                      <FaCalendarAlt className="me-2 text-primary" />
                      <b>Date</b>
                    </Form.Label>
                    <Form.Control
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  className="fw-bold px-4 rounded-pill"
                >
                  📢 Send Notification
                </Button>
              </Form>

              {/* Sent Notifications Table */}
              <h5 className="mb-3 text-secondary fw-bold">
                📤 Sent Notifications
              </h5>
              {notifications.length === 0 ? (
                <p className="text-muted">No notifications sent yet.</p>
              ) : (
                <table className="table table-bordered text-center align-middle shadow-sm">
                  <thead className="table-info">
                    <tr>
                      <th>🆔 ID</th>
                      <th>📌 Title</th>
                      <th>💬 Message</th>
                      <th>👥 Audience</th>
                      <th>📅 Date</th>
                      <th>⚙️ Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {notifications.map((n, index) => (
                      <tr key={n._id}>
                        <td className="fw-bold">{index + 1}</td>
                        <td>{n.title}</td>
                        <td>{n.message}</td>
                        <td>
                          {n.audience === "student" ? (
                            <FaUserGraduate className="text-primary me-1" />
                          ) : n.audience === "driver" ? (
                            <FaUserTie className="text-success me-1" />
                          ) : (
                            <FaUsers className="text-info me-1" />
                          )}
                          {n.audience}
                        </td>
                        <td>{n.date}</td>
                        <td>
                          <Button
                            variant="danger"
                            size="sm"
                            className="rounded-pill"
                            onClick={async () => {
                              try {
                                await axios.delete(
                                  `http://localhost:5000/api/notifications/${n._id}`
                                );
                                fetchNotifications();
                              } catch (error) {
                                console.error(
                                  "Error deleting notification:",
                                  error
                                );
                              }
                            }}
                          >
                            <FaTrash /> Delete
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </>
          ) : (
            <>
              <h5 className="mb-3 d-flex align-items-center text-success fw-bold">
                <FaInbox className="me-2" /> Received Notifications
              </h5>
              {notifications.length === 0 ? (
                <p className="text-muted">No received notifications.</p>
              ) : (
                <table className="table table-bordered text-center align-middle shadow-sm">
                  <thead className="table-warning">
                    <tr>
                      <th>📌 Title</th>
                      <th>💬 Message</th>
                      <th>📅 Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {notifications.map((n) => (
                      <tr key={n._id}>
                        <td>{n.title}</td>
                        <td>{n.message}</td>
                        <td>{n.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </>
          )}
        </Card>
      </div>
    </div>
  );
};

export default NotificationPage;
