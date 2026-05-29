const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const sign = (user) =>
  jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES || "2h",
  });

exports.register = async (req, res) => {
  try {
    const { username, email, password, securityAnswer } = req.body;
    if (!username || !email || !password || !securityAnswer)
      return res.status(400).json({ message: "All fields are required" });

    const exists = await User.findOne({ $or: [{ username }, { email }] });
    if (exists) return res.status(409).json({ message: "Username or email already exists" });

    const hashed = await bcrypt.hash(password, 10);
    const hashedAns = await bcrypt.hash(securityAnswer.toLowerCase().trim(), 10);
    const user = await User.create({ username, email, password: hashed, securityAnswer: hashedAns });
    res.status(201).json({ message: "Account created", user: { id: user._id, username, email } });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.login = async (req, res) => {
  try {
    const {email, username, password } = req.body;
    const user = await User.findOne({ $or: [{ username }, { email: username }] });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });
    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });
    res.json({
      token: sign(user),
      user: { id: user._id, username: user.username, email: user.email },
    });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

// Forgot password: verify security answer, then reset
exports.forgotPassword = async (req, res) => {
  try {
    const { username, securityAnswer, newPassword } = req.body;
    if (!username || !securityAnswer || !newPassword)
      return res.status(400).json({ message: "All fields are required" });
    const user = await User.findOne({ $or: [{ username }, { email: username }] });
    if (!user) return res.status(404).json({ message: "User not found" });
    const ok = await bcrypt.compare(securityAnswer.toLowerCase().trim(), user.securityAnswer);
    if (!ok) return res.status(401).json({ message: "Security answer is incorrect" });
    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();
    res.json({ message: "Password reset successful. You can now log in." });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
