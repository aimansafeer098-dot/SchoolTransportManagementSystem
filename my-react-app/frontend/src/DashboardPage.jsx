import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import "./DashboardPage.css";
import { FaBusAlt, FaMoneyCheckAlt, FaBell, FaCalendarAlt, FaUsers } from 'react-icons/fa';

const DashboardPage = () => {
  const [userName, setUserName] = useState("");
  const [dashboardData, setDashboardData] = useState(null);
  const [role, setRole] = useState(""); // student / driver / conductor

  useEffect(() => {
  const fetchDashboard = async () => {
    try {
      // Tokens
      const driverToken = localStorage.getItem("driverToken");
      const studentToken = localStorage.getItem("studentToken");

      let res;

      if (driverToken) {
  const headers = { Authorization: `Bearer ${driverToken}` };
  res = await axios.get("http://localhost:5000/api/driver/dashboard", { headers });
  
  // ✅ consistency fix
  setUserName(res.data.driverName || res.data.userName || "");
  setDashboardData(res.data.dashboardData);
  setRole(res.data.role); // driver / conductor
}
 else if (studentToken) {
        const headers = { Authorization: `Bearer ${studentToken}` };
        res = await axios.get("http://localhost:5000/api/student/dashboard", { headers });
        setUserName(res.data.studentName);
        setDashboardData(res.data.dashboardData);
        setRole("student");
      } else {
        console.error("No token found");
      }
    } catch (err) {
      console.error("Error fetching dashboard:", err);
    }
  };

  fetchDashboard();
}, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { when: "beforeChildren", staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  if (!dashboardData) return <p>Loading dashboard...</p>;

  // Cards: Fee only for students
  const statCards = [
    {
      title: 'Transport Status',
      value: dashboardData.transportStatus || "No bus assigned",
      icon: <FaBusAlt size={24} />,
      color: '#6772e5',
      link: 'TransportDetails'
    },
    ...(role === "student"
      ? [{
          title: 'Fee Details',
          value: dashboardData.feeDetails || "No fee info",
          icon: <FaMoneyCheckAlt size={24} />,
          color: '#24b47e',
          link: 'Fees'
        }]
      : []),
    {
      title: 'Notifications',
      value: dashboardData.notifications || 0,
      icon: <FaBell size={24} />,
      color: '#ff9900',
      link: 'Notifications'
    },
  ];

  return (
    
    <motion.div className="dashboard-page"   // ✅ yeh line add ki
    variants={containerVariants} initial="hidden" animate="visible">
      {/* Welcome card */}
      <motion.div className="welcome-card mb-4" variants={itemVariants}>
        <div className="welcome-content">
          
          <h2>Welcome back, {userName}!</h2>
          <p>Track your transport details and stay updated with latest notices.</p>
        </div>
        <div className="welcome-stats">
          <div className="stat-item">
            <div className="stat-circle"><FaCalendarAlt size={20} /></div>
            <div className="stat-info">
              <span className="stat-value">{new Date().toLocaleDateString()}</span>
              <span className="stat-label">Date</span>
            </div>
          </div>
          <div className="stat-item">
            <div className="stat-circle"><FaUsers size={20} /></div>
            <div className="stat-info">
              <span className="stat-value">Daily</span>
              <span className="stat-label">Travel</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stat cards */}
      <Row>
        {statCards.map((card, index) => (
          <Col md={6} lg={3} key={index} className="mb-4">
            <motion.div variants={itemVariants}>
              <Card className="dashboard-card h-100">
                <Card.Body className="d-flex align-items-center">
                  <div className="card-icon" style={{ backgroundColor: card.color }}>{card.icon}</div>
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

     {/* Announcements */}
<Row>
  <Col md={6} className="mb-4">
    <motion.div variants={itemVariants}>
      <Card className="h-100 shadow-lg border-0 rounded-3 bg-white">
        <Card.Header className="bg-primary text-white fw-bold">
          Announcements
        </Card.Header>
        <Card.Body>
          {dashboardData.announcements.length === 0 ? (
            <p className="text-muted">No announcements.</p>
          ) : (
            dashboardData.announcements.map((a, i) => (
              <div key={i} className="announcement-item mb-3 p-3 rounded shadow-sm d-flex align-items-start bg-light">
                {/* Date Badge */}
                <div
                  className="announcement-date text-center me-3"
                  style={{
                    minWidth: "80px",
                    background: "#e8f0fe",
                    borderRadius: "10px",
                    padding: "8px",
                  }}
                >
                  <span className="fw-bold text-primary" style={{ fontSize: "14px" }}>
                    {a.date}
                  </span>
                </div>

                {/* Content */}
                <div className="announcement-content">
                  <h6 className="fw-bold mb-1 text-dark">{a.title}</h6>
                  <p className="mb-0 text-muted">{a.description}</p>
                </div>
              </div>
            ))
          )}
        </Card.Body>
      </Card>
    </motion.div>
  </Col>
</Row>

    </motion.div>
  );
};

export default DashboardPage;
