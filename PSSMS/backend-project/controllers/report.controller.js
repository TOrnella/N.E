const Record = require("../models/ParkingRecord");
const Payment = require("../models/Payment");

// Daily payment report: PlateNumber, EntryTime, ExitTime, Duration, AmountPaid
exports.daily = async (req, res) => {
  try {
    const date = req.query.date ? new Date(req.query.date) : new Date();
    const start = new Date(date); start.setHours(0, 0, 0, 0);
    const end = new Date(date); end.setHours(23, 59, 59, 999);

    const payments = await Payment.find({
      PaymentDate: { $gte: start, $lte: end },
    }).lean();

    const recordIds = payments.map((p) => p.RecordId);
    const records = await Record.find({ _id: { $in: recordIds } }).lean();
    const recById = Object.fromEntries(records.map((r) => [r._id.toString(), r]));

    const rows = payments.map((p) => {
      const r = recById[p.RecordId.toString()] || {};
      return {
        PlateNumber: p.PlateNumber,
        EntryTime: r.EntryTime,
        ExitTime: r.ExitTime,
        Duration: r.Duration,
        AmountPaid: p.AmountPaid,
        PaymentDate: p.PaymentDate,
      };
    });

    const total = rows.reduce((s, r) => s + (r.AmountPaid || 0), 0);
    res.json({ date: start, total, rows });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
