const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema(
  {
    SlotNumber: { type: String, required: true, unique: true, trim: true, uppercase: true },
    SlotStatus: { type: String, enum: ["Available", "Occupied"], default: "Available" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ParkingSlot", slotSchema);
