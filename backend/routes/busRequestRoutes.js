const express = require("express");
const router = express.Router();

const {
  submitBusRequest,
  getAllBusRequests,
  updateBusRequestStatus,
  getRequestStatusByStudent,
  getBusWiseStudents
} = require("../controllers/busRequestController");

router.get("/all", getAllBusRequests);
router.post("/submit", submitBusRequest);
router.post("/register", submitBusRequest); // optional alias
router.put("/:id/status", updateBusRequestStatus);
router.get("/status/:studentId", getRequestStatusByStudent);

// NEW
router.get("/bus-wise-students", getBusWiseStudents);

module.exports = router;
