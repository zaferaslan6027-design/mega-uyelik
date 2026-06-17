import React, { useState } from 'react';
import { FiPlus, FiX } from 'react-icons/fi';
import '../styles/TodoInput.css';

function TodoInput({ onAdd }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('general');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title, priority, category);
      setTitle('');
      setPriority('medium');
      setCategory('general');
      setShowAdvanced(false);
    }
  };

  const categories = [
    { value: 'general', label: '📋 General' },
    { value: 'work', label: '💼 Work' },
    { value: 'personal', label: '👤 Personal' },
    { value: 'shopping', label: '🛒 Shopping' },
    { value: 'health', label: '🏥 Health' },
    { value: 'finance', label: '💰 Finance' }
  ];

  return (
    <div className="todo-input-wrapper">
      <form onSubmit={handleSubmit} className="todo-input-form">
        <div className="input-main">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Add a new task..."
            className="input-field"
            autoFocus
          />
          <button
            type="submit"
            className="btn-add"
            disabled={!title.trim()}
          >
            <FiPlus /> Add
          </button>
          <button
            type="button"
            className={`btn-advanced ${showAdvanced ? 'active' : ''}`}
            onClick={() => setShowAdvanced(!showAdvanced)}
            title="Advanced options"
          >
            ⚙️
          </button>
        </div>

        {showAdvanced && (
          <div className="advanced-options">
            <div className="option-group">
              <label>Priority</label>
              <div className="priority-selector">
                {['low', 'medium', 'high'].map(p => (
                  <button
                    key={p}
                    type="button"
                    className={`priority-btn ${priority === p ? 'active' : ''}`}
                    onClick={() => setPriority(p)}
                  >
                    {p.charAt(0).toUpperCase() + p.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="option-group">
              <label>Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="category-select"
              >
                {categories.map(cat => (
                  <option key={cat.value} value={cat.value}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

export default TodoInput;
