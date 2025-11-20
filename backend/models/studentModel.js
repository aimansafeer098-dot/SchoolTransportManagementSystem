const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  fatherName: { type: String },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  cnic: { type: String, required: true },
  dob: { type: Date, required: true },
  gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
  schoolName: { type: String, required: true },
  studentClass: { type: String, required: true },
  rollNumber: { type: String },
  section: { type: String },
  address: { type: String, required: true },
  nearestBusStop: { type: String, required: true },
  city: { type: String, required: true },
  pickupPreference: { type: String, enum: ["Morning", "Afternoon"], required: true },
  route: { type: String },
  distanceFromSchool: { type: String },
  guardianName: { type: String, required: true },
  guardianPhone: { type: String, required: true },
  relationship: { type: String, required: true },
  password: { type: String, required: true },
  securityQuestion: { type: String },
  isBusRequested: { type: Boolean, default: false },
  assignedBus: { type: mongoose.Schema.Types.ObjectId, ref: "AdminTransport", default: null },

  busRequestStatus: { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending" }
}, { timestamps: true });

module.exports = mongoose.models.Student || mongoose.model("Student", studentSchema);
