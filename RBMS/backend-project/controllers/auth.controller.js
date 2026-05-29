const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const User = require('../models/User');

const sign = (u) => jwt.sign(
  { id: u._id, username: u.username },
  process.env.JWT_SECRET,
  { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
);

exports.register = async (req, res) => {
  const { username, email, password } = req.body;
  const exists = await User.findOne({ $or: [{ email }, { username }] });
  if (exists) return res.status(409).json({ message: 'Username or email already registered' });
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ username, email, passwordHash });
  const token = sign(user);
  res.status(201).json({ token, user: { id: user._id, username: user.username, email: user.email } });
};

exports.login = async (req, res) => {
  const { identifier, password } = req.body; // identifier = email or username
  const user = await User.findOne({ $or: [{ email: identifier }, { username: identifier }] });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
  const token = sign(user);
  res.json({ token, user: { id: user._id, username: user.username, email: user.email } });
};

// Forgot password: returns a reset token (in real life it would be emailed).
exports.forgotPassword = async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: 'No account with that email' });
  const token = crypto.randomBytes(20).toString('hex');
  user.resetToken = token;
  user.resetExpires = new Date(Date.now() + 1000 * 60 * 30); // 30 min
  await user.save();
  // In production: send via email service.
  res.json({ message: 'Reset token issued (valid 30 min)', resetToken: token });
};

exports.resetPassword = async (req, res) => {
  const { token, newPassword } = req.body;
  const user = await User.findOne({
    resetToken: token,
    resetExpires: { $gt: new Date() },
  });
  if (!user) return res.status(400).json({ message: 'Token invalid or expired' });
  user.passwordHash = await bcrypt.hash(newPassword, 10);
  user.resetToken = null;
  user.resetExpires = null;
  await user.save();
  res.json({ message: 'Password updated. You can now log in.' });
};

exports.me = async (req, res) => {
  const user = await User.findById(req.user.id).select('-passwordHash');
  res.json(user);
};
