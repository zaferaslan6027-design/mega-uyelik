import React, { useState } from 'react';
import { FiCheckCircle, FiCircle, FiTrash2, FiEdit2, FiChevronDown } from 'react-icons/fi';
import '../styles/TodoList.css';

function TodoList({ todos, onToggle, onUpdate, onDelete }) {
  const [expandedId, setExpandedId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setEditTitle(todo.title);
  };

  const saveEdit = (id) => {
    if (editTitle.trim()) {
      onUpdate(id, { title: editTitle });
      setEditingId(null);
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
  };

  const getPriorityClass = (priority) => `priority-${priority}`;
  const getCategoryIcon = (category) => {
    const icons = {
      general: '📋',
      work: '💼',
      personal: '👤',
      shopping: '🛒',
      health: '🏥',
      finance: '💰'
    };
    return icons[category] || '📋';
  };

  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📭</div>
        <p>No tasks yet!</p>
        <p className="empty-subtitle">Add a new task to get started</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map(todo => (
        <div
          key={todo.id}
          className={`todo-item ${todo.completed ? 'completed' : ''} ${getPriorityClass(todo.priority)}`}
        >
          <div className="todo-item-header">
            <button
              className="checkbox-btn"
              onClick={() => onToggle(todo.id)}
              title={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
            >
              {todo.completed ? (
                <FiCheckCircle className="icon-checked" />
              ) : (
                <FiCircle className="icon-unchecked" />
              )}
            </button>

            <div className="todo-content">
              {editingId === todo.id ? (
                <div className="edit-mode">
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="edit-input"
                    autoFocus
                  />
                  <div className="edit-buttons">
                    <button
                      className="btn-save-edit"
                      onClick={() => saveEdit(todo.id)}
                    >
                      Save
                    </button>
                    <button
                      className="btn-cancel-edit"
                      onClick={cancelEdit}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="todo-main">
                    <h3 className="todo-title">{todo.title}</h3>
                    <div className="todo-meta">
                      <span className="category-badge">
                        {getCategoryIcon(todo.category)} {todo.category}
                      </span>
                      <span className={`priority-badge ${getPriorityClass(todo.priority)}`}>
                        {todo.priority}
                      </span>
                      {todo.dueDate && (
                        <span className="due-date-badge">
                          📅 {new Date(todo.dueDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                  </div>

                  {todo.description && (
                    <p className="todo-description">{todo.description}</p>
                  )}
                </>
              )}
            </div>

            <div className="todo-actions">
              {editingId !== todo.id && (
                <>
                  <button
                    className="btn-icon-edit"
                    onClick={() => startEdit(todo)}
                    title="Edit task"
                  >
                    <FiEdit2 />
                  </button>
                  <button
                    className="btn-icon-delete"
                    onClick={() => onDelete(todo.id)}
                    title="Delete task"
                  >
                    <FiTrash2 />
                  </button>
                  <button
                    className="btn-expand"
                    onClick={() => setExpandedId(expandedId === todo.id ? null : todo.id)}
                    title="Show more details"
                  >
                    <FiChevronDown className={expandedId === todo.id ? 'expanded' : ''} />
                  </button>
                </>
              )}
            </div>
          </div>

          {expandedId === todo.id && (
            <div className="todo-details">
              <div className="detail-row">
                <span className="detail-label">Created:</span>
                <span className="detail-value">
                  {new Date(todo.createdAt).toLocaleString()}
                </span>
              </div>
              {todo.completedAt && (
                <div className="detail-row">
                  <span className="detail-label">Completed:</span>
                  <span className="detail-value">
                    {new Date(todo.completedAt).toLocaleString()}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default TodoList;
