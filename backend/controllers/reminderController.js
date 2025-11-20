const Reminder = require("../models/Reminder");
const Fee = require("../models/Fee"); // ya BusRequest model jahan studentId hai

// ✅ Send reminder (admin)
exports.sendReminder = async (req, res) => {
  const { busRequestId, message } = req.body;

  // Correct: find Fee by busRequestId field
  const fee = await Fee.findOne({ busRequestId }).populate("studentId");
  if (!fee) return res.status(404).json({ message: "Fee not found for this Bus Request" });

  const reminder = await Reminder.create({
    busRequestId,
    studentId: fee.studentId,   // ✅ make sure your Reminder schema has studentId
    message,
  });

  res.json({ message: "Reminder sent", reminder });
};


exports.getRemindersForStudent = async (req, res) => {
  try {
    console.log("Logged in student:", req.student);

    const reminders = await Reminder.find({ studentId: req.student._id });
    res.json(reminders);
  } catch (err) {
    console.error("Error fetching reminders:", err);
    res.status(500).json({ message: "Server error fetching reminders" });
  }
};



// ✅ Admin: delete reminder
exports.deleteReminder = async (req, res) => {
  try {
    await Reminder.findByIdAndDelete(req.params.id);
    res.json({ message: "Reminder deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error deleting reminder" });
  }
};