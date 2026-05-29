const Salary = require("../models/Salary");

// Monthly payroll report: FirstName, LastName, Position, Department, NetSalary
exports.monthlyPayroll = async (req, res) => {
  try {
    const { month } = req.query; // e.g. 2025-05
    const filter = month ? { month } : {};
    const rows = await Salary.find(filter)
      .populate({ path: "employee", populate: { path: "department" } })
      .sort({ "employee.lastName": 1 });
    const report = rows.map((r) => ({
      firstName: r.employee?.firstName,
      lastName: r.employee?.lastName,
      position: r.employee?.position,
      department: r.employee?.department?.departmentName,
      netSalary: r.netSalary,
      month: r.month,
    }));
    res.json(report);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
