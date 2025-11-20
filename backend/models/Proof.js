const mongoose = require("mongoose");

const feeProofSchema = new mongoose.Schema({
  feeId: { type: mongoose.Schema.Types.ObjectId, ref: "Fee", required: true },
studentId: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true }, // ✅ ObjectId
  imageUrl: { type: String, required: true },
  status: { type: String, enum: ["Pending","Approved","Rejected"], default: "Pending" }
}, { timestamps: true });

module.exports = mongoose.model("Proof", feeProofSchema);
