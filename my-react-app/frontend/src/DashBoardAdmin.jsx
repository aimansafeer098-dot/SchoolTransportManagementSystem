import React, { useEffect, useState } from "react";
import axios from "axios";
import { Row, Col, Card, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaBus,
  FaUserTie,
  FaUserFriends,
  FaMoneyCheckAlt,
  FaBell,
  FaTrash,   // ✅ Trash icon add
} from "react-icons/fa";

const AdminDashboardPage = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/admins/dashboard");
        setDashboardData(res.data);
      } catch (error) {
        console.error("Error fetching dashboard:", error.response?.data || error);
      }
    };

    const fetchActivities = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/activities");
        setActivities(res.data);
      } catch (error) {
        console.error("Error fetching activities:", error.response?.data || error);
      }
    };

    fetchDashboard();
    fetchActivities();
  }, []);

  // ✅ Delete handler
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/activities/${id}`);
      setActivities((prev) => prev.filter((a) => a._id !== id));
    } catch (error) {
      console.error("Error deleting activity:", error.response?.data || error);
    }
  };

  if (!dashboardData) {
    return <p>Loading Dashboard...</p>;
  }

  const { adminName, stats } = dashboardData;

  const statCards = [
    {
      title: "Total Students",
      value: stats.totalStudents,
      icon: <FaUsers size={24} />,
      color: "#6772e5",
      link: "Students",
    },
    {
      title: "Total Buses",
      value: `${stats.totalBuses} Buses`,
      icon: <FaBus size={24} />,
      color: "#24b47e",
      link: "Buses",
    },
    {
      title: "Active Drivers",
      value: `${stats.totalDrivers} Drivers`,
      icon: <FaUserTie size={24} />,
      color: "#ff9900",
      link: "Drivers",
    },
    {
      title: "Active Conductors",
      value: `${stats.totalConductors} Conductors`,
      icon: <FaUserFriends size={24} />,
      color: "#b76ac4",
      link: "Conductors",
    },
    {
      title: "Pending Payments",
      value: `${stats.pendingPayments} Unpaid`,
      icon: <FaMoneyCheckAlt size={24} />,
      color: "#f46b45",
      link: "Payments",
    },
    {
      title: "Notifications",
      value: `${stats.notifications} New Alerts`,
      icon: <FaBell size={24} />,
      color: "#0099cc",
      link: "Notifications",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom right, #e0f7fa, #f1f8e9)",
        paddingTop: "60px",
        paddingBottom: "60px",
      }}
    >
      <motion.div initial="hidden" animate="visible">
        <motion.div className="welcome-card mb-4">
          <div className="welcome-content">
            <h2>Welcome back, {adminName}!</h2>
            <p>
              Manage school transport system and monitor all operations efficiently.
            </p>
          </div>
          <div className="welcome-stats">
            <div className="stat-item">
              <div className="stat-circle">
                <FaUsers size={20} />
              </div>
              <div className="stat-info">
                <span className="stat-value">{stats.totalStudents}</span>
                <span className="stat-label">Students</span>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-circle">
                <FaBus size={20} />
              </div>
              <div className="stat-info">
                <span className="stat-value">{stats.totalBuses}</span>
                <span className="stat-label">Buses Available</span>
              </div>
            </div>
          </div>
        </motion.div>

        <Row>
          {statCards.map((card, index) => (
            <Col md={6} lg={4} key={index} className="mb-4">
              <motion.div>
                <Card className="dashboard-card h-100">
                  <Card.Body className="d-flex align-items-center">
                    <div
                      className="card-icon"
                      style={{ backgroundColor: card.color }}
                    >
                      {card.icon}
                    </div>
                    <div className="card-info">
                      <h5 className="mb-1">{card.title}</h5>
                      <p className="mb-0">{card.value}</p>
                    </div>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>

        <Row>
          
          <Col md={7} className="mb-5">
            <Card className="h-100">
              <Card.Header className="bg-transparent">
                <h5 className="mb-0">Recent Activities</h5>
              </Card.Header>
              <Card.Body>
                <ul className="recent-activities list-unstyled">
                  {activities.length > 0 ? (
                    activities.map((activity) => (
                      <li
                        key={activity._id}
                        className="d-flex justify-content-between align-items-center mb-2"
                      >
                        <div>
                          [{activity.type.toUpperCase()}] {activity.message} <br />
                          <small>{new Date(activity.createdAt).toLocaleString()}</small>
                        </div>
                        <Button
                          variant="link"
                          className="text-danger p-0"
                          onClick={() => handleDelete(activity._id)}
                        >
                          <FaTrash />
                        </Button>
                      </li>
                    ))
                  ) : (
                    <p>No recent activities</p>
                  )}
                </ul>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </motion.div>
    </div>
  );
};

export default AdminDashboardPage;
