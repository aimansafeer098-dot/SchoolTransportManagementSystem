const express = require("express");
const { getMe, updateProfile } = require("../controllers/driverProfileController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/me", protect, getMe);
router.put("/update", protect, updateProfile);

module.exports = router;
