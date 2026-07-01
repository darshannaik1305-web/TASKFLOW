import React, { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ROUTES } from '../utils/routes';
import authService from '../services/authService';
import FormInput from '../components/ui/FormInput';
import Button from '../components/ui/Button';
import Toast from '../components/common/Toast';

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  // Check for success message passed from Register page redirection
  useEffect(() => {
    if (location.state?.successMessage) {
      setToast({
        message: location.state.successMessage,
        type: 'success',
      });
      // Clear location state so the message doesn't persist on page refresh
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear field-specific error as user types
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    // Email Validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
    }

    // Password Validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setToast(null);

    if (!validate()) return;

    setLoading(true);
    try {
      const response = await authService.login({
        email: formData.email,
        password: formData.password,
      });

      // Construct user data from response
      const userData = {
        name: response.name,
        email: response.email,
        role: response.role,
      };

      // Store in context (persisted to localStorage)
      login(userData, response.token);

      // Role-based redirection
      if (response.role === 'ADMIN') {
        navigate(ROUTES.ADMIN);
      } else {
        navigate(ROUTES.DASHBOARD);
      }
    } catch (err) {
      const backendMessage = err.response?.data?.message || 'Login failed. Please check your credentials.';
      setToast({
        message: backendMessage,
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card" style={{ animation: 'fadeIn var(--transition-slow)' }}>
      {toast && (
        <div className="toast-container">
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        </div>
      )}
      
      {/* Brand Logo */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
        <div style={{
          width: '54px',
          height: '54px',
          borderRadius: 'var(--radius-md)',
          background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--focus-outline-color) 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: 'var(--shadow-glow)'
        }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
      </div>
      
      <h1 className="heading-xl" style={{ fontSize: '2.0rem', marginBottom: '0.5rem' }}>Login</h1>
      <p className="text-lead" style={{ fontSize: '0.95rem', marginBottom: '2rem', color: 'var(--text-secondary)' }}>
        Welcome back to TaskFlow. Access your dashboard.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <FormInput
          label="Email Address"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          error={errors.email}
          required={true}
        />

        <FormInput
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
          error={errors.password}
          required={true}
        />

        <div style={{ marginTop: '2rem', marginBottom: '1.5rem' }}>
          <Button type="submit" loading={loading} disabled={loading}>
            Sign In
          </Button>
        </div>
      </form>

      <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
        Don't have an account?{' '}
        <Link to={ROUTES.REGISTER} style={{ color: 'var(--color-primary)', fontWeight: '500', textDecoration: 'none' }}>
          Create Account
        </Link>
      </div>
    </div>
  );
};

export default Login;
