const mongoose = require("mongoose");

const reminderSchema = new mongoose.Schema(
  {
    
    busRequestId: { type: mongoose.Schema.Types.ObjectId, ref: "BusRequest" },
    message: String,
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student" }, // ✅ add this
  },
  { timestamps: true }
);

module.exports = mongoose.model("Reminder", reminderSchema);
