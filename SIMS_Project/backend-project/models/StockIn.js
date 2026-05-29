const mongoose = require('mongoose');

const StockInSchema = new mongoose.Schema({
  sparePart: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'SparePart',
    required: true
  },
  stockInQuantity: {
    type: Number,
    required: true,
    min: 1
  },
  stockInDate: {
    type: Date,
    required: true,
    default: Date.now
  }
}, { timestamps: true });

module.exports = mongoose.model('StockIn', StockInSchema);
