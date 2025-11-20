// ========================
// Fee Controller
// ========================
const Fee = require("../models/Fee");
const BusRequest = require("../models/busRequestModel");
const Reminder = require("../models/Reminder");
const Student = require("../models/studentModel");
const Activity = require("../models/Activity");   // ✅ new import
// ========================
// Admin: Generate Fees (Fixed)
// ========================
exports.generateFees = async (req, res) => {
  try {
    const { feeStructure = {}, dueDate } = req.body;

    if (!feeStructure || Object.keys(feeStructure).length === 0) {
      return res.status(400).json({ message: "❌ Fee structure missing" });
    }

    const approvedRequests = await BusRequest.find({
      status: "Approved",
      busNumber: { $ne: null },
    }).populate("studentId");

    if (!approvedRequests.length) {
      return res.status(404).json({ message: "❌ No approved bus requests found" });
    }

    const createdFees = [];

    for (const request of approvedRequests) {
      // ✅ Null-safe check for studentId
      if (!request.studentId) {
        console.warn(`Skipped BusRequest ${request._id} because studentId is null`);
        continue;
      }

      const existingFee = await Fee.findOne({ busRequestId: request._id });
      if (existingFee) continue;

      const busType = (request.busNumber || "").toLowerCase();
      let feePerMonth = 0;

      if (busType.includes("ac")) feePerMonth = parseInt(feeStructure.AC) || 0;
      else if (busType.includes("non-ac")) feePerMonth = parseInt(feeStructure.NonAC) || 0;
      else feePerMonth = parseInt(feeStructure.Standard) || 0;

      const fee = await Fee.create({
        studentId: request.studentId._id,
        rollNumber: request.studentId.rollNumber || "",
        busRequestId: request._id,
        studentName: request.studentId.studentName || "",
        fatherName: request.studentId.fatherName || "",
        studentClass: request.studentId.studentClass || "",
        feePerMonth,
        amount: feePerMonth,
        dueDate,
      });

      createdFees.push(fee);

      // ✅ Activity log
      await Activity.create({
        message: `Payment generated for ${request.studentId.studentName || "Unknown"} (${feePerMonth} PKR, Bus #${request.busNumber}).`,
        type: "payment",
      });
    }

    res.json({ message: "✅ Fees generated successfully", createdFees });
  } catch (err) {
    console.error("❌ Error generating fees:", err);
    res.status(500).json({ message: "❌ Error generating fees", error: err.message });
  }
};

// Student: Get Own Fee + Reminders
// ========================
exports.getStudentFee = async (req, res) => {
  try {
    const studentId = req.student?._id;
    if (!studentId) return res.status(401).json({ message: "❌ Unauthorized" });

    const busRequest = await BusRequest.findOne({ studentId }).populate("studentId");
    if (!busRequest) return res.status(404).json({ message: "❌ Bus request not found" });

    const fee = await Fee.findOne({ busRequestId: busRequest._id }).sort({ createdAt: -1 });
    const reminders = await Reminder.find({ busRequestId: busRequest._id });

    res.json({
      rollNumber: busRequest.studentId.rollNumber,
      studentName: busRequest.studentId.studentName,
      fatherName: busRequest.studentId.fatherName,
      studentClass: busRequest.studentId.studentClass,
      status: busRequest.status,
      busNumber: busRequest.busNumber,
      fee,
      reminders,
    });
  } catch (err) {
    console.error("❌ Error fetching student fee:", err);
    res.status(500).json({ message: "❌ Error fetching student fee", error: err.message });
  }
};

// ========================
// Admin: Get All Fees
// ========================
exports.getAllFees = async (req, res) => {
  try {
    const fees = await Fee.find()
      .populate("busRequestId")
      .populate("studentId");

    const formatted = fees.map((f) => ({
      feeId: f._id,
      regNo: f.rollNumber || f.studentId?.rollNumber,
      studentName: f.studentName || f.studentId?.studentName,
      fatherName: f.fatherName || f.studentId?.fatherName,
      studentClass: f.studentClass || f.studentId?.studentClass,
      amount: f.amount,
      dueDate: f.dueDate,
      status: f.status,
      busRequestId: f.busRequestId?._id,
      createdAt: f.createdAt,
    }));

    res.json(formatted);
  } catch (err) {
    console.error("❌ Error fetching all fees:", err);
    res.status(500).json({ message: "❌ Error fetching all fees", error: err.message });
  }
};