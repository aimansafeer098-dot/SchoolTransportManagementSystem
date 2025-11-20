// ========================
// Bus Request Controller
// ========================
const BusRequest = require("../models/busRequestModel");
const Student = require("../models/studentModel");
const AdminTransport = require("../models/AdminTransportModel");
const Activity2 = require("../models/Activity");   // ✅ import for activities

// Submit new bus request
const submitBusRequest = async (req, res) => {
  try {
    const {
      studentId,
      email,
      name,
      fatherName,
      classSemester,
      shift,
      Stop,
      reason,
    } = req.body;

    const existing = await BusRequest.findOne({ studentId, status: "Pending" });
    if (existing) {
      return res
        .status(400)
        .json({ message: "Please fill the request form." });
    }

    // 🔹 By default busNumber null rahega
    let busNumber = null;

    // 🔹 Check if stop/shift ka koi bus hai AdminTransport me
    const transport = await AdminTransport.findOne({
      shift,
      stops: { $in: [Stop] },
    });

    if (transport) {
      busNumber = transport.busNumber; // ✅ bus number mil gaya
    }

   const newRequest = new BusRequest({
  studentId, // ObjectId sent from frontend
  email,     // email sent from frontend
  name,
  fatherName,
  classSemester,
  shift,
  Stop,
  reason,
  status: "Pending",
  busNumber,
});



    await newRequest.save();

    // ✅ Activity log
    await Activity2.create({
      message: `Student ${name} submitted bus request (Shift: ${shift}, Stop: ${Stop}).`,
      type: "student",
    });

    res.status(201).json({ message: "Bus request submitted successfully." });
  } catch (error) {
    console.error("Error submitting request:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
// Get all requests (Admin view)
const getAllBusRequests = async (req, res) => {
  try {
    const requests = await BusRequest.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    console.error("Error fetching requests:", error);
    res.status(500).json({ message: "Error fetching requests" });
  }
};



// Check request status by studentId
const getRequestStatusByStudent = async (req, res) => {
  try {
    const { studentId } = req.params;
    const request = await BusRequest.findOne({ studentId }).sort({ createdAt: -1 });
    if (!request) return res.status(404).json({ message: "No request found" });
    res.json({ status: request.status, busNumber: request.busNumber || null });
  } catch (error) {
    console.error("Error fetching status:", error);
    res.status(500).json({ message: "Error fetching status" });
  }
};
// Update status (Approve/Reject)
const updateBusRequestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const request = await BusRequest.findById(id);
    if (!request) return res.status(404).json({ message: "Request not found" });

    request.status = status;

    if (status === "Approved") {
      const transport = await AdminTransport.findOne({
        shift: request.shift,
        stops: { $in: [request.Stop] },
      });

      if (!transport) {
        return res.status(400).json({
          message: `No bus configured for stop "${request.Stop}" in shift "${request.shift}".`,
        });
      }

      request.busNumber = transport.busNumber;

      // Transport students update
      if (!transport.students) transport.students = [];
      if (!transport.students.includes(request.studentId)) {
        transport.students.push(request.studentId);
        await transport.save();
      }

      // ✅ Student me full update
      await Student.findByIdAndUpdate(
        request.studentId,
        {
          isBusRequested: true,
          assignedBus: transport._id, // bus ka ObjectId
          busRequestStatus: "Approved", // ✅ fix
        },
        { new: true }
      );

      // Activity log
      await Activity2.create({
        message: `Admin approved bus request for ${request.name} → Assigned Bus #${request.busNumber}.`,
        type: "bus",
      });
    } else if (status === "Rejected") {
      request.busNumber = undefined;

      // ✅ Student me full update
      await Student.findByIdAndUpdate(
        request.studentId,
        {
          isBusRequested: false,
          assignedBus: null,
          busRequestStatus: "Rejected", // ✅ fix
        },
        { new: true }
      );

      // Activity log
      await Activity2.create({
        message: `Admin rejected bus request for ${request.name}.`,
        type: "bus",
      });
    }

    const saved = await request.save();
    res.json({ message: "Status updated", request: saved });
  } catch (error) {
    console.error("Error updating status:", error);
    res.status(500).json({ message: "Failed to update status" });
  }
};



// Bus-wise students (approved only)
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
        fatherName: r.fatherName,
        classSemester: r.classSemester,
        email: r.email,
        shift: r.shift,
        stop: r.Stop,
        reason: r.reason,
        phone,
      });
    }

    res.json(grouped);
  } catch (error) {
    console.error("Error fetching bus-wise students:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  submitBusRequest,
  getAllBusRequests,   // yaha error aaya
  updateBusRequestStatus,
  getRequestStatusByStudent,
  getBusWiseStudents,
};
