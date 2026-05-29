const SparePart = require("../models/SparePart");

exports.getSpareParts = async (req, res) => {
  const parts = await SparePart.find().sort({ createdAt: -1 });
  res.json(parts);
};

exports.createSparePart = async (req, res) => {
  try {
    const { name, category, unitPrice } = req.body;

    // Validate input
    if (!name || !category || !unitPrice) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    // Check if part already exists (duplicate prevention)
    const existingPart = await SparePart.findOne({ name: { $regex: `^${name}$`, $options: "i" } });
    if (existingPart) {
      return res.status(400).json({ msg: "Spare part with this name already exists" });
    }

    const part = await SparePart.create({
      name: name.trim(),
      category: category.trim(),
      unitPrice
    });
    
    res.status(201).json(part);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
