const tasksModel = require('../models/tasksModel');
const { validateTask } = require('../utils/validation');

function createTask(req, res) {
  const errors = validateTask(req.body);
  if (errors) {
    return res.status(400).json({ error: errors.join(', ') });
  }
  const newTask = tasksModel.createTask(req.body);
  res.status(201).json(newTask);
}

function getTasks(req, res) {
  const filter = {};
  if (req.query.completed) filter.completed = req.query.completed;
  if (req.query.title) filter.title = req.query.title;
  const tasks = tasksModel.getAllTasks(filter);
  res.status(200).json(tasks);
}

function getTask(req, res) {
  const task = tasksModel.getTaskById(req.params.id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.status(200).json(task);
}

function updateTask(req, res) {
  const errors = validateTask(req.body);
  if (errors) {
    return res.status(400).json({ error: errors.join(', ') });
  }
  const updatedTask = tasksModel.updateTask(req.params.id, req.body);
  if (!updatedTask) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.status(200).json(updatedTask);
}

function deleteTask(req, res) {
  const deletedTask = tasksModel.deleteTask(req.params.id);
  if (!deletedTask) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.status(200).json(deletedTask);
}

module.exports = { createTask, getTasks, getTask, updateTask, deleteTask };

