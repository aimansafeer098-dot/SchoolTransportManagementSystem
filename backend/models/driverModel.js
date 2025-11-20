const mongoose = require("mongoose");

const driverSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    cnic: { type: String, required: true, unique: true },
    role: { type: String, enum: ["driver", "conductor"], required: true },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Driver", driverSchema);
