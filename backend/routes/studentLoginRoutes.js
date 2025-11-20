const express = require("express");
const router = express.Router();
const { loginStudent } = require("../controllers/studentLoginController");

// POST /api/students/login
router.post("/login", loginStudent); // same

module.exports = router;
