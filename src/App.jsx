import React, { useState } from 'react';
import './TodoList.css';

function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  const handleAddTask = () => {
    if (task.trim() === '') return;

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
    };

    setTasks([newTask, ...tasks]);
    setTask('');
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const toggleCompletion = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  return (
    <div className="todo-container">
      <h1 className="todo-title">📝 My To-Do List</h1>

      <div className="input-section">
        <input
          type="text"
          className="task-input"
          placeholder="Enter a task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleAddTask();
          }}
        />
        <button className="add-button" onClick={handleAddTask}>
          Add
        </button>
      </div>

      <ul className="task-list">
        {tasks.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#888' }}>No tasks yet!</p>
        ) : (
          tasks.map((t) => (
            <li
              key={t.id}
              className={`task-item ${t.completed ? 'completed' : ''}`}
            >
              <span onClick={() => toggleCompletion(t.id)}>
                {t.text}
              </span>
              <button
                className="delete-button"
                onClick={() => handleDelete(t.id)}
              >
                ✕
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;
