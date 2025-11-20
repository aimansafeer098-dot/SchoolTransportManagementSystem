const Driver = require("../models/driverModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Login Driver / Conductor (role automatic detect)
const loginDriver = async (req, res) => {
  try {
    let { email, password } = req.body;

    // Normalize input
    email = email.trim().toLowerCase();

    // 🔹 Find driver/conductor by email only (role auto fetch)
    const user = await Driver.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "❌ No user found with this email",
      });
    }

    // Match password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "❌ Invalid password" });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || "mysecret",
      { expiresIn: "7d" }
    );

    // Send back user + token
    res.status(200).json({
      message: "✅ Login successful",
      token,
      user: {
        _id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role, // ← role automatically from DB
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      message: "🚨 Server error",
      error: error.message,
    });
  }
};

module.exports = { loginDriver };
