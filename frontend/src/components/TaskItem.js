import React, { useState } from 'react';

const TaskItem = ({ task, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'completed';

  const handleUpdate = () => {
    if (!editTitle.trim()) return;
    onUpdate(task._id, { title: editTitle });
    setIsEditing(false);
  };

  const priorityColors = {
    Low: 'var(--success-color)',
    Medium: 'var(--warning-color)',
    High: 'var(--danger-color)'
  };

  return (
    <div className={`task-item ${task.status} ${isOverdue ? 'overdue' : ''}`}>
      <div className="task-main">
        <input 
          type="checkbox" 
          checked={task.status === 'completed'} 
          onChange={() => onToggle(task._id)}
          className="task-checkbox"
        />
        
        {isEditing ? (
          <div className="edit-mode">
            <input 
              type="text" 
              value={editTitle} 
              onChange={(e) => setEditTitle(e.target.value)}
              className="edit-input"
              autoFocus
            />
            <button onClick={handleUpdate} className="btn-save">Save</button>
            <button onClick={() => setIsEditing(false)} className="btn-cancel">Cancel</button>
          </div>
        ) : (
          <div className="task-content">
            <h3 className={task.status === 'completed' ? 'completed-text' : ''}>
              {task.title}
            </h3>
            {task.description && <p className="task-desc">{task.description}</p>}
            
            <div className="task-meta">
              <span className="badge" style={{ backgroundColor: priorityColors[task.priority] }}>
                {task.priority}
              </span>
              {task.createdAt && (
                <span className="date-badge">
                  Created: {new Date(task.createdAt).toLocaleDateString()}
                </span>
              )}
              {task.dueDate && (
                <span className={`date-badge ${isOverdue ? 'overdue-text' : ''}`}>
                  Due: {new Date(task.dueDate).toLocaleDateString()}
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {!isEditing && (
        <div className="task-actions">
          <button onClick={() => setIsEditing(true)} className="btn-edit">Edit</button>
          <button 
            onClick={() => {
              if (window.confirm('Are you sure you want to delete this task?')) {
                onDelete(task._id);
              }
            }} 
            className="btn-delete"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default TaskItem;
