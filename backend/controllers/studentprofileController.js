// controllers/studentprofileController.js
const Student = require("../models/studentprofileModel");
const bcrypt = require("bcryptjs"); // 🔐 Password hashing
const fs = require("fs");
const path = require("path");

const getStudentProfile = async (req, res) => {
  res.json(req.student); // ✅ Already populated in middleware
};

const updateStudentProfile = async (req, res) => {
  try {
    const student = await Student.findById(req.student._id);
    if (!student) return res.status(404).json({ message: "Student not found" });

    const { email, phone, password } = req.body;

    // Update email & phone
    student.email = email || student.email;
    student.phone = phone || student.phone;

    // ✅ Update password only if provided
    if (password && password.trim() !== "") {
      const salt = await bcrypt.genSalt(10);
      student.password = await bcrypt.hash(password, salt);
    }

    // Update profile picture if uploaded
    if (req.file) {
      student.profilePicturePath = req.file.filename;
    }

    await student.save();
    res.json({ message: "Profile updated", student });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getStudentProfile, updateStudentProfile };
