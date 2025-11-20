const express = require("express");
const router = express.Router();
const { registerStudent } = require("../controllers/studentController");
const multer = require("multer");
const upload = multer();

// ===== POST Register =====
router.post("/register", upload.none(), registerStudent);

// ===== GET Student by ID =====
const Student = require("../models/studentModel");
router.get("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
