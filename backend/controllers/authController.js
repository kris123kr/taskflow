
var jwt  = require('jsonwebtoken');
var User = require('../models/User');

var generateToken = function(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d',
  });
};

var formatUser = function(user) {
  return {
    id:        user._id,
    name:      user.name,
    email:     user.email,
    role:      user.role,
    createdAt: user.createdAt,
  };
};


var register = async function(req, res, next) {
  try {
    var { name, email, password, role } = req.body;
    var user  = await User.create({ name, email, password, role });
    var token = generateToken(user._id);

    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      token,
      user: formatUser(user),
    });
  } catch (err) {
    next(err);
  }
};


var login = async function(req, res, next) {
  try {
    var { email, password } = req.body;
    var user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    var token = generateToken(user._id);
    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: formatUser(user),
    });
  } catch (err) {
    next(err);
  }
};


var getMe = function(req, res) {
  res.json({ success: true, user: formatUser(req.user) });
};

module.exports = { register, login, getMe };
