import React from 'react';
import './App.css';

const App: React.FC = () => {
  return (
    <div className="app">
      <aside className="sidebar">
        <h2>Sidebar</h2>
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
        </ul>
      </aside>
      <main className="content">
        <h1>Welcome to the App</h1>
        <p>This is the main content area.</p>
      </main>
    </div>
  );
};

export default App;