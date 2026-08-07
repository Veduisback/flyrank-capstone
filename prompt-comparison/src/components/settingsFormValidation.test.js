import { describe, expect, it } from 'vitest';
import { isFormValid, validateField, validateForm } from './settingsFormValidation.js';

describe('settingsFormValidation', () => {
  it('requires a full name', () => {
    expect(validateField('fullName', '')).toBe('Full name is required.');
    expect(validateField('fullName', '   ')).toBe('Full name is required.');
    expect(validateField('fullName', 'Alex Rivera')).toBe('');
  });

  it('requires a valid email address', () => {
    expect(validateField('email', '')).toBe('Email address is required.');
    expect(validateField('email', 'not-an-email')).toBe('Enter a valid email address.');
    expect(validateField('email', 'alex@example.com')).toBe('');
  });

  it('validates the full form', () => {
    const invalid = validateForm({
      fullName: '',
      email: 'bad-email',
      theme: 'dark',
    });

    expect(invalid.fullName).toBe('Full name is required.');
    expect(invalid.email).toBe('Enter a valid email address.');
    expect(isFormValid(invalid)).toBe(false);

    const valid = validateForm({
      fullName: 'Alex Rivera',
      email: 'alex@example.com',
      theme: 'light',
    });

    expect(isFormValid(valid)).toBe(true);
  });
});
