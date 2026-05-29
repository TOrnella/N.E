// Lightweight password strength + general validators
const STRONG_PWD = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=]).{8,}$/;

exports.isStrongPassword = (pwd) => STRONG_PWD.test(pwd || "");

exports.validateRegister = (req, res, next) => {
  const { username, email, password } = req.body || {};
  if (!username || !email || !password)
    return res.status(400).json({ message: "username, email and password are required" });
  if (!exports.isStrongPassword(password))
    return res.status(400).json({
      message:
        "Password must be 8+ chars with uppercase, lowercase, number and special character",
    });
  next();
};
