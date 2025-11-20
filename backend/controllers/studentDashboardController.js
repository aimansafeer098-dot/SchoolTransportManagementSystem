// controllers/studentDashboardController.js
const Student = require("../models/studentModel");
const Fee = require("../models/Fee");
const Notification = require("../models/notificationModel");

const getDashboardData = async (req, res) => {
  try {
    const studentId = req.student?._id || req.params.id;
    if (!studentId)
      return res.status(400).json({ message: "Student ID missing" });

    // ✅ Student with assignedBus populated
    const student = await Student.findById(studentId).populate({
      path: "assignedBus",
      model: "AdminTransport",
    });

    if (!student)
      return res.status(404).json({ message: "Student not found" });

    // ✅ Transport status (details instead of non-existing "status" field)
    const transportStatus = student.assignedBus
      ? `Bus #${student.assignedBus.busNumber} | Driver: ${student.assignedBus.driver} | Timing: ${student.assignedBus.timings[0]}`
      : "No bus assigned";

    // ✅ Fee details
    const studentFee = await Fee.find({ studentId })
      .sort({ dueDate: -1 })
      .limit(1);
    const feeDetails = studentFee.length
      ? `${studentFee[0].status} till ${studentFee[0].dueDate.toLocaleDateString()}`
      : "No fee record";
// ✅ Notifications (All + student-specific only for this student)
const notifications = await Notification.find({
  $or: [
    { audience: "all" },
    { audience: "student" },
    { audience: `specific:${studentId}` },
  ],
}).sort({ createdAt: -1 });

// ✅ Announcements (only "all" for student)
const announcements = notifications
  .filter((n) => n.audience === "all")
  .map((n) => ({
    date: new Date(n.createdAt).toLocaleDateString(),
    title: n.title,
    description: n.message,
  }));



    const dashboardData = {
      transportStatus,
      feeDetails,
      notifications: notifications.length, // count only
      announcements,
    };

    res.json({ studentName: student.studentName, dashboardData });
  } catch (err) {
    console.error("Dashboard error:", err);
    res
      .status(500)
      .json({ message: "Server error", error: err.message });
  }
};

module.exports = { getDashboardData };
