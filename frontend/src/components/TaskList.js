import React, { useState, useEffect } from 'react';
import TaskItem from './TaskItem';
import TaskForm from './TaskForm';
import * as api from '../services/api';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  // Fix 5: global error banner for toggle/delete/update failures
  const [globalError, setGlobalError] = useState('');

  useEffect(() => {
    loadTasks();
  }, []);

  const showError = (message) => {
    setGlobalError(message);
    // Auto-clear after 4 seconds
    setTimeout(() => setGlobalError(''), 4000);
  };

  const loadTasks = async () => {
    try {
      const data = await api.getTasks();
      setTasks(data);
    } catch (error) {
      console.error('Error loading tasks:', error);
      showError('Could not load tasks. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (taskData) => {
    try {
      const newTask = await api.createTask(taskData);
      setTasks([newTask, ...tasks]);
      return true;
    } catch (error) {
      console.error('Error adding task:', error);
      // Issue 2: re-throw so TaskForm receives the real server error message
      throw error;
    }
  };

  // Fix 5: surface toggle errors to the user
  const handleToggleTask = async (id) => {
    try {
      const updated = await api.toggleTask(id);
      setTasks(tasks.map(t => t._id === id ? updated : t));
    } catch (error) {
      console.error('Error toggling task:', error);
      showError(error.message || 'Failed to update task status.');
    }
  };

  // Fix 5: surface delete errors to the user
  const handleDeleteTask = async (id) => {
    try {
      await api.deleteTask(id);
      setTasks(tasks.filter(t => t._id !== id));
    } catch (error) {
      console.error('Error deleting task:', error);
      showError(error.message || 'Failed to delete task.');
    }
  };

  // Fix 5: surface update errors to the user
  const handleUpdateTask = async (id, updatedData) => {
    try {
      const updated = await api.updateTask(id, updatedData);
      setTasks(tasks.map(t => t._id === id ? updated : t));
    } catch (error) {
      console.error('Error updating task:', error);
      showError(error.message || 'Failed to update task.');
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'Pending') return task.status === 'pending';
    if (filter === 'Completed') return task.status === 'completed';
    return true;
  });

  // Sort: High > Medium > Low, with safe fallback and createdAt tiebreaker
  // Issue 3: || 2 prevents NaN when priority is undefined/unexpected
  const priorityWeight = { High: 3, Medium: 2, Low: 1 };
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    const diff = (priorityWeight[b.priority] || 2) - (priorityWeight[a.priority] || 2);
    if (diff !== 0) return diff;
    // tiebreak: newer tasks first
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  if (loading) return <div className="loading">Loading tasks...</div>;

  return (
    <div className="task-container">
      <TaskForm onTaskAdded={handleAddTask} />

      {/* Fix 5: global error banner for operation failures */}
      {globalError && (
        <div className="error-message global-error">
          {globalError}
        </div>
      )}

      <div className="task-list-header">
        <h2>Your Tasks</h2>
        <div className="filter-bar">
          {['All', 'Pending', 'Completed'].map(f => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="task-list">
        {sortedTasks.length === 0 ? (
          <p className="no-tasks">No tasks found. Add one above!</p>
        ) : (
          sortedTasks.map(task => (
            <TaskItem
              key={task._id}
              task={task}
              onToggle={handleToggleTask}
              onDelete={handleDeleteTask}
              onUpdate={handleUpdateTask}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskList;
