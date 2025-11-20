const Student = require("../models/studentModel");
const bcrypt = require("bcryptjs");
const Activity = require("../models/Activity"); // ✅ log activities

exports.registerStudent = async (req, res) => {
  try {
    let {
      fullName, fatherName, email, phone, cnic, dob, gender,
      schoolName, studentClass, rollNumber, section,
      address, busStop, city,
      pickupTime, route, distance,
      guardianName, guardianPhone, relationship,
      password, confirmPassword, securityQuestion,
      collegeCode,   // ✅ new
    } = req.body;
// ✅ College Code check
    if (collegeCode !== "STU2025") {
      return res.status(400).json({ message: "Invalid College Code ❌" });
    }

    // ✅ Trim & lowercase email
    email = email?.trim().toLowerCase();

    if (!email || !password || password.length < 6) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    const existing = await Student.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: "Email already registered" });
    }

    // ✅ Hash password before save
    const hashedPassword = await bcrypt.hash(password, 10);

    const newStudent = new Student({
      studentName: fullName,
      fatherName,
      email,
      phone,
      cnic,
      dob,
      gender,
      schoolName,
      studentClass,
      rollNumber,
      section,
      address,
      nearestBusStop: busStop,
      city,
      pickupPreference: pickupTime,
      route,
      distanceFromSchool: distance,
      guardianName,
      guardianPhone,
      relationship,
      password: hashedPassword,
      securityQuestion,
    });

    await newStudent.save();
    // ✅ Activity log
    await Activity.create({
      message: `Student ${newStudent.studentName} registered successfully.`,
      type: "student",
    });

    res.status(201).json({ message: "Student registered successfully" });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
