
var express = require('express');
var router = express.Router();

/* GET home page — health check */
router.get('/', function(req, res, next) {
  res.json({
    success: true,
    message: '🚀 TaskFlow API is running',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    endpoints: {
      auth:     '/api/auth',
      users:    '/api/users',
      projects: '/api/projects',
      tasks:    '/api/tasks',
    },
  });
});

module.exports = router;
