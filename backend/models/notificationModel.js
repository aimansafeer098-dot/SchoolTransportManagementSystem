const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    message: { type: String, required: true },
    audience: { type: String, required: true }, // All, student, driver, conductor
    date: { type: String, required: true },
     senderRole: { type: String, enum: ["admin", "driver-conductor"], required: true }, // 👈 new field
  },
  { timestamps: true }
);

module.exports = mongoose.model("Notification", notificationSchema);
