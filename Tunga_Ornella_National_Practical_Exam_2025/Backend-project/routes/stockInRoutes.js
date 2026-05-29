const router = require("express").Router();
const { getStockIn, createStockIn } = require("../controllers/stockInController");

router.get("/", getStockIn);
router.post("/", createStockIn);
module.exports = router;
