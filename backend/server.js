require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

// ======================
// MIDDLEWARE
// ======================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Uploads ke liye static folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ======================
// DATABASE CONNECTION
// ======================
mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/school-transport")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.error("❌ MongoDB error:", err));

// ======================
// ROUTE IMPORTS
// ======================
const adminRoutes = require("./routes/adminRoutes");
const adminLoginRoute = require("./routes/adminLoginRoute");
const adminProfileRoutes = require("./routes/adminProfileRoutes");
const adminTransportRoutes = require("./routes/adminTransportRoutes");

const studentRoutes = require("./routes/studentRoutes");
const studentLoginRoutes = require("./routes/studentLoginRoutes");
const studentProfileRoutes = require("./routes/studentprofileRoutes");

const driverRoutes = require("./routes/driverRoutes");
const driverLoginRoutes = require("./routes/driverLoginRoute");
const driverProfileRoutes = require("./routes/driverProfileRoutes");

const busRequestRoutes = require("./routes/busRequestRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const feeRoutes = require("./routes/feeRoutes");   // ✅ Fees (Admin + Student)

const activityRoutes = require("./routes/activityRoutes");

// ✅ Student & Driver Dashboard route imports
const studentDashboardRoutes = require("./routes/studentDashboardRoutes");
const driverDashboardRoutes = require("./routes/driverDashboardRoutes");

// ======================
// ROUTE USAGE
// ======================

// Admin
app.use("/api/admins", adminRoutes);
app.use("/api/adminlogin", adminLoginRoute);
app.use("/api/admin-profile", adminProfileRoutes);
app.use("/api/admin-transport", adminTransportRoutes);

// Students
app.use("/api/students", studentRoutes);
app.use("/api/students", studentLoginRoutes);
app.use("/api/student-profile", studentProfileRoutes);
app.use("/api/fees", feeRoutes);   // ✅ Fees routes

// ✅ Student Dashboard route
app.use("/api/student/dashboard", studentDashboardRoutes);

// Bus Requests
app.use("/api/bus-requests", busRequestRoutes);

// Drivers
app.use("/api/drivers", driverRoutes);
app.use("/api/drivers-login", driverLoginRoutes);
app.use("/api/driver-profile", driverProfileRoutes);

// Notifications
app.use("/api/notifications", notificationRoutes);

app.use("/api/activities", activityRoutes);

// ✅ Driver Dashboard route (final path = /api/driver/dashboard)
app.use("/api/driver", driverDashboardRoutes);

// ======================
// START SERVER
// ======================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
