import React, { useState } from 'react';

const TaskForm = ({ onTaskAdded }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title cannot be empty');
      return;
    }

    setError('');
    const newTask = {
      title,
      description,
      dueDate: dueDate || undefined,
      priority
    };

    // Issue 2: use try/catch so the re-thrown error message from handleAddTask
    // is displayed directly instead of a generic fallback
    try {
      await onTaskAdded(newTask);
      setTitle('');
      setDescription('');
      setDueDate('');
      setPriority('Medium');
    } catch (err) {
      setError(err.message || 'Failed to save task. Please try again.');
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>Add New Task</h2>
      {error && <div className="error-message">{error}</div>}
      
      <div className="form-group">
        <label>Title *</label>
        <input 
          type="text" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          placeholder="What needs to be done?"
        />
      </div>
      
      <div className="form-group">
        <label>Description</label>
        <textarea 
          value={description} 
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Additional details..."
          rows="2"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Due Date</label>
          <input 
            type="date" 
            value={dueDate} 
            onChange={(e) => setDueDate(e.target.value)} 
          />
        </div>
        
        <div className="form-group">
          <label>Priority</label>
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
      </div>
      
      <button type="submit" className="btn-primary">Add Task</button>
    </form>
  );
};

export default TaskForm;
