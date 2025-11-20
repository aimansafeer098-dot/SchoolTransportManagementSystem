const express = require("express");
const router = express.Router();
const { registerAdmin, getAdminDashboard } = require("../controllers/adminControllers");

// ✅ Register Admin
router.post("/register", registerAdmin);

// ✅ Admin Dashboard
router.get("/dashboard", getAdminDashboard);

module.exports = router;
