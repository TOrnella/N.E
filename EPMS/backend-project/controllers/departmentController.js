const Department = require("../models/Department");

exports.create = async (req, res) => {
  try {
    const dep = await Department.create(req.body);
    res.status(201).json(dep);
  } catch (e) {
    if (e.code === 11000) return res.status(409).json({ message: "Department already exists" });
    res.status(400).json({ message: e.message });
  }
};

exports.list = async (_req, res) => {
  try {
    const items = await Department.find().sort({ departmentCode: 1 });
    res.json(items);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
