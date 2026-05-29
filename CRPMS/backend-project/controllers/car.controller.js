const Car = require("../models/Car");

// Insert only (per checklist)
exports.create = async (req, res) => {
  try {
    const { PlateNumber, Type, Model, ManufacturingYear, DriverPhone, MechanicName } = req.body;
    if (!PlateNumber || !Type || !Model || !ManufacturingYear || !DriverPhone || !MechanicName)
      return res.status(400).json({ message: "All fields are required" });
    const exists = await Car.findOne({ PlateNumber: PlateNumber.toUpperCase() });
    if (exists) return res.status(409).json({ message: "Car with this plate already exists" });
    const car = await Car.create({
      PlateNumber, Type, Model,
      ManufacturingYear: Number(ManufacturingYear),
      DriverPhone, MechanicName,
    });
    res.status(201).json(car);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.list = async (_req, res) => {
  const items = await Car.find().sort("-createdAt");
  res.json(items);
};