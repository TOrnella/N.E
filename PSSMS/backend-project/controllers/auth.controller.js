const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const signToken = (userId) =>
  jwt.sign({ userId }, process.env.JWT_SECRET || "pssms_jwt", { expiresIn: "8h" });

exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const exists = await User.findOne({ $or: [{ email }, { username }] });
    if (exists) return res.status(409).json({ message: "Username or email already in use" });
    const user = await User.create({ username, email, password });
    res.status(201).json({ message: "Account created. Please log in.", id: user._id });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { identifier, password } = req.body; // identifier = username or email
    if (!identifier || !password)
      return res.status(400).json({ message: "identifier and password required" });
    const user = await User.findOne({
      $or: [{ email: identifier.toLowerCase() }, { username: identifier }],
    });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });
    const ok = await user.compare(password);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });
    req.session.userId = user._id.toString();
    const token = signToken(user._id.toString());
    res.json({
      message: "Logged in",
      token,
      user: { id: user._id, username: user.username, email: user.email },
    });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.logout = (req, res) => {
  req.session?.destroy(() => res.json({ message: "Logged out" }));
};

exports.me = async (req, res) => {
  const user = await User.findById(req.userId).select("username email");
  res.json({ user });
};

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: (email || "").toLowerCase() });
    // Always 200 to avoid enumeration
    if (!user) return res.json({ message: "If the email exists, a reset link was sent." });
    const token = crypto.randomBytes(32).toString("hex");
    user.resetToken = crypto.createHash("sha256").update(token).digest("hex");
    user.resetTokenExpiry = Date.now() + 1000 * 60 * 30; // 30 min
    await user.save();
    const link = `${process.env.CLIENT_URL || "http://localhost:5173"}/reset-password?token=${token}&email=${encodeURIComponent(user.email)}`;
    // In a real deployment, send via SMTP. For demo: return the link.
    res.json({ message: "Reset link generated.", resetLink: link });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { email, token, newPassword } = req.body;
    if (!email || !token || !newPassword)
      return res.status(400).json({ message: "email, token, newPassword required" });
    const hashed = crypto.createHash("sha256").update(token).digest("hex");
    const user = await User.findOne({
      email: email.toLowerCase(),
      resetToken: hashed,
      resetTokenExpiry: { $gt: Date.now() },
    });
    if (!user) return res.status(400).json({ message: "Invalid or expired reset token" });
    user.password = newPassword;
    user.resetToken = undefined;
    user.resetTokenExpiry = undefined;
    await user.save();
    res.json({ message: "Password updated. Please log in." });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
