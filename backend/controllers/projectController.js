
var Project = require('../models/Project');
var Task    = require('../models/Task');


var createProject = async function(req, res, next) {
  try {
    var { name, description } = req.body;
    var project = await Project.create({ name, description, createdBy: req.user._id });
    await project.populate('createdBy', 'name email role');

    res.status(201).json({
      success: true,
      message: 'Project created successfully',
      data: { ...project.toObject(), taskCount: 0, completedCount: 0, pendingCount: 0 },
    });
  } catch (err) {
    next(err);
  }
};


var getProjects = async function(req, res, next) {
  try {
    var filter   = req.user.role === 'Admin' ? {} : { createdBy: req.user._id };
    var projects = await Project.find(filter).populate('createdBy', 'name email role').sort('-createdAt');

    var projectsWithStats = await Promise.all(
      projects.map(async function(project) {
        var [total, completed] = await Promise.all([
          Task.countDocuments({ projectId: project._id }),
          Task.countDocuments({ projectId: project._id, status: 'Completed' }),
        ]);
        return { ...project.toObject(), taskCount: total, completedCount: completed, pendingCount: total - completed };
      })
    );

    res.json({ success: true, count: projects.length, data: projectsWithStats });
  } catch (err) {
    next(err);
  }
};


var getProjectById = async function(req, res, next) {
  try {
    var project = await Project.findById(req.params.id).populate('createdBy', 'name email role');
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    if (req.user.role !== 'Admin' && project.createdBy._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to view this project' });
    }
    res.json({ success: true, data: project });
  } catch (err) {
    next(err);
  }
};


var deleteProject = async function(req, res, next) {
  try {
    var project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }
    if (req.user.role !== 'Admin' && project.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this project' });
    }
    await Task.deleteMany({ projectId: project._id });   // cascade delete
    await project.deleteOne();
    res.json({ success: true, message: 'Project and all associated tasks deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { createProject, getProjects, getProjectById, deleteProject };
