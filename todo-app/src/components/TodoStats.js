import React from 'react';
import { FiCheckCircle, FiCircle, FiAlertCircle, FiTrendingUp } from 'react-icons/fi';
import '../styles/TodoStats.css';

function TodoStats({ stats }) {
  const completionRate = stats.total > 0
    ? Math.round((stats.completed / stats.total) * 100)
    : 0;

  return (
    <div className="stats-container">
      <div className="stat-card">
        <div className="stat-icon total">
          <FiTrendingUp />
        </div>
        <div className="stat-content">
          <p className="stat-label">Total Tasks</p>
          <p className="stat-value">{stats.total}</p>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon active">
          <FiCircle />
        </div>
        <div className="stat-content">
          <p className="stat-label">Active</p>
          <p className="stat-value">{stats.active}</p>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon completed">
          <FiCheckCircle />
        </div>
        <div className="stat-content">
          <p className="stat-label">Completed</p>
          <p className="stat-value">{stats.completed}</p>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon priority">
          <FiAlertCircle />
        </div>
        <div className="stat-content">
          <p className="stat-label">High Priority</p>
          <p className="stat-value">{stats.highPriority}</p>
        </div>
      </div>

      <div className="completion-rate">
        <div className="rate-label">Completion Rate</div>
        <div className="rate-bar">
          <div className="rate-fill" style={{ width: `${completionRate}%` }}></div>
        </div>
        <div className="rate-text">{completionRate}%</div>
      </div>
    </div>
  );
}

export default TodoStats;
