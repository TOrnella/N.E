const mongoose = require("mongoose");

const carSchema = new mongoose.Schema(
  {
    PlateNumber: { type: String, required: true, unique: true, trim: true, uppercase: true },
    DriverName: { type: String, required: true, trim: true },
    PhoneNumber: { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Car", carSchema);
