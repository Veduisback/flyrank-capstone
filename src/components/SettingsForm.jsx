import { useState } from 'react'
import './SettingsForm.css'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function SettingsForm({ initialValues = {}, onSubmit }) {
  const [formData, setFormData] = useState({
    displayName: initialValues.displayName ?? '',
    email: initialValues.email ?? '',
    theme: initialValues.theme ?? 'system',
  })

  const [errors, setErrors] = useState({})
  const [successMessage, setSuccessMessage] = useState('')
  const [touched, setTouched] = useState({})

  const validateField = (name, value) => {
    let error = ''

    if (name === 'displayName') {
      const trimmed = value.trim()
      if (!trimmed) {
        error = 'Display name is required'
      } else if (trimmed.length < 2) {
        error = 'Display name must be at least 2 characters'
      } else if (trimmed.length > 50) {
        error = 'Display name must not exceed 50 characters'
      }
    }

    if (name === 'email') {
      const trimmed = value.trim()
      if (!trimmed) {
        error = 'Email address is required'
      } else if (!EMAIL_REGEX.test(trimmed)) {
        error = 'Please enter a valid email address'
      }
    }

    if (name === 'theme') {
      if (!value) {
        error = 'Theme preference is required'
      }
    }

    return error
  }

  const validateForm = () => {
    const newErrors = {}
    const displayNameError = validateField('displayName', formData.displayName)
    if (displayNameError) newErrors.displayName = displayNameError

    const emailError = validateField('email', formData.email)
    if (emailError) newErrors.email = emailError

    const themeError = validateField('theme', formData.theme)
    if (themeError) newErrors.theme = themeError

    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setSuccessMessage('')

    if (touched[name]) {
      const error = validateField(name, value)
      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }))
    }
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    const error = validateField(name, value)
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    setTouched({
      displayName: true,
      email: true,
      theme: true,
    })

    const validationErrors = validateForm()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setSuccessMessage('')
      return
    }

    const cleanedData = {
      displayName: formData.displayName.trim(),
      email: formData.email.trim(),
      theme: formData.theme,
    }

    setSuccessMessage('Settings saved successfully!')
    if (typeof onSubmit === 'function') {
      onSubmit(cleanedData)
    }
  }

  return (
    <form className="settings-form" onSubmit={handleSubmit} noValidate>
      <h2>User Settings</h2>

      {successMessage && (
        <div className="form-alert success-alert" role="status" aria-live="polite">
          <span className="alert-icon" aria-hidden="true">✓</span>
          <span>{successMessage}</span>
        </div>
      )}

      <div className={`form-group ${errors.displayName ? 'has-error' : ''}`}>
        <label htmlFor="displayName">
          Display Name <span className="required-asterisk" aria-hidden="true">*</span>
        </label>
        <input
          id="displayName"
          name="displayName"
          type="text"
          value={formData.displayName}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={errors.displayName ? 'true' : 'false'}
          aria-describedby={errors.displayName ? 'displayName-error' : undefined}
          placeholder="Enter display name"
          required
        />
        {errors.displayName && (
          <div id="displayName-error" className="error-message" role="alert">
            <span className="error-icon" aria-hidden="true">⚠</span>
            <span>{errors.displayName}</span>
          </div>
        )}
      </div>

      <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
        <label htmlFor="email">
          Email Address <span className="required-asterisk" aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? 'email-error' : undefined}
          placeholder="name@example.com"
          required
        />
        {errors.email && (
          <div id="email-error" className="error-message" role="alert">
            <span className="error-icon" aria-hidden="true">⚠</span>
            <span>{errors.email}</span>
          </div>
        )}
      </div>

      <div className={`form-group ${errors.theme ? 'has-error' : ''}`}>
        <label htmlFor="theme">
          Theme Preference <span className="required-asterisk" aria-hidden="true">*</span>
        </label>
        <select
          id="theme"
          name="theme"
          value={formData.theme}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={errors.theme ? 'true' : 'false'}
          aria-describedby={errors.theme ? 'theme-error' : undefined}
          required
        >
          <option value="system">System</option>
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
        {errors.theme && (
          <div id="theme-error" className="error-message" role="alert">
            <span className="error-icon" aria-hidden="true">⚠</span>
            <span>{errors.theme}</span>
          </div>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" className="submit-button">
          Save Settings
        </button>
      </div>
    </form>
  )
}
