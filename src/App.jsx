import React, { useState } from 'react'
import SettingsForm from './components/SettingsForm/SettingsForm'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

export default function App() {
  const [activeView, setActiveView] = useState('settings')

  return (
    <div className="app-layout">
      {/* Top Navbar */}
      <header className="app-navbar">
        <div className="navbar-brand">
          <div className="logo-stack">
            <img src={viteLogo} className="logo vite-logo" alt="Vite logo" />
            <img src={reactLogo} className="logo react-logo" alt="React logo" />
          </div>
          <span className="brand-name">FlyRank</span>
          <span className="brand-tag">v2.4</span>
        </div>

        <nav className="navbar-links">
          <button
            type="button"
            className={`nav-link ${activeView === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveView('dashboard')}
          >
            Dashboard
          </button>
          <button
            type="button"
            className={`nav-link ${activeView === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveView('settings')}
          >
            Settings
          </button>
        </nav>

        <div className="navbar-user">
          <span className="user-name">Alex Morgan</span>
          <div className="user-avatar-small">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
              alt="Alex Morgan"
            />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="app-main-content">
        {activeView === 'settings' ? (
          <SettingsForm />
        ) : (
          <div className="dashboard-placeholder">
            <h2>Welcome to FlyRank Dashboard</h2>
            <p>Select Settings in the navigation bar above to configure your app preferences.</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setActiveView('settings')}
              style={{ marginTop: '16px' }}
            >
              Go to Settings Form
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
