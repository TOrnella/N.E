const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/booking.controller');

router.use(auth);
router.post('/', c.create);
router.get('/', c.list);
router.get('/:id', c.getOne);
router.put('/:id', c.update);
router.delete('/:id', c.remove);

module.exports = router;
