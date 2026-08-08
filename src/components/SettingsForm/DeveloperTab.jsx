import React, { useState } from 'react'

export default function DeveloperTab({ values, errors, touched, onChange, onBlur, onShowToast }) {
  const [showApiKey, setShowApiKey] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopyKey = () => {
    if (values.apiKey) {
      navigator.clipboard.writeText(values.apiKey)
      setCopied(true)
      onShowToast('API Key copied to clipboard!', 'success')
      setTimeout(() => setCopied(false), 2500)
    }
  }

  const handleRegenerateKey = () => {
    const newKey = 'fr_live_' + Array.from({ length: 32 }, () => Math.floor(Math.random() * 36).toString(36)).join('')
    onChange('apiKey', newKey)
    onShowToast('New API Key generated successfully.', 'info')
  }

  return (
    <div className="tab-pane">
      <div className="section-header">
        <h3 className="section-title">Developer & API Settings</h3>
        <p className="section-subtitle">
          Manage application keys, access tokens, and webhook destinations for integrations.
        </p>
      </div>

      {/* API Key Management */}
      <div className="card-section">
        <h4 className="card-subtitle">API Access Token</h4>
        <p className="hint-text">
          Use this key to authenticate requests with the REST & GraphQL API. Keep it secret!
        </p>

        <div className="form-group">
          <label className="form-label">Production API Key</label>
          <div className="input-wrapper">
            <input
              type={showApiKey ? 'text' : 'password'}
              className="form-control font-mono"
              value={values.apiKey || 'fr_live_8f9a2b4c1d6e7f8a9b0c1d2e3f4a5b6c'}
              readOnly
            />
            <button
              type="button"
              className="btn btn-secondary btn-sm input-action-btn"
              onClick={() => setShowApiKey(!showApiKey)}
            >
              {showApiKey ? 'Hide' : 'Reveal'}
            </button>
            <button
              type="button"
              className={`btn btn-sm input-action-btn ${copied ? 'btn-success' : 'btn-secondary'}`}
              onClick={handleCopyKey}
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        <div className="action-row">
          <button
            type="button"
            className="btn btn-outline-warning btn-sm"
            onClick={handleRegenerateKey}
          >
            Regenerate Secret Key
          </button>
        </div>
      </div>

      {/* Webhook Configuration */}
      <div className="card-section">
        <h4 className="card-subtitle">Webhook Destination</h4>

        <div className={`form-group ${touched.webhookUrl && errors.webhookUrl ? 'has-error' : ''}`}>
          <label htmlFor="webhookUrl" className="form-label">
            Endpoint URL
          </label>
          <div className="input-wrapper">
            <input
              id="webhookUrl"
              name="webhookUrl"
              type="url"
              className="form-control"
              placeholder="https://api.yourdomain.com/webhooks/flyrank"
              value={values.webhookUrl || ''}
              onChange={(e) => onChange('webhookUrl', e.target.value)}
              onBlur={() => onBlur('webhookUrl')}
            />
            {touched.webhookUrl && !errors.webhookUrl && values.webhookUrl && (
              <span className="valid-icon">✓</span>
            )}
          </div>
          {touched.webhookUrl && errors.webhookUrl ? (
            <div className="error-message">{errors.webhookUrl}</div>
          ) : (
            <span className="form-text-muted">
              We will send POST requests with JSON payloads to this HTTP endpoint upon triggered events.
            </span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">Trigger Events</label>
          <div className="checkbox-grid">
            {[
              { id: 'user.created', label: 'User Registration (user.created)' },
              { id: 'payment.succeeded', label: 'Payment Success (payment.succeeded)' },
              { id: 'security.alert', label: 'Security Alerts (security.alert)' },
              { id: 'system.update', label: 'System Updates (system.update)' }
            ].map((eventItem) => {
              const currentEvents = values.webhookEvents || []
              const isChecked = currentEvents.includes(eventItem.id)
              return (
                <label key={eventItem.id} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={(e) => {
                      const updated = e.target.checked
                        ? [...currentEvents, eventItem.id]
                        : currentEvents.filter((ev) => ev !== eventItem.id)
                      onChange('webhookEvents', updated)
                    }}
                  />
                  <span>{eventItem.label}</span>
                </label>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
