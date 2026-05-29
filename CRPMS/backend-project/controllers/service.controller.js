const Service = require("../models/Service");

exports.create = async (req, res) => {
  try {
    const { ServiceCode, ServiceName, ServicePrice, ServiceDescription } = req.body;
    if (!ServiceCode || !ServiceName || ServicePrice == null)
      return res.status(400).json({ message: "ServiceCode, ServiceName and ServicePrice are required" });
    if (Number(ServicePrice) < 0)
      return res.status(400).json({ message: "ServicePrice cannot be negative" });
    const exists = await Service.findOne({ ServiceCode: ServiceCode.toUpperCase() });
    if (exists) return res.status(409).json({ message: "Service with this code already exists" });
    const s = await Service.create({
      ServiceCode, ServiceName,
      ServicePrice: Number(ServicePrice),
      ServiceDescription: ServiceDescription || "",
    });
    res.status(201).json(s);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.list = async (_req, res) => {
  const items = await Service.find().sort("ServiceCode");
  res.json(items);
};