const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/report.controller');

router.use(auth);
router.get('/bill/:bookingId', c.guestBill);
router.get('/daily', c.daily);

module.exports = router;
