import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Row, Col, Nav, Navbar, Button } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaHome, FaUser, FaBell, FaSignOutAlt,
  FaMoneyBillWave, FaBed, FaUserCircle
} from 'react-icons/fa';
import { useNavigate } from "react-router-dom"; // ✅ added

import DashboardPage from './DashboardPage';
import ProfilePage from './Profile';
import TransportDetailsPage from './TransportDetails1';
import FeesPage from './Fee1';
import NotificationsPage from './Notification1';

import './StudentDashboard.css';

const StudentDashboard = () => {
  const [activePage, setActivePage] = useState('Dashboard');
  const [isHovered, setIsHovered] = useState(null);

  const navigate = useNavigate(); // ✅ added

  const handlePageChange = (page) => {
    setActivePage(page);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'Dashboard': return <DashboardPage />;
      case 'Profile': return <ProfilePage />;
      case 'RoomDetails': return <TransportDetailsPage />;
      case 'Fees': return <FeesPage />;
      case 'Notifications': return <NotificationsPage />;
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
    { name: 'RoomDetails', icon: <FaBed size={22} color="#9C27B0" /> },
    { name: 'Fees', icon: <FaMoneyBillWave size={22} color="#E91E63" /> },
    { name: 'Notifications', icon: <FaBell size={22} color="#FF9800" /> },
  ];

  return (
    <Container fluid className="vh-100 p-0">
  <Row className="h-100 m-0">
    {/* Sidebar Column */}
    <Col md={2} className="sidebar-col p-0">
      {/* College Logo + Name on top */}
      <div className="logo-container d-flex flex-column align-items-center py-3">
        <img
          src="/logo.jpg"
          alt="College Logo"
          className="college-logo mb-2"
        />
        <h5 className="text-white text-center">IMCG F-6/2 Transport System</h5>
      </div>

      {/* Sidebar Nav */}
      <div className="sidebar">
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
                {item.name === 'RoomDetails' ? 'Transport Details' : item.name}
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
      {/* Top Navbar - only for buttons */}
      <Navbar className="top-navbar px-4 justify-content-end">
        <div className="d-flex align-items-center">
          <Button
            variant="outline-light"
            className="profile-btn me-3"
            onClick={() => handlePageChange('Profile')}
          >
            <FaUserCircle size={18} className="me-2" /> Profile
          </Button>
          <Button
            variant="danger"
            className="logout-btn"
            onClick={() => navigate("/")}
          >
            <FaSignOutAlt size={18} className="me-2" /> Logout
          </Button>
        </div>
      </Navbar>

      {/* Page Content */}
      <div className="page-container">
        <div className="page-header">
          <h2 className="page-title">
            {activePage === 'RoomDetails' ? 'Transport Details' : activePage}
          </h2>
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

export default StudentDashboard;
