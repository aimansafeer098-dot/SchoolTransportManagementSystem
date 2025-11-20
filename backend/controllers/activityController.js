const Activity = require("../models/Activity");

// Get all activities
exports.getActivities = async (req, res) => {
  try {
    const activities = await Activity.find().sort({ createdAt: -1 }).limit(10);
    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch activities" });
  }
};

// Create new activity (use this whenever enrollment/payment etc. happens)
exports.addActivity = async (message, type = "info") => {
  try {
    const activity = new Activity({ message, type });
    await activity.save();
  } catch (error) {
    console.error("Error saving activity:", error);
  }
};
