const router = require("express").Router();
const {
  createStockOut,
  getStockOut,
  updateStockOut,
  deleteStockOut
} = require("../controllers/stockOutController");

router.post("/", createStockOut);
router.get("/", getStockOut);
router.put("/:id", updateStockOut);
router.delete("/:id", deleteStockOut);

module.exports = router;