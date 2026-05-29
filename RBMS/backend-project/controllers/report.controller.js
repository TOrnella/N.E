const Booking = require('../models/Booking');
const Payment = require('../models/Payment');

const startOfDay = (d) => { const x = new Date(d); x.setHours(0,0,0,0); return x; };
const endOfDay   = (d) => { const x = new Date(d); x.setHours(23,59,59,999); return x; };

// Guest bill for a single booking
exports.guestBill = async (req, res) => {
  const b = await Booking.findById(req.params.bookingId).populate('guest').populate('room');
  if (!b) return res.status(404).json({ message: 'Booking not found' });
  const payments = await Payment.find({ booking: b._id }).sort({ paymentDate: 1 });
  const paid = payments.reduce((s, p) => s + p.amountPaid, 0);
  res.json({
    booking: b,
    payments,
    summary: {
      totalAmount: b.totalAmount,
      paid,
      balance: b.totalAmount - paid,
      status: b.paymentStatus,
    },
  });
};

// Daily report — shows all bookings created on the selected day + payments collected that day
exports.daily = async (req, res) => {
  const day = req.query.date ? new Date(req.query.date) : new Date();
  const from = startOfDay(day), to = endOfDay(day);

  // All bookings created on that day
  const bookings = await Booking.find({ createdAt: { $gte: from, $lte: to } })
    .populate('guest')
    .populate('room')
    .sort({ createdAt: 1 });

  // All payments collected on that day
  const payments = await Payment.find({ paymentDate: { $gte: from, $lte: to } })
    .populate({
      path: 'booking',
      populate: [{ path: 'guest' }, { path: 'room' }],
    })
    .sort({ paymentDate: 1 });

  const totalBooked   = bookings.reduce((s, b) => s + b.totalAmount, 0);
  const totalCollected = payments.reduce((s, p) => s + p.amountPaid, 0);

  res.json({
    date: from,
    bookingCount: bookings.length,
    paymentCount: payments.length,
    totalBooked,
    totalCollected,
    bookings,
    payments,
  });
};
