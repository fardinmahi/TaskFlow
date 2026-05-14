const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

router.get('/tasks', taskController.getTasks);
router.post('/tasks', taskController.createTask);
router.put('/tasks/:id', taskController.updateTask);
router.patch('/tasks/:id/toggle', taskController.toggleTaskStatus);
router.delete('/tasks/:id', taskController.deleteTask);

module.exports = router;
