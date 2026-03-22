
var Task    = require('../models/Task');
var Project = require('../models/Project');


var createTask = async function(req, res, next) {
  try {
    var { title, description, status, priority, projectId, assignedTo, dueDate } = req.body;

    var project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    if (req.user.role !== 'Admin' && project.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Only the project owner or Admin can create tasks' });
    }

    var task = await Task.create({
      title, description, status, priority, projectId,
      assignedTo: assignedTo || null,
      dueDate:    dueDate    || null,
      createdBy:  req.user._id,
    });

    await task.populate([
      { path: 'assignedTo', select: 'name email' },
      { path: 'createdBy',  select: 'name email' },
    ]);

    res.status(201).json({ success: true, message: 'Task created successfully', data: task });
  } catch (err) {
    next(err);
  }
};


var getTasks = async function(req, res, next) {
  try {
    var filter = {};
    if (req.query.projectId) filter.projectId = req.query.projectId;
    if (req.query.status && req.query.status !== 'All') filter.status = req.query.status;

    var tasks = await Task.find(filter)
      .populate('assignedTo', 'name email')
      .populate('createdBy',  'name email')
      .sort('-createdAt');

    res.json({ success: true, count: tasks.length, data: tasks });
  } catch (err) {
    next(err);
  }
};


var updateTask = async function(req, res, next) {
  try {
    var task = await Task.findById(req.params.id).populate('projectId');
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });

    var isAdmin    = req.user.role === 'Admin';
    var isOwner    = task.projectId.createdBy.toString() === req.user._id.toString();
    var isAssigned = task.assignedTo && task.assignedTo.toString() === req.user._id.toString();

    if (!isAdmin && !isOwner && !isAssigned) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this task' });
    }

    // Assigned-only users can only change status
    var updateData = (isAdmin || isOwner) ? req.body : { status: req.body.status };

    var updated = await Task.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true })
      .populate('assignedTo', 'name email')
      .populate('createdBy',  'name email');

    res.json({ success: true, message: 'Task updated successfully', data: updated });
  } catch (err) {
    next(err);
  }
};


var deleteTask = async function(req, res, next) {
  try {
    var task = await Task.findById(req.params.id).populate('projectId');
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });

    var isOwner = task.projectId.createdBy.toString() === req.user._id.toString();
    if (!isOwner && req.user.role !== 'Admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this task' });
    }

    await task.deleteOne();
    res.json({ success: true, message: 'Task deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { createTask, getTasks, updateTask, deleteTask };
