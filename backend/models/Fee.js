const mongoose = require("mongoose");

const feeSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
    rollNumber: { type: String },
    busRequestId: { type: mongoose.Schema.Types.ObjectId, ref: "BusRequest", required: true },
    name: { type: String },           // ✅ Student ka name
    fatherName: { type: String },     // ✅ Father name
    classSemester: { type: String },  // ✅ Class / Semester
    feePerMonth: { type: Number, required: true },
    amount: { type: Number, required: true },
    dueDate: { type: Date, required: true },
    status: { type: String, enum: ["Unpaid", "Paid"], default: "Unpaid" },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Fee || mongoose.model("Fee", feeSchema);
