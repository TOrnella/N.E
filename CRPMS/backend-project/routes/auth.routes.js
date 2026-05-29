const router = require("express").Router();
const c = require("../controllers/auth.controller");
const { validateRegister } = require("../middleware/validate");
const requireAuth = require("../middleware/auth");

router.post("/register", validateRegister, c.register);
router.post("/login", c.login);
router.post("/logout", c.logout);
router.get("/me", requireAuth, c.me);

module.exports = router;