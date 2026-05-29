// const mongoose = require("mongoose");

// const stockOutSchema = new mongoose.Schema({
//   sparePartId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "SparePart"
//   },
//   stockOutQuantity: {
//   type:Number,
//     required:true
//   },
//   stockOutUnitPrice: {
//     type: Number,
//     required: true
//   },
//   stockOutTotalPrice: {
//     type: Number,
//     required: true
//   },
//   stockOutDate: {
//     type: Date,
//     default: Date.now,
//     required: true
//   }
// }, { timestamps: true });

// module.exports = mongoose.model("StockOut", stockOutSchema);

const mongoose = require("mongoose");

const stockOutSchema = new mongoose.Schema(
  {
    sparePartId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SparePart",
      required: true,
    },
    quantity: { 
      type: Number, 
      required: true 
    },
    stockOutUnitPrice: {
      type: Number,
      required: true
    },
    stockOutTotalPrice: {
      type: Number,
      required: true
    },
    issuedTo: { 
      type: String, 
      required: true,
      trim: true
    },
    stockOutDate: {
      type: Date,
      default: () => new Date(new Date().toLocaleDateString())
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("StockOut", stockOutSchema);