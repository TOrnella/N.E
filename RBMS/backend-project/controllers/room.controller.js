const Room = require('../models/Room');

exports.create = async (req, res) => {
  const exists = await Room.findOne({ roomNumber: req.body.roomNumber });
  if (exists) return res.status(409).json({ message: 'Room number already exists' });
  const room = await Room.create(req.body);
  res.status(201).json(room);
};

exports.list = async (_req, res) => {
  const rooms = await Room.find().sort({ roomNumber: 1 });
  res.json(rooms);
};
