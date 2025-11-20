const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  semester: String,
  email: { type: String, required: true, unique: true },
  phone: String,
  password: String,
  profilePicturePath: String,
  requestStatus: { type: String, default: "pending" }
});

module.exports = mongoose.models.Student || mongoose.model("Student", studentSchema);
