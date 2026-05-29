const User = require("../models/User");

exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;
    const exists = await User.findOne({ username });
    if (exists) return res.status(409).json({ message: "Username already in use" });
    const user = await User.create({ username, password });
    res.status(201).json({ message: "Account created. Please log in.", id: user._id });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password)
      return res.status(400).json({ message: "username and password required" });
    const user = await User.findOne({ username });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });
    const ok = await user.compare(password);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });
    req.session.userId = user._id.toString();
    req.session.username = user.username;
    res.json({ message: "Logged in", user: { id: user._id, username: user.username } });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.logout = (req, res) => {
  req.session?.destroy(() => res.json({ message: "Logged out" }));
};

exports.me = async (req, res) => {
  const user = await User.findById(req.userId).select("username");
  res.json({ user });
};