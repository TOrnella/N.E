const Payment = require("../models/Payment");
const Record  = require("../models/ServiceRecord");
const Service = require("../models/Service");

const recomputeStatus = (price, paid) => {
  if (paid <= 0) return "Not Paid";
  if (paid >= price) return "Fully Paid";
  return "Partially Paid";
};

exports.create = async (req, res) => {
  try {
    const { RecordId, AmountPaid, PaymentDate, ReceivedBy } = req.body;
    if (!RecordId || AmountPaid == null || !ReceivedBy)
      return res.status(400).json({ message: "RecordId, AmountPaid and ReceivedBy are required" });
    if (Number(AmountPaid) <= 0)
      return res.status(400).json({ message: "AmountPaid must be greater than zero" });

    const record = await Record.findById(RecordId);
    if (!record) return res.status(404).json({ message: "Service record not found" });
    const service = await Service.findOne({ ServiceCode: record.ServiceCode });
    if (!service) return res.status(404).json({ message: "Linked service not found" });

    const newTotal = record.AmountPaid + Number(AmountPaid);
    if (newTotal > service.ServicePrice)
      return res.status(400).json({
        message: `Payment exceeds service price. Outstanding balance is ${service.ServicePrice - record.AmountPaid} Rwf.`,
      });

    const payment = await Payment.create({
      RecordId: record._id,
      AmountPaid: Number(AmountPaid),
      PaymentDate: PaymentDate || new Date(),
      ReceivedBy,
    });

    record.AmountPaid = newTotal;
    record.PaymentStatus = recomputeStatus(service.ServicePrice, newTotal);
    await record.save();

    res.status(201).json({ payment, record });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.list = async (_req, res) => {
  const items = await Payment.find().sort("-PaymentDate");
  res.json(items);
};