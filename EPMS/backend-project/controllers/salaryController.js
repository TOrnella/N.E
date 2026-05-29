const Salary = require("../models/Salary");
const Employee = require("../models/Employee");
const Department = require("../models/Department");

// Create payroll. Gross/deduction auto-derived from employee's department if not supplied.
exports.create = async (req, res) => {
  try {
    const { employee, month } = req.body;
    let { grossSalary, totalDeduction } = req.body;
    const emp = await Employee.findById(employee).populate("department");
    if (!emp) return res.status(404).json({ message: "Employee not found" });
    if (grossSalary == null) grossSalary = emp.department.grossSalary;
    if (totalDeduction == null) totalDeduction = emp.department.totalDeduction;
    const netSalary = Number(grossSalary) - Number(totalDeduction);

    const sal = await Salary.create({ employee, month, grossSalary, totalDeduction, netSalary });
    res.status(201).json(sal);
  } catch (e) {
    if (e.code === 11000)
      return res.status(409).json({ message: "Payroll for this employee/month already exists" });
    res.status(400).json({ message: e.message });
  }
};

exports.list = async (_req, res) => {
  try {
    const items = await Salary.find()
      .populate({ path: "employee", populate: { path: "department" } })
      .sort({ month: -1 });
    res.json(items);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.getOne = async (req, res) => {
  try {
    const item = await Salary.findById(req.params.id).populate({
      path: "employee",
      populate: { path: "department" },
    });
    if (!item) return res.status(404).json({ message: "Not found" });
    res.json(item);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.update = async (req, res) => {
  try {
    const { grossSalary, totalDeduction, month } = req.body;

    // Fetch the existing record so we can recalculate netSalary correctly
    // even when only one of grossSalary / totalDeduction is provided.
    const existing = await Salary.findById(req.params.id);
    if (!existing) return res.status(404).json({ message: "Not found" });

    const update = {};
    if (month != null) update.month = month;

    const newGross = grossSalary != null ? Number(grossSalary) : existing.grossSalary;
    const newDeduction = totalDeduction != null ? Number(totalDeduction) : existing.totalDeduction;

    if (grossSalary != null) update.grossSalary = newGross;
    if (totalDeduction != null) update.totalDeduction = newDeduction;

    // Recalculate netSalary whenever either component changes
    if (grossSalary != null || totalDeduction != null) {
      update.netSalary = newGross - newDeduction;
    }

    const item = await Salary.findByIdAndUpdate(req.params.id, update, { new: true });
    res.json(item);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const item = await Salary.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
