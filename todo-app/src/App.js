import React, { useState, useEffect } from 'react';
import './styles/App.css';
import TodoHeader from './components/TodoHeader';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import TodoStats from './components/TodoStats';
import TodoFilters from './components/TodoFilters';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all'); // all, active, completed
  const [search, setSearch] = useState('');
  const [theme, setTheme] = useState('light');

  // Load todos from local storage on mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTodos) {
      try {
        setTodos(JSON.parse(savedTodos));
      } catch (error) {
        console.error('Error loading todos:', error);
      }
    }

    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  // Save todos to local storage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  // Save theme to local storage
  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Add a new todo
  const addTodo = (title, priority = 'medium', category = 'general') => {
    const newTodo = {
      id: Date.now(),
      title,
      description: '',
      completed: false,
      priority,
      category,
      dueDate: '',
      createdAt: new Date().toISOString(),
      completedAt: null,
      tags: []
    };
    setTodos([newTodo, ...todos]);
  };

  // Update a todo
  const updateTodo = (id, updates) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, ...updates } : todo
    ));
  };

  // Toggle todo completion
  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id
        ? {
            ...todo,
            completed: !todo.completed,
            completedAt: !todo.completed ? new Date().toISOString() : null
          }
        : todo
    ));
  };

  // Delete a todo
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Delete all completed todos
  const clearCompleted = () => {
    if (window.confirm('Are you sure you want to delete all completed tasks?')) {
      setTodos(todos.filter(todo => !todo.completed));
    }
  };

  // Filter and search todos
  const filteredTodos = todos.filter(todo => {
    let matches = true;

    // Filter by status
    if (filter === 'active') matches = !todo.completed;
    if (filter === 'completed') matches = todo.completed;

    // Filter by search
    if (search) {
      matches = matches && (
        todo.title.toLowerCase().includes(search.toLowerCase()) ||
        todo.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    return matches;
  });

  // Sort todos by priority and due date
  const sortedTodos = [...filteredTodos].sort((a, b) => {
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    const priorityDiff = priorityOrder[a.priority] - priorityOrder[b.priority];
    
    if (priorityDiff !== 0) return priorityDiff;
    
    // Sort by due date
    if (a.dueDate && b.dueDate) {
      return new Date(a.dueDate) - new Date(b.dueDate);
    }
    
    return 0;
  });

  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    active: todos.filter(t => !t.completed).length,
    highPriority: todos.filter(t => t.priority === 'high' && !t.completed).length
  };

  return (
    <div className="app" data-theme={theme}>
      <TodoHeader theme={theme} setTheme={setTheme} />
      
      <main className="app-main">
        <div className="app-container">
          <TodoStats stats={stats} />
          
          <TodoInput onAdd={addTodo} />
          
          <TodoFilters
            filter={filter}
            setFilter={setFilter}
            search={search}
            setSearch={setSearch}
            stats={stats}
          />
          
          <TodoList
            todos={sortedTodos}
            onToggle={toggleTodo}
            onUpdate={updateTodo}
            onDelete={deleteTodo}
          />
          
          {stats.completed > 0 && (
            <div className="app-footer">
              <button className="btn-clear-completed" onClick={clearCompleted}>
                Clear Completed ({stats.completed})
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
