const Notification = require("../models/notificationModel");

// ✅ Get all notifications (Admin)
const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find().sort({ createdAt: -1 });
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: "Error fetching notifications" });
  }
};

// ✅ Get notifications for Student
const getNotificationsForStudent = async (req, res) => {
  try {
    const studentId = req.params.id;

    const notifications = await Notification.find({
      $or: [
        { audience: "all" },
        { audience: "student" },
        { audience: `specific:${studentId}` },
      ],
    }).sort({ createdAt: -1 });

    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: "Error fetching student notifications" });
  }
};

// ✅ Get notifications for Driver/Conductor
const getNotificationsForDriverConductor = async (req, res) => {
  try {
    const notifications = await Notification.find({
      $or: [
        { audience: "All" },
        { audience: "all" },              // lowercase (just in case)
        { audience: "driver-conductor" },   // dash wala
        { audience: "driver_conductor" }   // underscore wala
      ],
    }).sort({ createdAt: -1 });

    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: "Error fetching driver/conductor notifications" });
  }
};

// ✅ Create new notification (with senderRole)
const createNotification = async (req, res) => {
  try {
    const { title, message, audience, date, senderRole } = req.body;

    if (!title || !message || !audience || !senderRole) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newNotification = new Notification({
      title,
      message,
      audience: audience.toLowerCase(),
      date: date || new Date().toISOString().split("T")[0], // agar date empty ho to today ka date
      senderRole,  // ✅ ab required field hamesha jayegi
    });

    await newNotification.save();
    res.status(201).json(newNotification);
  } catch (error) {
    console.error("❌ Error creating notification:", error);  // ✅ log karo
    res.status(500).json({ message: "Error creating notification", error: error.message });
  }
};


// ✅ Delete notification
const deleteNotification = async (req, res) => {
  try {
    const notification = await Notification.findByIdAndDelete(req.params.id);
    if (!notification) {
      return res.status(404).json({ message: "Notification not found" });
    }
    res.json({ message: "Notification deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting notification" });
  }
};

module.exports = {
  getNotifications,
  getNotificationsForStudent,
  getNotificationsForDriverConductor,
  createNotification,
  deleteNotification,
};
