const Driver = require("../models/driverModel");
const bcrypt = require("bcryptjs");

// Get logged-in profile
exports.getMe = async (req, res) => {
  try {
    const driver = await Driver.findById(req.user.id).select("-password");
    if (!driver) {
      return res.status(404).json({ message: "Driver not found" });
    }
    res.json(driver);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// Update profile
exports.updateProfile = async (req, res) => {
  try {
    const { email, phone, password } = req.body;

    let driver = await Driver.findById(req.user.id);
    if (!driver) {
      return res.status(404).json({ message: "Driver not found" });
    }

    driver.email = email || driver.email;
    driver.phone = phone || driver.phone;

    if (password) {
      const salt = await bcrypt.genSalt(10);
      driver.password = await bcrypt.hash(password, salt);
    }

    await driver.save();

    res.json({ message: "Profile updated successfully", driver });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
