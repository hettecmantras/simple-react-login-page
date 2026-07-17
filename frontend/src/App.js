import { useState } from 'react';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateForm = (form) => {
  const errors = {};

  if (!form.email.trim()) {
    errors.email = 'Email is required';
  } else if (!emailPattern.test(form.email)) {
    errors.email = 'Enter a valid email address';
  }

  if (!form.password) {
    errors.password = 'Password is required';
  } else if (form.password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  return errors;
};

const initialFormState = { email: '', password: '' };

export default function App() {
  const [form, setForm] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const validation = validateForm(form);
  const isFormValid = Object.keys(validation).length === 0;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: undefined
    }));

    setStatus('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!isFormValid) {
      setErrors(validation);
      return;
    }

    const submittedEmail = form.email.trim();

    setLoading(true);
    setStatus('Logging in...');

    window.setTimeout(() => {
      setLoading(false);
      setForm(initialFormState);
      setStatus(
        `Welcome back${submittedEmail ? `, ${submittedEmail.split('@')[0]}` : ''}!`
      );
    }, 1100);
  };

  return (
    <div className="app-shell">
      <div className="label">Access Console</div>
      <h1>Welcome back</h1>
      <p className="subtitle">Sign in to continue monitoring the secure workspace.</p>

      <form className="login-form" onSubmit={handleSubmit} noValidate>
        <label className="form-group">
          <span>Email address</span>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            className={errors.email ? 'input-error' : ''}
            autoComplete="email"
          />
          {errors.email && <p className="field-error">{errors.email}</p>}
        </label>

        <label className="form-group">
          <span>Password</span>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            className={errors.password ? 'input-error' : ''}
            autoComplete="current-password"
          />
          {errors.password && <p className="field-error">{errors.password}</p>}
        </label>

        <button type="submit" className="primary-button" disabled={!isFormValid || loading}>
          {loading ? 'Logging in…' : 'Sign in'}
        </button>
      </form>

      {status && <p className="status-message">{status}</p>}
      <p className="helper-text">This is a front-end demo—no credentials are stored.</p>
    </div>
  );
}
