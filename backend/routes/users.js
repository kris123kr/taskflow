
var express = require('express');
var router  = express.Router();

var { getAllUsers }       = require('../controllers/userController');
var { protect, adminOnly } = require('../middleware/auth');

/* GET /api/users — Admin only */
router.get('/', protect, adminOnly, getAllUsers);

module.exports = router;
