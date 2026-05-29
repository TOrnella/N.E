const mongoose = require('mongoose');

// East African country codes: RW 250, KE 254, UG 256, TZ 255, BI 257, ET 251
const EA_PHONE_REGEX = /^(\+?)(250|254|256|255|257|251)\d{8,9}$/;

const guestSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  phone: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    validate: {
      validator: (v) => EA_PHONE_REGEX.test(v.replace(/[\s\-().]/g, '')),
      message: 'Phone must be a valid East African number (RW, KE, UG, TZ, BI, ET)',
    },
  },
  email:    { type: String, required: true, unique: true, lowercase: true, trim: true },
}, { timestamps: true });

module.exports = mongoose.model('Guest', guestSchema);
