import React, { useState } from 'react'
import { getPasswordStrength } from '../../utils/validation'

export default function SecurityTab({ values, errors, touched, onChange, onBlur, onShowToast }) {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const passwordStrength = getPasswordStrength(values.newPassword)

  const handleRevokeSessions = () => {
    onShowToast('All other active sessions have been revoked.', 'success')
  }

  return (
    <div className="tab-pane">
      <div className="section-header">
        <h3 className="section-title">Account Security</h3>
        <p className="section-subtitle">
          Manage your password, authentication options, and active device sessions.
        </p>
      </div>

      {/* Change Password Section */}
      <div className="card-section">
        <h4 className="card-subtitle">Change Password</h4>

        {/* Current Password */}
        <div className={`form-group ${touched.currentPassword && errors.currentPassword ? 'has-error' : ''}`}>
          <label htmlFor="currentPassword" className="form-label">
            Current Password
          </label>
          <div className="input-wrapper">
            <input
              id="currentPassword"
              name="currentPassword"
              type={showCurrentPassword ? 'text' : 'password'}
              className="form-control"
              placeholder="••••••••••••"
              value={values.currentPassword || ''}
              onChange={(e) => onChange('currentPassword', e.target.value)}
              onBlur={() => onBlur('currentPassword')}
            />
            <button
              type="button"
              className="toggle-password-btn"
              onClick={() => setShowCurrentPassword(!showCurrentPassword)}
              tabIndex="-1"
            >
              {showCurrentPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          {touched.currentPassword && errors.currentPassword && (
            <div className="error-message">{errors.currentPassword}</div>
          )}
        </div>

        {/* New Password */}
        <div className={`form-group ${touched.newPassword && errors.newPassword ? 'has-error' : ''}`}>
          <label htmlFor="newPassword" className="form-label">
            New Password
          </label>
          <div className="input-wrapper">
            <input
              id="newPassword"
              name="newPassword"
              type={showNewPassword ? 'text' : 'password'}
              className="form-control"
              placeholder="Min 8 characters, uppercase, number & symbol"
              value={values.newPassword || ''}
              onChange={(e) => onChange('newPassword', e.target.value)}
              onBlur={() => onBlur('newPassword')}
            />
            <button
              type="button"
              className="toggle-password-btn"
              onClick={() => setShowNewPassword(!showNewPassword)}
              tabIndex="-1"
            >
              {showNewPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          {/* Password Strength Meter */}
          {values.newPassword && (
            <div className="strength-meter">
              <div className="strength-bar-bg">
                <div
                  className="strength-bar-fill"
                  style={{
                    width: `${(passwordStrength.score / 4) * 100}%`,
                    backgroundColor: passwordStrength.color
                  }}
                />
              </div>
              <span className="strength-label" style={{ color: passwordStrength.color }}>
                Strength: <strong>{passwordStrength.label}</strong>
              </span>
            </div>
          )}

          {touched.newPassword && errors.newPassword && (
            <div className="error-message">{errors.newPassword}</div>
          )}
        </div>

        {/* Confirm New Password */}
        <div className={`form-group ${touched.confirmPassword && errors.confirmPassword ? 'has-error' : ''}`}>
          <label htmlFor="confirmPassword" className="form-label">
            Confirm New Password
          </label>
          <div className="input-wrapper">
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              className="form-control"
              placeholder="Re-enter new password"
              value={values.confirmPassword || ''}
              onChange={(e) => onChange('confirmPassword', e.target.value)}
              onBlur={() => onBlur('confirmPassword')}
            />
            <button
              type="button"
              className="toggle-password-btn"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              tabIndex="-1"
            >
              {showConfirmPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          {touched.confirmPassword && errors.confirmPassword && (
            <div className="error-message">{errors.confirmPassword}</div>
          )}
        </div>
      </div>

      {/* Two-Factor Authentication */}
      <div className="card-section">
        <div className="toggle-row">
          <div className="toggle-info">
            <span className="toggle-title">Two-Factor Authentication (2FA)</span>
            <span className="toggle-description">
              Add an extra layer of security using an authenticator app (Google Authenticator, Authy, etc.).
            </span>
          </div>
          <label className="switch">
            <input
              type="checkbox"
              checked={!!values.twoFactorEnabled}
              onChange={(e) => onChange('twoFactorEnabled', e.target.checked)}
            />
            <span className="slider round" />
          </label>
        </div>

        {values.twoFactorEnabled && (
          <div className="two-factor-box">
            <div className="badge badge-success">✓ 2FA Protection Active</div>
            <p className="hint-text">
              Your account is currently protected with time-based one-time passwords (TOTP).
            </p>
          </div>
        )}
      </div>

      {/* Active Sessions */}
      <div className="card-section">
        <div className="section-title-row">
          <h4 className="card-subtitle">Active Sessions</h4>
          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={handleRevokeSessions}
          >
            Revoke All Other Sessions
          </button>
        </div>

        <div className="sessions-list">
          <div className="session-item current">
            <div className="session-icon">💻</div>
            <div className="session-details">
              <span className="session-device">Windows PC - Chrome Browser</span>
              <span className="session-meta">San Francisco, USA • Active now (This device)</span>
            </div>
            <span className="badge badge-primary">Current Session</span>
          </div>

          <div className="session-item">
            <div className="session-icon">📱</div>
            <div className="session-details">
              <span className="session-device">iPhone 15 Pro - iOS App</span>
              <span className="session-meta">New York, USA • Last active 2 hours ago</span>
            </div>
            <button
              type="button"
              className="btn btn-text-danger"
              onClick={() => onShowToast('iPhone session revoked.', 'info')}
            >
              Revoke
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
