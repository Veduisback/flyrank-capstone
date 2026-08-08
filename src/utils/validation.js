/**
 * Validation utility functions for the Settings Form
 */

export const validateEmail = (email) => {
  if (!email || !email.trim()) {
    return 'Email address is required.'
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email.trim())) {
    return 'Please enter a valid email address.'
  }
  return null
}

export const validateFullName = (name) => {
  if (!name || !name.trim()) {
    return 'Full name is required.'
  }
  if (name.trim().length < 2) {
    return 'Name must be at least 2 characters.'
  }
  if (name.trim().length > 60) {
    return 'Name cannot exceed 60 characters.'
  }
  return null
}

export const validateUsername = (username) => {
  if (!username || !username.trim()) {
    return 'Username is required.'
  }
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/
  if (!usernameRegex.test(username.trim())) {
    return 'Username must be 3-20 characters long and contain only letters, numbers, or underscores.'
  }
  return null
}

export const validateBio = (bio) => {
  if (bio && bio.length > 250) {
    return 'Bio cannot exceed 250 characters.'
  }
  return null
}

export const getPasswordStrength = (password) => {
  if (!password) return { score: 0, label: 'Empty', color: '#6b7280' }
  
  let score = 0
  if (password.length >= 8) score += 1
  if (/[A-Z]/.test(password)) score += 1
  if (/[0-9]/.test(password)) score += 1
  if (/[^A-Za-z0-9]/.test(password)) score += 1

  switch (score) {
    case 1:
      return { score, label: 'Weak', color: '#ef4444' }
    case 2:
      return { score, label: 'Fair', color: '#f59e0b' }
    case 3:
      return { score, label: 'Good', color: '#3b82f6' }
    case 4:
      return { score, label: 'Strong', color: '#10b981' }
    default:
      return { score: 0, label: 'Very Weak', color: '#ef4444' }
  }
}

export const validateNewPassword = (password) => {
  if (!password) return null // Optional if not changing password
  if (password.length < 8) {
    return 'Password must be at least 8 characters long.'
  }
  if (!/[A-Z]/.test(password)) {
    return 'Password must contain at least one uppercase letter.'
  }
  if (!/[0-9]/.test(password)) {
    return 'Password must contain at least one number.'
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    return 'Password must contain at least one special character.'
  }
  return null
}

export const validateConfirmPassword = (password, confirmPassword) => {
  if (password && !confirmPassword) {
    return 'Please confirm your new password.'
  }
  if (password !== confirmPassword) {
    return 'Passwords do not match.'
  }
  return null
}

export const validateWebhookUrl = (url) => {
  if (!url || !url.trim()) return null // Optional field
  try {
    const parsed = new URL(url.trim())
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return 'Webhook URL must start with http:// or https://'
    }
  } catch {
    return 'Please enter a valid URL.'
  }
  return null
}
