import React from 'react'

const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80'
]

export default function ProfileTab({ values, errors, touched, onChange, onBlur }) {
  const handleAvatarSelect = (url) => {
    onChange('avatar', url)
  }

  const handleFileUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        onChange('avatar', reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const bioLength = values.bio ? values.bio.length : 0

  return (
    <div className="tab-pane">
      <div className="section-header">
        <h3 className="section-title">Personal Profile</h3>
        <p className="section-subtitle">
          Update your public profile information, avatar, and personal details.
        </p>
      </div>

      {/* Avatar Section */}
      <div className="form-group avatar-picker-group">
        <label className="form-label">Profile Picture</label>
        <div className="avatar-picker-container">
          <div className="avatar-preview-wrapper">
            <img
              src={values.avatar || PRESET_AVATARS[0]}
              alt="Avatar preview"
              className="avatar-preview-img"
            />
          </div>
          <div className="avatar-controls">
            <div className="avatar-presets">
              <span className="presets-label">Choose preset avatar:</span>
              <div className="preset-list">
                {PRESET_AVATARS.map((url, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`preset-btn ${values.avatar === url ? 'active' : ''}`}
                    onClick={() => handleAvatarSelect(url)}
                    aria-label={`Select avatar ${idx + 1}`}
                  >
                    <img src={url} alt={`Preset ${idx + 1}`} />
                  </button>
                ))}
              </div>
            </div>
            <div className="avatar-upload-row">
              <label htmlFor="avatar-file-input" className="btn btn-secondary upload-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                Upload Image
              </label>
              <input
                id="avatar-file-input"
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />
              <span className="file-hint">JPG, PNG or GIF. Max size 2MB.</span>
            </div>
          </div>
        </div>
      </div>

      <div className="form-row two-col">
        {/* Full Name */}
        <div className={`form-group ${touched.fullName && errors.fullName ? 'has-error' : ''}`}>
          <label htmlFor="fullName" className="form-label required">
            Full Name
          </label>
          <div className="input-wrapper">
            <input
              id="fullName"
              name="fullName"
              type="text"
              className="form-control"
              placeholder="e.g. Alex Morgan"
              value={values.fullName || ''}
              onChange={(e) => onChange('fullName', e.target.value)}
              onBlur={() => onBlur('fullName')}
            />
            {touched.fullName && !errors.fullName && values.fullName && (
              <span className="valid-icon">✓</span>
            )}
          </div>
          {touched.fullName && errors.fullName && (
            <div className="error-message">{errors.fullName}</div>
          )}
        </div>

        {/* Username */}
        <div className={`form-group ${touched.username && errors.username ? 'has-error' : ''}`}>
          <label htmlFor="username" className="form-label required">
            Username
          </label>
          <div className="input-wrapper">
            <span className="input-prefix">@</span>
            <input
              id="username"
              name="username"
              type="text"
              className="form-control prefixed"
              placeholder="alex_morgan"
              value={values.username || ''}
              onChange={(e) => onChange('username', e.target.value)}
              onBlur={() => onBlur('username')}
            />
            {touched.username && !errors.username && values.username && (
              <span className="valid-icon">✓</span>
            )}
          </div>
          {touched.username && errors.username && (
            <div className="error-message">{errors.username}</div>
          )}
        </div>
      </div>

      {/* Email */}
      <div className={`form-group ${touched.email && errors.email ? 'has-error' : ''}`}>
        <label htmlFor="email" className="form-label required">
          Email Address
        </label>
        <div className="input-wrapper">
          <input
            id="email"
            name="email"
            type="email"
            className="form-control"
            placeholder="alex.morgan@example.com"
            value={values.email || ''}
            onChange={(e) => onChange('email', e.target.value)}
            onBlur={() => onBlur('email')}
          />
          {touched.email && !errors.email && values.email && (
            <span className="valid-icon">✓</span>
          )}
        </div>
        {touched.email && errors.email ? (
          <div className="error-message">{errors.email}</div>
        ) : (
          <span className="form-text-muted">
            We will never share your email address with third parties.
          </span>
        )}
      </div>

      {/* Bio */}
      <div className={`form-group ${touched.bio && errors.bio ? 'has-error' : ''}`}>
        <div className="label-with-counter">
          <label htmlFor="bio" className="form-label">
            Bio
          </label>
          <span className={`char-counter ${bioLength > 250 ? 'over-limit' : ''}`}>
            {bioLength}/250
          </span>
        </div>
        <textarea
          id="bio"
          name="bio"
          className="form-control textarea"
          rows="3"
          placeholder="Tell us a little bit about yourself..."
          value={values.bio || ''}
          onChange={(e) => onChange('bio', e.target.value)}
          onBlur={() => onBlur('bio')}
        />
        {touched.bio && errors.bio && (
          <div className="error-message">{errors.bio}</div>
        )}
      </div>

      {/* Location & Timezone */}
      <div className="form-row two-col">
        <div className="form-group">
          <label htmlFor="location" className="form-label">
            Location
          </label>
          <input
            id="location"
            name="location"
            type="text"
            className="form-control"
            placeholder="San Francisco, CA"
            value={values.location || ''}
            onChange={(e) => onChange('location', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="timezone" className="form-label">
            Timezone
          </label>
          <select
            id="timezone"
            name="timezone"
            className="form-control select"
            value={values.timezone || 'UTC-8'}
            onChange={(e) => onChange('timezone', e.target.value)}
          >
            <option value="UTC-12">(UTC-12:00) International Date Line West</option>
            <option value="UTC-8">(UTC-08:00) Pacific Time (US & Canada)</option>
            <option value="UTC-5">(UTC-05:00) Eastern Time (US & Canada)</option>
            <option value="UTC+0">(UTC+00:00) Greenwich Mean Time / London</option>
            <option value="UTC+1">(UTC+01:00) Central European Time / Paris</option>
            <option value="UTC+5.5">(UTC+05:30) Indian Standard Time / New Delhi</option>
            <option value="UTC+8">(UTC+08:00) Singapore / Beijing</option>
            <option value="UTC+9">(UTC+09:00) Tokyo / Seoul</option>
          </select>
        </div>
      </div>
    </div>
  )
}
