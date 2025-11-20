const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const { protect } = require("../middleware/studentauthMiddleware");
const {
  generateFees,
  getStudentFee,
  getAllFees,
} = require("../controllers/feeController");
const {
  submitProof,
  getAllProofs,
  updateProofStatus,
  getStudentProofs,
  deleteProof,
} = require("../controllers/proofController");
const {
  sendReminder,
  getRemindersForStudent,
  deleteReminder,
} = require("../controllers/reminderController");

// ✅ Multer configuration
const uploadDir = path.join(__dirname, "../uploads");

// Agar folder exist nahi karta to create kar do
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = Date.now() + "-" + file.originalname;
    cb(null, uniqueName);
  },
});

// ✅ File filter: only images + pdf
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|pdf/;
  const extname = allowedTypes.test(
    path.extname(file.originalname).toLowerCase()
  );
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    cb(null, true);
  } else {
    cb(new Error("Only .jpeg, .jpg, .png, or .pdf files are allowed!"));
  }
};

const upload = multer({ storage, fileFilter });

/* ========== STUDENT ROUTES ========== */
router.get("/my-fee", protect, getStudentFee); // ✅ protect lagaya
router.post("/proof", protect, upload.single("proof"), submitProof); // 👈 yahan ab pdf bhi chalega
router.get("/my-proofs", protect, getStudentProofs);
router.delete("/proof/:id", protect, deleteProof);

// 🟢 Student reminders
router.get("/my-reminders", protect, getRemindersForStudent);

/* ========== ADMIN ROUTES ========== */
router.post("/generate", generateFees);
router.get("/all", getAllFees);
router.get("/proofs", getAllProofs);
router.post("/proof/status", updateProofStatus);
router.post("/reminder", sendReminder);
router.delete("/reminder/:id", deleteReminder);

module.exports = router;
