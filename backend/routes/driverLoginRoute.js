const express = require("express");
const router = express.Router();
const { loginDriver } = require("../controllers/driverLoginController");

router.post("/login-driver1", loginDriver);  // endpoint matches frontend

module.exports = router;
