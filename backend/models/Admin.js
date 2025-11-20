
const mongoose = require("mongoose");

const adminSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  cnic: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  schoolName: { type: String, required: true },
  address: { type: String, required: true },
    profilePicturePath: { type: String }, // ✅ for profile image
      role: { type: String, default: "admin" },   // ✅ yeh add karna zaroori hai
});


module.exports = mongoose.model("Admin", adminSchema); 