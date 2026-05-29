const SparePart = require('../models/SparePart');
const StockIn = require('../models/StockIn');
const StockOut = require('../models/StockOut');

exports.dailyStockStatus = async (req, res) => {
  try {
    const { date } = req.query;
    const reportDate = date ? new Date(date) : new Date();
    const startOfDay = new Date(reportDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(reportDate.setHours(23, 59, 59, 999));

    const spareParts = await SparePart.find();

    const stockIns = await StockIn.find({
      stockInDate: { $gte: startOfDay, $lte: endOfDay }
    });

    const stockOuts = await StockOut.find({
      stockOutDate: { $gte: startOfDay, $lte: endOfDay }
    });

    const report = spareParts.map(sp => {
      const totalStockIn = stockIns
        .filter(si => si.sparePart.toString() === sp._id.toString())
        .reduce((sum, si) => sum + si.stockInQuantity, 0);

      const totalStockOut = stockOuts
        .filter(so => so.sparePart.toString() === sp._id.toString())
        .reduce((sum, so) => sum + so.stockOutQuantity, 0);

      return {
        sparePartId: sp._id,
        sparePartName: sp.name,
        category: sp.category,
        storedQuantity: sp.quantity,
        totalStockIn,
        totalStockOut,
        remainingQuantity: sp.quantity
      };
    });

    res.json({ date: startOfDay, report });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

exports.dailyStockOutReport = async (req, res) => {
  try {
    const { date } = req.query;
    const reportDate = date ? new Date(date) : new Date();
    const startOfDay = new Date(reportDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(reportDate.setHours(23, 59, 59, 999));

    const stockOuts = await StockOut.find({
      stockOutDate: { $gte: startOfDay, $lte: endOfDay }
    }).populate('sparePart').sort({ stockOutDate: -1 });

    const totalValue = stockOuts.reduce((sum, so) => sum + so.stockOutTotalPrice, 0);

    res.json({
      date: startOfDay,
      records: stockOuts,
      totalRecords: stockOuts.length,
      totalValue
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
