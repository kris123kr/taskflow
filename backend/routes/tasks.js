
var express  = require('express');
var router   = express.Router();
var { body } = require('express-validator');

var { createTask, getTasks, updateTask, deleteTask } = require('../controllers/taskController');
var { protect } = require('../middleware/auth');
var validate    = require('../middleware/validate');

/* POST /api/tasks */
router.post('/',
  protect,
  [
    body('title')
      .notEmpty().withMessage('Task title is required').bail()
      .trim()
      .isLength({ max: 200 }).withMessage('Title cannot exceed 200 characters'),
    body('projectId')
      .notEmpty().withMessage('Project ID is required')
      .isMongoId().withMessage('Invalid project ID'),
    body('status')
      .optional()
      .isIn(['Todo', 'In Progress', 'Completed']).withMessage('Invalid status'),
    body('priority')
      .optional()
      .isIn(['Low', 'Medium', 'High']).withMessage('Invalid priority'),
    body('assignedTo')
      .optional({ nullable: true })
      .isMongoId().withMessage('Invalid user ID'),
    body('dueDate')
      .optional({ nullable: true })
      .isISO8601().withMessage('Invalid date format (use ISO 8601)'),
  ],
  validate,
  createTask
);

/* GET /api/tasks */
router.get('/', protect, getTasks);

/* PATCH /api/tasks/:id */
router.patch('/:id',
  protect,
  [
    body('title')
      .optional().trim()
      .notEmpty().withMessage('Title cannot be empty')
      .isLength({ max: 200 }).withMessage('Title cannot exceed 200 characters'),
    body('status')
      .optional()
      .isIn(['Todo', 'In Progress', 'Completed']).withMessage('Invalid status'),
    body('priority')
      .optional()
      .isIn(['Low', 'Medium', 'High']).withMessage('Invalid priority'),
    body('dueDate')
      .optional({ nullable: true })
      .isISO8601().withMessage('Invalid date format'),
  ],
  validate,
  updateTask
);

/* DELETE /api/tasks/:id */
router.delete('/:id', protect, deleteTask);

module.exports = router;
