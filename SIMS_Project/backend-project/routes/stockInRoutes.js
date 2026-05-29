const express = require('express');
const router = express.Router();
const { createStockIn, getAllStockIns } = require('../controllers/stockInController');
const { requireAuth } = require('../middleware/authMiddleware');

router.post('/', requireAuth, createStockIn);
router.get('/', requireAuth, getAllStockIns);

module.exports = router;
