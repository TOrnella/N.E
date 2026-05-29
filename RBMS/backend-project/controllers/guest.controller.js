const Guest = require('../models/Guest');

exports.create = async (req, res) => {
  const dup = await Guest.findOne({ $or: [{ phone: req.body.phone }, { email: req.body.email }] });
  if (dup) return res.status(409).json({ message: 'Guest with that phone or email already exists' });
  const guest = await Guest.create(req.body);
  res.status(201).json(guest);
};

exports.list = async (_req, res) => {
  res.json(await Guest.find().sort({ createdAt: -1 }));
};
