const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    RecordId: { type: mongoose.Schema.Types.ObjectId, ref: "ParkingRecord", required: true },
    PlateNumber: { type: String, required: true, uppercase: true, trim: true },
    AmountPaid: { type: Number, required: true, min: 0 },
    PaymentDate: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);
