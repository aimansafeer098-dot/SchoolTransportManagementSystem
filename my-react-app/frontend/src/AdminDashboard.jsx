import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col, Nav, Navbar, Button } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaHome, FaUser, FaBell, FaSignOutAlt, FaMoneyCheckAlt,
  FaUserGraduate, FaUsersCog, FaClipboardList, FaBus
} from 'react-icons/fa';
import { useNavigate } from "react-router-dom"; // ✅ import useNavigate

import DashboardPage from './DashBoardAdmin';
import ProfilePage from './ProfileAdmin';
import TransportDetailsPage from './TransportDetails3';
import StudentManagement from './StudentManagement';
import FeesPage from './FeesPage';
import NotificationsPage from './NotificationsPage';
import ConductorDriverManagement from './ConductorDriverManagement';
import ViewRequests from './ViewRequests';

import './AdminDashboard.css';

const AdminDashboard = () => {
  const [activePage, setActivePage] = useState('Dashboard');
  const [isHovered, setIsHovered] = useState(null);

  const navigate = useNavigate(); // ✅ useNavigate hook

  const handlePageChange = (page) => {
    setActivePage(page);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'Dashboard': return <DashboardPage />;
      case 'Profile': return <ProfilePage />;
      case 'Student Management': return <StudentManagement />;
      case 'Transport Details': return <TransportDetailsPage />;
      case 'Fees': return <FeesPage />;
      case 'Notifications': return <NotificationsPage />;
      case 'Conductor/Driver Management': return <ConductorDriverManagement />;
      case 'View Requests': return <ViewRequests />;
      default: return <DashboardPage />;
    }
  };

  const pageVariants = {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 }
  };

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.4
  };

  const iconVariants = {
    hover: {
      scale: 1.2,
      rotate: 5,
      transition: { duration: 0.3 }
    }
  };

  const navItems = [
    { name: 'Dashboard', icon: <FaHome size={22} color="#4CAF50" /> },
    { name: 'Profile', icon: <FaUser size={22} color="#2196F3" /> },
    { name: 'Student Management', icon: <FaUserGraduate size={22} color="#FF9800" /> },
    { name: 'Transport Details', icon: <FaBus size={22} color="#9C27B0" /> },
    { name: 'Fees', icon: <FaMoneyCheckAlt size={22} color="#E91E63" /> },
    { name: 'Notifications', icon: <FaBell size={22} color="#FFC107" /> },
    { name: 'Conductor/Driver Management', icon: <FaUsersCog size={22} color="#7d7913ff" /> },
    { name: 'View Requests', icon: <FaClipboardList size={22} color="#5f1b6eff" /> },
  ];

  return (
    <Container fluid className="vh-100 p-0">
      <Row className="h-100 m-0">
        {/* Sidebar */}
<Col md={2} className="sidebar-col p-0">
  <div className="sidebar">

    {/* ✅ Logo aur College Name Section */}
    <div className="logo-section">
      <img
        src="/logo.jpg"
        alt="College Logo"
        className="college-logo"
      />
      <h5 className="college-name">IMCG F-6/2<br />Transport System</h5>
    </div>

    {/* ✅ Navigation Links thoda neeche */}
    <Nav className="flex-column nav-menu">
      {navItems.map((item) => (
        <motion.div
          key={item.name}
          whileHover="hover"
          onHoverStart={() => setIsHovered(item.name)}
          onHoverEnd={() => setIsHovered(null)}
        >
          <Nav.Link
            onClick={() => handlePageChange(item.name)}
            className={`nav-item ${activePage === item.name ? 'active' : ''}`}
          >
            <motion.div className="icon-container" variants={iconVariants}>
              {item.icon}
            </motion.div>
            <span className="nav-text">{item.name}</span>
            {activePage === item.name && (
              <motion.div
                className="active-indicator"
                layoutId="activeIndicator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
            )}
          </Nav.Link>
        </motion.div>
      ))}
    </Nav>
  </div>
</Col>


        {/* Main Content */}
        <Col md={10} className="p-0 main-content">
          {/* Top Navbar */}
          <Navbar className="top-navbar px-4 justify-content-between">
            {/* Left Side - Logo and School Name */}
            <div className="d-flex align-items-center">
              
    
            </div>

            {/* Right Side - Buttons */}
            <div className="d-flex align-items-center">
              {/* Profile Button */}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline-light"
                  className="profile-btn me-3"
                  onClick={() => handlePageChange('Profile')}
                >
                  <FaUser size={18} className="me-2" /> Profile
                </Button>
              </motion.div>

              {/* Logout Button */}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="danger"
                  className="logout-btn"
                  onClick={() => {
                    alert("Logging out...");
                    navigate("/"); // ✅ actual welcome Home page
                  }}
                >
                  <FaSignOutAlt size={18} className="me-2" /> Logout
                </Button>
              </motion.div>
            </div>
          </Navbar>

          {/* Page Header and Content */}
          <div className="page-container">
            <div className="page-header">
              <h2 className="page-title">{activePage}</h2>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial="initial"
                animate="animate"
                exit="exit"
                variants={pageVariants}
                transition={pageTransition}
                className="page-content"
              >
                {renderPage()}
              </motion.div>
            </AnimatePresence>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminDashboard;
