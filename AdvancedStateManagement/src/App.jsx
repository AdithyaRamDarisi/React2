import { useState } from "react";

import { useAuth } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import TaskManager from "./components/TaskManager";
import ShoppingCart from "./components/ShoppingCart";

function App() {
  const { user, login } = useAuth();

  const [username, setUsername] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (username.trim()) {
      login(username.trim());
    }
  };

  if (!user) {
    return (
      <div className="login-screen">
        <div className="login-card">
          <div className="login-logo">S</div>

          <p className="eyebrow">STATE MANAGEMENT STUDIO</p>

          <h1>Welcome Back</h1>

          <p className="muted">
            Enter your name to access your workspace.
          </p>

          <form onSubmit={handleLogin}>
            <label>Your Name</label>

            <input
              type="text"
              placeholder="Enter your name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <button type="submit">
              Access Dashboard →
            </button>
          </form>

          <p className="login-footer">
            Powered by React Context API
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Navbar />

      <main className="main-content">
        <section className="welcome-section">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>

            <h1>
              Hello, {user.name} <span>👋</span>
            </h1>

            <p className="muted">
              Manage your tasks, products and application state.
            </p>
          </div>

          <div className="welcome-tag">
            ADVANCED REACT PROJECT
          </div>
        </section>

        <Dashboard />

        <div className="content-grid">
          <TaskManager />
          <ShoppingCart />
        </div>

        <footer className="footer">
          <p>
            StateFlow © 2026 | Built with React & Redux Toolkit
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;