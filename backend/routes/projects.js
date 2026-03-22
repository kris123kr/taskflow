
var express  = require('express');
var router   = express.Router();
var { body } = require('express-validator');

var { createProject, getProjects, getProjectById, deleteProject } = require('../controllers/projectController');
var { protect }   = require('../middleware/auth');
var validate      = require('../middleware/validate');

/* POST /api/projects */
router.post('/',
  protect,
  [
    body('name')
      .notEmpty().withMessage('Project name is required').bail()
      .trim()
      .isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters'),
    body('description')
      .optional().trim()
      .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters'),
  ],
  validate,
  createProject
);

/* GET /api/projects */
router.get('/', protect, getProjects);

/* GET /api/projects/:id */
router.get('/:id', protect, getProjectById);

/* DELETE /api/projects/:id */
router.delete('/:id', protect, deleteProject);

module.exports = router;
