const express = require("express");
const router = express.Router();
const multer = require("multer");

const {
  getStudentProfile,
  updateStudentProfile,
} = require("../controllers/studentprofileController");

const { protect } = require("../middleware/studentauthMiddleware");


// ✅ Setup multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({ storage });

// ✅ Routes
router.get("/me", protect, getStudentProfile);
router.put("/update", protect, upload.single("profilePicture"), updateStudentProfile);

module.exports = router;
