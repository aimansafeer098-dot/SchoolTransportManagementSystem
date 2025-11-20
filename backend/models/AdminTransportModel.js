const mongoose = require("mongoose");

const adminTransportSchema = new mongoose.Schema(
  {
    shift: { type: String, required: true, trim: true },
    busNumber: { type: String, required: true, trim: true, unique: true },
    registration: { type: String, required: true, trim: true },

    driver: { type: String, required: true, trim: true },
    driverPhone: { type: String, required: true, trim: true },

    conductor: { type: String, required: true, trim: true },
    conductorPhone: { type: String, required: true, trim: true },

    timings: [{ type: String, required: true, trim: true }],
    stops: [{ type: String, required: true, trim: true }], // ✅ stops list
  },
  { timestamps: true }
);

module.exports = mongoose.model("AdminTransport", adminTransportSchema);
