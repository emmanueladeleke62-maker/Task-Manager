import { useState, useRef } from 'react';

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef(null);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;

  function addTask() {
    const text = inputValue.trim();
    if (!text) return;

    setTasks((prev) => [
      ...prev,
      { id: Date.now(), text, completed: false },
    ]);
    setInputValue('');
    inputRef.current?.focus();
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      addTask();
    }
  }

  function toggleTask(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <h1 className="app-title">To-Do List</h1>
        <p className="app-subtitle">Stay organized. Get things done.</p>
      </header>

      {/* Input Area */}
      <div className="input-area">
        <input
          id="task-input"
          ref={inputRef}
          type="text"
          className="task-input"
          placeholder="Enter a new task..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
        <button id="add-task-btn" className="add-btn" onClick={addTask}>
          Add Task
        </button>
      </div>

      {/* Stats */}
      <div className="stats-bar">
        <div className="stat-card" id="total-tasks-card">
          <div className="stat-label">Total Tasks</div>
          <div className="stat-value">{totalTasks}</div>
        </div>
        <div className="stat-card completed" id="completed-tasks-card">
          <div className="stat-label">Completed Tasks</div>
          <div className="stat-value">{completedTasks}</div>
        </div>
      </div>

      {/* Task List */}
      <div className="task-list" id="task-list">
        {tasks.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">✨</span>
            <p className="empty-title">No tasks yet</p>
            <p className="empty-description">
              Add your first task to get started
            </p>
          </div>
        ) : (
          tasks.map((task) => (
            <div
              key={task.id}
              className={`task-item${task.completed ? ' completed' : ''}`}
              id={`task-${task.id}`}
            >
              <label className="task-checkbox">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  aria-label={`Mark "${task.text}" as ${task.completed ? 'incomplete' : 'complete'}`}
                />
                <span className="checkmark" />
              </label>
              <span className="task-text">{task.text}</span>
              <button
                className="delete-btn"
                onClick={() => deleteTask(task.id)}
                aria-label={`Delete "${task.text}"`}
              >
                <svg viewBox="0 0 24 24">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
