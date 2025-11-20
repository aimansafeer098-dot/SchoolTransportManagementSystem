const Proof = require("../models/Proof"); // ✅ consistent model
const Fee = require("../models/Fee");
const BusRequest = require("../models/busRequestModel");

// ========================
// Submit proof (Student)
// ========================
exports.submitProof = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "File required" });
    }

    const proof = new Proof({
      studentId: req.student._id,
      feeId: req.body.feeId,
      imageUrl: `/uploads/${req.file.filename}`,
      status: "Pending",
    });

    await proof.save();
    res.json({ message: "Proof uploaded successfully", proof });
  } catch (err) {
    console.error("❌ Error uploading proof:", err);
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

// ========================
// Get all proofs (Admin)
// ========================
exports.getAllProofs = async (req, res) => {
  try {
    const proofs = await Proof.find()
      .populate({
        path: "feeId",
        populate: {
          path: "busRequestId",
        },
      })
      .populate("studentId", "studentName rollNumber fatherName studentClass");

    res.json(proofs);
  } catch (err) {
    console.error("❌ Error fetching all proofs:", err);
    res.status(500).json({
      message: "Error fetching all proofs",
      error: err.message,
    });
  }
};

// ========================
// Update proof status (Admin)
// ========================
exports.updateProofStatus = async (req, res) => {
  try {
    const { proofId, status } = req.body;

    // ✅ Proof update
    const proof = await Proof.findByIdAndUpdate(
      proofId,
      { status },
      { new: true }
    );

    if (!proof) {
      return res.status(404).json({ message: "Proof not found" });
    }

    // ✅ Agar status "Approved" hai to related Fee bhi update karo
    if (status === "Approved" && proof.feeId) {
      const updatedFee = await Fee.findByIdAndUpdate(
        proof.feeId,
        { status: "Paid" },
        { new: true }
      );
      console.log("👉 Fee updated:", updatedFee);
    }

    res.json({ message: "Status updated successfully", proof });
  } catch (err) {
    console.error("❌ Error updating proof status:", err);
    res.status(500).json({
      message: "Error updating proof status",
      error: err.message,
    });
  }
};


// ========================
// Get own proofs (Student)
// ========================
exports.getStudentProofs = async (req, res) => {
  try {
    const proofs = await Proof.find({ studentId: req.student._id }).populate(
      "feeId"
    );

    res.json(
      proofs.map((p) => ({
        _id: p._id,
        feeId: { amount: p.feeId?.amount },
        status: p.status,
        createdAt: p.createdAt,
        imageUrl: p.imageUrl,
      }))
    );
  } catch (err) {
    console.error("❌ Error fetching proofs:", err);
    res.status(500).json({ message: "Error fetching proofs", error: err.message });
  }
};

// ========================
// Delete proof
// ========================
exports.deleteProof = async (req, res) => {
  try {
    await Proof.findByIdAndDelete(req.params.id);
    res.json({ message: "Proof deleted" });
  } catch (err) {
    console.error("❌ Error deleting proof:", err);
    res.status(500).json({ message: "Error deleting proof", error: err.message });
  }
};
