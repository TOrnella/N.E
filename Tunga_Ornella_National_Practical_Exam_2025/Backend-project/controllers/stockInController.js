const StockIn = require("../models/StockIn");
const SparePart = require("../models/SparePart");

exports.getStockIn = async (req, res) => {
  const data = await StockIn.find().populate("sparePartId").sort({ stockInDate: -1, createdAt: -1 });
  res.json(data);
};

exports.createStockIn = async (req, res) => {
  try {
    const { sparePartId, quantity, supplier } = req.body;

    // Validate input
    if (!sparePartId || !quantity || !supplier) {
      return res.status(400).json({ msg: "Spare part, quantity, and supplier are required" });
    }

    if (quantity <= 0) {
      return res.status(400).json({ msg: "Quantity must be greater than 0" });
    }

    // Check if spare part exists
    const part = await SparePart.findById(sparePartId);
    if (!part) {
      return res.status(404).json({ msg: "Spare part not found" });
    }

    const stock = await StockIn.create({
      sparePartId,
      quantity: Number(quantity),
      supplier: supplier.trim(),
      stockInDate: new Date(new Date().toLocaleDateString())
    });

    await stock.populate("sparePartId");
    res.status(201).json(stock);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
