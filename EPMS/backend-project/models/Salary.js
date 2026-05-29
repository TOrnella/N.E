const mongoose = require("mongoose");

const salarySchema = new mongoose.Schema(
  {
    employee: { 
      type: mongoose.Schema.Types.ObjectId,
       ref: "Employee", 
        required: true
       },
    grossSalary: { type: Number, required: true, min: 0 },
    totalDeduction: { type: Number, required: true, min: 0 },
    netSalary: { type: Number, required: true, min: 0 },
    month: { type: String, required: true, trim: true }, // e.g. "2025-05"
  },
  { timestamps: true }
);

// Prevent duplicate payroll for same employee in same month
salarySchema.index({ employee: 1, month: 1 }, { unique: true });

module.exports = mongoose.model("Salary", salarySchema);
