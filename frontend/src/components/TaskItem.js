import React, { useState } from 'react';

const TaskItem = ({ task, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  // Fix 2: add description state for editing
  const [editDescription, setEditDescription] = useState(task.description || '');
  // Fix 3: add error state for edit validation
  const [editError, setEditError] = useState('');

  // Issue 1: compare against end-of-day so tasks due today are not flagged overdue
  const getDueDayEnd = (dateStr) => {
    const d = new Date(dateStr);
    d.setHours(23, 59, 59, 999);
    return d;
  };
  const isOverdue = task.dueDate && getDueDayEnd(task.dueDate) < new Date() && task.status !== 'completed';

  const handleUpdate = () => {
    // Fix 3: show an error message instead of silently aborting
    if (!editTitle.trim()) {
      setEditError('Title cannot be empty');
      return;
    }
    setEditError('');
    // Fix 2: include description in the update payload
    onUpdate(task._id, { title: editTitle.trim(), description: editDescription });
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    // Reset fields to current task values on cancel
    setEditTitle(task.title);
    setEditDescription(task.description || '');
    setEditError('');
    setIsEditing(false);
  };

  const priorityColors = {
    Low: 'var(--success-color)',
    Medium: 'var(--warning-color)',
    High: 'var(--danger-color)'
  };

  // Fix 1: map internal status values to display labels
  const statusLabels = {
    pending: 'Pending',
    completed: 'Completed',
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
          <div className="edit-mode-block">
            {/* Fix 3: render the error message when title is empty */}
            {editError && <div className="error-message">{editError}</div>}

            <div className="form-group">
              <label>Title *</label>
              <input
                type="text"
                value={editTitle}
                onChange={(e) => {
                  setEditTitle(e.target.value);
                  if (editError) setEditError('');
                }}
                className="edit-input"
                autoFocus
              />
            </div>

            {/* Fix 2: description textarea in edit mode */}
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                className="edit-textarea"
                rows="2"
                placeholder="Optional description..."
              />
            </div>

            <div className="edit-actions">
              <button onClick={handleUpdate} className="btn-save">Save</button>
              <button onClick={handleCancelEdit} className="btn-cancel">Cancel</button>
            </div>
          </div>
        ) : (
          <div className="task-content">
            <h3 className={task.status === 'completed' ? 'completed-text' : ''}>
              {task.title}
            </h3>
            {task.description && <p className="task-desc">{task.description}</p>}

            <div className="task-meta">
              {/* Fix 1: explicit status badge */}
              <span className={`status-badge status-${task.status}`}>
                {statusLabels[task.status] || task.status}
              </span>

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
