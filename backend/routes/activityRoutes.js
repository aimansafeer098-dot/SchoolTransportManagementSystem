const express = require("express");
const router = express.Router();
const Activity = require("../models/Activity");  // DB Model import

// ✅ Get all activities (latest first)
router.get("/", async (req, res) => {
  try {
    const activities = await Activity.find().sort({ createdAt: -1 }).limit(20);
    res.json(activities);
  } catch (error) {
    console.error("❌ Error fetching activities:", error);
    res.status(500).json({ message: "Error fetching activities" });
  }
});

// ✅ Delete an activity by ID
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Activity.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Activity not found" });
    }
    res.json({ message: "Activity deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting activity:", error);
    res.status(500).json({ message: "Error deleting activity" });
  }
});

module.exports = router;
