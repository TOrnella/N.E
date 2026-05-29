const StockOut = require("../models/StockOut");
const StockIn = require("../models/StockIn");
const SparePart = require("../models/SparePart");

// CREATE
exports.createStockOut = async (req, res) => {
  try {
    const { sparePartId, quantity, stockOutUnitPrice, issuedTo } = req.body;

    // Validate input
    if (!sparePartId || !quantity || !stockOutUnitPrice || !issuedTo) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    if (quantity <= 0) {
      return res.status(400).json({ msg: "Quantity must be greater than 0" });
    }

    // Check if spare part exists
    const part = await SparePart.findById(sparePartId);
    if (!part) {
      return res.status(404).json({ msg: "Spare part not found" });
    }

    // Calculate available stock
    const stockInRecords = await StockIn.find({ sparePartId });
    const stockOutRecords = await StockOut.find({ sparePartId });
    
    const totalIn = stockInRecords.reduce((sum, item) => sum + item.quantity, 0);
    const totalOut = stockOutRecords.reduce((sum, item) => sum + item.quantity, 0);
    const availableStock = totalIn - totalOut;

    // Validate available stock
    if (quantity > availableStock) {
      return res.status(400).json({ 
        msg: `Insufficient stock. Available: ${availableStock}, Requested: ${quantity}` 
      });
    }

    // Calculate total price
    const stockOutTotalPrice = Number(quantity) * Number(stockOutUnitPrice);

    const stock = await StockOut.create({
      sparePartId,
      quantity: Number(quantity),
      stockOutUnitPrice: Number(stockOutUnitPrice),
      stockOutTotalPrice,
      issuedTo: issuedTo.trim(),
      stockOutDate: new Date(new Date().toLocaleDateString())
    });

    await stock.populate("sparePartId");
    res.status(201).json(stock);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// READ
exports.getStockOut = async (req, res) => {
  try {
    const data = await StockOut.find().populate("sparePartId").sort({ stockOutDate: -1, createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// UPDATE
exports.updateStockOut = async (req, res) => {
  try {
    const updated = await StockOut.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// DELETE
exports.deleteStockOut = async (req, res) => {
  try {
    await StockOut.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted" });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};