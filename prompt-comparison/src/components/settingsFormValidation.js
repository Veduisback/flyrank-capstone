export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateField(name, value) {
  const trimmed = typeof value === 'string' ? value.trim() : value;

  switch (name) {
    case 'fullName':
      if (!trimmed) {
        return 'Full name is required.';
      }
      return '';

    case 'email':
      if (!trimmed) {
        return 'Email address is required.';
      }
      if (!EMAIL_PATTERN.test(trimmed)) {
        return 'Enter a valid email address.';
      }
      return '';

    default:
      return '';
  }
}

export function validateForm(values) {
  return {
    fullName: validateField('fullName', values.fullName),
    email: validateField('email', values.email),
  };
}

export function isFormValid(errors) {
  return Object.values(errors).every((message) => message === '');
}
