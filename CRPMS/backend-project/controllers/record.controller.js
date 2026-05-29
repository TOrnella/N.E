const Record  = require("../models/ServiceRecord");
const Car     = require("../models/Car");
const Service = require("../models/Service");
const Payment = require("../models/Payment");

const recomputeStatus = (price, paid) => {
  if (paid <= 0) return "Not Paid";
  if (paid >= price) return "Fully Paid";
  return "Partially Paid";
};

// CREATE — register a service for a car
exports.create = async (req, res) => {
  try {
    const { PlateNumber, ServiceCode, ServiceDate } = req.body;
    if (!PlateNumber || !ServiceCode)
      return res.status(400).json({ message: "PlateNumber and ServiceCode are required" });

    const plate = PlateNumber.toUpperCase();
    const code  = ServiceCode.toUpperCase();

    const car = await Car.findOne({ PlateNumber: plate });
    if (!car) return res.status(404).json({ message: "Car not found. Register the car first." });
    const service = await Service.findOne({ ServiceCode: code });
    if (!service) return res.status(404).json({ message: "Service not found. Add the service first." });

    const record = await Record.create({
      PlateNumber: plate,
      ServiceCode: code,
      ServiceDate: ServiceDate || new Date(),
      AmountPaid: 0,
      PaymentStatus: "Not Paid",
    });
    res.status(201).json({ record, servicePrice: service.ServicePrice });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

// RETRIEVE
exports.list = async (_req, res) => {
  const items = await Record.find().sort("-ServiceDate");
  res.json(items);
};

exports.getOne = async (req, res) => {
  const item = await Record.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Not found" });
  res.json(item);
};

// UPDATE — allow correcting plate, service or date
exports.update = async (req, res) => {
  try {
    const { PlateNumber, ServiceCode, ServiceDate } = req.body;
    const record = await Record.findById(req.params.id);
    if (!record) return res.status(404).json({ message: "Record not found" });

    if (PlateNumber) {
      const car = await Car.findOne({ PlateNumber: PlateNumber.toUpperCase() });
      if (!car) return res.status(404).json({ message: "Car not found" });
      record.PlateNumber = PlateNumber.toUpperCase();
    }
    if (ServiceCode) {
      const svc = await Service.findOne({ ServiceCode: ServiceCode.toUpperCase() });
      if (!svc) return res.status(404).json({ message: "Service not found" });
      record.ServiceCode = ServiceCode.toUpperCase();
    }
    if (ServiceDate) record.ServiceDate = new Date(ServiceDate);

    // refresh status against current service price
    const svc = await Service.findOne({ ServiceCode: record.ServiceCode });
    record.PaymentStatus = recomputeStatus(svc?.ServicePrice || 0, record.AmountPaid);
    await record.save();
    res.json(record);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

// DELETE
exports.remove = async (req, res) => {
  const record = await Record.findById(req.params.id);
  if (!record) return res.status(404).json({ message: "Not found" });
  await Payment.deleteMany({ RecordId: record._id });
  await record.deleteOne();
  res.json({ message: "Deleted" });
};

// BILL — Service Bill report fields
exports.bill = async (req, res) => {
  const record = await Record.findById(req.params.id);
  if (!record) return res.status(404).json({ message: "Not found" });
  const service = await Service.findOne({ ServiceCode: record.ServiceCode });
  const lastPayment = await Payment.findOne({ RecordId: record._id }).sort("-PaymentDate");
  res.json({
    PlateNumber: record.PlateNumber,
    ServiceName: service?.ServiceName || "—",
    ServiceDate: record.ServiceDate,
    ServicePrice: service?.ServicePrice || 0,
    AmountPaid: record.AmountPaid,
    Balance: Math.max(0, (service?.ServicePrice || 0) - record.AmountPaid),
    PaymentStatus: record.PaymentStatus,
    PaymentDate: lastPayment?.PaymentDate || null,
  });
};