import React, { useState } from "react";
import { motion } from "framer-motion";

const Home = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const features = [
    {
      img: "/st1.png",
      title: "Student Management",
      desc: "Manage student details and transport assignments efficiently.",
    },
    {
      img: "/bus1.png",
      title: "Bus Allocation",
      desc: "Easily manage and allocate buses for students.",
       color: "linear-gradient(135deg, #fbbf24, #f59e0b)", // Yellow/Orangesssss

    },
    {
      img: "/fees.png",
      title: "Fee Management",
      desc: "Generate, manage, and track transport fee payments.",
    },
    {
      img: "/notification.png",
      title: "Notifications",
      desc: "Get instant updates on bus delays, emergencies, and more.",
       color: "linear-gradient(135deg, #a78bfa, #8b5cf6)", // Purple
    },
  ];

  const handleLogin = (path) => {
    window.location.href = path;
  };

  return (
    <div style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
      {/* Hero Section */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
         backgroundImage: "url('/bus.jpg')", // ✔ sahi

          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(135deg, rgba(12, 27, 58, 0.85) 0%, rgba(79, 70, 229, 0.8) 50%, rgba(147, 51, 234, 0.75) 100%)",
            zIndex: 1,
          }}
        />

        {/* Content */}
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 20px",
            position: "relative",
            zIndex: 2,
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
              gap: "60px",
              alignItems: "center",
            }}
          >
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              <motion.h1
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 1 }}
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 4rem)",
                  fontWeight: "800",
                  lineHeight: "1.1",
                  marginBottom: "24px",
                  color: "white",
                  textShadow: "0 4px 20px rgba(0,0,0,0.6)",
                }}
              >
                WELCOME TO IMCG F-6/2 TRANSPORT
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                style={{
                  fontSize: "1.3rem",
                  color: "rgba(255, 255, 255, 0.95)",
                  lineHeight: "1.6",
                  marginBottom: "40px",
                  fontWeight: "400",
                }}
              >
                Your trusted partner for safe, reliable, and efficient school
                transportation management
              </motion.p>

              {/* Dropdown Login */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.8 }}
                style={{ position: "relative", display: "inline-block" }}
              >
                <motion.button
                  whileHover={{
                    scale: 1.05,
                    boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)",
                  }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  style={{
                    background:
                      "linear-gradient(135deg, #fff 0%, #f8fafc 100%)",
                    border: "none",
                    borderRadius: "50px",
                    padding: "18px 36px",
                    fontSize: "1.1rem",
                    fontWeight: "700",
                    color: "#1e293b",
                    cursor: "pointer",
                    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.25)",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <span style={{ fontSize: "1.3rem" }}>🚀</span>
                   Login
                  <motion.span
                    animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ fontSize: "1rem" }}
                  >
                    ▼
                  </motion.span>
                </motion.button>

                {/* Dropdown Menu */}
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.9 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    style={{
                      position: "absolute",
                      top: "100%",
                      left: "0",
                      marginTop: "12px",
                      minWidth: "280px",
                      background: "rgba(255, 255, 255, 0.97)",
                      borderRadius: "16px",
                      boxShadow: "0 25px 50px rgba(0, 0, 0, 0.25)",
                      zIndex: 1000,
                    }}
                  >
                    {/* Student Login */}
                    <motion.div
                      whileHover={{ backgroundColor: "#3b82f615" }}
                      onClick={() => handleLogin("/login")}
                      style={{
                        padding: "16px 20px",
                        display: "flex",
                        alignItems: "center",
                        gap: "16px",
                        cursor: "pointer",
                        borderBottom: "1px solid rgba(0,0,0,0.08)",
                      }}
                    >
                      👨‍🎓 Student Login
                    </motion.div>

                    {/* Admin Login */}
                    <motion.div
                      whileHover={{ backgroundColor: "#10b98115" }}
                      onClick={() => handleLogin("/login1")}
                      style={{
                        padding: "16px 20px",
                        display: "flex",
                        alignItems: "center",
                        gap: "16px",
                        cursor: "pointer",
                        borderBottom: "1px solid rgba(0,0,0,0.08)",
                      }}
                    >
                      👨‍💼 Admin Login
                    </motion.div>

                    {/* Driver Login */}
                    <motion.div
                      whileHover={{ backgroundColor: "#f59e0b15" }}
                      onClick={() => handleLogin("/conductor-login")}
                      style={{
                        padding: "16px 20px",
                        display: "flex",
                        alignItems: "center",
                        gap: "16px",
                        cursor: "pointer",
                      }}
                    >
                      🚌 Conductor/Driver Login
                    </motion.div>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        style={{
          padding: "80px 0",
          background: "linear-gradient(180deg, #f9fafb 0%, #ffffff 100%)",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "0 20px",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: "50px" }}
          >
            <h2
              style={{
                fontSize: "clamp(2rem, 3.5vw, 2.8rem)",
                fontWeight: "800",
                marginBottom: "16px",
                background: "linear-gradient(135deg, #1e40af 0%, #7c3aed 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Our Amazing Features
            </h2>
            <p
              style={{
                fontSize: "1.1rem",
                color: "#1e68d1ff",
                maxWidth: "550px",
                margin: "0 auto",
              }}
            >
              Discover the powerful tools that make our transport system the
              best choice for your school
            </p>
          </motion.div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "30px",
            }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15, duration: 0.8 }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                  boxShadow: "0 20px 50px rgba(45, 41, 168, 0.15)",
                }}
                style={{
                  background: "#fff",
                  borderRadius: "16px",
                  padding: "30px 25px",
                  textAlign: "center",
                  boxShadow: "0 10px 20px rgba(0,0,0,0.08)",
                }}
              >
                <img
                  src={feature.img}
                  alt={feature.title}
                  style={{
                    width: "70px",
                    height: "70px",
                    objectFit: "contain",
                    marginBottom: "20px",
                  }}
                />
                <h3
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: "700",
                    color: "#1e293b",
                    marginBottom: "10px",
                  }}
                >
                  {feature.title}
                </h3>
                <p style={{ color: "#64748b", fontSize: "0.95rem" }}>
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          background: "#1e293b",
          color: "white",
          padding: "60px 20px 30px",
          textAlign: "center",
        }}
      >
        <h3 style={{ fontSize: "1.8rem", fontWeight: "700", color: "#ffd700" }}>
          IMCG F-6/2 Transport System
        </h3>
        <p
          style={{
            color: "#94a3b8",
            marginBottom: "30px",
            maxWidth: "600px",
            margin: "20px auto",
            fontSize: "1.05rem",
            lineHeight: "1.6",
          }}
        >
          Providing safe, reliable, and efficient transportation services for
          our students with excellence and care.
        </p>
        <p style={{ color: "#64748b", fontSize: "0.9rem" }}>
          © {new Date().getFullYear()} IMCG F-6/2 Transport System. All Rights
          Reserved.
        </p>
      </footer>
    </div>
  );
};

export default Home;