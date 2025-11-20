const Admin = require("../models/Admin");

exports.loginAdmin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(401).json({ message: "Admin not found" });
    }

    if (admin.password !== password) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    res.status(200).json({
      message: "Login successful",
      token: "dummy-token",          // <-- Dummy token yahan bheja ja raha hai
      adminId: admin._id,
      name: admin.name,
      roll: admin.roll,
      email: admin.email,
      phone: admin.phone,
      cnic: admin.cnic,
    });
  } catch (error) {
    res.status(500).json({ message: "Login error", error });
  }
};
