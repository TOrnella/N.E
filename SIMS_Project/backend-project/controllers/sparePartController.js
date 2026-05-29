const SparePart = require('../models/SparePart');

exports.createSparePart = async (req, res) => {
  try {
    const { name, category, quantity, unitPrice } = req.body;
    const totalPrice = quantity * unitPrice;

    const sparePart = await SparePart.create({ name, category, quantity, unitPrice, totalPrice });
    res.status(201).json(sparePart);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getAllSpareParts = async (req, res) => {
  try {
    const spareParts = await SparePart.find().sort({ createdAt: -1 });
    res.json(spareParts);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getSparePartById = async (req, res) => {
  try {
    const sparePart = await SparePart.findById(req.params.id);
    if (!sparePart) return res.status(404).json({ message: 'Spare part not found' });
    res.json(sparePart);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
