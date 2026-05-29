const router = require('express').Router();
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const c = require('../controllers/auth.controller');

router.post('/register', [
  body('username').isLength({ min: 3 }).withMessage('Username too short'),
  body('email').isEmail().withMessage('Invalid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 chars'),
], validate, c.register);

router.post('/login', [
  body('identifier').notEmpty(),
  body('password').notEmpty(),
], validate, c.login);

router.post('/forgot-password', [body('email').isEmail()], validate, c.forgotPassword);
router.post('/reset-password',  [body('token').notEmpty(), body('newPassword').isLength({ min: 6 })], validate, c.resetPassword);

router.get('/me', auth, c.me);

module.exports = router;
