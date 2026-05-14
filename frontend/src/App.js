import React from 'react';
import TaskList from './components/TaskList';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Task-Flow</h1>
        <p>Simple, weightless task management</p>
      </header>
      <main>
        <TaskList />
      </main>
    </div>
  );
}

export default App;
