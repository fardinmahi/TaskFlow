const Task = require('../models/Task');
const mongoose = require('mongoose');

// Helper: validate MongoDB ObjectId format and return 400 early
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// GET /api/tasks
exports.getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Server error fetching tasks' });
  }
};

// POST /api/tasks
exports.createTask = async (req, res) => {
  try {
    const { title, description, status, dueDate, priority } = req.body;
    if (!title || title.trim() === '') {
      return res.status(400).json({ error: 'Title is required' });
    }
    const task = new Task({ title, description, status, dueDate, priority });
    const savedTask = await task.save();
    res.status(201).json(savedTask);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// PUT /api/tasks/:id
exports.updateTask = async (req, res) => {
  // Fix 4: validate ObjectId format before hitting Mongoose
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid task ID format' });
  }
  try {
    const { title } = req.body;
    if (title !== undefined && title.trim() === '') {
      return res.status(400).json({ error: 'Title cannot be empty' });
    }
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json(task);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// PATCH /api/tasks/:id/toggle
exports.toggleTaskStatus = async (req, res) => {
  // Fix 4: validate ObjectId format before hitting Mongoose
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid task ID format' });
  }
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    task.status = task.status === 'pending' ? 'completed' : 'pending';
    const updatedTask = await task.save();
    res.status(200).json(updatedTask);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// DELETE /api/tasks/:id
exports.deleteTask = async (req, res) => {
  // Fix 4: validate ObjectId format before hitting Mongoose
  if (!isValidId(req.params.id)) {
    return res.status(400).json({ error: 'Invalid task ID format' });
  }
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    res.status(200).json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Server error deleting task' });
  }
};
