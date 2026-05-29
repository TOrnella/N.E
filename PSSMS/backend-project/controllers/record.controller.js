const Record = require("../models/ParkingRecord");
const Slot = require("../models/ParkingSlot");
const Car = require("../models/Car");
const Payment = require("../models/Payment");

const HOURLY_RATE = 500; // Rwf

const computeDuration = (entry, exit) => {
  const ms = new Date(exit).getTime() - new Date(entry).getTime();
  if (ms <= 0) return 1; // <1h still 1 unit
  return Math.max(1, Math.ceil(ms / (1000 * 60 * 60))); // ceil to next hour
};

// Insert (CREATE)
exports.create = async (req, res) => {
  try {
    const { PlateNumber, SlotNumber, EntryTime } = req.body;
    if (!PlateNumber || !SlotNumber)
      return res.status(400).json({ message: "PlateNumber and SlotNumber required" });

    const car = await Car.findOne({ PlateNumber: PlateNumber.toUpperCase() });
    if (!car) return res.status(404).json({ message: "Car not found. Register the car first." });

    const slot = await Slot.findOne({ SlotNumber: SlotNumber.toUpperCase() });
    if (!slot) return res.status(404).json({ message: "Slot not found" });
    if (slot.SlotStatus === "Occupied")
      return res.status(409).json({ message: "Slot is already occupied" });

    const record = await Record.create({
      PlateNumber: PlateNumber.toUpperCase(),
      SlotNumber: SlotNumber.toUpperCase(),
      EntryTime: EntryTime || new Date(),
    });
    slot.SlotStatus = "Occupied";
    await slot.save();
    res.status(201).json(record);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

// RETRIEVE
exports.list = async (_req, res) => {
  const items = await Record.find().sort("-createdAt");
  res.json(items);
};

exports.getOne = async (req, res) => {
  const item = await Record.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Not found" });
  res.json(item);
};

// UPDATE — primary use: register exit & generate bill
exports.update = async (req, res) => {
  try {
    const { ExitTime, EntryTime, PlateNumber, SlotNumber } = req.body;
    const record = await Record.findById(req.params.id);
    if (!record) return res.status(404).json({ message: "Record not found" });

    if (PlateNumber) record.PlateNumber = PlateNumber.toUpperCase();
    if (SlotNumber) record.SlotNumber = SlotNumber.toUpperCase();
    if (EntryTime) record.EntryTime = new Date(EntryTime);

    let suggestedAmount = 0;
    if (ExitTime) {
      record.ExitTime = new Date(ExitTime);
      record.Duration = computeDuration(record.EntryTime, record.ExitTime);
      // free the slot
      await Slot.findOneAndUpdate(
        { SlotNumber: record.SlotNumber },
        { SlotStatus: "Available" }
      );
        // compute the bill but DO NOT auto-insert payment.
      // The manager records the payment manually on the Payments page.
      suggestedAmount = record.Duration * HOURLY_RATE;
    }
    await record.save();
    res.json({ record, suggestedAmount, hourlyRate:HOURLY_RATE });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

// DELETE
exports.remove = async (req, res) => {
  const record = await Record.findById(req.params.id);
  if (!record) return res.status(404).json({ message: "Not found" });
  // free the slot if it was occupied by this record
  await Slot.findOneAndUpdate(
    { SlotNumber: record.SlotNumber, SlotStatus: "Occupied" },
    { SlotStatus: "Available" }
  );
  await Payment.deleteMany({ RecordId: record._id });
  await record.deleteOne();
  res.json({ message: "Deleted" });
};

// BILL endpoint (PlateNumber, EntryTime, ExitTime, Duration, AmountPaid, PaymentDate)
exports.bill = async (req, res) => {
  const record = await Record.findById(req.params.id);
  if (!record) return res.status(404).json({ message: "Not found" });
  const payment = await Payment.findOne({ RecordId: record._id }).sort("-createdAt");
  res.json({
    PlateNumber: record.PlateNumber,
    EntryTime: record.EntryTime,
    ExitTime: record.ExitTime,
    Duration: record.Duration,
    AmountPaid: payment ? payment.AmountPaid : 0,
    PaymentDate: payment ? payment.PaymentDate : null,
  });
};
