import { useState } from 'react'
import './SettingsForm.css'

const DEFAULT_SETTINGS = {
  displayName: '',
  email: '',
  defaultModel: 'gpt-4o',
  temperature: 0.7,
  maxTokens: 2048,
  autoSave: true,
  showDiffHighlights: true,
}

const MODEL_OPTIONS = [
  { value: 'gpt-4o', label: 'GPT-4o' },
  { value: 'gpt-4o-mini', label: 'GPT-4o Mini' },
  { value: 'claude-sonnet', label: 'Claude Sonnet' },
  { value: 'claude-haiku', label: 'Claude Haiku' },
]

function loadSettings() {
  try {
    const stored = localStorage.getItem('prompt-comparison-settings')
    return stored ? { ...DEFAULT_SETTINGS, ...JSON.parse(stored) } : DEFAULT_SETTINGS
  } catch {
    return DEFAULT_SETTINGS
  }
}

function SettingsForm() {
  const [settings, setSettings] = useState(loadSettings)
  const [saved, setSaved] = useState(false)
  const [errors, setErrors] = useState({})

  function updateField(field, value) {
    setSettings((prev) => ({ ...prev, [field]: value }))
    setSaved(false)
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  function validate() {
    const nextErrors = {}

    if (settings.displayName.trim().length === 0) {
      nextErrors.displayName = 'Display name is required.'
    }

    if (settings.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.email)) {
      nextErrors.email = 'Enter a valid email address.'
    }

    if (settings.maxTokens < 256 || settings.maxTokens > 128000) {
      nextErrors.maxTokens = 'Max tokens must be between 256 and 128,000.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!validate()) return

    localStorage.setItem('prompt-comparison-settings', JSON.stringify(settings))
    setSaved(true)
  }

  function handleReset() {
    setSettings(DEFAULT_SETTINGS)
    setErrors({})
    setSaved(false)
    localStorage.removeItem('prompt-comparison-settings')
  }

  return (
    <form className="settings-form" onSubmit={handleSubmit} noValidate>
      <header className="settings-form__header">
        <h1>Settings</h1>
        <p>Configure your prompt comparison preferences.</p>
      </header>

      <fieldset className="settings-form__section">
        <legend>Profile</legend>

        <label className="settings-form__field">
          <span>Display name</span>
          <input
            type="text"
            value={settings.displayName}
            onChange={(event) => updateField('displayName', event.target.value)}
            placeholder="Your name"
            aria-invalid={Boolean(errors.displayName)}
            aria-describedby={errors.displayName ? 'displayName-error' : undefined}
          />
          {errors.displayName && (
            <span id="displayName-error" className="settings-form__error" role="alert">
              {errors.displayName}
            </span>
          )}
        </label>

        <label className="settings-form__field">
          <span>Email</span>
          <input
            type="email"
            value={settings.email}
            onChange={(event) => updateField('email', event.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <span id="email-error" className="settings-form__error" role="alert">
              {errors.email}
            </span>
          )}
        </label>
      </fieldset>

      <fieldset className="settings-form__section">
        <legend>Comparison defaults</legend>

        <label className="settings-form__field">
          <span>Default model</span>
          <select
            value={settings.defaultModel}
            onChange={(event) => updateField('defaultModel', event.target.value)}
          >
            {MODEL_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="settings-form__field">
          <span>
            Temperature <output>{settings.temperature.toFixed(1)}</output>
          </span>
          <input
            type="range"
            min="0"
            max="2"
            step="0.1"
            value={settings.temperature}
            onChange={(event) =>
              updateField('temperature', Number.parseFloat(event.target.value))
            }
          />
        </label>

        <label className="settings-form__field">
          <span>Max tokens</span>
          <input
            type="number"
            min="256"
            max="128000"
            step="256"
            value={settings.maxTokens}
            onChange={(event) =>
              updateField('maxTokens', Number.parseInt(event.target.value, 10) || 0)
            }
            aria-invalid={Boolean(errors.maxTokens)}
            aria-describedby={errors.maxTokens ? 'maxTokens-error' : undefined}
          />
          {errors.maxTokens && (
            <span id="maxTokens-error" className="settings-form__error" role="alert">
              {errors.maxTokens}
            </span>
          )}
        </label>
      </fieldset>

      <fieldset className="settings-form__section">
        <legend>Preferences</legend>

        <label className="settings-form__checkbox">
          <input
            type="checkbox"
            checked={settings.autoSave}
            onChange={(event) => updateField('autoSave', event.target.checked)}
          />
          <span>Auto-save comparison results</span>
        </label>

        <label className="settings-form__checkbox">
          <input
            type="checkbox"
            checked={settings.showDiffHighlights}
            onChange={(event) => updateField('showDiffHighlights', event.target.checked)}
          />
          <span>Show diff highlights</span>
        </label>
      </fieldset>

      <div className="settings-form__actions">
        <button type="submit" className="settings-form__button settings-form__button--primary">
          Save settings
        </button>
        <button
          type="button"
          className="settings-form__button settings-form__button--secondary"
          onClick={handleReset}
        >
          Reset to defaults
        </button>
      </div>

      {saved && (
        <p className="settings-form__success" role="status">
          Settings saved successfully.
        </p>
      )}
    </form>
  )
}

export default SettingsForm
