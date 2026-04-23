import React from 'react';
import { HashRouter, Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import Projects from './pages/Projects';
import './index.css';

function App() {
  return (
    <HashRouter>
      <div className="app-container">
        <header className="navbar">
          <div className="nav-content">
            <h1 className="nav-logo">Manasa<span>.</span></h1>
            <nav className="nav-links">
              <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
                Profile
              </NavLink>
              <NavLink to="/projects" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
                Work & Projects
              </NavLink>
            </nav>
          </div>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>© 2026 S. Manasa Reddy. Built with React.</p>
        </footer>
      </div>
    </HashRouter>
  );
}

export default App;