const Payment = require("../models/Payment");
const Record  = require("../models/ServiceRecord");
const Service = require("../models/Service");

// Daily Service Payment Report:
// PlateNumber, ServiceName, ServiceDate, AmountPaid
exports.daily = async (req, res) => {
  try {
    const date  = req.query.date ? new Date(req.query.date) : new Date();
    const start = new Date(date); start.setHours(0, 0, 0, 0);
    const end   = new Date(date); end.setHours(23, 59, 59, 999);

    const payments = await Payment.find({
      PaymentDate: { $gte: start, $lte: end },
    }).lean();

    const recordIds = payments.map((p) => p.RecordId);
    const records = await Record.find({ _id: { $in: recordIds } }).lean();
    const recById = Object.fromEntries(records.map((r) => [r._id.toString(), r]));

    const codes = [...new Set(records.map((r) => r.ServiceCode))];
    const services = await Service.find({ ServiceCode: { $in: codes } }).lean();
    const svcByCode = Object.fromEntries(services.map((s) => [s.ServiceCode, s]));

    const rows = payments.map((p) => {
      const r = recById[p.RecordId.toString()] || {};
      const s = svcByCode[r.ServiceCode] || {};
      return {
        PlateNumber: r.PlateNumber || "—",
        ServiceName: s.ServiceName || "—",
        ServiceDate: r.ServiceDate || null,
        AmountPaid:  p.AmountPaid,
        PaymentDate: p.PaymentDate,
        ReceivedBy:  p.ReceivedBy,
      };
    });

    const total = rows.reduce((sum, r) => sum + (r.AmountPaid || 0), 0);
    res.json({ date: start, total, rows });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};