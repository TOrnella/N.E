const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    ServiceCode: { type: String, required: true, unique: true, trim: true, uppercase: true },
    ServiceName: { type: String, required: true, trim: true },
    ServicePrice: { type: Number, required: true, min: 0 },
    ServiceDescription: { type: String, trim: true, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Service", serviceSchema);