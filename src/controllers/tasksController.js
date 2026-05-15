const tasksModel = require('../models/tasksModel');
const { validateTask } = require('../utils/validation');

function parseTaskId(id) {
  const taskId = Number(id);
  if (!Number.isInteger(taskId) || taskId <= 0) {
    return null;
  }

  return taskId;
}

function createTask(req, res) {
  const errors = validateTask(req.body);
  if (errors) {
    return res.status(400).json({ error: errors.join(', ') });
  }
  try {
    const newTask = tasksModel.createTask(req.body);
    if (!newTask || typeof newTask !== 'object') {
      return res.status(500).json({ error: 'Failed to create task' });
    }
    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ error: 'An unexpected error occurred while creating the task' });
  }
}

function getTasks(req, res) {
  try {
    const filter = {};
    if (req.query.completed !== undefined) filter.completed = req.query.completed;
    if (req.query.title) filter.title = req.query.title;
    const tasks = tasksModel.getAllTasks(filter);
    if (!Array.isArray(tasks)) {
      return res.status(500).json({ error: 'Failed to fetch tasks' });
    }
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'An unexpected error occurred while fetching tasks' });
  }
}

function getTask(req, res) {
  const taskId = parseTaskId(req.params.id);
  if (taskId === null) {
    return res.status(400).json({ error: 'Task id must be a positive integer' });
  }
  try {
    const task = tasksModel.getTaskById(taskId);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ error: 'An unexpected error occurred while fetching the task' });
  }
}

function updateTask(req, res) {
  const errors = validateTask(req.body);
  if (errors) {
    return res.status(400).json({ error: errors.join(', ') });
  }
  const taskId = parseTaskId(req.params.id);
  if (taskId === null) {
    return res.status(400).json({ error: 'Task id must be a positive integer' });
  }
  try {
    const updatedTask = tasksModel.updateTask(taskId, req.body);
    if (updatedTask === null) {
      return res.status(404).json({ error: 'Task not found' });
    }
    if (!updatedTask) {
      return res.status(500).json({ error: 'Failed to update task' });
    }
    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(500).json({ error: 'An unexpected error occurred while updating the task' });
  }
}

function deleteTask(req, res) {
  const taskId = parseTaskId(req.params.id);
  if (taskId === null) {
    return res.status(400).json({ error: 'Task id must be a positive integer' });
  }
  try {
    const deletedTask = tasksModel.deleteTask(taskId);
    if (deletedTask === null) {
      return res.status(404).json({ error: 'Task not found' });
    }
    if (!deletedTask) {
      return res.status(500).json({ error: 'Failed to delete task' });
    }
    res.status(200).json(deletedTask);
  } catch (error) {
    res.status(500).json({ error: 'An unexpected error occurred while deleting the task' });
  }
}

module.exports = { createTask, getTasks, getTask, updateTask, deleteTask };

