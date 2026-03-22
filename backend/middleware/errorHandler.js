


var errorHandler = function(err, req, res, next) {
  var statusCode = err.statusCode || err.status || 500;
  var message    = err.message   || 'Internal Server Error';
  var errors     = null;

 
  if (err.name === 'CastError') {
    statusCode = 404;
    message = 'Resource not found with id: ' + err.value;
  }


  if (err.code === 11000) {
    statusCode = 409;
    var field = Object.keys(err.keyValue)[0];
    message = field.charAt(0).toUpperCase() + field.slice(1)
            + " '" + err.keyValue[field] + "' already exists.";
  }

 
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation failed';
    errors = Object.values(err.errors).map(function(e) {
      return { field: e.path, message: e.message };
    });
  }


  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token. Please log in again.';
  }
  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Token expired. Please log in again.';
  }

  if (process.env.NODE_ENV === 'development') {
    console.error('❌ [ErrorHandler]', err.message);
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(errors && { errors }),
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

module.exports = errorHandler;
