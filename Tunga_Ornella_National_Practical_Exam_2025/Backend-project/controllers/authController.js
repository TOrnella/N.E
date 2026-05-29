const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const buildAuthResponse = (user) => ({
  token: jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" }),
  user: {
    id: user._id,
    username: user.username,
    email: user.email,
    role: user.role,
  },
});

// REGISTER
exports.register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ msg: "All fields required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "User already exists" });
    }

    const user = await User.create({
      username,
      email,
      password,
    });

    res.status(201).json({
      msg: "Registration successful",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });

  } catch (error) {
    console.error("REGISTER ERROR:", error);
    res.status(500).json({ msg: "Server error" });
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ msg: "Email and password are required" });
    }

    const user = await User.findOne({ email });

    if (!user) return res.status(400).json({ msg: "User not found" });

    const isMatch = await user.matchPassword(password);

    if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

    res.json(buildAuthResponse(user));

  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server error" });
  }
};

// RESET PASSWORD
exports.resetPassword = async (req, res) => {
  const { email, newPassword } = req.body;

  if (!email || !newPassword) {
    return res.status(400).json({ msg: "Email and new password are required" });
  }

  const hashed = await bcrypt.hash(newPassword, 10);

  const updatedUser = await User.findOneAndUpdate(
    { email },
    { password: hashed }
  );

  if (!updatedUser) {
    return res.status(404).json({ msg: "User not found" });
  }

  res.json({ msg: "Password reset successful" });
};
