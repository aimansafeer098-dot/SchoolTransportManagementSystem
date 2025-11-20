const AdminTransport = require("../models/AdminTransportModel");


const Notification = require("../models/notificationModel");

const getDriverDashboard = async (req, res) => {
  try {
    const role = req.user.role; // driver or conductor
    const userName = req.user.fullName;

    // Bus assigned to this driver/conductor
    const bus = await AdminTransport.findOne(
      role === "driver" ? { driver: userName } : { conductor: userName }
    );

    // Notifications for this role or all
    const notifications = await Notification.find({
      $or: [{ audience: "all" }, { audience: role }]
    }).sort({ createdAt: -1 });

    const transportStatus = bus
      ? `Bus ${bus.busNumber} - ${bus.registration} / Driver: ${bus.driver} / Conductor: ${bus.conductor}`
      : "No bus assigned";

    const dashboardData = {
      transportStatus,           // <- frontend expects this
      busNumber: bus?.busNumber || "",
      driver: bus?.driver || "",
      driverPhone: bus?.driverPhone || "",
      conductor: bus?.conductor || "",
      conductorPhone: bus?.conductorPhone || "",
      timings: bus?.timings || [],
      stops: bus?.stops || [],
      notifications: notifications.length,
      announcements: notifications.map(n => ({
        date: new Date(n.createdAt).toLocaleDateString(),
        title: n.title,
        description: n.message
      }))
    };

    res.json({ driverName: userName, role, dashboardData });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = { getDriverDashboard };
