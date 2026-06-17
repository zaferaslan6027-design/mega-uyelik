import React from 'react';
import { FiSun, FiMoon, FiCheckCircle } from 'react-icons/fi';
import '../styles/TodoHeader.css';

function TodoHeader({ theme, setTheme }) {
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <header className="todo-header">
      <div className="header-container">
        <div className="header-branding">
          <FiCheckCircle className="header-icon" />
          <div className="header-title">
            <h1>My Tasks</h1>
            <p>Stay organized and productive</p>
          </div>
        </div>

        <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
          {theme === 'light' ? <FiMoon /> : <FiSun />}
        </button>
      </div>
    </header>
  );
}

export default TodoHeader;
