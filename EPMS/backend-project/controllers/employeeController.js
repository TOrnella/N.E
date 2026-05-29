const Employee = require("../models/Employee");

exports.create = async (req, res) => {
  try {
    const emp = await Employee.create(req.body);
    res.status(201).json(emp);
  } catch (e) {
    if (e.code === 11000) return res.status(409).json({ message: "Employee number already exists" });
    res.status(400).json({ message: e.message });
  }
};

exports.list = async (_req, res) => {
  try {
    const items = await Employee.find().populate("department").sort({ createdAt: -1 });
    res.json(items);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
