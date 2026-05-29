const StockIn = require('../models/StockIn');
const SparePart = require('../models/SparePart');

exports.createStockIn = async (req, res) => {
  try {
    const { sparePartId, stockInQuantity, stockInDate } = req.body;

    const sparePart = await SparePart.findById(sparePartId);
    if (!sparePart) return res.status(404).json({ message: 'Spare part not found' });

    sparePart.quantity += stockInQuantity;
    sparePart.totalPrice = sparePart.quantity * sparePart.unitPrice;
    await sparePart.save();

    const stockIn = await StockIn.create({
      sparePart: sparePartId,
      stockInQuantity,
      stockInDate: stockInDate || Date.now()
    });

    const populated = await StockIn.findById(stockIn._id).populate('sparePart');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.getAllStockIns = async (req, res) => {
  try {
    const stockIns = await StockIn.find().populate('sparePart').sort({ stockInDate: -1 });
    res.json(stockIns);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
