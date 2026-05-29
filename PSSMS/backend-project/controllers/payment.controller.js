const Payment = require("../models/Payment");

exports.create = async (req, res) => {
  try {
    const { PlateNumber, AmountPaid, PaymentDate } = req.body;
    if (!PlateNumber || AmountPaid == null)
      return res.status(400).json({ message: "PlateNumber and AmountPaid are required" });
    const plate = PlateNumber.toUpperCase();
    // Auto-link to the most recent exited record for this plate (if any)
    const record = await Record.findOne({ PlateNumber: plate, ExitTime: { $ne: null } })
      .sort("-ExitTime");
    if (!record)
      return res.status(404).json({ message: "No exited record found for this plate. Register exit first." });
    const p = await Payment.create({
      RecordId: record._id,
      PlateNumber: plate,
      AmountPaid: Number(AmountPaid),
      PaymentDate: PaymentDate || new Date(),
    });

    res.status(201).json(p);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.list = async (_req, res) => {
  const items = await Payment.find().sort("-PaymentDate");
  res.json(items);
};
