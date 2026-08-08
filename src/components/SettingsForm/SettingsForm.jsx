import React, { useState, useEffect } from 'react'
import ProfileTab from './ProfileTab'
import SecurityTab from './SecurityTab'
import NotificationsTab from './NotificationsTab'
import PreferencesTab from './PreferencesTab'
import DeveloperTab from './DeveloperTab'
import {
  validateEmail,
  validateFullName,
  validateUsername,
  validateBio,
  validateNewPassword,
  validateConfirmPassword,
  validateWebhookUrl
} from '../../utils/validation'
import './SettingsForm.css'

const STORAGE_KEY = 'flyrank_app_settings'

const INITIAL_FORM_STATE = {
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  fullName: 'Alex Morgan',
  username: 'alex_morgan',
  email: 'alex.morgan@flyrank.io',
  bio: 'Lead Frontend Developer & UI enthusiast building high performance web applications.',
  location: 'San Francisco, CA',
  timezone: 'UTC-8',
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
  twoFactorEnabled: true,
  emailSecurityAlerts: true,
  emailProductUpdates: true,
  emailMarketing: false,
  digestFrequency: 'daily',
  pushBrowserAlerts: true,
  soundEnabled: true,
  theme: 'system',
  language: 'en',
  dateFormat: 'MM/DD/YYYY',
  compactMode: false,
  reducedMotion: false,
  apiKey: 'fr_live_8f9a2b4c1d6e7f8a9b0c1d2e3f4a5b6c',
  webhookUrl: 'https://api.flyrank.io/v1/webhooks',
  webhookEvents: ['user.created', 'payment.succeeded']
}

export default function SettingsForm() {
  const [savedBaseline, setSavedBaseline] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? { ...INITIAL_FORM_STATE, ...JSON.parse(stored) } : INITIAL_FORM_STATE
    } catch {
      return INITIAL_FORM_STATE
    }
  })

  const [values, setValues] = useState(savedBaseline)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [activeTab, setActiveTab] = useState('profile')
  const [toast, setToast] = useState(null)

  // Validate entire form whenever values change
  useEffect(() => {
    const newErrors = {}

    const nameErr = validateFullName(values.fullName)
    if (nameErr) newErrors.fullName = nameErr

    const userErr = validateUsername(values.username)
    if (userErr) newErrors.username = userErr

    const emailErr = validateEmail(values.email)
    if (emailErr) newErrors.email = emailErr

    const bioErr = validateBio(values.bio)
    if (bioErr) newErrors.bio = bioErr

    const passErr = validateNewPassword(values.newPassword)
    if (passErr) newErrors.newPassword = passErr

    const confirmErr = validateConfirmPassword(values.newPassword, values.confirmPassword)
    if (confirmErr) newErrors.confirmPassword = confirmErr

    const webhookErr = validateWebhookUrl(values.webhookUrl)
    if (webhookErr) newErrors.webhookUrl = webhookErr

    setErrors(newErrors)
  }, [values])

  // Sync theme setting with document element / root
  useEffect(() => {
    if (values.theme === 'dark') {
      document.documentElement.classList.add('dark-theme')
      document.documentElement.classList.remove('light-theme')
    } else if (values.theme === 'light') {
      document.documentElement.classList.add('light-theme')
      document.documentElement.classList.remove('dark-theme')
    } else {
      document.documentElement.classList.remove('dark-theme', 'light-theme')
    }
  }, [values.theme])

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 4000)
  }

  const handleChange = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }))
  }

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  const isDirty = JSON.stringify(values) !== JSON.stringify(savedBaseline)

  const tabErrorCounts = {
    profile: ['fullName', 'username', 'email', 'bio'].filter((f) => errors[f]).length,
    security: ['currentPassword', 'newPassword', 'confirmPassword'].filter((f) => errors[f]).length,
    notifications: 0,
    preferences: 0,
    developer: ['webhookUrl'].filter((f) => errors[f]).length
  }

  const handleSave = (e) => {
    if (e) e.preventDefault()

    // Touch all fields to surface any errors visually
    const allTouched = {
      fullName: true,
      username: true,
      email: true,
      bio: true,
      currentPassword: true,
      newPassword: true,
      confirmPassword: true,
      webhookUrl: true
    }
    setTouched(allTouched)

    if (Object.keys(errors).length > 0) {
      // Find first tab with error and switch to it
      if (tabErrorCounts.profile > 0) setActiveTab('profile')
      else if (tabErrorCounts.security > 0) setActiveTab('security')
      else if (tabErrorCounts.developer > 0) setActiveTab('developer')

      showToast('Please fix validation errors before saving.', 'error')
      return
    }

    try {
      // Don't persist temporary password fields in storage baseline
      const storageState = {
        ...values,
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(storageState))
      setSavedBaseline(storageState)
      setValues(storageState)
      setTouched({})
      showToast('Settings saved successfully!')
    } catch {
      showToast('Failed to save settings to local storage.', 'error')
    }
  }

  const handleDiscard = () => {
    setValues(savedBaseline)
    setTouched({})
    showToast('Unsaved changes discarded.', 'info')
  }

  return (
    <div className="settings-container">
      {/* Toast Notification */}
      {toast && (
        <div className="toast-container">
          <div className={`toast toast-${toast.type}`}>
            <span>{toast.type === 'success' ? '✓' : toast.type === 'error' ? '⚠️' : 'ℹ️'}</span>
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Header Banner */}
      <div className="settings-header-banner">
        <div>
          <h1 className="settings-title">Account Settings</h1>
          <p className="settings-description">
            Manage your personal profile, security preferences, integrations, and display options.
          </p>
        </div>
        <div className="header-status-badge">
          <span>●</span> All Systems Operational
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="settings-tabs-nav" role="tablist">
        {[
          { id: 'profile', label: 'Profile', icon: '👤' },
          { id: 'security', label: 'Security', icon: '🔒' },
          { id: 'notifications', label: 'Notifications', icon: '🔔' },
          { id: 'preferences', label: 'Preferences', icon: '⚙️' },
          { id: 'developer', label: 'Developer API', icon: '⚡' }
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span>{tab.label}</span>
            {tabErrorCounts[tab.id] > 0 && (
              <span className="tab-badge">{tabErrorCounts[tab.id]}</span>
            )}
          </button>
        ))}
      </div>

      {/* Active Tab Panel */}
      <form onSubmit={handleSave} noValidate>
        {activeTab === 'profile' && (
          <ProfileTab
            values={values}
            errors={errors}
            touched={touched}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        )}

        {activeTab === 'security' && (
          <SecurityTab
            values={values}
            errors={errors}
            touched={touched}
            onChange={handleChange}
            onBlur={handleBlur}
            onShowToast={showToast}
          />
        )}

        {activeTab === 'notifications' && (
          <NotificationsTab values={values} onChange={handleChange} />
        )}

        {activeTab === 'preferences' && (
          <PreferencesTab values={values} onChange={handleChange} />
        )}

        {activeTab === 'developer' && (
          <DeveloperTab
            values={values}
            errors={errors}
            touched={touched}
            onChange={handleChange}
            onBlur={handleBlur}
            onShowToast={showToast}
          />
        )}

        {/* Floating Unsaved Changes Banner */}
        {isDirty && (
          <div className="unsaved-banner">
            <div className="unsaved-content">
              <span className="unsaved-icon">⚠️</span>
              <span>You have unsaved changes!</span>
            </div>
            <div className="unsaved-actions">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleDiscard}
              >
                Discard
              </button>
              <button type="submit" className="btn btn-primary btn-sm">
                Save Changes
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  )
}
