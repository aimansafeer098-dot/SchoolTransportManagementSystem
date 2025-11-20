const express = require("express");
const router = express.Router();
const { getDashboardData } = require("../controllers/studentDashboardController");
const { protect } = require("../middleware/studentauthMiddleware");

// ✅ Student Dashboard route
router.get("/", protect, getDashboardData);

module.exports = router;
