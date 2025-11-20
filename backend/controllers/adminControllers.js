const Admin = require("../models/Admin");
const Student = require("../models/studentModel");
const Driver = require("../models/driverModel");
const BusRequest = require("../models/busRequestModel");
const Fee = require("../models/Fee");
const Notification = require("../models/notificationModel"); // ✅ FIXED
const { addActivity } = require("./activityController");

// ========================
// Register Admin
// ========================
const registerAdmin = async (req, res) => {
  const { email, cnic, collegeCode } = req.body;

  try {
    // ✅ College code validation
    if (collegeCode !== "ADM2025") {
      return res.status(400).json({ message: "Invalid College Code ❌" });
    }

    const existingAdmin = await Admin.findOne({ $or: [{ email }, { cnic }] });
    if (existingAdmin) {
      return res
        .status(400)
        .json({ message: "Admin already registered, please login." });
    }

    // ✅ Role ensure karna
    const newAdmin = new Admin({
      ...req.body,
      role: "admin", // 👈 role fix
    });

    await newAdmin.save();
    
    // ✅ Activity log
    await addActivity(`Admin ${newAdmin.name} registered successfully.`);

    res
      .status(201)
      .json({ message: "Admin registered successfully", admin: newAdmin });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error registering admin", error: error.message });
  }
};

// ========================
// Dashboard Stats
// ========================
const getAdminDashboard = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const totalDrivers = await Driver.countDocuments({ role: "driver" });
    const totalConductors = await Driver.countDocuments({ role: "conductor" });
    const totalBusRequests = await BusRequest.countDocuments();
    const totalBuses = await BusRequest.distinct("busNumber").then((buses) =>
      buses.filter((b) => b).length
    ); // sirf approved busNumber count
    const pendingPayments = await Fee.countDocuments({ status: "Unpaid" });
    const notifications = await Notification.countDocuments();

    res.json({
      adminName: "Admin", // ✅ static name
      stats: {
        totalStudents,
        totalDrivers,
        totalConductors,
        totalBuses,
        totalBusRequests,
        pendingPayments,
        notifications,
      },
      // static activities for now
      activities: [
        "Student Ahmed enrolled for Bus #12 (Route: Johar Town to Campus).",
        "Payment received from Student Fatima (March Transport Fee).",
        "New emergency alert received: Bus #7 reported road blockage.",
        "Driver Aslam assigned to Bus #5.",
        "Student Ali removed from Bus #3 due to address change.",
      ],
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching dashboard data", error: error.message });
  }
};

module.exports = { registerAdmin, getAdminDashboard };
