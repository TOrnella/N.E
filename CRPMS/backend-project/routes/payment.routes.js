const router = require("express").Router();
const c = require("../controllers/payment.controller");
const auth = require("../middleware/auth");
router.use(auth);
router.post("/", c.create);   // Insert only
router.get("/", c.list);
module.exports = router;