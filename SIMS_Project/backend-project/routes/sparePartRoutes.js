const express = require('express');
const router = express.Router();
const { createSparePart, getAllSpareParts, getSparePartById } = require('../controllers/sparePartController');
const { requireAuth } = require('../middleware/authMiddleware');

router.post('/', requireAuth, createSparePart);
router.get('/', requireAuth, getAllSpareParts);
router.get('/:id', requireAuth, getSparePartById);

module.exports = router;
