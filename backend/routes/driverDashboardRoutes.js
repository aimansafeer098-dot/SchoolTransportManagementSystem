const express = require("express");
const router = express.Router();
const { getDriverDashboard } = require("../controllers/driverDashboardController");
const { protect } = require("../middleware/authMiddleware");

// ✅ Final path: /api/driver/dashboard
router.get("/dashboard", protect, getDriverDashboard);


module.exports = router;
