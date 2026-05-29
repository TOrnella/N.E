const Booking = require('../models/Booking');
const Room    = require('../models/Room');
const Guest   = require('../models/Guest');

const daysBetween = (a, b) => Math.ceil((new Date(b) - new Date(a)) / (1000 * 60 * 60 * 24));

exports.create = async (req, res) => {
  const { guest, room, checkInDate, checkOutDate } = req.body;
  const inD = new Date(checkInDate), outD = new Date(checkOutDate);
  if (isNaN(inD) || isNaN(outD)) return res.status(400).json({ message: 'Invalid dates' });
  if (outD <= inD) return res.status(400).json({ message: 'Check-out must be after check-in' });

  const g = await Guest.findById(guest);
  if (!g) return res.status(404).json({ message: 'Guest not found' });
  const r = await Room.findById(room);
  if (!r) return res.status(404).json({ message: 'Room not found' });

  // Prevent double-booking: any overlap on the same room
  const overlap = await Booking.findOne({
    room,
    checkInDate: { $lt: outD },
    checkOutDate: { $gt: inD },
  });
  if (overlap) return res.status(409).json({ message: 'Room is already booked for those dates' });

  const nights = daysBetween(inD, outD);
  const totalAmount = nights * r.pricePerNight;

  const booking = await Booking.create({
    guest, room, checkInDate: inD, checkOutDate: outD,
    nights, totalAmount, createdBy: req.user?.id,
  });
  r.status = 'Occupied';
  await r.save();
  res.status(201).json(booking);
};

exports.list = async (_req, res) => {
  const bookings = await Booking.find().populate('guest').populate('room').sort({ createdAt: -1 });
  res.json(bookings);
};

exports.getOne = async (req, res) => {
  const b = await Booking.findById(req.params.id).populate('guest').populate('room');
  if (!b) return res.status(404).json({ message: 'Booking not found' });
  res.json(b);
};

exports.update = async (req, res) => {
  const allowed = ['checkInDate', 'checkOutDate', 'paymentStatus'];
  const patch = {};
  for (const k of allowed) if (k in req.body) patch[k] = req.body[k];
  if (patch.checkInDate || patch.checkOutDate) {
    const b = await Booking.findById(req.params.id).populate('room');
    if (!b) return res.status(404).json({ message: 'Booking not found' });
    const inD  = new Date(patch.checkInDate  || b.checkInDate);
    const outD = new Date(patch.checkOutDate || b.checkOutDate);
    if (outD <= inD) return res.status(400).json({ message: 'Check-out must be after check-in' });
    patch.nights = daysBetween(inD, outD);
    patch.totalAmount = patch.nights * b.room.pricePerNight;
  }
  const updated = await Booking.findByIdAndUpdate(req.params.id, patch, { new: true });
  res.json(updated);
};

exports.remove = async (req, res) => {
  const b = await Booking.findByIdAndDelete(req.params.id);
  if (!b) return res.status(404).json({ message: 'Booking not found' });
  // Free the room
  await Room.findByIdAndUpdate(b.room, { status: 'Available' });
  res.json({ message: 'Booking deleted' });
};
