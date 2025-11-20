const jwt = require("jsonwebtoken");
const Student = require("../models/studentModel");

const protect = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    console.log("Incoming token:", token);
    if (!token) throw new Error("Not authorized");

    // ✅ Fix: use same secret as login
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret123");

    const student = await Student.findById(decoded.id).select("-password");
    if (!student) throw new Error("Student not found");

    req.student = student;
    next();
  } catch (err) {
    res.status(401).json({ message: "Not authorized", error: err.message });
  }
};

module.exports = { protect };
