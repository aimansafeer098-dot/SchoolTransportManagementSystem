const mongoose = require("mongoose");

const busRequestSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true }, // Link to Student
  email: { type: String, required: true },
  name: { type: String, required: true },
  fatherName: { type: String, required: true },
  classSemester: { type: String, required: true },
  shift: { type: String, required: true },
  Stop: { type: String, required: true },
  busNumber: { type: String }, // Auto-fill on approval
  reason: { type: String },
  status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending",
  },
}, { timestamps: true });

module.exports = mongoose.models.BusRequest || mongoose.model("BusRequest", busRequestSchema);
