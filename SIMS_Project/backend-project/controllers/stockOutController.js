const StockOut = require('../models/StockOut');
const SparePart = require('../models/SparePart');

exports.createStockOut = async (req, res) => {
  try {
    const { sparePartId, stockOutQuantity, stockOutUnitPrice, stockOutDate } = req.body;

    const sparePart = await SparePart.findById(sparePartId);
    if (!sparePart) return res.status(404).json({ message: 'Spare part not found' });

    if (sparePart.quantity < stockOutQuantity) {
      return res.status(400).json({ message: 'Insufficient stock quantity' });
    }

    const stockOutTotalPrice = stockOutQuantity * stockOutUnitPrice;

    sparePart.quantity -= stockOutQuantity;
    sparePart.totalPrice = sparePart.quantity * sparePart.unitPrice;
    await sparePart.save();

    const stockOut = await StockOut.create({
      sparePart: sparePartId,
      stockOutQuantity,
      stockOutUnitPrice,
      stockOutTotalPrice,
      stockOutDate: stockOutDate || Date.now()
    });

    const populated = await StockOut.findById(stockOut._id).populate('sparePart');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getAllStockOuts = async (req, res) => {
  try {
    const stockOuts = await StockOut.find().populate('sparePart').sort({ stockOutDate: -1 });
    res.json(stockOuts);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getStockOutById = async (req, res) => {
  try {
    const stockOut = await StockOut.findById(req.params.id).populate('sparePart');
    if (!stockOut) return res.status(404).json({ message: 'Stock out record not found' });
    res.json(stockOut);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateStockOut = async (req, res) => {
  try {
    const { stockOutQuantity, stockOutUnitPrice, stockOutTotalPrice, stockOutDate } = req.body;

    const stockOut = await StockOut.findById(req.params.id);
    if (!stockOut) return res.status(404).json({ message: 'Stock out record not found' });

    const sparePart = await SparePart.findById(stockOut.sparePart);
    sparePart.quantity += stockOut.stockOutQuantity;
    sparePart.quantity -= stockOutQuantity;
    if (sparePart.quantity < 0) {
      return res.status(400).json({ message: 'Insufficient stock quantity for update' });
    }
    sparePart.totalPrice = sparePart.quantity * sparePart.unitPrice;
    await sparePart.save();

    stockOut.stockOutQuantity = stockOutQuantity || stockOut.stockOutQuantity;
    stockOut.stockOutUnitPrice = stockOutUnitPrice || stockOut.stockOutUnitPrice;
    stockOut.stockOutTotalPrice = stockOutTotalPrice || (stockOutQuantity * (stockOutUnitPrice || stockOut.stockOutUnitPrice));
    stockOut.stockOutDate = stockOutDate || stockOut.stockOutDate;
    await stockOut.save();

    const updated = await StockOut.findById(stockOut._id).populate('sparePart');
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.deleteStockOut = async (req, res) => {
  try {
    const stockOut = await StockOut.findById(req.params.id);
    if (!stockOut) return res.status(404).json({ message: 'Stock out record not found' });

    const sparePart = await SparePart.findById(stockOut.sparePart);
    sparePart.quantity += stockOut.stockOutQuantity;
    sparePart.totalPrice = sparePart.quantity * sparePart.unitPrice;
    await sparePart.save();

    await StockOut.findByIdAndDelete(req.params.id);
    res.json({ message: 'Stock out record deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
