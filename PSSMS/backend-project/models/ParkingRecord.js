const mongoose = require("mongoose");

const recordSchema = new mongoose.Schema(
  {
    PlateNumber: { type: String, required: true, uppercase: true, trim: true },
    SlotNumber: { type: String, required: true, uppercase: true, trim: true },
    EntryTime: { type: Date, required: true, default: Date.now },
    ExitTime: { type: Date, default: null },
    Duration: { type: Number, default: 0 }, // hours (rounded up)
  },
  { timestamps: true }
);

module.exports = mongoose.model("ParkingRecord", recordSchema);
