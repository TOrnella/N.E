const router = require("express").Router();
const c = require("../controllers/report.controller");
const auth = require("../middleware/auth");
router.use(auth);
router.get("/daily", c.daily);
module.exports = router;
