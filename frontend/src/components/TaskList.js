import React, { useState, useEffect } from 'react';
import TaskItem from './TaskItem';
import TaskForm from './TaskForm';
import * as api from '../services/api';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await api.getTasks();
      setTasks(data);
    } catch (error) {
      console.error('Error loading tasks:', error);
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
      return false;
    }
  };

  const handleToggleTask = async (id) => {
    try {
      const updated = await api.toggleTask(id);
      setTasks(tasks.map(t => t._id === id ? updated : t));
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await api.deleteTask(id);
      setTasks(tasks.filter(t => t._id !== id));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const handleUpdateTask = async (id, updatedData) => {
    try {
      const updated = await api.updateTask(id, updatedData);
      setTasks(tasks.map(t => t._id === id ? updated : t));
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'Pending') return task.status === 'pending';
    if (filter === 'Completed') return task.status === 'completed';
    return true;
  });

  // Sort: High > Medium > Low
  const priorityWeight = { High: 3, Medium: 2, Low: 1 };
  const sortedTasks = [...filteredTasks].sort((a, b) => priorityWeight[b.priority] - priorityWeight[a.priority]);

  if (loading) return <div className="loading">Loading tasks...</div>;

  return (
    <div className="task-container">
      <TaskForm onTaskAdded={handleAddTask} />
      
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
