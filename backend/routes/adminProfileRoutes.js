const express = require("express");
const router = express.Router();
const Admin = require("../models/Admin");

// ✅ GET profile using query or /me
router.get("/me", async (req, res) => {
  try {
    const adminId = req.query.id; // frontend se ?id= le lenge (future me JWT)
    if (!adminId) {
      return res.status(400).json({ message: "Admin ID is required" });
    }

    const admin = await Admin.findById(adminId).select("-password -__v");
    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

  // ✅ yahan hardcoded role add karo
    res.json({
      ...admin.toObject(),
      role: "Admin",
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// ✅ UPDATE profile
router.put("/me", async (req, res) => {
  const { id, phone, cnic, password } = req.body;

  if (!id) {
    return res.status(400).json({ message: "Admin ID is required" });
  }

  try {
    const updateData = { phone, cnic };
    if (password) {
      updateData.password = password; // bcrypt lagana ho to yahan karein
    }

    const updatedAdmin = await Admin.findByIdAndUpdate(id, updateData, {
      new: true,
    }).select("-password -__v");

    if (!updatedAdmin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    res.json(updatedAdmin);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

module.exports = router;
