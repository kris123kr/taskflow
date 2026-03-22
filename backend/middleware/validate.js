
var { validationResult } = require('express-validator');

var validate = function(req, res, next) {
  var errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(function(e) {
        return { field: e.path, message: e.msg };
      }),
    });
  }
  next();
};

module.exports = validate;
