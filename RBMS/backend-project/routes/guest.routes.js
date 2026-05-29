const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/guest.controller');

router.use(auth);
router.post('/', c.create);
router.get('/', c.list);

module.exports = router;
