const express = require("express");
const router = express.Router();
const {
  getNotifications,
  getNotificationsForStudent,
  getNotificationsForDriverConductor,
  createNotification,
  deleteNotification,
} = require("../controllers/notificationController");

// Admin all notifications
router.get("/", getNotifications);

// Student notifications
router.get("/student/:id", getNotificationsForStudent);

// Driver/Conductor notifications
router.get("/driver-conductor", getNotificationsForDriverConductor);

// Create notification
router.post("/", createNotification);

// Delete notification
router.delete("/:id", deleteNotification);

module.exports = router;
