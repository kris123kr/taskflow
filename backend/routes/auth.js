
var express  = require('express');
var router   = express.Router();
var { body } = require('express-validator');

var { register, login, getMe } = require('../controllers/authController');
var { protect }                 = require('../middleware/auth');
var validate                    = require('../middleware/validate');

/* POST /api/auth/register */
router.post('/register',
  [
    body('name')
      .notEmpty().withMessage('Name is required').bail()
      .trim()
      .isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
    body('email')
      .isEmail().withMessage('Please provide a valid email')
      .normalizeEmail(),
    body('password')
      .isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('role')
      .optional()
      .isIn(['Admin', 'User']).withMessage('Role must be Admin or User'),
  ],
  validate,
  register
);

/* POST /api/auth/login */
router.post('/login',
  [
    body('email')
      .isEmail().withMessage('Please provide a valid email')
      .normalizeEmail(),
    body('password')
      .notEmpty().withMessage('Password is required'),
  ],
  validate,
  login
);

/* GET /api/auth/me */
router.get('/me', protect, getMe);

module.exports = router;
