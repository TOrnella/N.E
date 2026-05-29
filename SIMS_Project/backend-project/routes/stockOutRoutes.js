const express = require('express');
const router = express.Router();
const { createStockOut, getAllStockOuts, getStockOutById, updateStockOut, deleteStockOut } = require('../controllers/stockOutController');
const { requireAuth } = require('../middleware/authMiddleware');

router.post('/', requireAuth, createStockOut);
router.get('/', requireAuth, getAllStockOuts);
router.get('/:id', requireAuth, getStockOutById);
router.put('/:id', requireAuth, updateStockOut);
router.delete('/:id', requireAuth, deleteStockOut);

module.exports = router;
