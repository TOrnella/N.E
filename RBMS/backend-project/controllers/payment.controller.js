const Payment = require('../models/Payment');
const Booking = require('../models/Booking');

const startOfDay = (d) => { const x = new Date(d); x.setHours(0,0,0,0); return x; };
const endOfDay   = (d) => { const x = new Date(d); x.setHours(23,59,59,999); return x; };

exports.create = async (req, res) => {
  const { booking, paymentDate, amountPaid, receivedBy } = req.body;

  const b = await Booking.findById(booking);
  if (!b) return res.status(404).json({ message: 'Booking not found' });

  const pDate = new Date(paymentDate);
  if (isNaN(pDate)) return res.status(400).json({ message: 'Invalid payment date' });
  if (pDate > endOfDay(new Date())) {
    return res.status(400).json({ message: 'Payment date cannot be in the future' });
  }

  if (amountPaid <= 0) return res.status(400).json({ message: 'Amount must be greater than zero' });

  const already = await Payment.aggregate([
    { $match: { booking: b._id } },
    { $group: { _id: '$booking', total: { $sum: '$amountPaid' } } },
  ]);
  const paidSoFar = already[0]?.total || 0;
  if (paidSoFar + amountPaid > b.totalAmount) {
    return res.status(400).json({
      message: `Amount exceeds remaining balance (${b.totalAmount - paidSoFar})`,
    });
  }

  const payment = await Payment.create({ booking, paymentDate: pDate, amountPaid, receivedBy });

  const newTotal = paidSoFar + amountPaid;
  b.paymentStatus = newTotal >= b.totalAmount ? 'Paid' : 'Partial';
  await b.save();

  res.status(201).json(payment);
};

exports.list = async (_req, res) => {
  const payments = await Payment.find().populate({
    path: 'booking', populate: [{ path: 'guest' }, { path: 'room' }],
  }).sort({ paymentDate: -1 });
  res.json(payments);
};

exports.update = async (req, res) => {
  if (req.body.paymentDate && new Date(req.body.paymentDate) > endOfDay(new Date())) {
    return res.status(400).json({ message: 'Payment date cannot be in the future' });
  }
  const updated = await Payment.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).json({ message: 'Payment not found' });
  res.json(updated);
};

exports.remove = async (req, res) => {
  const p = await Payment.findByIdAndDelete(req.params.id);
  if (!p) return res.status(404).json({ message: 'Payment not found' });
  res.json({ message: 'Payment deleted' });
};
