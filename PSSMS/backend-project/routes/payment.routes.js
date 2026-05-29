const router = require("express").Router();
const c = require("../controllers/payment.controller");
const auth = require("../middleware/auth");
router.use(auth);
router.post("/", c.create);
router.get("/", c.list);
module.exports = router;
