const mongoose = require("mongoose");

const recordSchema = new mongoose.Schema(
  {
    PlateNumber: { type: String, required: true, uppercase: true, trim: true },
    ServiceCode: { type: String, required: true, uppercase: true, trim: true },
    ServiceDate: { type: Date, required: true, default: Date.now },
    AmountPaid:  { type: Number, default: 0, min: 0 },
    PaymentStatus: {
      type: String,
      enum: ["Not Paid", "Partially Paid", "Fully Paid"],
      default: "Not Paid",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ServiceRecord", recordSchema);