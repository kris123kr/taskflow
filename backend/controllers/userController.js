
var User = require('../models/User');


var getAllUsers = async function(req, res, next) {
  try {
    var users = await User.find().select('-__v').sort('-createdAt');
    res.json({ success: true, count: users.length, data: users });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllUsers };
