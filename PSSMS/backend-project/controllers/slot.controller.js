const Slot = require("../models/ParkingSlot");

exports.create = async (req, res) => {
  try {
    const { SlotNumber, SlotStatus } = req.body;
    if (!SlotNumber) return res.status(400).json({ message: "SlotNumber required" });
    const exists = await Slot.findOne({ SlotNumber: SlotNumber.toUpperCase() });
    if (exists) return res.status(409).json({ message: "Slot already exists" });
    const slot = await Slot.create({ SlotNumber, SlotStatus });
    res.status(201).json(slot);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.list = async (_req, res) => {
  const items = await Slot.find().sort("SlotNumber");
  res.json(items);
};
