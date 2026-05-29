const router = require("express").Router();
const auth = require("../middleware/auth");
const c = require("../controllers/reportController");
router.use(auth);
router.get("/monthly", c.monthlyPayroll);
module.exports = router;
