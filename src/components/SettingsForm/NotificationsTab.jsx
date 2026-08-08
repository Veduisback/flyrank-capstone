import React from 'react'

export default function NotificationsTab({ values, onChange }) {
  return (
    <div className="tab-pane">
      <div className="section-header">
        <h3 className="section-title">Notification Preferences</h3>
        <p className="section-subtitle">
          Choose how and when you want to receive alerts, updates, and communications.
        </p>
      </div>

      {/* Email Notifications */}
      <div className="card-section">
        <h4 className="card-subtitle">Email Notifications</h4>

        <div className="toggle-row">
          <div className="toggle-info">
            <span className="toggle-title">Security & Account Alerts</span>
            <span className="toggle-description">
              Receive alerts for critical security events, unusual logins, and password resets.
            </span>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={values.emailSecurityAlerts !== false}
              onChange={(e) => onChange('emailSecurityAlerts', e.target.checked)}
            />
            <span className="slider round" />
          </label>
        </div>

        <div className="toggle-row">
          <div className="toggle-info">
            <span className="toggle-title">Product Updates & Features</span>
            <span className="toggle-description">
              Get notified about major new features, releases, and product roadmap updates.
            </span>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={!!values.emailProductUpdates}
              onChange={(e) => onChange('emailProductUpdates', e.target.checked)}
            />
            <span className="slider round" />
          </label>
        </div>

        <div className="toggle-row">
          <div className="toggle-info">
            <span className="toggle-title">Marketing & Educational Tips</span>
            <span className="toggle-description">
              Weekly productivity tips, tutorials, and promotional offers.
            </span>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={!!values.emailMarketing}
              onChange={(e) => onChange('emailMarketing', e.target.checked)}
            />
            <span className="slider round" />
          </label>
        </div>
      </div>

      {/* Notification Frequency */}
      <div className="card-section">
        <h4 className="card-subtitle">Email Digest Frequency</h4>
        <div className="radio-group-cards">
          {[
            { id: 'realtime', label: 'Real-time', desc: 'Receive emails as events happen immediately.' },
            { id: 'daily', label: 'Daily Digest', desc: 'A consolidated summary once per day at 9:00 AM.' },
            { id: 'weekly', label: 'Weekly Summary', desc: 'A single summary report delivered every Monday.' },
            { id: 'never', label: 'Off', desc: 'Do not send recurring email digests.' }
          ].map((item) => (
            <label
              key={item.id}
              className={`radio-card ${values.digestFrequency === item.id ? 'selected' : ''}`}
            >
              <input
                type="radio"
                name="digestFrequency"
                value={item.id}
                checked={values.digestFrequency === item.id}
                onChange={(e) => onChange('digestFrequency', e.target.value)}
              />
              <div className="radio-card-content">
                <span className="radio-card-title">{item.label}</span>
                <span className="radio-card-desc">{item.desc}</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Push & In-App Notifications */}
      <div className="card-section">
        <h4 className="card-subtitle">Desktop & In-App Alerts</h4>

        <div className="toggle-row">
          <div className="toggle-info">
            <span className="toggle-title">Browser Desktop Notifications</span>
            <span className="toggle-description">
              Allow browser push notifications for real-time messages and updates.
            </span>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={!!values.pushBrowserAlerts}
              onChange={(e) => onChange('pushBrowserAlerts', e.target.checked)}
            />
            <span className="slider round" />
          </label>
        </div>

        <div className="toggle-row">
          <div className="toggle-info">
            <span className="toggle-title">Sound Effects</span>
            <span className="toggle-description">
              Play a soft chime sound when receiving new notifications in-app.
            </span>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={!!values.soundEnabled}
              onChange={(e) => onChange('soundEnabled', e.target.checked)}
            />
            <span className="slider round" />
          </label>
        </div>
      </div>
    </div>
  )
}
