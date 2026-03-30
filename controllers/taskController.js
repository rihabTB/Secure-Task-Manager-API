const Task = require('../models/taskModel');

exports.createTask = async (req, res) => {
  const task = await Task.create({
    title: req.body.title,
    user: req.user._id
  });

  res.status(201).json(task);
};

exports.getTasks = async (req, res) => {
  const tasks = await Task.find({ user: req.user._id });
  res.json(tasks);
};

exports.deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task || task.user.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Not allowed' });
  }

  await task.deleteOne();
  res.json({ message: 'Deleted' });
};