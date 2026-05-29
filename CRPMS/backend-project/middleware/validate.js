// Strong password policy: 8+ chars with upper, lower, digit, symbol
const STRONG_PWD = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=]).{8,}$/;

exports.isStrongPassword = (pwd) => STRONG_PWD.test(pwd || "");

exports.validateRegister = (req, res, next) => {
  const { username, password } = req.body || {};
  if (!username || !password)
    return res.status(400).json({ message: "username and password are required" });
  if (username.length < 3)
    return res.status(400).json({ message: "username must be at least 3 characters" });
  if (!exports.isStrongPassword(password))
    return res.status(400).json({
      message:
        "Password must be 8+ chars with uppercase, lowercase, number and special character",
    });
  next();
};