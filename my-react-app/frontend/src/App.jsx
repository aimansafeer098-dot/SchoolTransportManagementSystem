import React from "react";
import { Routes, Route, useLocation } from "react-router-dom"; // ✅ Router import sahi hai
import CustomNavbar from "./Navbar2"; 

import Home from "./Home";  
import About from "./About";  
import Contact from "./Contact";  
import Login from "./Login";  
import AdminRegistration from "./AdminRegistration"; 
import ConductorDriverRegistration from "./ConductorDriverRegistration";
import StudentParentRegistration from "./StudentParentRegistration"; 
import LoginForm from "./LoginAdmin"; 
//import RequestRoom from "./RequestRoom";
import BusEnrollmentForm from "./BusEnrollmentForm";
import StudentDashboard from "./StudentDashboard";
import AdminDashboard from "./AdminDashboard";
import ConductorLogin from "./ConductorLogin";
import CDdashboard from "./CDdashboard";

import ProfileAdmin from "./ProfileAdmin";



const App = () => {
  const location = useLocation(); // Hook to get the current path

  // Conditional rendering for Navbar
  const showNavbar = location.pathname === '/' || location.pathname === '/about' || location.pathname === '/contact';

  return (
    <>
      {showNavbar && <CustomNavbar />} {/* Navbar will be shown only on Home, About, and Contact pages */}
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/login1" element={<LoginForm />} />
        <Route path="/conductor-login" element={<ConductorLogin />} />
        <Route path="/bus-enrollment" element={<BusEnrollmentForm/>} />
        <Route path="/student-dashboard" element={<StudentDashboard/>} />
        <Route path="/admin-dashboard" element={<AdminDashboard/>} />
       <Route path="/driver-dashboard" element={<CDdashboard />} />
       <Route path="/cd-dashboard" element={<CDdashboard />} />
        <Route path="/register-admin" element={<AdminRegistration />} />
      <Route path="/register-conductor" element={<ConductorDriverRegistration />} />
       <Route path="/student-parent-register" element={<StudentParentRegistration />} />
       
       <Route path="/profileadmin" element={<ProfileAdmin />} />
      </Routes>
    </>
  );
};

export default App;
