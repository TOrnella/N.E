// const mongoose = require("mongoose");
// // const bcrypt= require("bcrypt");

// const stockInSchema = new mongoose.Schema({
//   sparePartId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "SparePart"
//   },
//   stockInQuantity: {
//     type:Number,
//     required:true
//   },
//   stockInDate:{
//     type:Date,
//     default:Date.now,
//     required:true
//   }
// },

//  { timestamps: true });

// module.exports = mongoose.model("StockIn", stockInSchema);

const mongoose = require("mongoose");

const stockInSchema = new mongoose.Schema(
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
    supplier: { 
      type: String,
      required: true,
      trim: true
    },
    stockInDate: {
      type: Date,
      default: () => new Date(new Date().toLocaleDateString())
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("StockIn", stockInSchema);