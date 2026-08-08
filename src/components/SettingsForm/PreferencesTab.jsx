import React from 'react'

export default function PreferencesTab({ values, onChange }) {
  return (
    <div className="tab-pane">
      <div className="section-header">
        <h3 className="section-title">App Preferences & Display</h3>
        <p className="section-subtitle">
          Customize how the application looks, feels, and formats information.
        </p>
      </div>

      {/* Theme Selection */}
      <div className="card-section">
        <h4 className="card-subtitle">Appearance Theme</h4>
        <div className="theme-grid">
          {[
            { id: 'system', label: 'System Default', icon: '💻', desc: 'Match operating system setting' },
            { id: 'light', label: 'Light Mode', icon: '☀️', desc: 'Clean bright light background' },
            { id: 'dark', label: 'Dark Mode', icon: '🌙', desc: 'Sleek dark high contrast background' }
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              className={`theme-card ${values.theme === t.id ? 'active' : ''}`}
              onClick={() => onChange('theme', t.id)}
            >
              <div className="theme-icon">{t.icon}</div>
              <div className="theme-details">
                <span className="theme-title">{t.label}</span>
                <span className="theme-desc">{t.desc}</span>
              </div>
              {values.theme === t.id && <span className="theme-check">✓</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Localization */}
      <div className="card-section">
        <h4 className="card-subtitle">Language & Region</h4>
        <div className="form-row two-col">
          <div className="form-group">
            <label htmlFor="language" className="form-label">
              Display Language
            </label>
            <select
              id="language"
              name="language"
              className="form-control select"
              value={values.language || 'en'}
              onChange={(e) => onChange('language', e.target.value)}
            >
              <option value="en">English (US)</option>
              <option value="en-gb">English (UK)</option>
              <option value="es">Español (Spanish)</option>
              <option value="fr">Français (French)</option>
              <option value="de">Deutsch (German)</option>
              <option value="ja">日本語 (Japanese)</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="dateFormat" className="form-label">
              Date Format
            </label>
            <select
              id="dateFormat"
              name="dateFormat"
              className="form-control select"
              value={values.dateFormat || 'MM/DD/YYYY'}
              onChange={(e) => onChange('dateFormat', e.target.value)}
            >
              <option value="MM/DD/YYYY">MM/DD/YYYY (12/31/2026)</option>
              <option value="DD/MM/YYYY">DD/MM/YYYY (31/12/2026)</option>
              <option value="YYYY-MM-DD">YYYY-MM-DD (2026-12-31)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Layout & Accessibility */}
      <div className="card-section">
        <h4 className="card-subtitle">Interface & Layout</h4>

        <div className="toggle-row">
          <div className="toggle-info">
            <span className="toggle-title">Compact View Density</span>
            <span className="toggle-description">
              Reduce padding and font sizing to fit more data on screen.
            </span>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={!!values.compactMode}
              onChange={(e) => onChange('compactMode', e.target.checked)}
            />
            <span className="slider round" />
          </label>
        </div>

        <div className="toggle-row">
          <div className="toggle-info">
            <span className="toggle-title">Reduce Motion</span>
            <span className="toggle-description">
              Minimize animations and visual transition effects across the UI.
            </span>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={!!values.reducedMotion}
              onChange={(e) => onChange('reducedMotion', e.target.checked)}
            />
            <span className="slider round" />
          </label>
        </div>
      </div>
    </div>
  )
}
