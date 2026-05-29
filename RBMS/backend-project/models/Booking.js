const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  guest:         { type: mongoose.Schema.Types.ObjectId, ref: 'Guest', required: true },
  room:          { type: mongoose.Schema.Types.ObjectId, ref: 'Room',  required: true },
  checkInDate:   { type: Date, required: true },
  checkOutDate:  { type: Date, required: true },
  nights:        { type: Number, required: true, min: 1 },
  totalAmount:   { type: Number, required: true, min: 0 },
  paymentStatus: { type: String, enum: ['Unpaid', 'Partial', 'Paid'], default: 'Unpaid' },
  createdBy:     { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
