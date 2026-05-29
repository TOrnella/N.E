const express = require('express');
const router = express.Router();
const { dailyStockStatus, dailyStockOutReport } = require('../controllers/reportController');
const { requireAuth } = require('../middleware/authMiddleware');

router.get('/daily-stock-status', requireAuth, dailyStockStatus);
router.get('/daily-stock-out-report', requireAuth, dailyStockOutReport);

module.exports = router;
