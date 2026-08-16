import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username.trim()) { setError('Username is required.'); return; }
    if (!form.password.trim()) { setError('Password is required.'); return; }

    setLoading(true);
    try {
      await login(form.username.trim(), form.password);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: '#f8f9ff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '16px',
    }}>
      <div style={{ width: '100%', maxWidth: '420px' }}>
        {/* Brand */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            width: '56px', height: '56px', borderRadius: '12px',
            background: '#00288e', color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '20px', fontWeight: 700, margin: '0 auto 16px',
          }}>IT</div>
          <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#0b1c30', marginBottom: '4px' }}>
            Inventory Transfer Management
          </h1>
          <p style={{ fontSize: '14px', color: '#444653' }}>
            Sign in to your account to continue
          </p>
        </div>

        {/* Login Card */}
        <div className="form-card" style={{ boxShadow: '0 4px 20px rgba(0,40,142,0.1)' }}>
          <form onSubmit={handleSubmit} noValidate>
            {error && (
              <div style={{
                marginBottom: '16px', padding: '12px 16px',
                background: '#ffdad6', border: '1px solid rgba(186,26,26,0.3)',
                borderRadius: '4px', color: '#93000a', fontSize: '13px',
                display: 'flex', alignItems: 'center', gap: '8px',
              }}>
                <span className="icon" style={{ fontFamily: 'Material Symbols Outlined', fontSize: '16px' }}>error</span>
                {error}
              </div>
            )}

            <div className="form-group" style={{ marginBottom: '16px' }}>
              <label className="form-label" htmlFor="username">Username</label>
              <input
                id="username"
                name="username"
                type="text"
                className="form-input"
                placeholder="Enter your username"
                value={form.username}
                onChange={handleChange}
                disabled={loading}
                autoComplete="username"
                autoFocus
              />
            </div>

            <div className="form-group" style={{ marginBottom: '24px' }}>
              <label className="form-label" htmlFor="password">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                className="form-input"
                placeholder="Enter your password"
                value={form.password}
                onChange={handleChange}
                disabled={loading}
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center', padding: '11px' }}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="icon">progress_activity</span>
                  Signing In...
                </>
              ) : (
                <>
                  <span className="icon">login</span>
                  Sign In
                </>
              )}
            </button>
          </form>
        </div>

        {/* Demo credentials */}
        <div style={{
          marginTop: '20px', padding: '16px',
          background: '#eff4ff', border: '1px solid #b8c4ff',
          borderRadius: '8px', fontSize: '12px', color: '#444653',
        }}>
          <div style={{ fontWeight: 600, color: '#0b1c30', marginBottom: '8px' }}>
            <span className="icon" style={{ fontFamily: 'Material Symbols Outlined', fontSize: '14px', verticalAlign: 'middle' }}>info</span>
            {' '}Demo Credentials
          </div>
          <div style={{ display: 'grid', gap: '4px' }}>
            <div><strong>Admin:</strong> admin / Admin@123</div>
            <div><strong>Manager:</strong> manager / Manager@123</div>
            <div><strong>Staff:</strong> staff / Staff@123</div>
          </div>
        </div>
      </div>
    </div>
  );
}
