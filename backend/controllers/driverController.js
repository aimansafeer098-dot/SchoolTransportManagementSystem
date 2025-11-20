// ========================
// Driver Controller
// ========================
const Driver = require("../models/driverModel");

const bcrypt = require("bcryptjs");
const Activity3 = require("../models/Activity");  
 // ✅ import for activities

const registerDriver = async (req, res) => {
  console.log("Incoming driver data:", req.body);
  const { email, cnic, password, role, collegeCode, fullName } = req.body;
  try {
    // ✅ College Code check
    if (collegeCode !== "DRV2025" && collegeCode !== "COND2025") {
      return res.status(400).json({ message: "Invalid College Code ❌" });
    }

    const existingDriver = await Driver.findOne({ $or: [{ email }, { cnic }] });
    if (existingDriver) {
      return res.status(400).json({ message: "User already exists. Please login." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newDriver = new Driver({ ...req.body, password: hashedPassword });
    await newDriver.save();

    // ✅ Activity log
    await Activity3.create({
      message: `${role} ${fullName} registered successfully.`,
      type: role,
    });

    res.status(201).json({ message: `${role} registered successfully`, user: newDriver });
  } catch (error) {
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
};


// Get all drivers
const getAllDrivers = async (req, res) => {
  try {
    const drivers = await Driver.find().select("-password");
    res.json(drivers);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch data", error: error.message });
  }
};

// Update driver
const updateDriver = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Driver.findByIdAndUpdate(id, req.body, { new: true });

    // ✅ Activity log
    if (updated) {
      await Activity3.create({
        message: `Driver ${updated.name} updated by Admin.`,
        type: "driver",
      });
    }

    res.json({ message: "Updated successfully", user: updated });
  } catch (error) {
    res.status(500).json({ message: "Failed to update", error: error.message });
  }
};

// Delete driver
const deleteDriver = async (req, res) => {
  try {
    const deleted = await Driver.findByIdAndDelete(req.params.id);

    // ✅ Activity log
    if (deleted) {
      await Activity3.create({
        message: `Driver ${deleted.name || "Unknown"} deleted by Admin.`,
        type: "driver",
      });
    }

    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete", error: error.message });
  }
};


module.exports = {
  registerDriver,
  getAllDrivers,
  updateDriver,
  deleteDriver,

};