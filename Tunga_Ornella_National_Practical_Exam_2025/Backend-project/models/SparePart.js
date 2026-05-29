// const mongoose = require("mongoose");
// // const bcrypt= require("bcrypt")

// const sparePartSchema = new mongoose.Schema({
  
//   name: {
//     type: String,
//     required: true
//   },
//   category: {
//     type: String,
//     required: true
//   },
//   unitPrice: {
//     type: Number,
//     required: true
//   }
  
// }, 
// { timestamps: true });

// module.exports = mongoose.model("SparePart", sparePartSchema);



const mongoose = require("mongoose");

const sparePartSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: true,
      unique: true,
      trim: true
    },
    category: { 
      type: String, 
      required: true,
      trim: true
    },
    unitPrice: { 
      type: Number, 
      required: true 
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("SparePart", sparePartSchema);