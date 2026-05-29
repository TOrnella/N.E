const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true }, // hashed with bcrypt
    securityAnswer: { type: String, required: true }, // hashed - used for forgot password
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
