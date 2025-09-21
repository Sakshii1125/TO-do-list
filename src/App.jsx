import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  const addTask = () => {
    if (newTask.trim() !== '') {
      const newTaskObj = {
        id: tasks.length + 1,
        text: newTask,
        completed: false
      };
      setTasks([...tasks, newTaskObj]);
      setNewTask('');
    }
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div className="App">
      <div className="container">
        <h1>My To-Do List</h1>
        
        <div className="input-section">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter a new task..."
            className="task-input"
          />
          <button onClick={addTask} className="add-btn">Add Task</button>
        </div>
        
        <div className="tasks-container">
          {tasks.length === 0 ? (
            <p className="no-tasks">No tasks yet. Add a task to get started!</p>
          ) : (
            tasks.map(task => (
              <div 
                key={task.id} 
                className={`task-card ${task.completed ? 'completed' : ''}`}
              >
                <div className="task-info">
                  <span className="task-id">#{task.id}</span>
                  <span className="task-text">{task.text}</span>
                </div>
                <div className="task-actions">
                  <button 
                    onClick={() => toggleComplete(task.id)} 
                    className={`status-btn ${task.completed ? 'completed' : ''}`}
                  >
                    {task.completed ? 'Completed' : 'Pending'}
                  </button>
                  <button 
                    onClick={() => deleteTask(task.id)} 
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;