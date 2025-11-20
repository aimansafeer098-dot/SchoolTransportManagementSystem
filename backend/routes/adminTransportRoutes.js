const express = require("express");
const router = express.Router();

const {
  getAll,
  createOne,
  updateOne,
  removeOne,
  assignStudentToBus,
  getAllBusRequests,
  getBusWiseStudents,
} = require("../controllers/adminTransportController");

// Transport CRUD
router.get("/", getAll);
router.post("/", createOne);
router.put("/:id", updateOne);
router.delete("/:id", removeOne);

// Bus requests
router.get("/all", getAllBusRequests);
router.get("/bus-wise-students", getBusWiseStudents);

// Assign student
router.post("/assign-student", assignStudentToBus);

module.exports = router;
