const AdminTransport = require("../models/AdminTransportModel");
const Student = require("../models/studentModel");
const BusRequest = require("../models/busRequestModel"); // 👈 Add this

// ✅ Helper function
const formatArrayField = (field) => {
  if (!field) return [];
  if (Array.isArray(field)) return field.filter(Boolean);
  return field.split("\n").map((t) => t.trim()).filter(Boolean);
};

// ---------------- Transport CRUD ----------------
const getAll = async (req, res) => {
  try {
    const data = await AdminTransport.find().sort({ busNumber: 1 });
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: "Error fetching transport details", error: err.message });
  }
};

const createOne = async (req, res) => {
  try {
    const payload = {
      ...req.body,
      timings: formatArrayField(req.body.timings),
      stops: formatArrayField(req.body.stops),
    };
    const doc = await AdminTransport.create(payload);
    res.status(201).json(doc);
  } catch (err) {
    res.status(400).json({ message: "Error adding transport", error: err.message });
  }
};

const updateOne = async (req, res) => {
  try {
    const payload = {
      ...req.body,
      timings: formatArrayField(req.body.timings),
      stops: formatArrayField(req.body.stops),
    };
    const updated = await AdminTransport.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Transport not found" });
    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ message: "Error updating transport", error: err.message });
  }
};

const removeOne = async (req, res) => {
  try {
    const deleted = await AdminTransport.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Transport not found" });
    res.status(200).json({ message: "Transport deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting transport", error: err.message });
  }
};

// ---------------- Bus Requests ----------------
// ✅ All requests
const getAllBusRequests = async (req, res) => {
  try {
    const requests = await BusRequest.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: "Error fetching requests", error: err.message });
  }
};

// ✅ Bus-wise approved students
const getBusWiseStudents = async (req, res) => {
  try {
    const approved = await BusRequest.find({ status: "Approved" });
    const grouped = {};

    for (const r of approved) {
      const busKey = r.busNumber || "Unassigned";
      if (!grouped[busKey]) grouped[busKey] = [];

      let phone = null;
      try {
        const stu = await Student.findById(r.studentId).select("phone phoneNumber contactNumber");
        phone = stu?.phone || stu?.phoneNumber || stu?.contactNumber || null;
      } catch (_) {}

      grouped[busKey].push({
        name: r.name,
        class: r.classSemester,
        email: r.email,
        shift: r.shift,
        stop: r.Stop,
        phone,
      });
    }

    res.json(grouped);
  } catch (err) {
    res.status(500).json({ message: "Error fetching bus-wise students", error: err.message });
  }
};

// ---------------- Assign on Approval ----------------
const assignStudentToBus = async (req, res) => {
  try {
    const { studentId, stop, shift } = req.body;

    const student = await Student.findById(studentId);
    if (!student) return res.status(404).json({ message: "Student not found" });

    const bus = await AdminTransport.findOne({ shift, stops: stop });
    if (!bus) return res.status(404).json({ message: "No bus found for this stop/shift" });

    if (!bus.students) bus.students = [];
    if (!bus.students.includes(studentId)) {
      bus.students.push(studentId);
      await bus.save();
    }

    res.status(200).json({ message: "Student assigned successfully", bus });
  } catch (err) {
    res.status(500).json({ message: "Error assigning student", error: err.message });
  }
};

module.exports = {
  getAll,
  createOne,
  updateOne,
  removeOne,
  assignStudentToBus,
  getAllBusRequests,
  getBusWiseStudents,
};
