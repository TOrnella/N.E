const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    RecordId:    { type: mongoose.Schema.Types.ObjectId, ref: "ServiceRecord", required: true },
    AmountPaid:  { type: Number, required: true, min: 0 },
    PaymentDate: { type: Date, default: Date.now },
    ReceivedBy:  { type: String, required: true, trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Payment", paymentSchema);