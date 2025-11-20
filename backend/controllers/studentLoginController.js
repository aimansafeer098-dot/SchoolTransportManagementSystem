const Student = require("../models/studentModel");
const BusRequest = require("../models/busRequestModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.loginStudent = async (req, res) => {
  try {
    let { email, password } = req.body;
    email = email?.trim().toLowerCase();

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const student = await Student.findOne({ email });
    if (!student) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = student.password.startsWith("$2a$") || student.password.startsWith("$2b$")
      ? await bcrypt.compare(password, student.password)
      : password === student.password;

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // JWT token
   const token = jwt.sign({ id: student._id }, process.env.JWT_SECRET || "secret123", { expiresIn: "1d" });


    // ✅ Get bus request status
    const request = await BusRequest.findOne({ studentId: student._id });
    const requestStatus = request ? request.status : null;

    res.status(200).json({
      message: "Login successful",
      student: {
        _id: student._id,
        studentName: student.studentName,
        email: student.email,
        isBusRequested: student.isBusRequested || false,
      },
      token,
      requestStatus, // Added this so frontend can handle dashboard access
    });

  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
