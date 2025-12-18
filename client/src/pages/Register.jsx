import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/authService';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});
  const navigate = useNavigate();

  // Real-time validation
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    return password.length >= 6;
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    
    if (value && !validateEmail(value)) {
      setValidationErrors(prev => ({ ...prev, email: 'Invalid email format' }));
    } else {
      setValidationErrors(prev => ({ ...prev, email: '' }));
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    
    if (value && !validatePassword(value)) {
      setValidationErrors(prev => ({ ...prev, password: 'Password must be at least 6 characters' }));
    } else {
      setValidationErrors(prev => ({ ...prev, password: '' }));
    }

    // Check password match
    if (confirmPassword && value !== confirmPassword) {
      setValidationErrors(prev => ({ ...prev, confirmPassword: 'Passwords do not match' }));
    } else {
      setValidationErrors(prev => ({ ...prev, confirmPassword: '' }));
    }
  };

  const handleConfirmPasswordChange = (e) => {
    const value = e.target.value;
    setConfirmPassword(value);
    
    if (value && value !== password) {
      setValidationErrors(prev => ({ ...prev, confirmPassword: 'Passwords do not match' }));
    } else {
      setValidationErrors(prev => ({ ...prev, confirmPassword: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Final validation
    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (!validatePassword(password)) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      await register(email, password);
      alert('✅ Registration successful! Please login.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="bg-slate-800 p-8 rounded-lg shadow-2xl w-full max-w-md">
        <div className="text-center mb-6">
          <div className="text-5xl mb-3">✅</div>
          <h1 className="text-3xl font-bold text-white">Create Account</h1>
          <p className="text-gray-400 mt-2">Join us to manage your tasks</p>
        </div>
        
        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded mb-4 flex items-start gap-2">
            <span className="text-xl">⚠️</span>
            <span className="flex-1">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Email Field */}
          <div className="mb-4">
            <label className="block text-gray-300 mb-2 font-medium">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={handleEmailChange}
              className={`w-full bg-slate-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 ${
                validationErrors.email ? 'focus:ring-red-500 border border-red-500' : 'focus:ring-blue-500'
              }`}
              placeholder="you@example.com"
              required
            />
            {validationErrors.email && (
              <p className="text-red-400 text-sm mt-1">❌ {validationErrors.email}</p>
            )}
            {email && !validationErrors.email && (
              <p className="text-green-400 text-sm mt-1">✅ Valid email</p>
            )}
          </div>

          {/* Password Field */}
          <div className="mb-4">
            <label className="block text-gray-300 mb-2 font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={handlePasswordChange}
              className={`w-full bg-slate-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 ${
                validationErrors.password ? 'focus:ring-red-500 border border-red-500' : 'focus:ring-blue-500'
              }`}
              placeholder="Minimum 6 characters"
              minLength="6"
              required
            />
            {validationErrors.password && (
              <p className="text-red-400 text-sm mt-1">❌ {validationErrors.password}</p>
            )}
            {password && !validationErrors.password && (
              <p className="text-green-400 text-sm mt-1">✅ Strong password</p>
            )}
            <p className="text-gray-500 text-xs mt-1">Must be at least 6 characters long</p>
          </div>

          {/* Confirm Password Field */}
          <div className="mb-6">
            <label className="block text-gray-300 mb-2 font-medium">Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={handleConfirmPasswordChange}
              className={`w-full bg-slate-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 ${
                validationErrors.confirmPassword ? 'focus:ring-red-500 border border-red-500' : 'focus:ring-blue-500'
              }`}
              placeholder="Re-enter your password"
              minLength="6"
              required
            />
            {validationErrors.confirmPassword && (
              <p className="text-red-400 text-sm mt-1">❌ {validationErrors.confirmPassword}</p>
            )}
            {confirmPassword && !validationErrors.confirmPassword && confirmPassword === password && (
              <p className="text-green-400 text-sm mt-1">✅ Passwords match</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading || Object.values(validationErrors).some(err => err !== '')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="animate-spin">⏳</span>
                Creating Account...
              </>
            ) : (
              <>
                <span>🚀</span>
                Create Account
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-400">
            Already have an account?{' '}
            <Link to="/login" className="text-blue-400 hover:text-blue-300 font-semibold">
              Login here →
            </Link>
          </p>
        </div>

        {/* Features List */}
        <div className="mt-8 pt-6 border-t border-slate-700">
          <p className="text-gray-400 text-sm mb-3">What you'll get:</p>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="flex items-center gap-2">
              <span className="text-green-400">✓</span>
              Personal task management
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-400">✓</span>
              Deadline tracking & alerts
            </li>
            <li className="flex items-center gap-2">
              <span className="text-green-400">✓</span>
              Filter & sort your tasks
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Register;
