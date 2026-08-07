import { useCallback, useId, useMemo, useState } from 'react';
import { isFormValid, validateForm } from './settingsFormValidation';
import './SettingsForm.css';

const THEME_OPTIONS = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

const INITIAL_VALUES = {
  fullName: '',
  email: '',
  theme: 'light',
};

export default function SettingsForm({ initialValues = INITIAL_VALUES, onSave }) {
  const formId = useId();
  const fullNameId = `${formId}-full-name`;
  const emailId = `${formId}-email`;
  const themeId = `${formId}-theme`;

  const [values, setValues] = useState({
    fullName: initialValues.fullName ?? '',
    email: initialValues.email ?? '',
    theme: initialValues.theme ?? 'light',
  });

  const [touched, setTouched] = useState({
    fullName: false,
    email: false,
  });

  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const errors = useMemo(() => validateForm(values), [values]);
  const formIsValid = isFormValid(errors);

  const showError = useCallback(
    (field) => (touched[field] || submitAttempted ? errors[field] : ''),
    [errors, submitAttempted, touched],
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setSuccessMessage('');
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((current) => ({ ...current, [name]: true }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitAttempted(true);
    setTouched({ fullName: true, email: true });

    if (!formIsValid) {
      return;
    }

    const payload = {
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      theme: values.theme,
    };

    onSave?.(payload);
    setSuccessMessage('Settings saved successfully.');
  };

  return (
    <section className="settings-form" aria-labelledby={`${formId}-heading`}>
      <header className="settings-form__header">
        <h2 id={`${formId}-heading`} className="settings-form__title">
          Settings
        </h2>
        <p className="settings-form__description">
          Update your profile details and preferred theme.
        </p>
      </header>

      <form className="settings-form__form" onSubmit={handleSubmit} noValidate>
        <div className="settings-form__field">
          <label className="settings-form__label" htmlFor={fullNameId}>
            Full Name
            <span className="settings-form__required" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id={fullNameId}
            name="fullName"
            type="text"
            className={`settings-form__input${
              showError('fullName') ? ' settings-form__input--invalid' : ''
            }`}
            value={values.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="name"
            required
            aria-required="true"
            aria-invalid={Boolean(showError('fullName'))}
            aria-describedby={showError('fullName') ? `${fullNameId}-error` : undefined}
          />
          {showError('fullName') ? (
            <p id={`${fullNameId}-error`} className="settings-form__error" role="alert">
              {showError('fullName')}
            </p>
          ) : null}
        </div>

        <div className="settings-form__field">
          <label className="settings-form__label" htmlFor={emailId}>
            Email Address
            <span className="settings-form__required" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            className={`settings-form__input${
              showError('email') ? ' settings-form__input--invalid' : ''
            }`}
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="email"
            required
            aria-required="true"
            aria-invalid={Boolean(showError('email'))}
            aria-describedby={showError('email') ? `${emailId}-error` : undefined}
          />
          {showError('email') ? (
            <p id={`${emailId}-error`} className="settings-form__error" role="alert">
              {showError('email')}
            </p>
          ) : null}
        </div>

        <div className="settings-form__field">
          <label className="settings-form__label" htmlFor={themeId}>
            Theme
          </label>
          <select
            id={themeId}
            name="theme"
            className="settings-form__select"
            value={values.theme}
            onChange={handleChange}
          >
            {THEME_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="settings-form__actions">
          <button type="submit" className="settings-form__submit" disabled={!formIsValid}>
            Save Settings
          </button>
        </div>

        {successMessage ? (
          <p className="settings-form__success" role="status" aria-live="polite">
            {successMessage}
          </p>
        ) : null}
      </form>
    </section>
  );
}
