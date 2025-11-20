const express = require("express");
const router = express.Router();
const { registerDriver, getAllDrivers, updateDriver, deleteDriver } = require("../controllers/driverController");

router.post("/register", registerDriver);

// ✅ Admin routes
router.get("/", getAllDrivers);
router.put("/:id", updateDriver);
router.delete("/:id", deleteDriver);


module.exports = router;
