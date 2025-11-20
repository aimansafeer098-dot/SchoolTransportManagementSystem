// models/Activity.js
const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
  {
    message: { type: String, required: true },
    type: { type: String, enum: ["bus", "payment", "driver", "student"], default: "student" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Activity", activitySchema);
